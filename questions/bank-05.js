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
 q:'A newborn boy delivered at 37 weeks to a 38-year-old woman who had no prenatal care is evaluated in the delivery room. Birth weight is 2,180 g. Examination shows a bilateral complete cleft lip with a cleft of the primary and secondary palate, severe bilateral microphthalmia with corneal clouding and a coloboma of the right iris, a sloping forehead with a single central incisor and a flat nose with a single nostril, postaxial polydactyly with a well-formed sixth digit on each hand and each foot, overlapping flexed fingers with hyperconvex narrow nails, prominent heels with convex plantar surfaces, and a 3 by 4 cm full-thickness defect of the scalp at the vertex with absent skin and visible underlying tissue. He is markedly hypotonic with a weak suck, has episodes of apnea from the first hours of life, and has a grade 3 holosystolic murmur. Brain MRI shows a single midline forebrain ventricle with fused thalami, absent interhemispheric fissure anteriorly, and absent olfactory tracts and corpus callosum. Echocardiography shows a large perimembranous ventricular septal defect with an overriding aorta and a patent ductus arteriosus. Abdominal ultrasonography shows bilaterally enlarged, diffusely cystic kidneys. A G-banded karyotype is sent urgently, and the neonatal team counsels the parents about the overall prognosis.',
 labs:[['Gestational age','37 weeks'],['Birth weight','2,180 g'],['Eyes','Severe microphthalmia, coloboma'],['Midface','Single central incisor, single nostril'],['Digits','Postaxial polydactyly, hands and feet'],['Scalp','Full-thickness vertex defect'],['Brain MRI','Single forebrain ventricle, fused thalami'],['Olfactory tracts','Absent'],['Echocardiography','Ventricular septal defect, overriding aorta'],['Kidneys','Bilaterally enlarged and cystic']],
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
 q:'A laboratory studies hepatic lipogenesis in rats. Animals fasted overnight are refed a high-carbohydrate, fat-free diet, and the rate of de novo fatty acid synthesis in liver is measured 3 hours later by incorporation of deuterium from heavy water into palmitate. Synthesis rises eightfold after the meal, accompanied by high insulin, low glucagon, and an eightfold rise in hepatic malonyl-CoA. Several manipulations are then applied to the same preparation. A specific inhibitor of the mitochondrial tricarboxylate transporter, which exports citrate from the mitochondrial matrix to the cytosol, abolishes the rise in synthesis, and adding cytosolic acetyl-CoA directly restores it, indicating that the carbon for synthesis arrives in the cytosol as citrate and is released by ATP-citrate lyase. Inhibiting glucose-6-phosphate dehydrogenase, and thereby cytosolic NADPH generation by the pentose phosphate pathway, reduces synthesis by 70%, and the malic enzyme reaction supplies the remainder. The first committed step of the pathway is shown to require a covalently attached biotin prosthetic group and bicarbonate, to be allosterically activated by citrate and inhibited by palmitoyl-CoA, to be promoted by insulin acting through dephosphorylation, and to be inhibited when glucagon raises cyclic AMP and activates protein kinase A or when energy charge falls and AMP-activated protein kinase phosphorylates it. All subsequent condensation, reduction, dehydration and reduction steps occur on a single multifunctional cytosolic polypeptide using NADPH.',
 labs:[['Fatty acid synthesis after refeeding','8-fold increase'],['Hepatic malonyl-CoA after refeeding','8-fold increase'],['Citrate transporter inhibition','Abolishes synthesis'],['Rescue by cytosolic acetyl-CoA','Restores synthesis'],['G6PD inhibition','Reduces synthesis by 70%'],['First committed step cofactor','Biotin'],['Allosteric activator','Citrate'],['Allosteric inhibitor','Palmitoyl-CoA'],['Effect of insulin','Dephosphorylation, activation'],['Effect of AMPK and PKA','Phosphorylation, inhibition']],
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
 q:'A 3-week-old girl is brought for evaluation because of a persistent high-pitched, monotone, mewing cry that her parents and the nursery staff compare to a kitten; it has been present since birth, is heard both when she is hungry and when she is settled, and a recorded spectrographic analysis shows an unusually high fundamental frequency. She was born at 39 weeks weighing 2,310 g, below the third percentile, after an uncomplicated pregnancy to a 26-year-old mother, and she has fed poorly from the outset, taking 35 minutes to finish a small volume, with frequent coughing and a weak suck, and has gained only 120 g since birth. Examination shows a head circumference at the second percentile, a round flat face with a broad flat nasal bridge, hypertelorism with downslanting palpebral fissures, prominent epicanthal folds, micrognathia, low-set posteriorly rotated ears with preauricular tags, a short neck and generalized hypotonia with head lag and a weak Moro reflex. Laryngoscopy shows a small, narrow, diamond-shaped larynx with a hypoplastic epiglottis. A grade 3 holosystolic murmur is heard at the lower left sternal border and echocardiography shows a moderate perimembranous ventricular septal defect with left-to-right shunting. Cranial ultrasonography is normal. A G-banded karyotype at 550-band resolution and fluorescence in situ hybridization with a locus-specific probe are performed, and the parents\' karyotypes are also requested because a parental balanced rearrangement must be excluded.',
 labs:[['Birth weight','2,310 g (<3rd percentile)'],['Head circumference','2nd percentile'],['Cry','High-pitched, mewing'],['Laryngoscopy','Narrow diamond-shaped larynx'],['Facial features','Round face, hypertelorism, epicanthal folds'],['Tone','Generalized hypotonia'],['Echocardiography','Perimembranous ventricular septal defect'],['Cranial ultrasonography','Normal'],['Weight gain since birth','120 g in 3 weeks'],['Parental karyotypes','Requested']],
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
 q:'A 3-month-old boy is brought to the clinic because of poor weight gain, loss of head control he had at 6 weeks, and new seizures. He was born at 36 weeks after an uncomplicated pregnancy. His maternal uncle died in infancy of an unknown neurologic illness. He is hypotonic, with pudgy cheeks, sagging skin and a low body temperature of 35.8°C. His scalp hair is sparse, lightly pigmented, short and wiry, and under the microscope the hair shafts are twisted on their own axis. Magnetic resonance angiography of the head shows elongated, tortuous intracranial arteries. X-rays show wormian bones and metaphyseal spurs. He has had no fractures.',
 labs:[['Serum copper','18 µg/dL (normal 70–150)'],['Serum ceruloplasmin','6 mg/dL (normal 20–40)'],['Plasma dopamine to norepinephrine ratio','Elevated'],['Hemoglobin','11.0 g/dL'],['Serum zinc','Normal']],
 ask:'Reduced activity of which copper-dependent enzyme best explains the tortuous arteries and the skin and bone findings?',
 c:[
  ['Procollagen peptidase, which cleaves the ends of procollagen', 'Procollagen peptidase defects cause a type of Ehlers-Danlos syndrome and are not copper dependent.'],
  ['Prolyl hydroxylase, which stabilizes the collagen triple helix', 'Prolyl hydroxylase needs vitamin C and iron, not copper (scurvy).'],
  ['Tyrosinase, which makes melanin', 'Low tyrosinase explains the light hair, not the arteries and bone.'],
  ['Dopamine β-hydroxylase, which converts dopamine to norepinephrine', 'This copper enzyme is low in Menkes and explains the catecholamine ratio, but not the vessel and connective tissue findings.'],
  ['Superoxide dismutase, which removes superoxide radicals', 'Copper-zinc superoxide dismutase protects against oxidants; it does not cross-link connective tissue.'],
  ['Cytochrome c oxidase, the last complex of the electron transport chain', 'This copper enzyme contributes to brain injury, not collagen and elastin weakness.'],
  ['Lysyl oxidase, which cross-links collagen and elastin', 'Correct. Menkes disease is an X-linked recessive defect in ATP7A, a copper transporter that moves copper out of intestinal cells and into the secretory pathway. Copper is trapped in the gut, so the body is copper deficient and copper-dependent enzymes fail. Low lysyl oxidase weakens collagen and elastin cross-links (tortuous arteries, loose skin, bone changes); low dopamine β-hydroxylase raises the dopamine-to-norepinephrine ratio; low tyrosinase reduces pigment; low cytochrome c oxidase injures neurons. Kinky, brittle hair (pili torti) is typical. Wilson disease (ATP7B) instead causes copper overload in the liver and brain.']
 ], a:6,
 k:'Menkes disease: X-linked ATP7A defect → copper deficiency → ↓lysyl oxidase (weak collagen/elastin, tortuous arteries), ↓DβH, ↓tyrosinase; kinky hair, low copper/ceruloplasmin.'
},
{
 id:'bs46', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Researchers compare two blood tests for detecting sepsis in emergency department patients. For each test, they calculate sensitivity and specificity at many different cutoff values and plot the results. Test A\'s curve bows close to the upper left corner, and test B\'s curve lies near the diagonal line. The area under the curve (AUC) is 0.91 for test A and 0.56 for test B.',
 ex:[{t:'line',title:'ROC curves',x:{label:'1 − specificity (false positive rate)',min:0,max:1,step:0.2},y:{label:'Sensitivity',min:0,max:1,step:0.2},series:[{name:'Test A',pts:[[0,0],[0.05,0.55],[0.1,0.75],[0.2,0.87],[0.4,0.95],[0.7,0.99],[1,1]]},{name:'Test B',dash:true,pts:[[0,0],[0.2,0.25],[0.4,0.46],[0.6,0.66],[0.8,0.83],[1,1]]},{name:'Chance',dots:true,pts:[[0,0],[1,1]]}]}],
 ask:'Which statement best interprets these results?',
 c:[
  ['Test B has the higher specificity at every cutoff', 'Test A has fewer false positives at matching sensitivity.'],
  ['The AUC is the positive predictive value of each test', 'AUC does not depend on prevalence; predictive values do.'],
  ['Both tests have equal accuracy because they share the same end points', 'All curves pass through (0,0) and (1,1); what matters is the area.'],
  ['Test B is better because its curve is closer to a straight line', 'A curve near the diagonal shows poor discrimination.'],
  ['Test A is better only if the prevalence of sepsis is high', 'ROC analysis does not depend on prevalence.'],
  ['Test A discriminates between patients with and without sepsis much better than test B, which performs barely better than chance', 'Correct. ROC curves plot sensitivity against 1 − specificity across cutoffs. The area under the curve measures overall discrimination: 1.0 is perfect, 0.5 is no better than chance. The best cutoff lies near the upper left corner. Moving the cutoff trades sensitivity for specificity.']
 ], a:5,
 k:'ROC curve: sensitivity vs 1 − specificity across cutoffs. AUC 0.5 = chance, 1.0 = perfect. Closer to upper left = better test. Independent of prevalence.'
},
{
 id:'bs47', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A clinic screens adults for HIV infection. Test 1, an antigen/antibody immunoassay, has sensitivity 99.7% and specificity 99%. Test 2, an antibody differentiation assay, has sensitivity 98% and specificity 99.9%. The clinic is debating two strategies. In strategy 1, everyone gets both tests and is called positive if either test is positive. In strategy 2, everyone gets test 1, and only those who test positive get test 2; patients are called positive only if both are positive.',
 ask:'Compared with either test alone, what is the main effect of strategy 2?',
 c:[
  ['The prevalence of HIV in the population decreases', 'Testing strategies do not change true prevalence.'],
  ['Neither measure changes because the tests are independent', 'Combining tests changes overall sensitivity and specificity.'],
  ['Specificity increases (fewer false positives), at the cost of slightly lower sensitivity', 'Correct. Serial testing (positive only if both tests are positive) increases specificity and positive predictive value but lowers sensitivity; it is used to confirm a diagnosis. Parallel testing (positive if either is positive, strategy 1) increases sensitivity and negative predictive value but lowers specificity; it is used when missing disease is costly.'],
  ['Sensitivity increases and specificity decreases', 'This describes parallel testing (strategy 1).'],
  ['Negative predictive value increases more than positive predictive value', 'Serial testing mainly increases PPV.'],
  ['Both sensitivity and specificity increase', 'Combining tests trades one measure for the other.']
 ], a:2,
 k:'Serial testing (both must be positive): ↑specificity and PPV, ↓sensitivity (confirmation). Parallel testing (either positive): ↑sensitivity and NPV, ↓specificity (screening).'
},
{
 id:'bs48', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A hospital laboratory evaluates two new point-of-care hemoglobin meters before purchase, using a single well-mixed venous blood sample whose hemoglobin concentration has been established as 12.0 g/dL by the reference laboratory analyzer, itself calibrated against an international standard and verified against two certified reference materials on the day of testing. The sample is divided into 12 aliquots and six are measured on each device by the same trained operator within 20 minutes, at a stable room temperature, using the same lot of cartridges and with no change in technique between measurements. Meter X returns 13.1, 13.0, 13.2, 13.1, 13.0 and 13.1 g/dL, giving a mean of 13.08 g/dL and a standard deviation of 0.075 g/dL. Meter Y returns 11.2, 12.9, 12.1, 11.5, 12.6 and 11.7 g/dL, giving a mean of 12.00 g/dL and a standard deviation of 0.66 g/dL. Repeating the entire exercise on a second day with a fresh sample of known concentration 9.0 g/dL reproduces the pattern exactly: meter X reads about 1.1 g/dL above the reference value every time with very little scatter, while meter Y scatters widely around the correct value. The laboratory director asks the trainee to describe each device in terms of the type of measurement error it exhibits and whether recalibration or replacement is the appropriate remedy.',
 labs:[['Reference value','12.0 g/dL'],['Meter X mean','13.08 g/dL'],['Meter X standard deviation','0.075 g/dL'],['Meter X bias','+1.08 g/dL'],['Meter Y mean','12.00 g/dL'],['Meter Y standard deviation','0.66 g/dL'],['Meter Y bias','0.00 g/dL'],['Replicates per device','Six'],['Second-day confirmation','Same pattern'],['Operator and conditions','Identical']],
 ask:'Which statement best describes the two meters?',
 c:[
  ['Both meters are equally accurate', 'Meter X has systematic bias.'],
  ['Meter X is precise but not accurate (systematic error); meter Y is accurate on average but not precise (random error)', 'Correct. Precision (reliability) is how close repeated results are to each other; it is reduced by random error. Accuracy (validity) is how close results are to the true value; it is reduced by systematic error (bias). Meter X has a consistent bias of about +1.1; meter Y averages the true value but scatters widely.'],
  ['Meter X has random error and meter Y has systematic error', 'This is reversed.'],
  ['Meter X is accurate and precise', 'Its results are consistently about 1 g/dL too high.'],
  ['Meter Y is more reliable because its mean is correct', 'Reliability refers to reproducibility, which is poor for meter Y.'],
  ['Meter Y is precise but not accurate', 'Meter Y varies widely; its mean is correct.']
 ], a:1,
 k:'Precision = reproducibility (↓ by random error). Accuracy = closeness to truth (↓ by systematic error/bias). A test can be precise but inaccurate (consistent bias).'
},
{
 id:'bs49', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Two board-certified thoracic radiologists independently review the same 200 frontal chest radiographs obtained in an emergency department for the presence or absence of pneumonia, as part of a reliability substudy embedded in a larger diagnostic accuracy project. Each reader interprets the images in a different random order, on identical calibrated monitors in the same reading room, blinded to the clinical history, to the laboratory results, to any prior imaging, to the eventual reference standard diagnosis and to the other reader\'s interpretation; neither reader has access to the radiology report. Each records a binary judgment, pneumonia present or pneumonia absent, with no intermediate or indeterminate category permitted, and no case is discussed between them. The prevalence of pneumonia by the reference standard in this sample is 30%. Cross-tabulating the two readers\' judgments shows that they both called pneumonia present in 48 radiographs and both called it absent in 124 radiographs, so they agreed on 172 of the 200 films, an observed agreement of 86%; they disagreed on 28 films, with reader 1 alone calling pneumonia in 18 and reader 2 alone calling it in 10. The study team notes that with these marginal totals a substantial amount of agreement would be expected from chance alone, and asks for a statistic that quantifies how much of the observed agreement exceeds that chance expectation.',
 ex:[{t:'table',title:'Reader agreement',head:['','Reader 2: pneumonia','Reader 2: no pneumonia','Total'],rows:[['Reader 1: pneumonia','40','10','50'],['Reader 1: no pneumonia','20','130','150'],['Total','60','140','200']]}],
 labs:[['Radiographs read','200'],['Both readers positive','48'],['Both readers negative','124'],['Reader 1 positive only','18'],['Reader 2 positive only','10'],['Observed agreement','86%'],['Expected agreement by chance','About 62%'],['Disease prevalence','30%'],['Blinding','Complete between readers'],['Rating categories','Binary']],
 ask:'Which statistic best measures this, and what does its value indicate here?',
 c:[
  ['Cohen kappa, about 0.63, indicating substantial agreement beyond chance', 'Correct. Observed agreement = (40 + 130)/200 = 0.85. Expected agreement by chance = (50×60 + 150×140)/200² = (3,000 + 21,000)/40,000 = 0.60. Kappa = (0.85 − 0.60)/(1 − 0.60) = 0.625 (about 0.63), which is substantial agreement. Kappa measures inter-rater reliability.'],
  ['Sensitivity of reader 2, about 80%', 'Neither reader is a gold standard here.'],
  ['Kappa of 0.85, indicating near-perfect agreement', '0.85 is the observed agreement, not kappa.'],
  ['Pearson correlation coefficient', 'Correlation is for continuous variables, not categorical agreement.'],
  ['Chi-square test p value', 'Chi-square tests association, not agreement.'],
  ['Percent agreement of 85%, which already corrects for chance', 'Simple percent agreement does not correct for chance.']
 ], a:0,
 k:'Cohen kappa = (observed − expected agreement)/(1 − expected); measures inter-rater reliability beyond chance. 0 = chance; >0.6 substantial; 1 = perfect.'
},
{
 id:'bs50', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A research team develops a new 10-item self-report questionnaire intended to screen for major depressive disorder in adolescents aged 13 to 18 years, designed to be completed in under 3 minutes in a primary care waiting room. In a sample of 600 adolescents the instrument performs with great consistency: when the same adolescents complete it again 2 weeks later, the test-retest correlation is 0.92; Cronbach alpha for internal consistency is 0.89; and two independent raters scoring the same completed forms agree almost perfectly, with a kappa of 0.95. When the questionnaire is then compared against a full structured diagnostic interview administered by experienced child psychiatrists blinded to the questionnaire result, taken as the reference standard, it identifies only 48% of the adolescents who meet criteria for major depressive disorder, and among those it labels as probably depressed, 62% in fact have a primary anxiety disorder without depression. Review of the item content shows that 7 of the 10 items ask about worry, nervousness, restlessness and physical tension, 2 ask about sleep, and only 1 asks about mood or anhedonia; no item asks about loss of interest, guilt, worthlessness, concentration or suicidal thinking. The scores correlate strongly with a validated anxiety scale and weakly with a validated depression scale. The team asks a methodologist to characterize the instrument\'s measurement properties before any further use.',
 labs:[['Test-retest correlation','0.92'],['Cronbach alpha','0.89'],['Inter-rater kappa','0.95'],['Sensitivity vs structured interview','48%'],['Proportion of positives with anxiety only','62%'],['Items about worry or tension','7 of 10'],['Items about mood or anhedonia','1 of 10'],['Correlation with anxiety scale','Strong'],['Correlation with depression scale','Weak'],['Reference standard','Structured psychiatric interview']],
 ask:'Which statement best describes this questionnaire?',
 c:[
  ['Its problem is random error', 'The error is systematic: it measures anxiety rather than depression.'],
  ['It is valid but unreliable', 'Its results are consistent (reliable) but do not agree with the gold standard.'],
  ['It has poor reliability because the scores change over 2 weeks', 'The test-retest correlation is high.'],
  ['It is both reliable and valid', 'Its agreement with the gold standard is poor.'],
  ['It is reliable but has poor validity because it does not measure the intended condition', 'Correct. Reliability is consistency of results on repetition (test-retest, inter-rater). Validity is whether a test measures what it intends to measure (compared with a gold standard: criterion validity; covers the concept: content validity). A test can be reliable without being valid, but not valid without being reliable.'],
  ['It has high sensitivity for depression', 'It misses many depressed teens.']
 ], a:4,
 k:'Reliability = reproducibility (test-retest, inter-rater). Validity = measures what it claims (vs gold standard). Reliable tests can be invalid; a valid test must be reliable.'
},
{
 id:'bs51', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A city tuberculosis program assembles a cohort to measure how quickly new disease arises. On January 1, 10,220 adults living in a defined district are screened; 20 of them already carry a diagnosis of active pulmonary tuberculosis made in previous years and are therefore excluded from the cohort at the outset, leaving 10,000 individuals who are free of active disease and therefore at risk. Over the following 12 months, each cohort member is followed by quarterly symptom screening with sputum testing of anyone symptomatic, and 40 individuals are newly diagnosed with active tuberculosis. Of the 10,000 at-risk individuals, 1,000 moved out of the district exactly halfway through the year and were lost to further follow-up at that point, contributing only 6 months of observation each; none of these 1,000 had developed tuberculosis before they moved. The remaining 9,000 were followed for the full 12 months. For simplicity the program treats each new case as contributing a full year of observation, and no one died during the year. The program wants to report the rate at which new disease developed per unit of time at risk, rather than a simple proportion, so that the partial follow-up of the migrants is properly accounted for in the denominator.',
 labs:[['Screened on January 1','10,220'],['Pre-existing active cases excluded','20'],['Cohort at risk','10,000'],['New cases during the year','40'],['Followed full year','9,000'],['Followed half year','1,000'],['Person-years contributed','9,500'],['Deaths during the year','0'],['Follow-up method','Quarterly symptom screening'],['Observation period','12 months']],
 ask:'What is the incidence rate of TB in this group?',
 c:[
  ['20 per 10,000 person-years', 'This counts only half of the new cases.'],
  ['40 per 10,000 person-years', 'This ignores the reduced follow-up from those who moved.'],
  ['44 per 10,000 person-years', 'This uses 9,000 person-years, omitting the half years of those who moved.'],
  ['60 per 10,000 person-years', 'This incorrectly adds the 20 existing cases.'],
  ['About 42 per 10,000 person-years', 'Correct. Incidence rate = new cases / person-time at risk. Person-time = 9,000 × 1 year + 1,000 × 0.5 year = 9,500 person-years. Rate = 40 / 9,500 ≈ 4.2 per 1,000 = 42 per 10,000 person-years. Existing cases are excluded because they are not at risk of becoming new cases.'],
  ['4 per 100', 'This overstates the rate by tenfold.']
 ], a:4,
 k:'Incidence rate = new cases / person-time at risk (exclude existing cases; count partial follow-up). Prevalence = existing cases / total population at a point in time.'
},
{
 id:'bs52', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'On June 1, a county health department conducts a complete census survey of all 5,000 residents of a small town, testing every resident for hepatitis C with an antibody assay followed by confirmatory RNA testing; participation is 100% and no resident is missed. On that date, 150 residents have chronic hepatitis C defined by detectable RNA, of whom 30 were first diagnosed within the preceding 12 months and 120 have carried the diagnosis for longer, some for decades. The town has an established incidence of about 30 new chronic infections per year, driven largely by injection drug use, and the department projects that this incidence will continue unchanged over the next several years because harm-reduction services are not being expanded. Over the year following the survey, a highly effective direct-acting antiviral regimen becomes available without restriction through a state program, achieving a sustained virologic response, that is, cure with clearance of RNA, in 97% of those treated, and the department expects to treat about 60% of prevalent cases in the first year and a similar proportion of those remaining each year thereafter. Cured patients remain in the town, are no longer RNA positive, and can in principle be reinfected but rarely are. Mortality among those with hepatitis C is low over this horizon and no appreciable migration occurs. The department must report the proportion of the population with the disease on June 1 and project the direction of change.',
 labs:[['Population surveyed','5,000'],['Participation','100%'],['Chronic RNA-positive cases on June 1','150'],['Diagnosed within past year','30'],['Annual incidence','About 30 cases'],['Cure rate of new regimen','97%'],['Prevalent cases treated in year 1','About 60%'],['Migration','Negligible'],['Mortality over horizon','Low'],['Reinfection','Rare']],
 ask:'What is the point prevalence on June 1, and how will the new treatment most likely affect prevalence over time?',
 c:[
  ['3%; prevalence will fall because cured patients leave the pool of existing cases', 'Correct. Point prevalence = existing cases / total population at one time = 150 / 5,000 = 3%. Prevalence ≈ incidence × average duration. A cure shortens duration, lowering prevalence even if incidence stays the same. Treatments that prolong survival without cure raise prevalence.'],
  ['0.6%; prevalence will not change', '0.6% counts only cases diagnosed in the past year (30/5,000).'],
  ['0.6%; incidence will rise', 'This mixes up the definitions.'],
  ['30%; prevalence will fall', '150/5,000 is 3%, not 30%.'],
  ['3%; incidence will fall because of treatment', 'New infections continue at the same rate.'],
  ['3%; prevalence will rise because more people are diagnosed', 'A cure removes cases; it does not add new ones.']
 ], a:0,
 k:'Point prevalence = existing cases / population at one time. Prevalence ≈ incidence × duration. Cure ↓ duration → ↓ prevalence; life-prolonging (not curative) therapy ↑ prevalence.'
},
{
 id:'cv72', s:'Cardiovascular', d:'Histology',
 q:'In a cell biology laboratory, cultured human umbilical vein endothelial cells are studied to characterize a regulated secretory pathway. Before stimulation, transmission electron microscopy of the unstimulated monolayer shows elongated, rod-shaped, membrane-bound cytoplasmic organelles 0.1 micrometer wide and up to 4 micrometers long, each filled with tightly packed longitudinal tubular striations arranged in parallel; immunogold labeling localizes two proteins to these organelles. Within 3 minutes of adding thrombin to the medium, the culture supernatant shows a sharp rise in a very large multimeric glycoprotein whose highest-molecular-weight multimers appear on gel electrophoresis, and flow cytometry of the cells shows rapid surface appearance of an adhesion molecule that supports rolling of neutrophils under flow; a perfusion assay confirms that neutrophils now roll along the monolayer and that this rolling is abolished by a blocking antibody to the adhesion molecule. Identical responses occur with histamine, fibrin and calcium ionophore but not with tumor necrosis factor alone over the same time frame. Electron microscopy after stimulation shows the rod-shaped organelles fused with the plasma membrane and their contents discharged. In a parallel clinical observation, a patient with a mild bleeding disorder is given intranasal desmopressin 60 minutes before a dental extraction; plasma levels of the same large multimeric glycoprotein and of factor VIII rise three-fold and the platelet function analyzer closure time shortens from prolonged into the normal range, and the extraction proceeds without excessive bleeding.',
 labs:[['Organelle dimensions','0.1 x 4 micrometers, rod-shaped'],['Internal structure','Parallel tubular striations'],['Supernatant glycoprotein after thrombin','Sharply increased, high multimers'],['Surface adhesion molecule after thrombin','Rapidly increased'],['Neutrophil rolling','Present, blocked by antibody'],['Response to histamine','Same as thrombin'],['Patient closure time before desmopressin','Prolonged'],['Patient closure time after desmopressin','Normal'],['Patient factor VIII after desmopressin','3-fold increase'],['Patient platelet count','240,000/mm3 (150,000-450,000)']],
 ask:'Which granules are described, and what do they store?',
 c:[
  ['Birbeck granules, which store langerin', 'Birbeck granules are in Langerhans cells.'],
  ['Platelet dense granules, which store ADP and serotonin', 'Dense granules are in platelets, not endothelium.'],
  ['Weibel-Palade bodies, which store von Willebrand factor and P-selectin', 'Correct. Weibel-Palade bodies are rod-shaped endothelial storage granules containing vWF and P-selectin. Thrombin, histamine and desmopressin (V2 receptor) trigger release. vWF mediates platelet adhesion (GpIb) and carries factor VIII; P-selectin starts leukocyte rolling. Desmopressin is used in mild von Willebrand disease and hemophilia A.'],
  ['Lamellar bodies, which store surfactant', 'Lamellar bodies are in type II pneumocytes.'],
  ['Platelet alpha granules, which store fibrinogen and PF4', 'Alpha granules contain vWF too but are in platelets.'],
  ['Zymogen granules, which store digestive enzymes', 'These are in pancreatic acinar cells.']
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
 q:'A 19-year-old college basketball player is referred after a systolic murmur was noted at a preparticipation physical examination. He has had no chest pain, syncope or palpitations, though he recalls twice feeling momentarily lightheaded immediately after sprinting the length of the court during practice. He trains 15 hours a week and has never been limited. His paternal uncle died suddenly at age 30 while jogging, and an autopsy was reported as showing a thickened heart; a cousin has an implanted defibrillator. He takes no supplements, stimulants or anabolic steroids. Temperature is 36.8 C, pulse is 62/min and regular, respirations are 14/min, and blood pressure is 118/72 mm Hg. He is 201 cm tall with no marfanoid features, no lens dislocation and no arachnodactyly. The carotid upstroke is brisk with a bifid contour. The apical impulse is sustained with a palpable presystolic component, and there is a fourth heart sound. A grade 3/6 harsh crescendo-decrescendo murmur is heard at the left lower sternal border and apex that does not radiate to the carotids, along with a separate grade 2/6 blowing holosystolic murmur at the apex radiating to the axilla. During the strain phase of a Valsalva maneuver the crescendo-decrescendo murmur becomes distinctly louder and longer, and it also intensifies on rising from a squat; it becomes softer with sustained handgrip, with passive leg raise and on squatting. ECG shows deep narrow Q waves in leads II, III, aVF and V5-V6 with increased precordial voltage and deeply inverted T waves laterally. Echocardiography shows asymmetric septal hypertrophy of 22 mm with a septal-to-posterior wall ratio of 1.8, systolic anterior motion of the anterior mitral leaflet with mid-systolic aortic valve closure, a resting left ventricular outflow gradient of 40 mm Hg rising to 96 mm Hg after Valsalva, and posteriorly directed mitral regurgitation.',
 labs:[['Septal thickness','22 mm (<11)'],['Septal-to-posterior wall ratio','1.8 (<1.3)'],['Resting LVOT gradient','40 mm Hg (<30)'],['Gradient after Valsalva','96 mm Hg'],['Systolic anterior motion','Present'],['Mitral regurgitation','Moderate, posteriorly directed'],['Left ventricular ejection fraction','70% (>=55)'],['Left atrial volume index','42 mL/m2 (<34)'],['ECG','Deep narrow Q waves, lateral T-wave inversion'],['Holter monitor','Non-sustained ventricular tachycardia, 1 run']],
 ask:'Why does the murmur become louder during the strain phase of the Valsalva maneuver?',
 c:[
  ['Increased afterload pushes more blood across the outflow tract', 'Increased afterload (handgrip) softens the HCM murmur.'],
  ['Reduced venous return lowers left ventricular volume, so the septum and mitral leaflet move closer and obstruct outflow more', 'Correct. In hypertrophic cardiomyopathy, outflow obstruction worsens when LV volume falls: Valsalva strain, standing up, nitrates, dehydration. Squatting, leg raise and handgrip increase preload or afterload and soften the murmur. Most other murmurs (aortic stenosis, mitral regurgitation) soften with Valsalva because less blood flows across the valve. Mitral valve prolapse also gets louder and its click earlier.'],
  ['Higher heart rate during strain increases calcified valve flow', 'This is not the mechanism; his valve is not calcified.'],
  ['Increased right-sided flow adds to the murmur', 'Valsalva decreases right-sided flow.'],
  ['Increased venous return stretches the left ventricle and increases flow', 'Valsalva strain decreases venous return.'],
  ['The aortic valve becomes stenotic during strain', 'The obstruction is subvalvular and dynamic.']
 ], a:1,
 k:'HCM murmur ↑ with ↓LV volume (Valsalva strain, standing) and ↓ with ↑preload/afterload (squatting, handgrip, leg raise). MVP also louder/earlier click with Valsalva. Most other murmurs soften with Valsalva.'
},
{
 id:'cv75', s:'Cardiovascular', d:'Immunology',
 q:'A 3-year-old boy has had a fever of 39.5°C (103.1°F) for 6 days that does not respond to antipyretics. He has red eyes without discharge, cracked red lips, a strawberry tongue, a widespread red rash, a swollen lymph node on one side of his neck, and red, swollen hands and feet. He is irritable. Echocardiogram shows mild dilation of a coronary artery.',
 labs:[['White cells','16,800/μL'],['Platelets','520,000/μL'],['ESR','82 mm/h'],['CRP','95 mg/L'],['Albumin','2.9 g/dL'],['ALT','82 U/L'],['Streptococcal rapid antigen','Negative']],
 ask:'Which treatment is most appropriate, and what is its main goal?',
 c:[
  ['High-dose corticosteroids alone, to treat Reye syndrome', 'Steroids are second-line; Reye syndrome is a risk of aspirin, not the target.'],
  ['Warfarin alone, to prevent emboli', 'Anticoagulation is used only for large aneurysms.'],
  ['Intramuscular penicillin, to prevent rheumatic heart disease', 'The strep test is negative and the features fit Kawasaki disease.'],
  ['Intravenous immunoglobulin with aspirin, to lower the risk of coronary artery aneurysms', 'Correct. Kawasaki disease is a medium-vessel vasculitis in young children (especially of Asian descent): fever ≥5 days plus conjunctivitis, mucositis (strawberry tongue, cracked lips), rash, cervical lymph node, and hand/foot changes (later peeling). Untreated, coronary aneurysms can cause MI. IVIG given early cuts aneurysm risk; aspirin is used despite the Reye risk in children.'],
  ['Antiviral therapy for measles', 'Measles causes cough, coryza, Koplik spots and a descending rash.'],
  ['Ibuprofen alone, to treat fever', 'NSAIDs do not prevent aneurysms.']
 ], a:3,
 k:'Kawasaki disease: CRASH and burn (conjunctivitis, rash, adenopathy, strawberry tongue, hands/feet, fever ≥5 d); coronary aneurysms. Treat IVIG + aspirin early.'
},
{
 id:'cv76', s:'Cardiovascular', d:'Genetics',
 q:'A 34-year-old man from Southeast Asia passes out while resting after a night with fever from a flu-like illness. His father died suddenly in his sleep at age 40. His physical exam is normal, and echocardiogram shows a structurally normal heart. ECG during the fever shows the pattern shown. Genetic testing finds a loss-of-function mutation in a cardiac sodium channel gene.',
 ex:[{t:'record',title:'ECG description',sections:[{h:'Findings',rows:[['Rhythm','Sinus, 88/min'],['Leads V1–V2','Coved ST elevation ≥2 mm with downsloping ST into an inverted T wave'],['Pattern','Pseudo–right bundle branch block'],['QTc','420 ms']]}]}],
 ask:'Which condition is most likely, and what is the most effective prevention of sudden death?',
 c:[
  ['Wolff-Parkinson-White syndrome; ablation of an accessory pathway', 'WPW shows a short PR and delta wave.'],
  ['Brugada syndrome; an implantable cardioverter-defibrillator', 'Correct. Brugada syndrome is usually autosomal dominant (SCN5A loss of function), more common in Asian men. ECG shows coved ST elevation in V1–V3 with pseudo-RBBB; fever and sodium channel blockers unmask it. Risk is ventricular fibrillation and sudden death, often at night. Prevention: ICD; treat fever; avoid sodium channel blockers.'],
  ['Arrhythmogenic right ventricular cardiomyopathy; heart transplant', 'ARVC shows epsilon waves and right ventricular fibrofatty change.'],
  ['Hypertrophic cardiomyopathy; septal reduction', 'The echocardiogram is normal.'],
  ['Acute pericarditis; NSAIDs', 'Pericarditis gives diffuse ST elevation with PR depression.'],
  ['Long QT syndrome; a beta-blocker', 'The QTc is normal.']
 ], a:1,
 k:'Brugada syndrome: SCN5A loss of function, AD, Asian men; coved ST elevation V1–V3 (pseudo-RBBB), unmasked by fever and sodium channel blockers; VF/sudden death. ICD.'
},
{
 id:'cv77', s:'Cardiovascular', d:'Pathology',
 q:'A 26-year-old woman from Japan has had fatigue, night sweats and joint aches for months, and now has aching in her left arm when she uses it, such as when brushing her hair. Her left radial pulse is weak, and blood pressure is 140/80 mm Hg in the right arm and 96/60 mm Hg in the left. A bruit is heard over the left subclavian artery. Angiography shows long, smooth narrowing of the left subclavian artery and thickening of the aortic arch wall.',
 labs:[['ESR','64 mm/h'],['CRP','30 mg/L'],['Hemoglobin','10.8 g/dL'],['ANA','Negative'],['ANCA','Negative']],
 ask:'Which process most likely caused her arterial narrowing?',
 c:[
  ['Immune complex necrotizing vasculitis of medium arteries', 'This is polyarteritis nodosa, which spares the aorta.'],
  ['Atherosclerotic plaque', 'Atherosclerosis is unlikely in a young woman with systemic inflammation.'],
  ['Fibromuscular dysplasia', 'FMD causes a "string of beads" pattern in renal and carotid arteries without inflammation.'],
  ['Thoracic outlet compression of the subclavian artery', 'This is positional and does not cause systemic symptoms or a high ESR.'],
  ['Giant cell arteritis of the temporal artery', 'GCA occurs after age 50.'],
  ['Granulomatous inflammation of the aorta and its major branches, causing wall thickening and stenosis', 'Correct. Takayasu arteritis is a large-vessel granulomatous vasculitis in young women (often of Asian descent) under 40. It affects the aortic arch and branches ("pulseless disease"): weak upper-extremity pulses, arm claudication, blood pressure difference between arms, bruits, and fever and weight loss. ESR is high. Treat with steroids.']
 ], a:5,
 k:'Takayasu arteritis: large-vessel granulomatous vasculitis, young Asian women <40; aortic arch and branches → weak pulses, arm claudication, BP difference, bruits; ↑ESR. Steroids.'
},
{
 id:'cv78', s:'Cardiovascular', d:'Physiology',
 q:'A 68-year-old man comes to the clinic because of 4 months of chest discomfort and exertional dyspnea. The discomfort is a dull retrosternal heaviness that appears after walking about two blocks and resolves with 5 minutes of rest; twice he has felt lightheaded at the peak of exertion. He has hypertension treated with chlorthalidone, hyperlipidemia and a 30-pack-year smoking history, and his mother died of heart failure. He has no orthopnea, paroxysmal nocturnal dyspnea or edema. Temperature is 36.8 C, pulse is 72/min and regular, respirations are 16/min, and blood pressure is 146/82 mm Hg. The apical impulse is sustained and displaced laterally. Carotid upstrokes are brisk and symmetric. There is no murmur of aortic stenosis, no ejection click and no fourth heart sound appreciated. On careful auscultation at the left second intercostal space the second heart sound is single during inspiration and separates into two audible components during expiration, the reverse of the normal pattern; the finding is reproducible and is confirmed on a simultaneous phonocardiogram and ECG recording, which shows that the first component of the pair follows the second by 40 ms at end-expiration and that the two components fuse during inspiration. The 12-lead ECG shows sinus rhythm with a QRS duration of 150 ms, broad notched monophasic R waves in leads I, aVL and V6, deep wide S waves in V1 and V2, absent septal q waves in the lateral leads, and secondary ST-T discordance. Echocardiography shows septal flash with delayed posterolateral wall activation, an ejection fraction of 48%, and a normal trileaflet aortic valve with no gradient.',
 ex:[{t:'ecg',title:'Lead V6',rhythm:'lbbb',rate:72}],
 labs:[['QRS duration','150 ms (<120)'],['S2 splitting','Audible on expiration, single on inspiration'],['Interval between S2 components (expiration)','40 ms'],['Aortic valve gradient','None'],['Left ventricular ejection fraction','48% (>=55)'],['Echocardiogram','Septal flash, delayed posterolateral activation'],['Blood pressure','146/82 mm Hg'],['Troponin I','0.02 ng/mL (<0.04)'],['B-type natriuretic peptide','186 pg/mL (<100)'],['Potassium','3.9 mEq/L (3.5-5.0)']],
 ask:'Which mechanism explains the abnormal splitting of S2?',
 c:[
  ['Mitral stenosis causing an opening snap', 'An opening snap follows S2 but is not split S2.'],
  ['A left-to-right shunt at the atrial level that fixes the split', 'ASD causes fixed splitting.'],
  ['Delayed activation of the left ventricle closes the aortic valve after the pulmonic valve; inspiration delays P2 so the sounds merge', 'Correct. In paradoxical (reversed) splitting, A2 follows P2. Causes: left bundle branch block, severe aortic stenosis, hypertrophic cardiomyopathy, right ventricular pacing. Inspiration delays P2 toward A2, so the split narrows; on expiration it widens. Normal splitting: P2 follows A2, wider on inspiration.'],
  ['Pulmonary hypertension causing a loud single S2', 'Pulmonary hypertension makes P2 loud.'],
  ['Early closure of the aortic valve from mitral regurgitation', 'This causes wide splitting with A2 early.'],
  ['Delayed activation of the right ventricle, which widens splitting during inspiration', 'This describes right bundle branch block (wide, persistent splitting).']
 ], a:2,
 k:'Paradoxical splitting (A2 after P2; split on expiration): LBBB, aortic stenosis, HCM, RV pacing. Wide splitting: RBBB, pulmonic stenosis. Fixed splitting: ASD.'
},
{
 id:'cv79', s:'Cardiovascular', d:'Biochemistry',
 q:'A 48-year-old man with heterozygous familial hypercholesterolemia had a heart attack last year. Despite maximum-dose atorvastatin and ezetimibe, his LDL is 145 mg/dL. His cardiologist adds a subcutaneous monoclonal antibody every 2 weeks. Three months later his LDL is 52 mg/dL. The drug binds a protease that normally attaches to the LDL receptor and directs it to lysosomes for destruction.',
 labs:[['LDL before antibody','145 mg/dL'],['LDL after 3 months','52 mg/dL'],['Triglycerides','140 mg/dL'],['HDL','42 mg/dL'],['ALT','30 U/L']],
 ask:'Which mechanism explains the large fall in LDL?',
 c:[
  ['Blocking intestinal cholesterol absorption via NPC1L1', 'This is ezetimibe.'],
  ['Inhibiting ATP citrate lyase', 'This is bempedoic acid.'],
  ['Inhibiting HMG-CoA reductase', 'This describes statins.'],
  ['Activating PPAR-alpha to raise lipoprotein lipase activity', 'This is fibrates, mainly lowering triglycerides.'],
  ['Blocking PCSK9 lets more LDL receptors recycle to the hepatocyte surface and clear LDL from the blood', 'Correct. PCSK9 binds the LDL receptor and targets it for lysosomal degradation. Monoclonal antibodies (alirocumab, evolocumab) or siRNA (inclisiran) block PCSK9, increasing LDL receptors and LDL clearance (about 50–60% lower LDL). Statins increase PCSK9 levels, so the combination works well. Gain-of-function PCSK9 mutations cause familial hypercholesterolemia.'],
  ['Binding bile acids in the gut', 'This describes bile acid sequestrants.']
 ], a:4,
 k:'PCSK9 inhibitors (alirocumab, evolocumab; inclisiran siRNA): ↑LDL receptor recycling → ↓LDL ~50–60%. Used in FH and high-risk patients on statins.'
},
{
 id:'cv80', s:'Cardiovascular', d:'Anatomy',
 q:'A 2-day-old boy born at 38 weeks is evaluated because of cyanosis and increasing tachypnea. The pregnancy was complicated by polyhydramnios, and prenatal ultrasound at 20 weeks was reported as showing a single outflow vessel, but the family did not return for fetal echocardiography. He has fed poorly and has had a weak cry. His mother has no history of diabetes, lupus or medication exposure. Temperature is 36.8 C, pulse is 168/min, respirations are 72/min, and blood pressure is 62/28 mm Hg with a wide pulse pressure; oxygen saturation is 84% in the right hand and 83% in the right foot, and rises only to 88% in 100% oxygen. He is tachypneic with subcostal retractions. The precordium is hyperdynamic, the second heart sound is loud and single, and there is a grade 3/6 holosystolic murmur along the left sternal border with an early systolic ejection click and a soft early diastolic murmur. The peripheral pulses are bounding in all four extremities and the palms are warm. The liver edge is 3 cm below the costal margin. Examination also shows a small jaw, low-set ears with overfolded helices, hypertelorism and a short philtrum, and he had a serum calcium of 6.8 mg/dL with tetany on day 1 requiring intravenous calcium. The absolute lymphocyte count is low. Chest radiograph shows cardiomegaly with increased pulmonary vascular markings and a right aortic arch, and no thymic shadow. Echocardiography shows a single large arterial trunk overriding a large outlet ventricular septal defect and giving rise to the coronary arteries, a main pulmonary artery and the aortic arch, with a thickened quadricuspid truncal valve that is both stenotic and regurgitant. Fluorescence in situ hybridization shows a microdeletion of chromosome 22q11.2.',
 labs:[['Oxygen saturation (room air)','84% preductal, 83% postductal'],['Oxygen saturation in 100% O2','88%'],['Calcium','6.8 mg/dL (8.8-10.8 newborn)'],['Ionized calcium','0.82 mmol/L (1.1-1.4)'],['Parathyroid hormone','8 pg/mL (15-65)'],['Absolute lymphocyte count','1,100/mm3 (2,500-10,500 newborn)'],['Chest radiograph','Cardiomegaly, right aortic arch, absent thymus'],['Echocardiogram','Single arterial trunk over outlet VSD'],['Truncal valve','Quadricuspid, stenotic and regurgitant'],['FISH','22q11.2 microdeletion']],
 ask:'Failure of which developmental process best explains the heart defect?',
 c:[
  ['Anterosuperior displacement of the infundibular septum', 'This causes tetralogy of Fallot with separate aorta and pulmonary artery.'],
  ['Failure of the ductus arteriosus to close', 'PDA causes a continuous machine-like murmur.'],
  ['Failure of the endocardial cushions in trisomy 21', 'This causes atrioventricular septal defects.'],
  ['Failure of neural crest–derived aorticopulmonary (conotruncal) septum to form', 'Correct. Persistent truncus arteriosus results from failure of the truncal ridges (neural crest) to form and spiral into the aorticopulmonary septum, leaving one vessel over a VSD. Other conotruncal defects: transposition of the great arteries (septum fails to spiral) and tetralogy of Fallot (anterosuperior septum displaced). Associated with 22q11 deletion (DiGeorge).'],
  ['Failure of the aorticopulmonary septum to spiral', 'This causes transposition of the great arteries (two separate vessels).'],
  ['Failure of the septum primum to fuse with endocardial cushions', 'This causes an ostium primum ASD.']
 ], a:3,
 k:'Conotruncal defects (neural crest): truncus arteriosus (no AP septum), transposition (septum fails to spiral), tetralogy of Fallot (anterosuperior septum displaced). Associated with 22q11 deletion.'
},
{
 id:'cv81', s:'Cardiovascular', d:'Pathology',
 q:'A 52-year-old man has had fever, weight loss, muscle aches and abdominal pain after meals for 2 months. He also has new hypertension, a foot drop on the right, and tender red nodules on his legs. He is hepatitis B surface antigen–positive. Angiography of the mesenteric and renal arteries shows multiple small aneurysms and narrowings. The lungs are normal.',
 labs:[['ESR','78 mm/h'],['Creatinine','1.8 mg/dL'],['HBsAg','Positive'],['ANCA','Negative'],['Eosinophils','2%'],['Urinalysis','Protein 1+, no red cell casts']],
 ask:'Which feature best characterizes this vasculitis?',
 c:[
  ['Transmural fibrinoid necrosis of medium-sized arteries in lesions of different ages, sparing the lungs', 'Correct. Polyarteritis nodosa is an immune complex medium-vessel vasculitis, linked to hepatitis B. It affects renal, mesenteric, nerve and skin arteries but spares lungs. Lesions of different ages, fibrinoid necrosis and "string of pearls" microaneurysms. Causes hypertension, mononeuritis multiplex, abdominal pain. ANCA-negative. Treat with steroids, cyclophosphamide and HBV antivirals.'],
  ['IgA immune complex deposition in small vessels', 'This is IgA vasculitis.'],
  ['Segmental thrombosing vasculitis in smokers', 'This is thromboangiitis obliterans (Buerger disease).'],
  ['Granulomatous inflammation of the upper and lower respiratory tract', 'This describes granulomatosis with polyangiitis.'],
  ['Eosinophil-rich granulomatous inflammation with asthma', 'This describes eosinophilic granulomatosis with polyangiitis.'],
  ['Large-vessel granulomatous inflammation in young women', 'This describes Takayasu arteritis.']
 ], a:0,
 k:'Polyarteritis nodosa: medium-vessel, immune complex, HBV; fibrinoid necrosis, lesions of different ages, microaneurysms; renal, mesenteric, nerve (mononeuritis), skin; spares lungs; ANCA negative.'
},
{
 id:'cv82', s:'Cardiovascular', d:'Physiology',
 q:'A 32-year-old woman has mild shortness of breath with exercise. Examination shows a soft systolic ejection murmur at the left upper sternal border and a widely split second heart sound that does not change with breathing. ECG shows incomplete right bundle branch block. Echocardiogram shows a defect in the middle of the atrial septum with flow from left to right and an enlarged right atrium and ventricle.',
 labs:[['Oxygen saturation','98%'],['Qp:Qs (pulmonary to systemic flow ratio)','2.1'],['Right ventricular systolic pressure','34 mm Hg']],
 ask:'Which mechanism explains why the split in S2 stays fixed?',
 c:[
  ['Blood flows across the ASD itself, producing the murmur and the split', 'The low-pressure atrial flow is silent; the murmur is across the pulmonic valve.'],
  ['Eisenmenger reversal of the shunt', 'Oxygen saturation is normal and the shunt is left to right.'],
  ['The left-to-right shunt keeps right ventricular volume high in both phases of breathing, so pulmonic valve closure stays delayed', 'Correct. In an atrial septal defect (usually ostium secundum), shunted blood adds to right heart volume. During inspiration more systemic venous blood enters the RA but the shunt falls, and during expiration the shunt rises; RV volume stays high either way, so P2 is always late. The systolic murmur is from increased flow across the pulmonic valve, not the ASD itself.'],
  ['Right ventricular outflow obstruction', 'Pulmonic stenosis widens the split but it still varies with breathing.'],
  ['Left bundle branch block delays aortic closure', 'This causes paradoxical splitting.'],
  ['Pulmonary hypertension delays pulmonic closure permanently', 'RV pressure is only mildly elevated.']
 ], a:2,
 k:'ASD: fixed, wide splitting of S2 (RV volume always high), pulmonic flow murmur, RV enlargement, incomplete RBBB. Untreated large shunts can cause pulmonary hypertension and Eisenmenger syndrome.'
},
{
 id:'cv83', s:'Cardiovascular', d:'Pathology',
 q:'A 45-year-old man has had bloody nasal discharge, sinus pain and crusting for 3 months, and now has coughing up blood and dark urine. He has a saddle-shaped deformity of his nose. Chest CT shows several cavitating nodules. Urinalysis shows red cell casts. Kidney biopsy shows a crescentic glomerulonephritis with little or no immune deposits on immunofluorescence. Lung biopsy shows necrotizing granulomas and vasculitis of small vessels.',
 labs:[['Creatinine','3.1 mg/dL'],['PR3-ANCA (c-ANCA)','Strongly positive'],['MPO-ANCA','Negative'],['Anti-GBM','Negative'],['Complement C3','Normal']],
 ask:'Which diagnosis is most likely?',
 c:[
  ['Goodpasture syndrome', 'Anti-GBM is negative, and immunofluorescence would be linear.'],
  ['Microscopic polyangiitis', 'MPA lacks granulomas and upper airway disease and is usually MPO-ANCA.'],
  ['Sarcoidosis', 'Sarcoid granulomas are noncaseating without vasculitis.'],
  ['Eosinophilic granulomatosis with polyangiitis', 'EGPA has asthma and eosinophilia.'],
  ['Granulomatosis with polyangiitis', 'Correct. GPA (Wegener) is a small-vessel necrotizing granulomatous vasculitis of the upper airway (sinusitis, saddle nose, nasal ulcers), lungs (cavitating nodules, hemoptysis) and kidneys (pauci-immune crescentic GN). PR3-ANCA (c-ANCA) is typical. Treat with steroids plus rituximab or cyclophosphamide.'],
  ['Polyarteritis nodosa', 'PAN spares the lungs and is ANCA-negative.']
 ], a:4,
 k:'GPA: necrotizing granulomas + small-vessel vasculitis of upper airway, lungs (cavitating nodules) and kidneys (pauci-immune crescentic GN); PR3-ANCA (c-ANCA); saddle nose.'
},
{
 id:'en54', s:'Endocrine', d:'Genetics',
 q:'A 19-year-old man is referred for hypertension found at a sports physical. Blood pressure is 168/104 mm Hg in both arms, and there is no radiofemoral delay. He takes no medications or supplements and does not eat licorice. His father had hypertension from his teens and died of a hemorrhagic stroke at 39; his paternal aunt had a cerebral aneurysm. Examination is otherwise normal. CT of the adrenal glands shows no mass. After 2 days of dexamethasone 0.5 mg every 6 hours, his aldosterone falls to 2 ng/dL and his blood pressure falls to 138/86 mm Hg. Genetic testing shows a fusion gene formed by unequal crossing over between two nearby genes on chromosome 8: the regulatory (promoter) region of the 11β-hydroxylase gene (CYP11B1) joined to the coding region of the aldosterone synthase gene (CYP11B2).',
 labs:[['Serum potassium','3.6 mEq/L'],['Serum bicarbonate','28 mEq/L'],['Plasma aldosterone','28 ng/dL'],['Plasma renin activity','<0.2 ng/mL/h (suppressed)'],['Urine 18-hydroxycortisol and 18-oxocortisol','Markedly elevated']],
 ask:'Why does dexamethasone correct his aldosterone excess?',
 c:[
  ['Dexamethasone shrinks an aldosterone-producing adenoma', 'Adenomas are not ACTH-dependent in this way, and imaging shows no mass.'],
  ['Dexamethasone blocks the mineralocorticoid receptor in the collecting duct', 'Dexamethasone is a glucocorticoid with almost no mineralocorticoid receptor effect; it does not block the receptor.'],
  ['Dexamethasone inhibits renin release from juxtaglomerular cells', 'Renin is already suppressed.'],
  ['The fusion gene makes 11β-hydroxylase sensitive to angiotensin II, and dexamethasone lowers angiotensin II', 'The fusion places aldosterone synthase under ACTH, not 11β-hydroxylase under angiotensin II.'],
  ['Dexamethasone restores 11β-hydroxysteroid dehydrogenase type 2 activity in the kidney', '11β-HSD2 deficiency (apparent mineralocorticoid excess) causes low aldosterone, not high.'],
  ['The chimeric gene puts aldosterone synthase under ACTH control in the zona fasciculata, so suppressing ACTH with dexamethasone turns aldosterone synthesis off', 'Correct. In glucocorticoid-remediable aldosteronism (familial hyperaldosteronism type 1, autosomal dominant), the ACTH-responsive CYP11B1 promoter drives aldosterone synthase in the fasciculata. Aldosterone (and hybrid steroids such as 18-oxocortisol) is made whenever ACTH is present, renin is suppressed, and early-onset hypertension and hemorrhagic stroke from cerebral aneurysms run in the family. Potassium is often normal. Low-dose glucocorticoids suppress ACTH and treat it; mineralocorticoid receptor antagonists also help.'],
  ['Dexamethasone blocks epithelial sodium channels like amiloride', 'That is the treatment for Liddle syndrome, in which aldosterone is low.']
 ], a:5,
 k:'Glucocorticoid-remediable aldosteronism: CYP11B1 promoter/CYP11B2 fusion → ACTH-driven aldosterone; AD early HTN, hemorrhagic stroke, low renin; suppressed by dexamethasone.'
},
{
 id:'en55', s:'Endocrine', d:'Pathology',
 q:'A 17-year-old college freshman living in a crowded residence hall is brought to the emergency department by his roommate because of 8 hours of fever, severe headache, neck stiffness, photophobia and three episodes of vomiting. He felt well until that morning. He received no meningococcal vaccination. Temperature is 40.1 C, pulse is 134/min, respirations are 30/min, and blood pressure is 88/50 mm Hg. He is drowsy and oriented only to person, with marked nuchal rigidity and positive Kernig and Brudzinski signs. Within 2 hours of arrival a widespread rash appears over the trunk, limbs and conjunctivae, beginning as pink macules and rapidly becoming violaceous petechiae that coalesce into non-blanching purpuric plaques with dusky centers over the flanks and thighs. Despite 60 mL/kg of crystalloid, his blood pressure falls to 70/40 mm Hg and he requires norepinephrine and then vasopressin at escalating doses; his extremities are cold and mottled, his capillary refill time is 6 seconds, and he becomes anuric. Lumbar puncture shows cloudy fluid with 4,800 leukocytes/mm3 with 94% neutrophils, a glucose of 18 mg/dL, a protein of 320 mg/dL, and Gram stain showing abundant intracellular and extracellular gram-negative diplococci; blood cultures grow the same organism. He receives ceftriaxone and vancomycin promptly but develops oozing from every venipuncture site, worsening acidosis and refractory shock, and dies 14 hours after admission. At autopsy both adrenal glands are grossly enlarged, soft and almost entirely replaced by dark red-black blood, and microscopy shows hemorrhagic necrosis of the cortex and medulla with fibrin thrombi in the sinusoids.',
 labs:[['Cerebrospinal fluid leukocytes','4,800/mm3, 94% neutrophils'],['Cerebrospinal fluid glucose','18 mg/dL (40-70)'],['Cerebrospinal fluid Gram stain','Gram-negative diplococci'],['Platelet count','22,000/mm3 (150,000-450,000)'],['INR','2.8 (0.9-1.1)'],['Fibrinogen','68 mg/dL (200-400)'],['D-dimer','Markedly elevated'],['Lactate','9.8 mmol/L (0.5-2.2)'],['Random cortisol during shock','4 mcg/dL (>18 expected in stress)'],['Glucose','54 mg/dL (70-100)']],
 ask:'Which mechanism best explains the adrenal hemorrhage?',
 c:[
  ['Endotoxin-driven DIC and shock causing hemorrhagic necrosis of the adrenals, with acute adrenal failure', 'Correct. Waterhouse-Friderichsen syndrome is acute bilateral adrenal hemorrhage, most often from Neisseria meningitidis sepsis (lipooligosaccharide endotoxin), with DIC and shock. Adrenal failure worsens hypotension, hyponatremia, hyperkalemia and hypoglycemia. Give antibiotics and stress-dose hydrocortisone.'],
  ['Exogenous steroid withdrawal', 'He took no steroids.'],
  ['Tuberculous infection of the adrenals', 'TB adrenalitis is chronic.'],
  ['ACTH deficiency from pituitary apoplexy', 'This would not cause hyperkalemia.'],
  ['Autoimmune destruction of the adrenal cortex', 'Autoimmune Addison disease develops over months to years.'],
  ['Adrenal metastases from lung cancer', 'Metastases do not cause sudden hemorrhage in a young man with meningitis.']
 ], a:0,
 k:'Waterhouse-Friderichsen syndrome: bilateral adrenal hemorrhage from sepsis (usually N meningitidis) with DIC and shock → acute adrenal insufficiency. Antibiotics + hydrocortisone.'
},
{
 id:'en56', s:'Endocrine', d:'Physiology',
 q:'A 41-year-old woman with type 1 diabetes of 25 years\' duration comes to the clinic with her husband. She uses an insulin pump with an aggressive correction factor and has maintained a hemoglobin A1c of 6.1% because she is determined to avoid complications. Twice in the past month her husband has found her at 3 AM confused, drenched in sweat and unable to answer questions, requiring oral glucose gel both times; she has no memory of either episode. What troubles her most is that she no longer experiences the warning symptoms she relied on for two decades: she used to feel shaky, anxious, sweaty and palpitant at glucose values around 65 mg/dL and would treat promptly, but now she feels nothing at all until she becomes confused, and on two occasions her first awareness of a low was a reading of 42 mg/dL on her meter. She takes no beta-blocker, no clonidine and no alcohol in the evenings, and she has not changed her exercise pattern. Her thyroid function, morning cortisol, celiac serology and creatinine are normal, excluding adrenal insufficiency, hypothyroidism, celiac disease and renal impairment as contributors. Her continuous glucose monitor download over the past 14 days shows 11% of time below 70 mg/dL and 4% of time below 54 mg/dL, with a mean of 118 mg/dL, and most of the low readings occur between midnight and 6 AM and last 90 to 180 minutes. Formal testing during a controlled hypoglycemic clamp shows that her plasma epinephrine response and her symptom scores do not rise until the glucose falls below 45 mg/dL, far lower than the usual threshold of about 65 to 70 mg/dL, and that her glucagon response to hypoglycemia is absent.',
 labs:[['Hemoglobin A1c','6.1% (<5.7)'],['Time below 70 mg/dL (CGM)','11% (<4 recommended)'],['Time below 54 mg/dL (CGM)','4% (<1 recommended)'],['Mean CGM glucose','118 mg/dL'],['Epinephrine response threshold','Glucose <45 mg/dL (normal 65-70)'],['Symptom threshold','Glucose <45 mg/dL'],['Glucagon response to hypoglycemia','Absent'],['Morning cortisol','19 mcg/dL (5-25)'],['TSH','1.8 microU/mL (0.4-4.0)'],['Creatinine','0.8 mg/dL (0.6-1.2)']],
 ask:'Which mechanism best explains her loss of warning symptoms?',
 c:[
  ['Adrenal insufficiency', 'This could cause hypoglycemia but is not the cause of unawareness.'],
  ['Insulin antibodies that release insulin at night', 'This is rare and does not explain loss of warning symptoms.'],
  ['Excess glucagon release at night', 'Glucagon response is impaired in long-standing type 1 diabetes.'],
  ['Peripheral neuropathy affecting sweat glands', 'She still sweats; the problem is the central threshold.'],
  ['Increased hepatic gluconeogenesis', 'This would raise glucose.'],
  ['Repeated hypoglycemia lowers the glucose threshold that triggers the sympathoadrenal (epinephrine) response', 'Correct. Hypoglycemia unawareness: recurrent hypoglycemia blunts the autonomic (adrenergic and cholinergic) response, so neuroglycopenic symptoms (confusion) appear before warning symptoms. Long-standing type 1 diabetes also loses the glucagon response. Strictly avoiding hypoglycemia for 2–3 weeks can restore awareness; beta-blockers can also mask symptoms.']
 ], a:5,
 k:'Hypoglycemia unawareness: recurrent lows lower the threshold for sympathoadrenal response; long-standing T1DM also loses glucagon response. Avoid lows to restore awareness. Beta-blockers mask adrenergic symptoms.'
},
{
 id:'en57', s:'Endocrine', d:'Histology',
 q:'In a histology teaching laboratory, a hematoxylin and eosin section of a normal human adrenal gland is examined at low and high power and compared with glands from an experimental series. The normal cortex shows three concentric zones beneath a thick collagenous capsule. The outermost zone occupies about 10% of cortical width and consists of small cells with scant lipid arranged in rounded clusters and arcades immediately beneath the capsule. The middle zone is the widest, about 75% of cortical thickness, and consists of large polyhedral cells with pale, vacuolated, foamy cytoplasm densely packed with cholesterol ester-laden lipid droplets and abundant smooth endoplasmic reticulum, arranged in long radial cords one to two cells wide separated by straight sinusoids. The innermost zone comprises smaller, more compact cells with little lipid and abundant lipofuscin arranged in an anastomosing network adjacent to the medulla, which itself contains chromaffin cells that stain brown with chromium salts. In the experimental arm, rats receive high-dose dexamethasone daily for 2 weeks; their glands show a 60% reduction in total cortical width with marked atrophy of the middle and inner zones, whose cells become small and lipid-depleted, while the outermost zone retains its normal thickness, cell size and clustered architecture. Plasma ACTH in these animals is suppressed to below 10% of control, plasma renin activity and serum potassium are unchanged, and aldosterone secretion measured by adrenal vein sampling is preserved, whereas corticosterone and adrenal androgen secretion fall markedly. A second group receiving a low-sodium diet shows selective widening of the outermost zone alone.',
 labs:[['Outer zone width (normal)','10% of cortex'],['Middle zone width (normal)','75% of cortex'],['Plasma ACTH (dexamethasone group)','<10% of control'],['Cortical width (dexamethasone group)','Reduced 60%'],['Middle and inner zones (dexamethasone)','Marked atrophy'],['Outer zone (dexamethasone)','Normal thickness'],['Aldosterone secretion (dexamethasone)','Preserved'],['Corticosterone secretion (dexamethasone)','Markedly reduced'],['Plasma renin activity (dexamethasone)','Unchanged'],['Outer zone (low-sodium diet)','Selectively widened']],
 ask:'Why is the outermost layer spared?',
 c:[
  ['It makes androgens under LH control', 'Adrenal androgens come from the reticularis under ACTH.'],
  ['It is part of the medulla and makes catecholamines', 'The medulla is in the center and is derived from neural crest.'],
  ['It makes cortisol under ACTH control', 'Cortisol is made in the fasciculata.'],
  ['It makes aldosterone mainly under control of angiotensin II and potassium, not ACTH', 'Correct. Adrenal cortex: zona glomerulosa (outer, aldosterone; regulated by renin-angiotensin and K+), zona fasciculata (middle, cortisol; ACTH), zona reticularis (inner, androgens; ACTH). Dexamethasone suppresses ACTH, so fasciculata and reticularis atrophy. This is why secondary adrenal insufficiency does not cause hyperkalemia.'],
  ['It makes cortisol independent of ACTH', 'It makes aldosterone, not cortisol.'],
  ['It lacks steroid-producing enzymes', 'It makes aldosterone using aldosterone synthase.']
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
  ['Long-term steroids suppressed CRH and ACTH, so the adrenal fasciculata atrophied; aldosterone is preserved because it depends on angiotensin II', 'Correct. Chronic glucocorticoids suppress the hypothalamic-pituitary-adrenal axis. Abrupt withdrawal causes adrenal crisis (hypotension, hypoglycemia, hyponatremia, vomiting). Because ACTH is low (secondary/tertiary insufficiency), there is no hyperpigmentation, and the renin-angiotensin system keeps aldosterone working, so potassium is normal. Treat with IV hydrocortisone; taper steroids rather than stopping them.'],
  ['Adrenal hemorrhage from sepsis', 'No sepsis or DIC is described.'],
  ['Hypothyroidism causing low blood pressure', 'Hypothyroidism does not cause this acute crisis.'],
  ['Excess aldosterone from an adrenal adenoma', 'This would cause hypertension and hypokalemia.'],
  ['Autoimmune destruction of all three zones of the adrenal cortex', 'Primary adrenal insufficiency would cause high ACTH, hyperpigmentation and hyperkalemia.']
 ], a:1,
 k:'Adrenal crisis after steroid withdrawal: HPA suppression (↓ACTH) → fasciculata atrophy; no hyperpigmentation, normal K+ (aldosterone intact). Treat IV hydrocortisone; taper steroids.'
},
{
 id:'en59', s:'Endocrine', d:'Physiology',
 q:'A 66-year-old man has been in the intensive care unit for 10 days with severe pneumonia and septic shock. He has no history of thyroid disease and is not on amiodarone or contrast agents. Routine labs show abnormal thyroid tests. He has no goiter. He recovers over the next 6 weeks, and his thyroid tests return to normal without treatment.',
 labs:[['TSH','0.9 mU/L (normal)'],['Free T4','0.9 ng/dL (low-normal)'],['Total T3','45 ng/dL (low)'],['Reverse T3','High'],['Albumin','2.4 g/dL']],
 ask:'Which mechanism best explains these thyroid test results?',
 c:[
  ['Primary hypothyroidism from autoimmune thyroiditis', 'TSH would be high.'],
  ['Thyroid hormone resistance', 'This causes high T4 and T3 with normal or high TSH.'],
  ['Illness and cytokines reduce peripheral conversion of T4 to T3 by type 1 deiodinase and increase conversion to reverse T3', 'Correct. Euthyroid sick syndrome (nonthyroidal illness): during severe illness, starvation or surgery, cytokines and cortisol reduce 5\'-deiodinase activity, lowering T3 and raising reverse T3; TSH is usually normal. In severe illness T4 may also fall. It is an adaptive response; no thyroid hormone treatment is needed.'],
  ['Low thyroid-binding globulin alone', 'Low TBG lowers total T4 and T3 but not free hormones or raise reverse T3.'],
  ['Excess iodine blocking hormone release', 'He received no iodine load.'],
  ['Central hypothyroidism from a pituitary tumor', 'Reverse T3 would not be high, and the tests normalized with recovery.']
 ], a:2,
 k:'Euthyroid sick syndrome: severe illness → ↓5\'-deiodinase → ↓T3, ↑reverse T3, normal TSH (± ↓T4 when severe). Adaptive; do not treat.'
},
{
 id:'en60', s:'Endocrine', d:'Biochemistry',
 q:'A 6-year-old boy is brought to the clinic because of rapid growth, body odor, acne and pubic hair. Over the past 18 months he has grown 13 cm and has moved from the 50th to above the 97th percentile for height, outpacing his classmates; his parents are of average height and his predicted adult height based on mid-parental target is now well below his current trajectory. He has developed oily facial skin with comedones on the forehead and nose, coarse dark pubic and axillary hair, and an adult-type body odor. His voice has deepened slightly. He has had no headaches, visual change, vomiting or seizures, and no abdominal pain, vomiting or salt craving in infancy. He had no neonatal illness and newborn screening results were reportedly normal, though his family moved and the records are unavailable. Temperature is 36.8 C, pulse is 84/min, respirations are 18/min, and blood pressure is 142/94 mm Hg, well above the 99th percentile for his age, sex and height, confirmed on three occasions. He has Tanner stage 3 pubic hair with axillary hair and acne. Critically, his phallus is enlarged to 9 cm stretched length while both testes measure only 2 mL in volume, firm and symmetric, a discordance between phallic growth and testicular size. There is no abdominal mass, no hepatomegaly and no cafe-au-lait macules. A bone age radiograph of the left hand is read as 10 years against a chronologic age of 6 years 4 months. Laboratory studies show suppressed gonadotropins with an elevated testosterone, a low-normal cortisol with elevated ACTH, hypokalemia with metabolic alkalosis, a suppressed plasma renin activity and a suppressed aldosterone, a normal 17-hydroxyprogesterone, and markedly elevated 11-deoxycortisol and 11-deoxycorticosterone.',
 labs:[['Blood pressure','142/94 mm Hg (>99th percentile)'],['Potassium','2.9 mEq/L (3.5-5.0)'],['Bicarbonate','32 mEq/L (22-28)'],['Plasma renin activity','0.2 ng/mL/h (0.5-4.0)'],['Aldosterone','2 ng/dL (4-31)'],['11-deoxycortisol','Markedly elevated'],['11-deoxycorticosterone','Markedly elevated'],['17-hydroxyprogesterone','92 ng/dL (<200)'],['Testosterone','220 ng/dL (prepubertal <20)'],['Bone age','10 years (chronologic 6 years 4 months)']],
 ask:'Deficiency of which enzyme best explains his findings?',
 c:[
  ['21-hydroxylase', '21-hydroxylase deficiency causes salt wasting or normal blood pressure with high 17-OH progesterone and low DOC.'],
  ['Aldosterone synthase', 'This causes salt wasting with high renin.'],
  ['Cholesterol side-chain cleavage enzyme', 'This blocks all steroid synthesis.'],
  ['17-alpha-hydroxylase', 'This causes hypertension but with low androgens and undervirilization in boys.'],
  ['11-beta-hydroxylase', 'Correct. 11-beta-hydroxylase deficiency blocks conversion of 11-deoxycortisol to cortisol and 11-deoxycorticosterone (DOC) to corticosterone. Low cortisol raises ACTH, causing adrenal hyperplasia and excess androgens (virilization). DOC is a mineralocorticoid, so there is hypertension, hypokalemia and low renin and aldosterone.'],
  ['3-beta-hydroxysteroid dehydrogenase', 'This causes salt wasting and ambiguous genitalia in boys.']
 ], a:4,
 k:'CAH: 21-hydroxylase (salt wasting, virilization, ↑17-OHP); 11-beta-hydroxylase (virilization + hypertension from ↑DOC, ↓renin, ↑11-deoxycortisol); 17-alpha-hydroxylase (hypertension, ↓androgens).'
},
{
 id:'en61', s:'Endocrine', d:'Pathology',
 q:'A 55-year-old man undergoes contrast-enhanced CT of the abdomen and pelvis for left flank pain, which shows a 4-mm non-obstructing lower pole renal calculus and, incidentally, a 2.5-cm round, smoothly marginated, homogeneous mass in the left adrenal gland with an unenhanced attenuation of 8 Hounsfield units and an absolute contrast washout of 72% at 15 minutes. The right adrenal gland is normal. He has no symptoms other than the flank pain: no episodic headache, palpitations, sweating or pallor, no muscle weakness or cramps, no easy bruising, no proximal weakness, no weight change, no striae and no change in facial appearance. He has mild hypertension diagnosed 6 years ago, controlled on amlodipine 5 mg alone with home readings around 128/78 mm Hg, and he has never had unprovoked hypokalemia. He has no history of malignancy, has never smoked, and has had no weight loss, night sweats or bone pain. Temperature is 36.8 C, pulse is 72/min, respirations are 14/min, and blood pressure is 130/80 mm Hg with no orthostatic change. Body mass index is 26 kg/m2. Examination shows no Cushingoid features, no supraclavicular fat pads, no abdominal striae, no hyperpigmentation and no palpable mass. Functional screening is unremarkable: a 1-mg overnight dexamethasone suppression test gives a morning cortisol of 1.1 mcg/dL, plasma free metanephrines and normetanephrines are normal, and because he is hypertensive an aldosterone-to-renin ratio is checked and is 8 with a normal potassium. He asks whether the mass needs to be removed, and a review of an abdominal ultrasound performed 4 years ago shows a lesion of the same size in the same location.',
 labs:[['Mass size','2.5 cm, unchanged over 4 years'],['Unenhanced attenuation','8 Hounsfield units (<10 = lipid-rich)'],['Absolute contrast washout','72% (>60 = benign)'],['1-mg dexamethasone suppression cortisol','1.1 mcg/dL (<1.8)'],['Plasma free metanephrines','Normal'],['Aldosterone-renin ratio','8 (<20)'],['Potassium','4.2 mEq/L (3.5-5.0)'],['DHEA-sulfate','Normal for age'],['Margins and texture','Smooth, homogeneous'],['History of malignancy','None']],
 ask:'What is the most appropriate interpretation and plan?',
 c:[
  ['It is likely an adrenocortical carcinoma and should be removed now', 'Size <4 cm and low density favor a benign adenoma.'],
  ['It is a pheochromocytoma and needs alpha-blockade before surgery', 'Metanephrines are normal.'],
  ['A biopsy should be done first', 'Biopsy is rarely needed and is avoided until pheochromocytoma is excluded.'],
  ['It is an aldosterone-producing adenoma', 'The aldosterone-to-renin ratio and potassium are normal.'],
  ['It is causing Cushing syndrome', 'Cortisol suppresses with dexamethasone.'],
  ['This is most likely a nonfunctioning benign adenoma; no surgery is needed, with consideration of follow-up', 'Correct. Adrenal incidentalomas are common. Evaluation asks two questions: is it functioning (dexamethasone suppression test for cortisol, metanephrines for pheochromocytoma, aldosterone/renin if hypertensive or hypokalemic) and could it be malignant (size >4 cm, high density, irregular, growth)? A small, lipid-rich (<10 HU), nonfunctioning mass is a benign adenoma.']
 ], a:5,
 k:'Adrenal incidentaloma: test function (dexamethasone suppression, metanephrines, aldosterone/renin if hypertensive) and assess malignancy (>4 cm, >10 HU, irregular, growth). Small lipid-rich nonfunctioning mass = benign adenoma.'
},
{
 id:'en62', s:'Endocrine', d:'Pharmacology',
 q:'A 48-year-old man had surgery for a growth hormone–secreting pituitary adenoma 6 months ago, but his IGF-1 remains elevated and he still has headaches and sweating. MRI shows residual tumor in the cavernous sinus. His physician starts a monthly injection of a drug that mimics a hypothalamic hormone that inhibits GH release. Three months later IGF-1 falls, but he develops gallstones.',
 labs:[['IGF-1 before drug','620 ng/mL (high)'],['IGF-1 after 3 months','280 ng/mL'],['Glucose','110 mg/dL'],['Oral glucose tolerance test GH','Not suppressed before drug']],
 ask:'Which drug did he receive, and why did gallstones develop?',
 c:[
  ['A somatostatin analog (octreotide); it inhibits cholecystokinin release and gallbladder contraction, causing bile stasis', 'Correct. Octreotide and lanreotide bind somatostatin receptors (SSTR2/5) to inhibit GH (and TSH, insulin, glucagon, gut hormones). Uses: acromegaly, carcinoid syndrome, VIPoma, variceal bleeding. Side effects: gallstones (↓CCK), steatorrhea, nausea, and glucose changes.'],
  ['Leuprolide; it lowers estrogen', 'GnRH agonists treat prostate cancer and are not used for acromegaly.'],
  ['Desmopressin; it causes water retention', 'Desmopressin treats central diabetes insipidus.'],
  ['Pegvisomant; it blocks hepatic bile secretion', 'Pegvisomant is a GH receptor antagonist and is not linked to gallstones in this way.'],
  ['Cabergoline; it causes bile duct obstruction', 'Cabergoline is a dopamine agonist and does not cause gallstones.'],
  ['Bromocriptine; it increases cholesterol secretion', 'This is not its mechanism.']
 ], a:0,
 k:'Octreotide/lanreotide (somatostatin analogs): ↓GH, TSH, insulin, glucagon, gut hormones. Uses: acromegaly, carcinoid, VIPoma, variceal bleeding. Adverse: gallstones (↓CCK), steatorrhea.'
},
{
 id:'en63', s:'Endocrine', d:'Physiology',
 q:'A 44-year-old woman had a total thyroidectomy for papillary thyroid cancer yesterday. Today she has numbness around her mouth and tingling in her fingers. Tapping in front of her ear causes twitching of the corner of her mouth. Inflating a blood pressure cuff above systolic pressure for 3 minutes causes her wrist and fingers to flex. ECG shows a prolonged QT interval.',
 labs:[['Total calcium','6.9 mg/dL'],['Ionized calcium','0.85 mmol/L (low)'],['Phosphate','5.6 mg/dL'],['PTH','4 pg/mL (low)'],['Magnesium','1.9 mg/dL'],['Albumin','4.0 g/dL']],
 ask:'Which mechanism best explains her symptoms?',
 c:[
  ['Hungry bone syndrome with high PTH', 'PTH is low, showing hypoparathyroidism.'],
  ['High calcium blocking nerve conduction', 'Her calcium is low.'],
  ['Thyroid storm from manipulation of the gland', 'Thyroid storm causes fever and tachycardia.'],
  ['Low extracellular calcium lowers the threshold of nerve sodium channels, making nerves fire spontaneously', 'Correct. After thyroidectomy, removal or injury of the parathyroid glands causes hypoparathyroidism: low calcium, high phosphate, low PTH. Low calcium increases neuronal excitability (less calcium screening of sodium channels), causing perioral numbness, Chvostek sign (facial twitch), Trousseau sign (carpal spasm), tetany, seizures and long QT. Treat with IV calcium.'],
  ['Injury to the recurrent laryngeal nerve', 'This causes hoarseness, not tetany.'],
  ['Low magnesium causing PTH resistance', 'Magnesium is normal.']
 ], a:3,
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
  ['Transfer her care to another physician immediately and leave', 'Abandoning the patient in an emergency is inappropriate.'],
  ['Sedate her and perform the surgery to save the fetus', 'This would be battery.']
 ], a:1,
 k:'A pregnant patient with capacity may refuse treatment, even if it endangers the fetus. Keep counseling, explore reasons, involve support, document; do not force treatment or rely on family consent.'
},
{
 id:'et60', s:'Ethics & communication', d:'Behavioral science',
 q:'A 63-year-old man with a 12-year history of essential hypertension comes for a 3-month follow-up visit. His blood pressure today is 168/98 mm Hg in both arms, confirmed on a repeat manual measurement after 5 minutes of rest with an appropriately sized cuff, and his average over the past four visits has been 164/96 mm Hg. He is prescribed lisinopril 40 mg daily, amlodipine 10 mg daily and chlorthalidone 25 mg daily, a regimen unchanged for a year. A review of the pharmacy dispensing record shows that over the past 12 months he has filled the lisinopril 7 times, the amlodipine 6 times and the chlorthalidone 4 times, giving a proportion of days covered of roughly 50%, and his last chlorthalidone fill was 4 months ago. When asked how he is doing with his pills, he says he takes them \'most days\'. He mentions in passing, without being asked, that he was laid off from a warehouse job 7 months ago, that his wife died 2 years ago and he lives alone, that his new insurance has a $60 monthly copay for one of the three medications, and that he has been eating mostly canned soup and frozen dinners. He also says he gets up three times a night to urinate, which he does not like, and that he once felt dizzy standing up. He has no chest pain, breathlessness, headaches or visual change, his creatinine and potassium are normal, and his examination shows no edema or retinal changes. His physician is considering whether to add a fourth agent today.',
 labs:[['Blood pressure today','168/98 mm Hg'],['Average over four visits','164/96 mm Hg'],['Proportion of days covered','~50%'],['Chlorthalidone last filled','4 months ago'],['Creatinine','1.0 mg/dL'],['Potassium','4.1 mEq/L'],['Copay for one agent','$60/month'],['Employment','laid off 7 months ago'],['Living situation','alone since spouse\'s death'],['Reported side effects','nocturia, one episode of dizziness']],
 ask:'What is the most appropriate next step?',
 c:[
  ['Refer him for renal artery imaging for resistant hypertension', 'Resistant hypertension can only be diagnosed after adherence is confirmed.'],
  ['Ask his family to supervise his medicines without asking him', 'This violates his autonomy and confidentiality.'],
  ['Ask open-ended, nonjudgmental questions about how he takes his medicines and what makes it hard to take them', 'Correct. Nonadherence is common and has many causes: cost, side effects, complex regimens, beliefs, depression and forgetting. Explore barriers without blame ("Many people find it hard to take medicines every day. What gets in the way for you?") before changing treatment. Then simplify regimens, choose cheaper drugs, and use reminders.'],
  ['Add a fourth antihypertensive drug', 'Adding drugs before addressing nonadherence adds cost and risk.'],
  ['Tell him he must take his medicines or he will have a stroke', 'Fear-based lectures are less effective than exploring barriers.'],
  ['Discharge him from the practice for nonadherence', 'This is inappropriate and abandons the patient.']
 ], a:2,
 k:'Nonadherence: explore barriers with open, nonjudgmental questions (cost, side effects, complexity, beliefs, depression) before escalating therapy; then simplify and address barriers.'
},
{
 id:'et61', s:'Ethics & communication', d:'Ethics',
 q:'A 24-year-old graduate student comes to a multi-physician primary care clinic on a Saturday morning asking for emergency contraception. She reports that a condom broke during intercourse 36 hours ago, that she is not using any other method, and that her last menstrual period began 13 days ago, placing her near the middle of her cycle. She has no medical problems, takes no medications, has a body mass index of 23 kg/m², is not pregnant by a urine test performed in the clinic, has no contraindication to either levonorgestrel or ulipristal, and specifically does not want an intrauterine device. She is calm but anxious about time, says she has an examination Monday, and asks the physician to prescribe something today. The physician who sees her holds a sincere and long-standing moral objection to providing emergency contraception, which he believes may prevent implantation, and has not provided it at any point in his career; the clinic has never had a policy requiring him to do so. Two other physicians are working in the clinic this morning, one of whom is between patients, and a 24-hour pharmacy two blocks away stocks levonorgestrel over the counter without a prescription for patients of any age and also fills prescriptions for ulipristal. The patient does not know that levonorgestrel is available without a prescription and has not been told anything about the time dependence of efficacy. The physician considers whether to tell her his position, what he must tell her regardless, and how quickly she needs to be connected to someone who will help.',
 labs:[['Time since intercourse','36 hours'],['Cycle day','13'],['Urine pregnancy test','negative'],['Body mass index','23 kg/m²'],['Contraindications','none'],['Patient preference','no intrauterine device'],['Other physicians on site','two, one available now'],['Nearest pharmacy','2 blocks, stocks levonorgestrel OTC'],['Patient\'s knowledge of OTC access','none'],['Physician\'s position','sincere moral objection']],
 ask:'What is the most appropriate action by the physician?',
 c:[
  ['Refuse and tell her that emergency contraception is wrong', 'Imposing personal views on a patient is unprofessional.'],
  ['Tell her that no one at the clinic can help her', 'This is false and obstructs care.'],
  ['Delay the referral until he can discuss it with an ethics committee', 'Delay could make the medicine less effective.'],
  ['Tell her respectfully that he does not provide this, and promptly refer her to a clinician or pharmacy who will, without delay or judgment', 'Correct. Physicians may decline to provide services that conflict with their beliefs (conscientious objection), but they must not obstruct care: they should inform the patient, refer promptly (time matters for emergency contraception) and treat the patient respectfully. In an emergency with no alternative, they must provide care.'],
  ['Require her to undergo a pregnancy test first and return in 1 week', 'This delays time-sensitive care.'],
  ['Provide the medicine despite his objection', 'He may object if he ensures timely access elsewhere.']
 ], a:3,
 k:'Conscientious objection: physicians may decline but must inform, refer promptly without delay or judgment, and provide care in emergencies when no alternative exists.'
},
{
 id:'et62', s:'Ethics & communication', d:'Ethics',
 q:'A 78-year-old retired schoolteacher has been cared for by the same family physician for 20 years. She was recently hospitalized for community-acquired pneumonia requiring 4 days of intravenous antibiotics and has made a full recovery, which she attributes to the physician having \'caught it early\' at an urgent visit. Two weeks after discharge she arrives at the office with a large tin of homemade cookies, hand-decorated, saying she baked them for him and for the front-desk staff and nurses who always remember her name; she asks nothing in return and is visibly pleased when the receptionist opens the tin and shares them around the office. Four months later, at her routine follow-up visit, she presents him with a small wrapped box containing a gold wristwatch with a retail value of approximately $3,500, which she says belonged to her late husband\'s collection and which she purchased new for the physician. In the same conversation she says, with evident sincerity, that she hopes that in the future he might be able to \'fit her in before the others\' when she calls, since waiting in the lobby is hard on her hips, and that she would like to be his \'first call\' if an appointment opens up. She has mild knee and hip osteoarthritis, lives on a fixed income supplemented by savings, and has decision-making capacity with no cognitive impairment on recent testing. The physician values the long relationship, does not want to embarrass or hurt her, and recognizes that other patients wait weeks for routine appointments.',
 labs:[['Relationship duration','20 years'],['Recent illness','community-acquired pneumonia, recovered'],['First gift','homemade cookies, shared with staff'],['Second gift','gold wristwatch, ~$3,500'],['Accompanying request','priority scheduling ahead of others'],['Patient\'s cognition','intact on recent testing'],['Financial situation','fixed income plus savings'],['Other patients\' wait','weeks for routine appointments'],['Physician\'s intent','preserve relationship, avoid hurt'],['Gift conditional on treatment','explicitly linked by patient']],
 ask:'What is the most appropriate way to respond to these gifts?',
 c:[
  ['Accept the cookies graciously but decline the watch, explaining kindly that it is too valuable and that she will be cared for the same way regardless', 'Correct. Small, token gifts that show gratitude (cookies, a card) can be accepted, especially when shared with staff. Expensive gifts, gifts linked to an expectation of special treatment, or gifts that may strain the patient financially should be declined politely. Care must not depend on gifts.'],
  ['Decline both gifts because physicians may not accept any gifts', 'Small gifts of gratitude are acceptable.'],
  ['End the physician-patient relationship', 'A gift offer does not justify ending care.'],
  ['Accept the watch and give her priority appointments', 'This is inappropriate and unfair to other patients.'],
  ['Accept both gifts to avoid offending her', 'The watch is expensive and comes with an expectation of special treatment.'],
  ['Accept the watch but donate it to charity without telling her', 'This is not transparent and still accepts the gift.']
 ], a:0,
 k:'Patient gifts: small tokens of gratitude are acceptable; decline expensive gifts or those tied to special treatment. Care must not depend on gifts.'
},
{
 id:'et63', s:'Ethics & communication', d:'Ethics',
 q:'A 40-year-old internist who has been divorced for 3 years practices in a small town with two other primary care physicians. For the past 2 years she has cared for a 38-year-old man with essential hypertension, seeing him roughly every 4 months for medication titration; she has also managed an episode of situational anxiety for him after his father\'s death, during which he disclosed considerable personal history, and she has his complete medical record including his medication list, laboratory results and the notes from that period. At today\'s visit, after his blood pressure is reviewed and found well controlled on lisinopril, he says that he has thought about this for a long time, that he has developed strong feelings for her, and that he would like to take her to dinner. He adds that he knows she is single, that he hopes he is not making her uncomfortable, and that he would understand if she said no. The physician finds him genuinely attractive and likeable, is herself unattached, and recognizes that she has looked forward to his visits. She considers several options: accepting the invitation, accepting on the condition that he first transfer his care to one of her partners, deferring the question until he has established with another physician, telling him she cannot and ending the therapeutic relationship, or declining the invitation while continuing to care for him. She is aware that the next nearest primary care practice is 45 minutes away and accepting new patients, and that he has expressed strong trust in her care.',
 labs:[['Duration of care','2 years'],['Visit frequency','every 4 months'],['Clinical content of relationship','hypertension, episode of anxiety'],['Information held by physician','full record, personal disclosures'],['Blood pressure today','128/78 mm Hg, controlled'],['Physician\'s marital status','divorced 3 years'],['Patient\'s statement','asks her to dinner'],['Local alternatives','two partners; next practice 45 min away'],['Practice setting','small town'],['Patient\'s expressed trust','strong']],
 ask:'What is the most appropriate response by the physician?',
 c:[
  ['Ignore the comment and change the subject', 'Clear boundaries should be stated respectfully.'],
  ['Transfer his care and begin dating him the same day', 'Ending care only to start a relationship right away is still inappropriate.'],
  ['Accept the invitation since both are single adults', 'He is a current patient.'],
  ['Report him to the medical board', 'The patient has done nothing wrong by asking.'],
  ['Continue as his physician and date him privately', 'Mixing roles is unethical.'],
  ['Decline the invitation, explaining that a romantic relationship with a current patient is not appropriate', 'Correct. Romantic or sexual relationships with current patients are unethical because of the power imbalance and risk of exploitation. If a physician wishes to pursue a relationship, the professional relationship must end first, and even then caution is required; relationships with former psychiatric patients are generally never appropriate. A chaperone and clear boundaries help.']
 ], a:5,
 k:'Romantic relationships with current patients are unethical (power imbalance). Decline clearly and kindly; maintain boundaries. Former psychiatric patients: generally never.'
},
{
 id:'et64', s:'Ethics & communication', d:'Behavioral science',
 q:'A 52-year-old woman with a newly diagnosed 1.4 cm, grade 1, estrogen and progesterone receptor-positive, HER2-negative invasive ductal carcinoma of the right breast with a clinically and radiographically negative axilla comes for her second oncology visit. Her disease is early stage and highly curable: lumpectomy with sentinel node biopsy followed by radiation and 5 years of endocrine therapy would be expected to give her a long-term disease-specific survival above 95%, and her 21-gene recurrence score suggests chemotherapy would add little. She arrives with a thick folder of printouts from a wellness website and a series of videos she has watched, which assert that intravenous high-dose vitamin C and an \'alkaline\' diet eliminate tumors by starving them of acid, that biopsies and surgery \'seed\' cancer cells and cause spread, and that oncologists are financially motivated to conceal these facts. She has highlighted passages and brought a printed schedule for an infusion center 2 hours away that charges $450 per treatment. She says she wants to try this plan for 6 months before considering surgery, and that she will reassess then. She is visibly anxious, her hands shake as she turns the pages, and partway through she says that her closest friend was diagnosed with ovarian cancer 3 years ago, received carboplatin and paclitaxel, deteriorated during treatment and died 7 months later, and that she watched this happen and cannot bear the thought of it. She has decision-making capacity, is a college graduate, and says she trusts her oncologist personally but not \'the system\'.',
 labs:[['Tumor','1.4 cm, grade 1, invasive ductal'],['Receptors','ER+/PR+/HER2−'],['Axilla','clinically and radiographically negative'],['Expected disease-specific survival with treatment','>95%'],['21-gene recurrence score','low; chemotherapy not indicated'],['Proposed alternative','IV vitamin C, alkaline diet'],['Cost of alternative','$450 per infusion'],['Patient\'s capacity','intact'],['Key prior experience','friend died after chemotherapy'],['Stated plan','defer surgery 6 months']],
 ask:'What is the most appropriate response?',
 c:[
  ['Ask her family to convince her without her knowledge', 'Violates confidentiality and autonomy.'],
  ['Thank her for sharing, explore what she read and her fears with empathy, then explain the evidence clearly and correct misinformation respectfully, and keep the door open while supporting her decision-making', 'Correct. Responding to health misinformation: stay curious and nonjudgmental (ask what she read and why it appeals to her), acknowledge emotions (her friend\'s death), give clear evidence in plain language with absolute numbers (high cure rate with standard therapy), explain risks of delay, and address safe complementary approaches. A capable patient may decide, but should be fully informed. Ridicule or dismissal damages trust and pushes patients away.'],
  ['Tell her the website is nonsense and she must have surgery', 'Dismissive responses reduce trust.'],
  ['Refuse to see her again unless she accepts surgery', 'Abandonment is inappropriate.'],
  ['Agree to her plan to preserve the relationship', 'Fails to inform her of the risks.'],
  ['Refer her to a psychiatrist because her belief is irrational', 'Anxiety and misinformation are not a psychiatric emergency.']
 ], a:1,
 k:'Health misinformation: explore and empathize, correct respectfully with clear evidence and risks, support informed choice, avoid ridicule.'
},
{
 id:'et65', s:'Ethics & communication', d:'Ethics',
 q:'A family physician is confronted with two requests from relatives within a few months. First, her 16-year-old daughter develops a sore throat and fever to 38.6°C over 2 days, with no cough and tender anterior cervical nodes, and the physician suspects group A streptococcal pharyngitis. She considers writing an amoxicillin prescription at home that evening without performing a rapid antigen test or throat culture, examining her only cursorily in the kitchen, and making no written record; her daughter\'s pediatrician, with whom the girl has an established relationship, offers same-day sick visits and is open the following morning, and a retail clinic 5 minutes away performs rapid testing until 8 PM. Second, 2 months later, the physician\'s 44-year-old brother telephones to ask her to call in a prescription for oxycodone for chronic low back pain that he says has flared; he has been prescribed opioids intermittently by a pain clinic over the past 3 years, says he has run out early this month, and tells her his own physician\'s next available appointment is in 3 weeks and that the clinic \'treats him like an addict\'. He asks her to \'just send 30 tablets\' to a pharmacy near him and says he will sort it out with his own doctor later. She has no access to his records, has not examined him, is not registered with his state\'s prescription monitoring program, and knows that he has previously asked a cousin who is a dentist for a similar favor. Neither situation is an emergency and both relatives have access to their own clinicians.',
 labs:[['Relative 1','16-year-old daughter, possible strep pharyngitis'],['Testing proposed','none before treatment'],['Daughter\'s own clinician','pediatrician, same-day visits available'],['Alternative access','retail clinic with rapid testing, 5 minutes away'],['Relative 2','44-year-old brother, chronic back pain'],['Requested medication','oxycodone, 30 tablets'],['Prescriber access to records','none'],['Examination','none performed'],['Prescription monitoring program','physician not registered in his state'],['Emergency','neither situation']],
 ask:'Which approach is most appropriate?',
 c:[
  ['Treat the daughter for strep and refer the brother', 'Her pediatrician can see her today, so there is no need to prescribe for her at home without testing.'],
  ['Treat both because she knows them best', 'Familiarity can impair objectivity.'],
  ['Refuse to discuss any health issues with family members', 'General advice is fine; formal treatment is the concern.'],
  ['Prescribe the opioid but not the antibiotic', 'Controlled substances for family members should especially be avoided.'],
  ['Arrange for both relatives to be seen by their own clinicians; treating family is acceptable only for minor problems or emergencies, and not for controlled substances or long-term conditions', 'Correct. Physicians should generally not treat themselves or close family members because objectivity, confidentiality and complete exams may suffer. Exceptions: emergencies or isolated minor short-term problems when no one else is available. Prescribing controlled substances and managing chronic conditions for family members should be avoided.'],
  ['Prescribe both but document carefully', 'Documentation does not fix the conflict.']
 ], a:4,
 k:'Treating family/self: generally avoid; acceptable only in emergencies or minor short-term problems without alternatives. Never prescribe controlled substances or manage chronic illness for family.'
},
{
 id:'et66', s:'Ethics & communication', d:'Ethics',
 q:'A second-year emergency medicine resident, at 3 AM after a difficult shift, publishes a post to her personal social media account, which is set to public and lists her full name, her specialty and her hospital in the profile biography. The post reads in part: \'Crazy night in the ER. 34-year-old guy comes in after laying his bike down on Route 9 at 2 in the morning, drunk out of his mind, with a full-sleeve tattoo of a phoenix and his kid\'s birthdate on his neck. Four of us held him down. He kept asking if his bike was okay. Somehow walked out with a broken wrist.\' Attached to the post is a photograph taken in the trauma bay showing the stretcher, an array of equipment, and a bedside monitor on which the first name and the first three letters of a surname are legible, along with an age and a medical record number in small print. She did not state the patient\'s full name. The post receives 60 likes and several comments, one from a user asking whether the patient was \'the guy from the bike shop\'. A fellow resident sees the post the next morning and recognizes the patient he helped care for. The crash on that road at that hour was reported in the local newspaper. The hospital has a written social media policy requiring removal and reporting of posts containing protected health information to the privacy office, and the resident, when approached, says she believes it is fine because she never used his name and the photo \'doesn\'t really show anything\'.',
 labs:[['Account privacy','public; name, specialty, hospital listed'],['Details posted','age, location, time, distinctive tattoo'],['Photograph','monitor showing partial name, age, MRN'],['Full name posted','no'],['Public corroboration','crash reported in local newspaper'],['Recognition','colleague and a commenter identified patient'],['Patient authorization','none'],['Institutional policy','removal and reporting required'],['Resident\'s position','believes no violation occurred'],['Engagement','60 likes, public comments']],
 ask:'What is the most appropriate action?',
 c:[
  ['The post is acceptable if her account is set to private', 'Privacy settings do not make sharing PHI acceptable.'],
  ['The post should be removed because the details can identify the patient; the resident should report it to the privacy office as required by policy', 'Correct. Protected health information includes any detail that can identify a patient (date, location, age, unique features, images), not just names. Posting it publicly violates confidentiality and HIPAA. The post should be removed promptly and handled through institutional processes. Professional online behavior is expected even on personal accounts.'],
  ['The patient should be asked to approve the post after the fact', 'Consent after the fact does not undo the breach, and the post serves no clinical purpose.'],
  ['The resident should be reported to the police', 'This is a professional and privacy matter.'],
  ['The post is fine because the full name was not used', 'Identifiable details still breach confidentiality.'],
  ['The colleague should post a comment publicly criticizing her', 'Public shaming is not appropriate; use proper channels.']
 ], a:1,
 k:'Social media: identifiable details (date, place, age, features, images) = PHI even without name. Remove, report per policy. Maintain professionalism on personal accounts.'
},
{
 id:'et67', s:'Ethics & communication', d:'Ethics',
 q:'A 63-year-old man with diabetes is admitted with a necrotizing foot infection and ascending cellulitis; surgeons recommend a below-knee amputation, without which he is likely to die of sepsis. He refuses, saying flatly, "I would rather be dead than be a cripple; nothing matters anymore." He has lost 9 kg, sleeps 3 hours a night, says he has felt worthless since his wife died 5 months ago, and tells the team he would not mind if he did not wake up. He can repeat back what the surgeons told him about the risk of death, but he says he does not care what happens either way and has stopped eating.',
 ask:'Which is the most appropriate next step?',
 c:[
  ['Ask his adult son to consent in his place immediately', 'Surrogate consent follows a determination that he lacks capacity, which has not yet been made.'],
  ['Proceed to amputation now under the emergency exception', 'Emergency treatment of an incapacitated patient applies when there is no time for assessment or a surrogate, which is not the case here.'],
  ['Obtain an urgent psychiatric evaluation for depression and capacity, treat the depression, and reassess his decision while continuing supportive care', 'Repeating information back is only one element of capacity. Severe depression with hopelessness and passive suicidal thinking can distort appreciation and valuing of a decision. The appropriate step is urgent psychiatric assessment and treatment, with reassessment of the refusal, rather than accepting or overriding it outright.'],
  ['Accept his refusal as autonomous because he can restate the risks', 'Factual recall does not establish appreciation when depression is impairing how he weighs outcomes.'],
  ['Seek a court order for guardianship before any psychiatric assessment', 'Guardianship is slow and premature before capacity has been assessed and treatable depression addressed.'],
  ['Discharge him home with antibiotics as he wishes', 'Discharge with a life-threatening infection abandons him while his decisional capacity is in question.']
 ], a:2,
 k:'Severe depression can undermine appreciation and thus capacity: when refusal of life-saving surgery is colored by hopelessness, assess and treat the depression and reassess the decision.'
},
{
 id:'et68', s:'Ethics & communication', d:'Behavioral science',
 q:'A 72-year-old man comes for a visit 2 months after his wife of 45 years died. He has been sad, cries when he thinks about her, and sometimes thinks he hears her voice calling him. He sleeps less and eats a bit less, but he still sees his grandchildren and has started volunteering. He feels guilty that he did not notice her symptoms sooner but does not feel worthless. He has no thoughts of harming himself.',
 ask:'Which statement best describes his condition?',
 c:[
  ['He has adjustment disorder', 'Bereavement is not usually labeled adjustment disorder when it is a typical reaction.'],
  ['He has major depressive disorder and needs an antidepressant', 'He lacks worthlessness, pervasive anhedonia or suicidal thoughts.'],
  ['He has a psychotic disorder because he hears her voice', 'Brief experiences of the deceased are common in normal grief.'],
  ['He needs hospitalization for safety', 'He has no suicidal thoughts.'],
  ['This is normal grief, and supportive care with follow-up is appropriate', 'Correct. Normal grief can include sadness, crying, sleep and appetite changes, guilt about the death, and brief illusions or hearing the deceased\'s voice. It comes in waves tied to reminders and improves over time while functioning continues. Prolonged grief disorder: intense yearning for at least 12 months with impairment. Major depression: pervasive worthlessness, suicidality, psychomotor slowing.'],
  ['He has prolonged grief disorder', 'This requires at least 12 months.']
 ], a:4,
 k:'Normal grief: waves of sadness, guilt about the death, brief illusions of the deceased, preserved functioning, improves over time. Prolonged grief: ≥12 months, impairing. MDD: worthlessness, suicidality, global anhedonia.'
},
{
 id:'gi65', s:'Gastrointestinal', d:'Physiology',
 q:'Researchers record pressure along the stomach and small intestine of healthy volunteers using a manometry catheter. During fasting, a band of strong contractions starts in the stomach and moves down to the ileum about every 90–120 minutes, sweeping undigested material and bacteria forward. Plasma levels of a hormone released by duodenal M cells peak just before each wave. Eating a meal abolishes the pattern. Erythromycin given intravenously triggers an identical wave.',
 ex:[{t:'line',title:'Fasting duodenal motor activity and hormone level',x:{label:'Time (minutes)',min:0,max:240,step:30},y:{label:'Relative level',min:0,max:100,step:20},series:[{name:'Contraction intensity',pts:[[0,10],[60,20],[90,90],[100,10],[150,15],[190,25],[205,95],[215,10],[240,10]]},{name:'Hormone level',dash:true,pts:[[0,20],[60,40],[85,85],[100,25],[150,30],[195,80],[215,25],[240,20]]}]}],
 ask:'Which hormone triggers this pattern, and why does erythromycin reproduce it?',
 c:[
  ['Motilin; erythromycin is an agonist at motilin receptors', 'Correct. The migrating motor complex (MMC) is a fasting pattern that clears the gut ("housekeeper"); it is triggered by motilin from duodenal M cells and stopped by feeding. Erythromycin and azithromycin stimulate motilin receptors and are used for gastroparesis. Loss of the MMC contributes to small intestinal bacterial overgrowth.'],
  ['Somatostatin; erythromycin inhibits somatostatin', 'Somatostatin inhibits motility.'],
  ['Secretin; erythromycin mimics secretin', 'Secretin stimulates pancreatic bicarbonate.'],
  ['Gastrin; erythromycin increases acid secretion', 'Gastrin stimulates acid; it does not drive the MMC.'],
  ['Cholecystokinin; erythromycin stimulates CCK release', 'CCK is released after meals and slows gastric emptying.'],
  ['Ghrelin; erythromycin blocks ghrelin receptors', 'Ghrelin stimulates hunger and is not the MMC trigger.']
 ], a:0,
 k:'Migrating motor complex: fasting, every 90–120 min, driven by motilin (duodenal M cells); feeding stops it. Erythromycin is a motilin agonist (gastroparesis). Loss → SIBO.'
},
{
 id:'gi66', s:'Gastrointestinal', d:'Physiology',
 q:'A 48-year-old woman comes to the clinic because of 1 year of intermittent chest pain and difficulty swallowing both solids and liquids. The pain is squeezing, lasts several minutes, sometimes wakes her at night and is often triggered by drinking cold water. Food occasionally feels stuck behind her sternum. She has no weight loss or heartburn. A cardiac stress test and coronary angiography are normal. Upper endoscopy is normal, with normal esophageal biopsies. A barium swallow shows a "corkscrew" esophagus during one episode. High-resolution esophageal manometry is performed, with 10 wet swallows.',
 ex:[{t:'table',title:'Esophageal manometry (10 swallows)',head:['Measure','Patient','Normal'],rows:[['Lower esophageal sphincter resting pressure','22 mm Hg','10–35 mm Hg'],['LES relaxation (integrated relaxation pressure)','10 mm Hg','<15 mm Hg'],['Premature (simultaneous) contractions','4 of 10 swallows','None'],['Distal contraction amplitude','Normal','—'],['Peristalsis in other swallows','Normal','Normal']]}],
 ask:'Which mechanism best explains her symptoms?',
 c:[
  ['An outpouching through the inferior pharyngeal constrictor', 'Zenker diverticulum causes regurgitation and halitosis, not chest pain with spasms.'],
  ['Loss of inhibitory neurons in the LES so it fails to relax, with absent peristalsis', 'That is achalasia; her LES relaxes normally and peristalsis is present in most swallows.'],
  ['Impaired inhibitory (nitric oxide) neurons in the esophageal myenteric plexus, so the smooth muscle contracts simultaneously instead of in a sequential wave, while the LES still relaxes normally', 'Correct. Normal peristalsis depends on a gradient of inhibitory nitrergic input that delays contraction progressively down the esophagus. In distal esophageal spasm, this latency is lost and premature, simultaneous contractions occur, causing intermittent dysphagia to solids and liquids and chest pain that mimics angina, often triggered by cold liquids. LES relaxation is normal, which distinguishes it from achalasia. Treatment includes smooth muscle relaxants (calcium channel blockers, nitrates) and treating reflux.'],
  ['A web of mucosa in the upper esophagus from iron deficiency', 'Plummer-Vinson webs cause dysphagia to solids and are seen on endoscopy.'],
  ['Eosinophilic inflammation narrowing the esophagus', 'Biopsies are normal.'],
  ['Coronary artery spasm triggered by cold', 'Her coronaries are normal, and manometry shows esophageal spasm.'],
  ['Atrophy and fibrosis of esophageal smooth muscle with a weak LES', 'Systemic sclerosis causes weak contractions and reflux, not simultaneous spasms.']
 ], a:2,
 k:'Distal esophageal spasm: loss of NO-mediated latency → premature simultaneous contractions; intermittent dysphagia + chest pain, corkscrew esophagus, normal LES relaxation (vs achalasia).'
},
{
 id:'gi67', s:'Gastrointestinal', d:'Anatomy',
 q:'A 2-week-old girl who had been feeding well and gaining weight suddenly begins vomiting at 3 AM. The vomitus is forceful and uniformly bright green, and she has vomited five times in 4 hours, taking nothing by mouth since. Her mother reports that she had been entirely well, passing normal yellow seedy stools, with no previous vomiting, no fever and no ill contacts; she was born at term by normal delivery after an uncomplicated pregnancy with a normal prenatal ultrasound, and had passed meconium within 12 hours of birth. On arrival she is irritable and inconsolable, drawing up her legs, with a heart rate of 184/min, a capillary refill of 3 seconds and dry mucous membranes; her abdomen is mildly distended and diffusely tender with guarding but no visible peristalsis, no palpable olive and no palpable mass, and there is no inguinal hernia and no abdominal wall erythema. The anus is patent and rectal examination yields a small amount of normal stool with no blood, although a repeat examination an hour later shows a trace of blood. An abdominal radiograph shows a paucity of distal bowel gas with a mildly distended stomach and proximal duodenum. An urgent upper gastrointestinal contrast study shows the duodenojejunal flexure positioned to the right of the midline and below the level of the duodenal bulb, with a spiral, corkscrew configuration of the distal duodenum and proximal jejunum and delayed passage of contrast. At emergency laparotomy the cecum is found in the right upper quadrant adjacent to the gallbladder, with dense fibrous peritoneal bands running from it across the second part of the duodenum to the right lateral abdominal wall, and the small bowel mesentery has a narrow pedicle around which the midgut is twisted 540 degrees; the bowel is congested but viable after detorsion.',
 labs:[['Vomitus','bilious, five episodes'],['Heart rate','184/min'],['Capillary refill','3 seconds'],['Rectal examination','trace blood on repeat'],['Abdominal radiograph','paucity of distal gas'],['Upper GI series','duodenojejunal flexure right of midline, low'],['Duodenal configuration','corkscrew'],['Operative cecal position','right upper quadrant'],['Peritoneal bands','crossing the duodenum'],['Midgut','twisted 540 degrees, viable after detorsion']],
 ask:'Failure of which developmental process explains these findings?',
 c:[
  ['Hypertrophy of the pyloric muscle', 'Pyloric stenosis causes nonbilious projectile vomiting.'],
  ['Failure of recanalization of the duodenum', 'Duodenal atresia causes a "double bubble" in the first days of life.'],
  ['Failure of neural crest migration into the colon', 'Hirschsprung disease causes failure to pass meconium.'],
  ['Persistence of the vitelline duct', 'Meckel diverticulum causes painless bleeding.'],
  ['Failure of the lateral body wall folds to close', 'This causes gastroschisis.'],
  ['Incomplete 270-degree counterclockwise rotation of the midgut around the superior mesenteric artery', 'Correct. Malrotation results from failure of normal midgut rotation during return to the abdomen (weeks 10–12). The cecum ends up high, with Ladd bands across the duodenum (obstruction), and a narrow mesentery that can twist (midgut volvulus), causing bilious vomiting and bowel ischemia. It is a surgical emergency (Ladd procedure).']
 ], a:5,
 k:'Malrotation: incomplete 270° counterclockwise midgut rotation around SMA → high cecum, Ladd bands, narrow mesentery → midgut volvulus; bilious vomiting in infant = emergency.'
},
{
 id:'gi68', s:'Gastrointestinal', d:'Pathology',
 q:'A 76-year-old man with aortic stenosis has had several episodes of painless dark red blood in his stool over 6 months, and iron deficiency anemia. Upper endoscopy is normal. Colonoscopy shows several small, flat, bright red lesions with branching vessels in the cecum and ascending colon. He has had no weight loss. Blood tests show a reduced level of the largest multimers of a blood protein.',
 labs:[['Hemoglobin','8.8 g/dL'],['MCV','74 fL'],['Ferritin','9 ng/mL'],['Platelets','260,000/μL'],['von Willebrand factor high-molecular-weight multimers','Reduced']],
 ask:'Which statement best explains his bleeding?',
 c:[
  ['Internal hemorrhoids', 'Hemorrhoids cause bright red blood on toilet paper.'],
  ['Ischemic colitis at the splenic flexure', 'Ischemic colitis causes pain and occurs at watershed areas.'],
  ['Ulcerative colitis', 'This begins in the rectum with diarrhea.'],
  ['Dilated, thin-walled submucosal vessels in the right colon bleed, made worse by loss of large vWF multimers from shear stress across the stenotic aortic valve', 'Correct. Angiodysplasia (vascular ectasia) occurs in older adults, mostly in the cecum and ascending colon (high wall tension). It causes painless, intermittent bleeding and iron deficiency. Heyde syndrome links it with aortic stenosis: shear stress breaks down large vWF multimers (acquired von Willebrand disease). Valve replacement can stop the bleeding.'],
  ['A bleeding colon cancer', 'No mass was seen.'],
  ['Inflammation of colonic diverticula', 'Diverticular bleeding is painless but usually a single larger bleed; diverticula are seen in the sigmoid.']
 ], a:3,
 k:'Angiodysplasia: cecum/right colon, older adults, painless intermittent bleeding, iron deficiency. Heyde syndrome: aortic stenosis + angiodysplasia (acquired vWD from shear stress).'
},
{
 id:'gi69', s:'Gastrointestinal', d:'Biochemistry',
 q:'A 3-day-old boy has deep jaundice that keeps rising despite phototherapy. His parents are first cousins. He has no hemolysis. His stool is normally colored and urine is pale. By day 10 he develops lethargy and abnormal muscle tone, and an MRI shows signal changes in the basal ganglia. Liver biopsy shows normal structure. Phenobarbital does not lower his bilirubin.',
 labs:[['Total bilirubin','26 mg/dL'],['Direct bilirubin','0.3 mg/dL'],['Hemoglobin','16 g/dL'],['Reticulocytes','1.5%'],['Coombs test','Negative'],['UGT1A1 activity','Absent']],
 ask:'Which defect best explains his findings?',
 c:[
  ['Red cell destruction from ABO incompatibility', 'Coombs test is negative and there is no hemolysis.'],
  ['Absent UDP-glucuronosyltransferase activity, so unconjugated bilirubin cannot be conjugated and builds up in the brain', 'Correct. Crigler-Najjar type 1 (autosomal recessive, absent UGT1A1) causes severe unconjugated hyperbilirubinemia and kernicterus (basal ganglia). Phenobarbital does not help (no enzyme to induce). Treat with phototherapy and plasmapheresis; liver transplant is curative. Type 2 has some enzyme activity and responds to phenobarbital.'],
  ['Obstruction of bile ducts', 'Biliary atresia causes conjugated bilirubin, pale stools and dark urine.'],
  ['Defective hepatic uptake and storage of conjugated bilirubin', 'Rotor syndrome causes mild conjugated hyperbilirubinemia.'],
  ['Defective excretion of conjugated bilirubin into bile', 'Dubin-Johnson syndrome causes conjugated hyperbilirubinemia.'],
  ['Mildly reduced UGT1A1 activity worsened by stress', 'This describes Gilbert syndrome, which is mild.']
 ], a:1,
 k:'Crigler-Najjar type 1: absent UGT1A1 → severe unconjugated hyperbilirubinemia, kernicterus; no response to phenobarbital; liver transplant. Type 2: partial, responds to phenobarbital. Gilbert: mild ↓UGT.'
},
{
 id:'gi70', s:'Gastrointestinal', d:'Physiology',
 q:'A 52-year-old woman with type 1 diabetes for 30 years has nausea, early fullness, bloating and vomiting of food eaten many hours earlier. Her glucose control has become erratic, with unexpected lows after meals. She also has numbness in her feet and dizziness when standing. Upper endoscopy shows retained food but no obstruction. A gastric emptying scan shows 60% of a meal remaining at 4 hours (normal <10%).',
 labs:[['Hemoglobin A1c','9.1%'],['TSH','1.8 mU/L'],['Calcium','9.4 mg/dL']],
 ask:'Which mechanism best explains her delayed gastric emptying?',
 c:[
  ['Hypothyroidism', 'TSH is normal.'],
  ['Mechanical obstruction of the pylorus by a peptic ulcer scar', 'Endoscopy showed no obstruction.'],
  ['Excess motilin release', 'Motilin speeds emptying.'],
  ['Hypercalcemia', 'Calcium is normal.'],
  ['High gastrin levels slowing emptying', 'Gastrin mainly stimulates acid.'],
  ['Damage to vagal and enteric neurons and interstitial cells of Cajal from long-standing hyperglycemia', 'Correct. Diabetic gastroparesis is an autonomic neuropathy: vagal and enteric nerve damage and loss of interstitial cells of Cajal (pacemaker cells) slow gastric emptying. Food arrives in the intestine unpredictably, causing post-meal hypoglycemia with insulin. Treat with small low-fat meals, glucose control, metoclopramide (D2 antagonist) or erythromycin (motilin agonist).']
 ], a:5,
 k:'Diabetic gastroparesis: autonomic neuropathy (vagus, enteric neurons, ICC loss) → delayed emptying, early satiety, erratic glucose. Treat small meals, metoclopramide, erythromycin.'
},
{
 id:'gi71', s:'Gastrointestinal', d:'Pathology',
 q:'A 74-year-old woman has sudden crampy left-sided abdominal pain followed within 24 hours by bloody diarrhea. She had an episode of low blood pressure from dehydration 2 days ago. She has atrial fibrillation and vascular disease. Her abdomen is mildly tender on the left, without peritoneal signs. CT shows thickening of the colon wall at the splenic flexure. Colonoscopy shows patchy pale and hemorrhagic mucosa from the splenic flexure to the sigmoid, with sparing of the rectum.',
 labs:[['White cells','12,800/μL'],['Lactate','1.6 mmol/L'],['Hemoglobin','12.1 g/dL'],['Stool culture','Negative']],
 ask:'Why are these sites most affected?',
 c:[
  ['They are supplied only by the celiac trunk', 'The celiac trunk supplies the foregut.'],
  ['They have the highest wall tension', 'High wall tension is a feature of the cecum.'],
  ['They are watershed areas at the ends of the arterial territories of the superior and inferior mesenteric arteries, which are most vulnerable to low flow', 'Correct. Ischemic colitis (colonic ischemia) usually results from low flow (hypotension, dehydration, atherosclerosis) and affects watershed areas: splenic flexure (SMA–IMA, Griffiths point) and rectosigmoid junction (IMA–hypogastric, Sudeck point). The rectum is usually spared because of its dual blood supply. Most cases resolve with supportive care.'],
  ['They drain into the portal vein first', 'Venous drainage is not the explanation.'],
  ['They are where diverticula are found', 'Diverticula are not the cause here.'],
  ['They have the most lymphoid tissue', 'Lymphoid tissue is not the reason.']
 ], a:2,
 k:'Ischemic colitis: low-flow ischemia of watershed areas (splenic flexure, rectosigmoid); pain then bloody diarrhea in older adults; rectum spared (dual supply). Usually supportive care.'
},
{
 id:'gi72', s:'Gastrointestinal', d:'Microbiology',
 q:'A 35-year-old previously healthy man presents with 18 hours of illness that began abruptly with crampy periumbilical pain followed by profuse watery diarrhea, now 12 stools in 24 hours, accompanied by nausea, two episodes of vomiting and a temperature of 37.9°C. The stools are watery and non-bloody with no mucus and no tenesmus. His symptoms began approximately 18 hours after a seafood dinner at a coastal restaurant in August at which he ate a dozen raw oysters on the half shell and a shrimp cocktail; three of the seven people at his table, all of whom ate the raw oysters, developed similar symptoms within a few hours of one another, while those who ate only cooked dishes remained well. He has no chronic liver disease, no hemochromatosis or other iron overload state, no diabetes, no immunosuppression and takes no acid-suppressing medication. On examination he is uncomfortable but alert, with a heart rate of 98/min, blood pressure 118/74 mm Hg and dry mucous membranes; the abdomen is soft with hyperactive bowel sounds and mild diffuse tenderness without peritonism, and importantly there is no rash, no cellulitis and no hemorrhagic bullae anywhere on the skin, and no wound. Stool studies show scattered fecal leukocytes and a negative occult blood test, with negative immunoassays for Shiga toxin and Clostridioides difficile toxin. Stool culture plated on thiosulfate-citrate-bile salts-sucrose agar grows green, sucrose-non-fermenting colonies of a curved, comma-shaped, oxidase-positive gram-negative rod that is halophilic, growing only in media containing 2% to 8% sodium chloride and not in salt-free peptone water, and that is Kanagawa-positive on Wagatsuma agar. He is managed with oral rehydration alone and his symptoms resolve completely within 3 days without antibiotics.',
 labs:[['Incubation period','~18 hours'],['Temperature','37.9°C'],['Stool frequency','12 watery stools/24 h'],['Fecal occult blood','negative'],['Fecal leukocytes','scattered'],['TCBS agar','green, sucrose-non-fermenting colonies'],['Organism','curved oxidase-positive gram-negative rod'],['Salt requirement','grows in 2-8% NaCl only'],['Kanagawa phenomenon','positive'],['Skin findings','no rash or bullae']],
 ask:'Which organism is most likely?',
 c:[
  ['Vibrio parahaemolyticus', 'Correct. Vibrio parahaemolyticus is a halophilic (salt-requiring) curved gram-negative rod in warm seawater; raw or undercooked shellfish cause self-limited watery diarrhea. Vibrio vulnificus, also from oysters and seawater, causes severe sepsis and bullous skin lesions in people with liver disease (iron overload). Vibrio cholerae causes rice-water stool without fever.'],
  ['Vibrio vulnificus', 'V vulnificus causes septicemia and wound infection, especially in liver disease.'],
  ['Norovirus', 'Norovirus is also linked to shellfish but is a virus and would not grow in culture.'],
  ['Campylobacter jejuni', 'Campylobacter comes from poultry and grows at 42°C.'],
  ['Vibrio cholerae', 'Cholera does not require salt and causes profuse rice-water diarrhea.'],
  ['Salmonella Typhi', 'Typhoid causes prolonged fever and rose spots.']
 ], a:0,
 k:'Vibrio parahaemolyticus: halophilic, raw shellfish, self-limited watery diarrhea. V vulnificus: oysters/seawater wounds → sepsis and bullae in liver disease. V cholerae: rice-water stools.'
},
{
 id:'gi73', s:'Gastrointestinal', d:'Histology',
 q:'A 61-year-old woman with no family history of colorectal cancer and no symptoms undergoes her first screening colonoscopy, having deferred it for a decade. The preparation is excellent and the withdrawal time is 11 minutes. In the ascending colon, 12 cm proximal to the ileocecal valve, the endoscopist notes a subtle 1.5 cm flat, slightly elevated lesion that is almost the same color as the surrounding mucosa and is initially apparent only because of an adherent cap of yellowish mucus overlying it and a rim of debris; its borders are indistinct, and after washing, narrow-band imaging shows dilated, open, round pit openings and a cloud-like surface. The lesion is removed by endoscopic mucosal resection. Histologic sections show crypts whose epithelium has a saw-tooth, serrated contour extending along the full length of the crypt rather than being confined to the upper third, with crypts that are dilated at the base and branch and grow horizontally along the muscularis mucosae in L and inverted-T shapes, together with basal crypt dilation exceeding twice the normal diameter and mucin-filled dilated crypts; the nuclei remain small and basally oriented, with no elongated pencillate hyperchromatic nuclei, no nuclear stratification and no loss of polarity of the conventional adenomatous kind, and no cytologic dysplasia is identified. Immunohistochemistry shows retained MLH1 expression in this lesion. Molecular testing of the resected tissue demonstrates a BRAF V600E mutation, widespread CpG island promoter hypermethylation, and wild-type KRAS and APC. Three diminutive polyps removed from the sigmoid colon at the same procedure show serration confined to the upper crypt with no basal dilation or branching.',
 labs:[['Lesion size and site','1.5 cm, ascending colon'],['Appearance','flat, indistinct borders, mucus cap'],['Narrow-band imaging','open round pits, cloud-like surface'],['Crypt serration','full length of crypt'],['Crypt architecture','basal dilation, L- and T-shaped branching'],['Cytologic dysplasia','absent'],['MLH1 immunostain','retained'],['BRAF','V600E mutant'],['CpG island methylation','extensive'],['KRAS / APC','wild type']],
 ask:'Which statement best describes this lesion?',
 c:[
  ['It is a carcinoid tumor', 'Carcinoids are submucosal neuroendocrine tumors.'],
  ['It is a tubular adenoma from APC mutation', 'Tubular adenomas show dysplasia and arise through the APC pathway.'],
  ['It is a hamartomatous polyp', 'Hamartomas occur in Peutz-Jeghers and juvenile polyposis.'],
  ['It is a sessile serrated lesion, a precursor to cancer through the serrated pathway with BRAF mutation and CpG methylation', 'Correct. Sessile serrated lesions are flat, often right-sided, with a mucus cap and are easy to miss. Histology shows serrated crypts with dilation at the base. They progress through BRAF mutation and CpG island methylation (CIMP), sometimes silencing MLH1 (microsatellite instability). They should be removed. Small left-sided hyperplastic polyps have little malignant potential.'],
  ['It is an inflammatory pseudopolyp', 'These form in inflammatory bowel disease.'],
  ['It is a hyperplastic polyp with no malignant potential', 'Hyperplastic polyps are small, left-sided and lack basal crypt dilation.']
 ], a:3,
 k:'Sessile serrated lesion: right colon, flat with mucus cap, serrated crypts with basal dilation; serrated pathway (BRAF, CIMP, MLH1 silencing/MSI). Remove. Hyperplastic polyps: small, left-sided, low risk.'
},
{
 id:'gi74', s:'Gastrointestinal', d:'Pathology',
 q:'A 79-year-old man with atrial fibrillation who stopped his anticoagulant has sudden severe periumbilical pain for 4 hours. He is writhing in pain, but his abdomen is soft with little tenderness. He vomited once and had a bowel movement. CT angiography shows an abrupt cutoff of the superior mesenteric artery a few centimeters from its origin.',
 labs:[['White cells','21,000/μL'],['Lactate','5.4 mmol/L'],['Bicarbonate','17 mEq/L'],['Amylase','180 U/L'],['ECG','Atrial fibrillation, rate 118/min']],
 ask:'Which feature best explains the mismatch between his severe pain and soft abdomen?',
 c:[
  ['His pain is psychogenic', 'Severe pain with high lactate points to ischemia.'],
  ['He has pancreatitis', 'Amylase is only mildly high, and CT shows SMA occlusion.'],
  ['He has chronic mesenteric ischemia', 'Chronic ischemia causes postprandial pain and weight loss.'],
  ['He has a perforated ulcer', 'Perforation causes a rigid abdomen and free air.'],
  ['The bowel is ischemic but not yet transmurally infarcted, so the parietal peritoneum is not yet inflamed', 'Correct. Acute mesenteric ischemia (often an embolus from atrial fibrillation lodging in the SMA) causes "pain out of proportion to the exam" because visceral ischemic pain precedes peritoneal irritation. Lactate rises and leukocytosis occurs. Delays lead to infarction, perforation and death; treat with revascularization and resection of dead bowel.'],
  ['He has ischemic colitis', 'Ischemic colitis causes milder pain and bloody diarrhea from low flow.']
 ], a:4,
 k:'Acute mesenteric ischemia: SMA embolus (AF) or thrombosis; pain out of proportion to exam, ↑lactate, leukocytosis; CT angiography; emergent revascularization.'
},
{
 id:'gi75', s:'Gastrointestinal', d:'Anatomy',
 q:'A newborn boy delivered at 38 weeks to a 41-year-old mother begins vomiting within 4 hours of his first feeding. The vomitus is copious and uniformly bile-stained green, and he has now vomited after each of three attempted feeds. The pregnancy was complicated by polyhydramnios from 26 weeks with an amniotic fluid index of 31 cm, and a prenatal ultrasound at 30 weeks reported two fluid-filled structures in the upper abdomen; the mother declined amniocentesis. At delivery he had central hypotonia, a flattened occiput and facial profile, upslanting palpebral fissures with epicanthal folds, Brushfield spots on the irides, a protruding tongue, single transverse palmar creases and a wide gap between the first and second toes. On examination the upper abdomen appears slightly full but the lower abdomen is scaphoid and entirely soft and non-tender, with normal bowel sounds and no mass, no abdominal wall erythema or discoloration; the anus is patent and he has passed a small amount of meconium. There is no distension, no bloody stool, no fever and no hemodynamic instability, arguing against midgut volvulus with ischemia. A nasogastric tube returns 70 mL of bile-stained fluid. Supine abdominal radiography shows a markedly distended, air-filled stomach and a second air-filled dilated structure immediately to its right, giving a double-bubble appearance, with complete absence of gas anywhere distal in the small bowel or colon. An upper gastrointestinal contrast study confirms complete obstruction at the level of the second part of the duodenum with no contrast passing beyond, and shows no corkscrew configuration; echocardiography reveals a complete atrioventricular septal defect, and rapid karyotype confirms trisomy 21.',
 labs:[['Vomitus','bilious, after each feed'],['Nasogastric output','70 mL bilious'],['Amniotic fluid index','31 cm'],['Abdominal radiograph','double bubble, no distal gas'],['Upper GI series','complete obstruction at second part of duodenum'],['Corkscrew sign','absent'],['Anus and meconium','patent; meconium passed'],['Abdomen','scaphoid below the epigastrium, soft'],['Karyotype','trisomy 21'],['Echocardiogram','complete atrioventricular septal defect']],
 ask:'Failure of which developmental process best explains these findings?',
 c:[
  ['An in utero vascular accident in the jejunum', 'Jejunal atresia causes multiple dilated loops ("triple bubble" or more).'],
  ['Failure of the foregut to separate from the trachea', 'Tracheoesophageal fistula causes drooling and choking with first feeds.'],
  ['Hypertrophy of the pyloric muscle', 'Pyloric stenosis presents at 2–6 weeks with nonbilious vomiting and a single bubble.'],
  ['Failure of the duodenal lumen to recanalize after the solid-cord stage', 'Correct. Duodenal atresia results from failed recanalization of the duodenum (weeks 8–10). It causes bilious vomiting (obstruction usually below the ampulla), polyhydramnios (fetus cannot swallow fluid past the block) and a "double bubble" (stomach and proximal duodenum). It is strongly associated with Down syndrome. Jejunal and ileal atresia are caused instead by vascular accidents.'],
  ['Failure of neural crest migration to the rectum', 'Hirschsprung disease causes distension and failure to pass meconium.'],
  ['Incomplete rotation of the midgut', 'Malrotation causes bilious vomiting, but the radiograph often shows some distal gas.']
 ], a:3,
 k:'Duodenal atresia: failed recanalization; bilious vomiting, polyhydramnios, double bubble; associated with Down syndrome. Jejunal/ileal atresia: vascular accident.'
},
{
 id:'gp68', s:'General principles', d:'Pathology',
 q:'A 46-year-old man is being treated for pulmonary tuberculosis with a four-drug regimen. After 2 months he notices blurred vision and that red and green colors look washed out. Visual acuity is 20/60 in both eyes, with central scotomas. Fundus exam is normal. His physician stops one of the drugs and his vision gradually improves. That drug inhibits arabinosyl transferase, blocking cell wall carbohydrate synthesis.',
 labs:[['Creatinine','1.8 mg/dL'],['ALT','30 U/L'],['Uric acid','7.2 mg/dL']],
 ask:'Which drug most likely caused his vision changes, and why may his kidney function have increased the risk?',
 c:[
  ['Streptomycin; it causes ototoxicity', 'Streptomycin causes hearing loss and nephrotoxicity.'],
  ['Isoniazid; it causes pyridoxine deficiency', 'Isoniazid causes neuropathy and hepatitis.'],
  ['Pyrazinamide; it causes hyperuricemia', 'Pyrazinamide causes gout and hepatitis.'],
  ['Isoniazid; it causes optic atrophy through mycolic acid inhibition', 'Isoniazid inhibits mycolic acid synthesis; optic neuritis is uncommon.'],
  ['Ethambutol; it is cleared by the kidneys, so reduced function raises levels and the risk of optic neuritis', 'Correct. Ethambutol inhibits arabinosyl transferase (arabinogalactan synthesis). It causes dose-related optic neuritis with decreased acuity, central scotoma and red-green color blindness, usually reversible after stopping. It is renally cleared, so dose adjustment is needed in kidney disease. Monitor vision.'],
  ['Rifampin; it turns tears orange', 'Rifampin stains fluids orange-red but does not cause optic neuritis.']
 ], a:4,
 k:'Ethambutol: inhibits arabinosyl transferase; optic neuritis (↓acuity, central scotoma, red-green color loss), renally cleared. RIPE toxicities: rifampin (orange fluids, CYP induction), isoniazid (neuropathy, hepatitis), pyrazinamide (hyperuricemia, hepatitis).'
},
{
 id:'gp69', s:'General principles', d:'Histology',
 q:'Investigators expose cultured primary human diploid fibroblasts to 6 Gy of ionizing radiation and follow cell cycle progression by flow cytometry, bromodeoxyuridine incorporation and immunoblotting. Within 30 minutes of irradiation, a 350-kDa nuclear kinase activated by double-strand breaks is autophosphorylated and phosphorylates downstream substrates, including serine 15 of a 53-kDa nuclear transcription factor. That factor, normally held at low concentration by ubiquitin-mediated degradation driven by an E3 ligase that binds its amino-terminal transactivation domain, is stabilized within an hour as the phosphorylation disrupts that interaction, and its nuclear concentration rises tenfold. Chromatin immunoprecipitation shows it binding a response element in the promoter of a gene encoding a 21-kDa inhibitor, whose messenger RNA and protein rise sharply. Cells accumulate with 2n DNA content, bromodeoxyuridine incorporation ceases, and immunoprecipitation shows cyclin E-CDK2 and cyclin D-CDK4 complexes bound by the inhibitor with loss of kinase activity toward a retinoblastoma protein substrate; hypophosphorylated retinoblastoma protein remains complexed with E2F, and E2F target genes including cyclin E and DNA polymerase alpha are not induced. Cells from a patient with a germline mutation in the gene encoding the 53-kDa factor, and cells in which that gene is deleted by genome editing, continue to incorporate bromodeoxyuridine and progress into S phase after identical irradiation, fail to induce the 21-kDa inhibitor, and accumulate numerous chromatid breaks, dicentrics and micronuclei on metaphase spreads; irradiated wild-type cells given a far higher dose instead undergo apoptosis with cytochrome c release.',
 labs:[['Radiation dose','6 Gy'],['Apical kinase activation','Within 30 minutes'],['Transcription factor stabilization','10-fold rise within 1 hour'],['Inhibitor protein size','21 kDa'],['Cell cycle distribution','Accumulation at 2n DNA content'],['BrdU incorporation (wild type)','Ceases'],['Retinoblastoma protein','Hypophosphorylated, bound to E2F'],['E2F target gene induction','Absent'],['Mutant cells after irradiation','Continue into S phase'],['Mutant metaphase spreads','Chromatid breaks, dicentrics, micronuclei']],
 ask:'Which pathway explains the normal G1 arrest?',
 c:[
  ['MYC activation drives cells into G0', 'MYC promotes proliferation.'],
  ['BCL-2 overexpression blocks the cell cycle', 'BCL-2 blocks apoptosis, not the cell cycle.'],
  ['p53 induces p21, which inhibits CDK2/4-cyclin complexes so Rb stays hypophosphorylated and holds E2F', 'Correct. DNA damage activates ATM/ATR, which stabilize p53. p53 induces p21 (CDK inhibitor), which blocks cyclin D–CDK4/6 and cyclin E–CDK2. Rb stays unphosphorylated and binds E2F, stopping G1→S. If damage cannot be repaired, p53 triggers apoptosis (BAX). Loss of p53 (Li-Fraumeni) lets damaged cells divide.'],
  ['Rb phosphorylation by CDK4 releases E2F to block S phase', 'Phosphorylating Rb releases E2F and promotes S phase.'],
  ['Telomerase activation arrests cells in G1', 'Telomerase maintains telomeres.'],
  ['Cyclin B–CDK1 activation arrests cells in G1', 'Cyclin B–CDK1 drives G2→M.']
 ], a:2,
 k:'G1 checkpoint: DNA damage → ATM → p53 → p21 → ↓CDK → Rb unphosphorylated holds E2F → arrest; irreparable damage → apoptosis. Loss of p53 or Rb → uncontrolled proliferation.'
},
{
 id:'gp70', s:'General principles', d:'Pharmacology',
 q:'A 58-year-old man is admitted with fever, productive cough, pleuritic chest pain and confusion, and is diagnosed with community-acquired pneumonia with a right lower lobe infiltrate; a lumbar puncture performed because of the confusion shows normal cell count, glucose and protein with a negative Gram stain, excluding meningitis. On teaching rounds the team reviews the beta-lactam class to which several candidate agents belong, generation by generation, noting the structural basis of their differing spectra. The first agent discussed is an oral drug with excellent activity against methicillin-susceptible staphylococci and streptococci used for skin and soft tissue infection; the second is the parenteral agent of choice for perioperative prophylaxis before clean orthopedic and cardiac procedures because of its activity against skin flora and its favorable dosing; the third achieves reliable cerebrospinal fluid concentrations, covers Streptococcus pneumoniae including many penicillin-non-susceptible strains, and is the recommended treatment for bacterial meningitis and for gonococcal infection; the fourth, a member of the same generation as the third but with a different side chain, has antipseudomonal activity but poor gram-positive coverage; and the fifth is a newer parenteral agent that is unique within the class in having high affinity for the altered transpeptidase expressed by methicillin-resistant Staphylococcus aureus, binding its allosteric site and opening the active site, so that it retains bactericidal activity against that organism. The team also notes the organisms that no member of the class covers, including Listeria monocytogenes, atypical organisms, enterococci and MRSA apart from the fifth agent.',
 labs:[['Cerebrospinal fluid cell count','2/mm3 (0-5)'],['Cerebrospinal fluid glucose and protein','Normal'],['Cerebrospinal fluid Gram stain','Negative'],['Chest radiograph','Right lower lobe infiltrate'],['Blood cultures','Pending'],['Agent 1','Oral, skin and soft tissue'],['Agent 2','Surgical prophylaxis'],['Agent 3','CSF penetration, meningitis and gonorrhea'],['Agent 4','Antipseudomonal, poor gram-positive'],['Agent 5','Binds altered transpeptidase of MRSA']],
 ask:'Which drug in this class covers MRSA, and why?',
 c:[
  ['Ceftazidime, because it covers Pseudomonas', 'Ceftazidime has weak gram-positive activity.'],
  ['Ceftaroline, because it binds the altered penicillin-binding protein (PBP2a) of MRSA', 'Correct. Cephalosporin generations: 1st (cefazolin, cephalexin: gram-positive, surgical prophylaxis), 2nd (cefoxitin, cefuroxime: + some gram-negatives, anaerobes), 3rd (ceftriaxone: CSF, gonorrhea; ceftazidime: Pseudomonas), 4th (cefepime: Pseudomonas and gram-positive), 5th (ceftaroline: MRSA via PBP2a binding, not Pseudomonas). No cephalosporin covers enterococci or Listeria.'],
  ['Cefepime, because it is resistant to all beta-lactamases', 'Cefepime covers Pseudomonas but not MRSA.'],
  ['Cefazolin, because it is first-generation', 'Cefazolin covers MSSA, not MRSA.'],
  ['Cefoxitin, because it covers anaerobes', 'Cefoxitin covers some anaerobes, not MRSA.'],
  ['Ceftriaxone, because it penetrates the CSF', 'CSF penetration is unrelated to MRSA coverage.']
 ], a:1,
 k:'Cephalosporins: 1st cefazolin (prophylaxis), 2nd cefoxitin/cefuroxime, 3rd ceftriaxone (CSF, gonorrhea)/ceftazidime (Pseudomonas), 4th cefepime, 5th ceftaroline (MRSA via PBP2a). None cover Listeria or enterococci (LAME).'
},
{
 id:'gp71', s:'General principles', d:'Physiology',
 q:'In a pharmacology laboratory, a dog is given an intravenous infusion of a catecholamine that stimulates beta-1 and beta-2 receptors equally but has almost no alpha activity. Measurements before and during the infusion are shown.',
 ex:[{t:'table',title:'Hemodynamic effects',head:['Measure','Baseline','During infusion'],rows:[['Heart rate (/min)','90','150'],['Systolic BP (mm Hg)','120','130'],['Diastolic BP (mm Hg)','80','55'],['Mean arterial pressure (mm Hg)','93','80'],['Cardiac output (L/min)','2.5','4.0'],['Systemic vascular resistance','Baseline','Markedly reduced']]}],
 ask:'Which effect best explains the fall in diastolic blood pressure?',
 c:[
  ['Dopamine D1 receptor stimulation in the kidney', 'The drug does not act on D1.'],
  ['Muscarinic stimulation of the heart', 'This would slow the heart.'],
  ['Reflex baroreceptor-mediated vasoconstriction', 'Vasoconstriction would raise diastolic pressure.'],
  ['Alpha-1 stimulation causing venodilation', 'The drug has no alpha activity, and alpha-1 constricts.'],
  ['Beta-1 stimulation lowering cardiac output', 'Beta-1 raises cardiac output.'],
  ['Beta-2–mediated dilation of skeletal muscle arterioles, which lowers systemic vascular resistance', 'Correct. Isoproterenol is a nonselective beta agonist: beta-1 increases heart rate and contractility (higher pulse pressure and cardiac output); beta-2 dilates skeletal muscle vessels, lowering SVR and diastolic pressure, so mean pressure falls slightly. Reflex tachycardia adds to the direct effect. Used rarely for bradyarrhythmias such as torsades from bradycardia.']
 ], a:5,
 k:'Isoproterenol: beta-1 = beta-2 agonist; ↑HR, ↑contractility, ↑CO; beta-2 vasodilation → ↓SVR and ↓diastolic BP, small ↓MAP. Used for bradycardia/torsades.'
},
{
 id:'gp72', s:'General principles', d:'Microbiology',
 q:'A microbiology class compares several bacteria that cause human disease. Organism A cannot be grown on standard agar and must be cultured in living cells; it has two forms, a small infectious elementary body and a larger replicating reticulate body. Researchers find that, unlike most bacteria, it cannot make its own ATP and steals ATP from the host cell. Organism B, spread by ticks, also grows only in host cells and causes a rash that starts on the wrists and ankles.',
 ask:'Which feature best explains why these organisms must live inside host cells?',
 c:[
  ['They cannot make enough of their own ATP and depend on host cell energy', 'Correct. Obligate intracellular bacteria (Chlamydia, Rickettsia, Coxiella) cannot make enough ATP or certain metabolites and must grow in host cells. Chlamydia has elementary bodies (infectious) and reticulate bodies (replicating) and lacks classic peptidoglycan. Rickettsia rickettsii (Rocky Mountain spotted fever) causes a rash spreading from wrists and ankles to the trunk.'],
  ['They are too large to survive outside cells', 'Size is not the reason.'],
  ['They make toxins that require host enzymes to activate', 'Toxin activation is not the reason.'],
  ['They need iron that only host cells can provide', 'Many bacteria need iron, but this does not make them obligately intracellular.'],
  ['They are killed by oxygen', 'Obligate anaerobes are killed by oxygen; this is unrelated.'],
  ['They lack a cell wall and need host membranes', 'Mycoplasma lacks a cell wall but grows outside cells.']
 ], a:0,
 k:'Obligate intracellular bacteria (Rickettsia, Chlamydia, Coxiella): cannot make own ATP. Chlamydia: elementary (infectious) and reticulate (replicating) bodies. Facultative: Salmonella, Listeria, Mycobacterium, Legionella, Francisella, Brucella, Yersinia.'
},
{
 id:'gp73', s:'General principles', d:'Pharmacology',
 q:'A 66-year-old man in the intensive care unit develops ventilator-associated pneumonia on his eleventh day of mechanical ventilation following a subarachnoid hemorrhage, with new dense right lower lobe consolidation, purulent secretions, a temperature of 38.9 C and a leukocyte count of 19,200/mm3. Quantitative bronchoalveolar lavage grows 10 to the 5th colony-forming units/mL of Klebsiella pneumoniae that is resistant to ceftriaxone, ceftazidime, cefepime and aztreonam, with a positive clavulanate synergy test confirming an extended-spectrum beta-lactamase; the isolate remains susceptible to carbapenems. He is started on an intravenous carbapenem that is co-formulated in a 1 to 1 ratio with a second compound that has no antibacterial activity of its own, and which is needed because the antibiotic is otherwise hydrolyzed at the brush border of the proximal renal tubule, reducing urinary recovery of active drug and generating a potentially nephrotoxic metabolite. His creatinine clearance is 22 mL/min from contrast-associated acute kidney injury, and the ordering physician does not reduce the dose from the standard 500 mg every 6 hours. He has a remote history of ischemic stroke with residual cortical scarring on MRI, which the team notes lowers his seizure threshold. On the fourth day of therapy he has a witnessed generalized tonic-clonic seizure lasting 2 minutes, followed by a 30-minute postictal period; his glucose is 118 mg/dL, his sodium is 138 mEq/L, his magnesium and calcium are normal, head CT shows no new hemorrhage or mass, and no other proconvulsant medication has been added.',
 labs:[['Bronchoalveolar lavage quantitative culture','10^5 CFU/mL Klebsiella pneumoniae'],['ESBL confirmation','Positive clavulanate synergy test'],['Carbapenem susceptibility','Susceptible'],['Creatinine clearance','22 mL/min'],['Dose administered','500 mg every 6 hours (not renally adjusted)'],['Glucose at seizure','118 mg/dL (70-100)'],['Sodium','138 mEq/L (135-145)'],['Magnesium and calcium','Normal'],['Head CT','No new hemorrhage or mass'],['Prior neurologic history','Remote stroke with cortical scar']],
 ask:'Which antibiotic did he receive, and why is cilastatin added?',
 c:[
  ['Imipenem; cilastatin inhibits renal dehydropeptidase I, which otherwise breaks down imipenem in the kidney', 'Correct. Imipenem is a carbapenem (broad gram-positive, gram-negative including ESBL producers, and anaerobes). Cilastatin blocks renal dehydropeptidase I, increasing imipenem levels in urine and preventing nephrotoxic metabolites. Carbapenems can lower the seizure threshold, especially imipenem, at high levels, with kidney failure or prior CNS disease. Meropenem has lower seizure risk and does not need cilastatin.'],
  ['Ertapenem; cilastatin extends its half-life', 'Ertapenem is not given with cilastatin.'],
  ['Cefepime; cilastatin increases CSF penetration', 'Cefepime is not given with cilastatin.'],
  ['Meropenem; cilastatin prevents seizures', 'Meropenem does not need cilastatin, and cilastatin does not prevent seizures.'],
  ['Aztreonam; cilastatin blocks beta-lactamases', 'Aztreonam is a monobactam not given with cilastatin.'],
  ['Piperacillin; cilastatin is a beta-lactamase inhibitor', 'Tazobactam, not cilastatin, is paired with piperacillin.']
 ], a:0,
 k:'Imipenem + cilastatin (inhibits renal dehydropeptidase I). Carbapenems: broad coverage incl. ESBL and anaerobes; seizures (imipenem > meropenem), especially with renal failure. Ertapenem lacks Pseudomonas coverage.'
},
{
 id:'gp74', s:'General principles', d:'Pathology',
 q:'A 44-year-old woman with HIV infection diagnosed 16 years ago has remained on an older regimen containing stavudine and didanosine with a protease inhibitor because of documented resistance to several newer agents and because she has been virologically suppressed on it; she declined a regimen change at two prior visits. She comes to the emergency department because of 2 weeks of worsening fatigue, nausea, vague right upper quadrant and epigastric pain, anorexia and, for the past 3 days, rapid deep breathing. She has also had 8 months of progressive proximal leg weakness with difficulty climbing stairs, and burning paresthesias of both feet, and she has noticed marked loss of fat from her cheeks, buttocks and limbs. Temperature is 36.9 C, pulse is 112/min, respirations are 30/min and deep, and blood pressure is 106/64 mm Hg. She has temporal and peripheral lipoatrophy with prominent facial veins, and the liver edge is palpable 5 cm below the costal margin and is smooth and tender. Neurologic examination shows symmetric proximal weakness of 4-/5 at the hip flexors with normal creatine kinase, reduced ankle reflexes and stocking-distribution loss of pinprick and vibration. Laboratory studies show a severe high anion gap metabolic acidosis with a markedly elevated lactate and a normal glucose and negative ketones, excluding ketoacidosis, and normal renal function and a negative toxic alcohol screen. Liver biopsy shows diffuse microvesicular steatosis with small fat droplets filling hepatocytes and sparing nuclear position, with no steatohepatitis or fibrosis, and muscle biopsy shows ragged red fibers on modified Gomori trichrome with cytochrome c oxidase-negative fibers and abnormal subsarcolemmal mitochondria on electron microscopy; quantitative polymerase chain reaction shows mitochondrial DNA copy number in muscle reduced to 18% of control.',
 labs:[['Arterial pH','7.18 (7.35-7.45)'],['Bicarbonate','9 mEq/L (22-28)'],['Anion gap','26 mEq/L (8-12)'],['Lactate','11.4 mmol/L (0.5-2.2)'],['Glucose','96 mg/dL (70-100)'],['Serum ketones','Negative'],['Creatine kinase','92 U/L (30-200)'],['Liver biopsy','Diffuse microvesicular steatosis'],['Muscle biopsy','Ragged red fibers, COX-negative fibers'],['Muscle mitochondrial DNA copy number','18% of control']],
 ask:'Which mechanism best explains her findings?',
 c:[
  ['Inhibition of HIV integrase causing weight gain', 'Integrase inhibitors cause weight gain and insomnia.'],
  ['Opportunistic infection of the liver', 'The CD4 count is high.'],
  ['Allosteric inhibition of reverse transcriptase causing rash', 'NNRTIs cause rash and hepatotoxicity.'],
  ['Inhibition of HIV protease leading to fat redistribution', 'Protease inhibitors cause lipodystrophy and hyperglycemia, not lactic acidosis.'],
  ['Inhibition of mitochondrial DNA polymerase gamma, causing mitochondrial dysfunction', 'Correct. Nucleoside reverse transcriptase inhibitors (especially older ones such as stavudine, didanosine and zidovudine) also inhibit mitochondrial DNA polymerase gamma. This causes lactic acidosis, hepatic steatosis (microvesicular), myopathy, neuropathy, pancreatitis and lipoatrophy. Newer NRTIs (tenofovir, abacavir, emtricitabine) have less mitochondrial toxicity.'],
  ['Blockade of CCR5 on T cells', 'Maraviroc blocks CCR5 and does not cause mitochondrial injury.']
 ], a:4,
 k:'NRTIs inhibit mitochondrial DNA polymerase gamma → lactic acidosis, microvesicular steatosis, myopathy, neuropathy, pancreatitis, lipoatrophy (worst with older NRTIs).'
},
{
 id:'gp75', s:'General principles', d:'Histology',
 q:'A pathologist uses immunohistochemistry to find the origin of several poorly differentiated tumors. Tumor 1 from the lung stains for a cytoskeletal protein typical of epithelial cells. Tumor 2 from the thigh stains for a protein typical of mesenchymal cells. Tumor 3 from the uterus stains for a protein of muscle cells. Tumor 4 from the brain stains for a protein typical of astrocytes. Tumor 5 from the adrenal stains for a protein typical of neurons.',
 ask:'Which protein class is being used, and which marker best matches tumor 4?',
 c:[
  ['Intermediate filaments; vimentin', 'Vimentin marks mesenchymal cells (tumor 2).'],
  ['Intermediate filaments; cytokeratin', 'Cytokeratin marks epithelium (tumor 1).'],
  ['Intermediate filaments; desmin', 'Desmin marks muscle (tumor 3).'],
  ['Microfilaments; actin', 'Actin is in all cells.'],
  ['Microtubules; tubulin', 'Tubulin is in all cells and does not identify cell type.'],
  ['Intermediate filaments; glial fibrillary acidic protein (GFAP)', 'Correct. Intermediate filaments are cell-type specific: cytokeratin (epithelial cells), vimentin (mesenchymal cells: fibroblasts, endothelium, many sarcomas), desmin (muscle), GFAP (astrocytes, glial tumors), neurofilaments (neurons), and lamins (nuclear envelope). They help identify tumor origin.']
 ], a:5,
 k:'Intermediate filament markers: cytokeratin (epithelium), vimentin (mesenchyme), desmin (muscle), GFAP (astrocytes/glia), neurofilaments (neurons), lamins (nucleus).'
},
{
 id:'gp76', s:'General principles', d:'Pharmacology',
 q:'A 54-year-old woman with a long-term indwelling ureteral stent develops a complicated urinary tract infection with fever to 39.0 C, left flank pain, rigors and a leukocyte count of 16,800/mm3. Urine and blood cultures grow Pseudomonas aeruginosa, an oxidase-positive, non-lactose-fermenting, pigment-producing gram-negative rod, susceptible to ceftazidime, piperacillin-tazobactam, meropenem, ciprofloxacin and amikacin. Her allergy history is documented in detail: 8 years ago, within 10 minutes of a first dose of oral amoxicillin, she developed generalized urticaria, lip and tongue angioedema, inspiratory stridor and hypotension with a systolic pressure of 70 mm Hg, requiring intramuscular epinephrine, intubation and an overnight intensive care stay; a tryptase drawn at the time was elevated at 32 ng/mL, confirming mast cell degranulation, and subsequent penicillin skin testing performed 2 years later was strongly positive to both major and minor determinants. She has also had urticaria and wheezing after a cephalosporin whose side chain the allergist noted resembles that of amoxicillin. She has a documented history of ciprofloxacin-associated tendon rupture, and her creatinine clearance of 38 mL/min and baseline hearing loss make aminoglycoside therapy undesirable. The infectious disease consultant selects a parenteral beta-lactam of a class with a monocyclic nucleus lacking the fused bicyclic ring responsible for cross-reactive immunogenicity, which binds penicillin-binding protein 3 of aerobic gram-negative bacilli with high affinity and is not degraded by most chromosomal AmpC enzymes, and reviews its spectrum, noting that it has essentially no activity against gram-positive organisms or anaerobes and that a second agent would be required if those were implicated.',
 labs:[['Pseudomonas ceftazidime susceptibility','Susceptible'],['Pseudomonas meropenem susceptibility','Susceptible'],['Tryptase during anaphylaxis','32 ng/mL (<11)'],['Penicillin skin testing','Positive to major and minor determinants'],['Prior cephalosporin reaction','Urticaria and wheezing'],['Ciprofloxacin history','Tendon rupture'],['Creatinine clearance','38 mL/min'],['Baseline audiometry','Pre-existing hearing loss'],['Leukocyte count','16,800/mm3 (4,500-11,000)'],['Blood cultures','Positive for P. aeruginosa']],
 ask:'Which drug is most appropriate, and what is its spectrum?',
 c:[
  ['Imipenem; it has no cross-reactivity with penicillins', 'Carbapenems carry a small cross-reactivity risk.'],
  ['Piperacillin-tazobactam; tazobactam prevents allergy', 'Piperacillin is a penicillin.'],
  ['Aztreonam; it covers gram-negative rods including Pseudomonas but has no activity against gram-positive bacteria or anaerobes', 'Correct. Aztreonam is a monobactam that binds PBP3 and resists most beta-lactamases. It is used in patients with severe penicillin allergy because it has no meaningful cross-reactivity (except with ceftazidime, which shares a side chain). It covers only aerobic gram-negative rods, including Pseudomonas.'],
  ['Aztreonam; it covers MRSA and anaerobes', 'Aztreonam does not cover gram-positive or anaerobic organisms.'],
  ['Cefepime; it is safe because it is a fourth-generation drug', 'Cephalosporins carry a small cross-reactivity risk with severe penicillin allergy.'],
  ['Vancomycin; it covers Pseudomonas', 'Vancomycin covers only gram-positive bacteria.']
 ], a:2,
 k:'Aztreonam: monobactam, binds PBP3; aerobic gram-negative rods incl. Pseudomonas; no gram-positive/anaerobe activity; safe in penicillin allergy (cross-reacts with ceftazidime side chain).'
},
{
 id:'gp77', s:'General principles', d:'Biochemistry',
 q:'A 60-year-old man has an anterior ST-elevation myocardial infarction and undergoes primary percutaneous coronary intervention with restoration of brisk flow in the left anterior descending artery 4 hours after symptom onset. Investigators enrolled in a mechanistic substudy sample coronary sinus blood before and serially after reperfusion. They find that markers of oxidative injury rise sharply only after flow is restored: 8-isoprostane and malondialdehyde, products of lipid peroxidation, increase fourfold within 10 minutes of reflow, reduced glutathione falls while oxidized glutathione disulfide rises, protein carbonyls and 8-hydroxy-2-deoxyguanosine increase, and myeloperoxidase released from neutrophils rises in parallel with a measured neutrophil influx into the reperfused territory. Cardiac magnetic resonance imaging at 48 hours shows a zone of microvascular obstruction and intramyocardial hemorrhage within the infarct core, and his peak troponin exceeds that predicted from the angiographic area at risk. In a companion canine model of 90-minute coronary occlusion followed by reperfusion, infusion of recombinant superoxide dismutase together with catalase beginning 5 minutes before reflow reduces infarct size as a fraction of the area at risk from 42% to 24%, whereas the same infusion given only 3 hours after reflow has no effect, and inhibition of xanthine oxidase with allopurinol and depletion of circulating neutrophils each independently reduce infarct size; mitochondrial permeability transition pore inhibition and prevention of calcium overload during the first minutes of reflow confer similar protection.',
 labs:[['8-isoprostane after reflow','4-fold increase within 10 minutes'],['Malondialdehyde','Increased 4-fold'],['Reduced glutathione','Decreased'],['Oxidized glutathione disulfide','Increased'],['Protein carbonyls and 8-OHdG','Increased'],['Myeloperoxidase','Increased with neutrophil influx'],['Cardiac MRI','Microvascular obstruction, intramyocardial hemorrhage'],['Infarct size, SOD plus catalase at reflow','42% to 24% of area at risk'],['Same infusion 3 hours after reflow','No effect'],['Allopurinol or neutrophil depletion','Each reduces infarct size']],
 ask:'Which process best explains the extra injury after blood flow returns?',
 c:[
  ['Coagulative necrosis from ongoing ischemia only', 'The injury increased after reperfusion.'],
  ['Continued lack of ATP from the blocked artery', 'The artery has been opened.'],
  ['Apoptosis triggered by loss of growth factors', 'This is a different process.'],
  ['Reactive oxygen species generated when oxygen returns to damaged cells, with lipid peroxidation of membranes and calcium overload', 'Correct. Reperfusion injury: returning oxygen is converted to free radicals (superoxide, hydrogen peroxide, hydroxyl radical) by damaged mitochondria, xanthine oxidase and neutrophils. Radicals cause lipid peroxidation, protein and DNA damage. Calcium overload and complement activation add injury. Defenses: superoxide dismutase, catalase, glutathione peroxidase, vitamins C and E.'],
  ['Deposition of calcium in normal tissues from hypercalcemia', 'This is metastatic calcification.'],
  ['Release of catecholamines causing vasospasm', 'This is not the main cause of reperfusion injury.']
 ], a:3,
 k:'Reperfusion injury: free radicals (from mitochondria, xanthine oxidase, neutrophils) → lipid peroxidation, protein/DNA damage; plus calcium overload, inflammation. Defenses: SOD, catalase, glutathione peroxidase, antioxidant vitamins.'
},
{
 id:'gp78', s:'General principles', d:'Microbiology',
 q:'A 70-year-old man comes to the clinic because of persistent pain in his left knee 8 months after a primary total knee arthroplasty performed for osteoarthritis. The pain began about 10 weeks after surgery, is present at rest and at night, and has never resolved; he has had intermittent low-grade fevers to 37.9 C but no rigors. Examination shows a warm knee with a moderate effusion, pain through the arc of motion and no sinus tract; the wound is well healed. His erythrocyte sedimentation rate is 62 mm/h and C-reactive protein is 4.8 mg/dL. Arthrocentesis yields cloudy fluid with 14,800 leukocytes/mm3 with 82% neutrophils, no crystals, and culture growing Staphylococcus epidermidis, catalase positive, coagulase negative and oxacillin resistant; two separate aspirates and intraoperative tissue samples grow the same organism with identical antibiograms, and alpha-defensin testing is positive. Radiographs show no loosening. Susceptibility testing on standard broth microdilution shows the isolate is fully susceptible to vancomycin with a minimum inhibitory concentration of 1 mcg/mL and to rifampin. He completes 6 weeks of intravenous vancomycin with documented therapeutic troughs and normalization of his inflammatory markers and resolution of his effusion, but 3 weeks after antibiotics are stopped the pain, fever and effusion return, with the same organism recovered. He undergoes two-stage exchange arthroplasty, and scanning electron microscopy of the explanted tibial component shows dense multilayered aggregates of cocci embedded in a thick, amorphous extracellular matrix covering the metal surface; minimum biofilm eradication concentration testing on the same isolate shows a value more than 1,000-fold above its planktonic minimum inhibitory concentration.',
 labs:[['Synovial leukocyte count','14,800/mm3 with 82% neutrophils'],['Synovial crystals','None'],['Culture (multiple samples)','S. epidermidis, identical antibiograms'],['Alpha-defensin','Positive'],['Erythrocyte sedimentation rate','62 mm/h (0-15)'],['C-reactive protein','4.8 mg/dL (<0.5)'],['Vancomycin MIC (planktonic)','1 mcg/mL (susceptible)'],['Vancomycin troughs during therapy','Therapeutic'],['Minimum biofilm eradication concentration','>1,000-fold the planktonic MIC'],['Electron microscopy of explant','Cocci in thick extracellular matrix']],
 ask:'Which feature best explains why antibiotics failed?',
 c:[
  ['The organism forms spores', 'Staphylococci do not form spores.'],
  ['The bacteria form a biofilm of extracellular polysaccharide on the implant, which shields them and contains slow-growing tolerant cells', 'Correct. Biofilms are communities of bacteria in a self-made matrix (polysaccharide, DNA, protein) attached to surfaces such as prosthetic joints, catheters and heart valves. Antibiotics penetrate poorly, and many cells are dormant (persister cells), so infections recur. Staph epidermidis, Staph aureus and Pseudomonas are common. Removal of the device is often needed.'],
  ['The antibiotic could not reach the joint', 'Antibiotics reach the joint; biofilm limits their effect.'],
  ['The patient is immunodeficient', 'Nothing suggests immunodeficiency.'],
  ['The organism acquired a mecA gene during treatment', 'Laboratory testing showed sensitivity.'],
  ['The organism makes an exotoxin that destroys antibiotics', 'This is not the mechanism.']
 ], a:1,
 k:'Biofilms (S epidermidis, S aureus, Pseudomonas, viridans strep on devices/valves): extracellular matrix + persister cells → antibiotic tolerance; often need device removal.'
},
{
 id:'gp79', s:'General principles', d:'Pharmacology',
 q:'A 66-year-old woman undergoes emergency laparotomy for a perforated sigmoid diverticulum with four-quadrant fecal peritonitis. Intraoperative peritoneal cultures grow two organisms in heavy quantity: a lactose-fermenting, oxidase-negative, facultatively anaerobic gram-negative rod identified as Escherichia coli, and an obligately anaerobic, non-spore-forming, bile-resistant gram-negative rod identified as Bacteroides fragilis, which grows only in the anaerobic chamber and fails to grow in ambient air or in 5% carbon dioxide. She is initially started on intravenous gentamicin alone, dosed once daily with therapeutic peak and trough concentrations documented, and her gram-negative rod is reported as susceptible with a low minimum inhibitory concentration. Over the next 48 hours her fever and leukocytosis persist and a CT shows a loculated pelvic collection, drainage of which grows the anaerobe in pure culture. Her surgeon adds metronidazole, after which she defervesces. Reviewing the case, the team notes laboratory data showing that uptake of this class of antibiotic across the bacterial cytoplasmic membrane occurs in two energy-dependent phases that require an electrochemical proton gradient generated by electron transport with a terminal electron acceptor; in vitro, susceptibility of facultative organisms to the drug is abolished when they are incubated anaerobically or in the presence of a protonophore uncoupler, and is restored when oxygen is reintroduced. The minimum inhibitory concentration of gentamicin against the Bacteroides isolate is above 128 mcg/mL despite the ribosomal target being structurally intact and the organism producing no aminoglycoside-modifying enzyme.',
 labs:[['E. coli gentamicin MIC','1 mcg/mL (susceptible)'],['B. fragilis gentamicin MIC','>128 mcg/mL'],['B. fragilis growth in ambient air','None'],['B. fragilis aminoglycoside-modifying enzyme','Not produced'],['B. fragilis ribosomal target','Structurally intact'],['Gentamicin peak / trough','Therapeutic'],['Susceptibility under anaerobic incubation','Abolished'],['Susceptibility with protonophore','Abolished'],['Susceptibility on reoxygenation','Restored'],['Response after metronidazole added','Defervescence']],
 ask:'Why is gentamicin ineffective against Bacteroides fragilis?',
 c:[
  ['Bacteroides makes beta-lactamase that destroys gentamicin', 'Gentamicin is not a beta-lactam.'],
  ['Gentamicin cannot cross gram-negative outer membranes', 'Gentamicin works against aerobic gram-negative bacteria.'],
  ['Aminoglycosides need oxygen-dependent uptake into bacteria, which anaerobes lack', 'Correct. Aminoglycosides (gentamicin, tobramycin, amikacin) bind the 30S subunit, causing misreading of mRNA and blocking initiation. They are bactericidal, concentration-dependent, and enter cells through an oxygen-dependent transport system, so they do not work against anaerobes. Toxicities: nephrotoxicity, ototoxicity, neuromuscular blockade, teratogenicity. Beta-lactams increase their uptake (synergy).'],
  ['Gentamicin only works against gram-positive bacteria', 'Gentamicin is mainly used for gram-negatives.'],
  ['Bacteroides has a thick capsule that blocks all antibiotics', 'Metronidazole penetrates easily.'],
  ['Bacteroides lacks a 30S ribosomal subunit', 'All bacteria have 30S subunits.']
 ], a:2,
 k:'Aminoglycosides: 30S, misreading, bactericidal, concentration-dependent; O2-dependent uptake → no anaerobe activity. Toxicity: nephro, oto, neuromuscular blockade, teratogen. Synergy with beta-lactams.'
},
{
 id:'hm54', s:'Heme & onc', d:'Biochemistry',
 q:'A 63-year-old man with adenocarcinoma of the pancreatic body metastatic to the liver returns to the oncology clinic 3 months after diagnosis. He has lost 14 kg over that period, falling from 82 to 68 kg, and his wife notes that his temples and the webs of his hands look hollowed and that his wedding ring and watch no longer stay in place. He has been seen twice by a dietitian, has been taking two 350-calorie oral nutritional supplements daily in addition to meals, and keeps a food diary that documents an average intake of roughly 2,000 kcal and 85 g of protein a day, close to his usual pre-illness intake. He has no dysphagia, no vomiting, no diarrhea and no steatorrhea, and pancreatic enzyme replacement was started 2 months ago with documented adherence; his fecal elastase is normal on therapy and there is no biliary obstruction. His appetite is reduced and he tires after short walks, but he denies fever, night sweats or uncontrolled pain, and he is receiving gemcitabine with nab-paclitaxel without significant mucositis. On examination his temporalis and interosseous muscles are visibly wasted, his grip strength is reduced, and he cannot rise from a low chair without using his arms; subcutaneous fat is depleted over the triceps and flanks. There is no peripheral edema, ascites or thyromegaly, and his thyroid studies, morning cortisol and testosterone are normal. His physician explains that this pattern of wasting differs fundamentally from simple starvation, in which adaptive ketosis and reduced energy expenditure preserve skeletal muscle for many weeks, and that feeding alone will not reverse it.',
 labs:[['Weight','68 kg (82 kg three months ago)'],['Albumin','2.8 g/dL'],['C-reactive protein','68 mg/L'],['IL-6','elevated'],['Prealbumin','9 mg/dL'],['Hemoglobin','10.4 g/dL'],['TSH','1.7 µU/mL'],['Morning cortisol','14 µg/dL'],['Fecal elastase','normal on enzymes'],['Documented intake','~2,000 kcal, 85 g protein/day']],
 ask:'Which mechanism best explains the loss of muscle?',
 c:[
  ['Decreased food intake alone', 'He is eating near his usual amount; cachexia is not reversed by eating.'],
  ['Insulin excess causing muscle breakdown', 'Insulin is anabolic.'],
  ['Hyperthyroidism', 'There are no signs of thyroid excess.'],
  ['Tumor and immune cytokines (TNF-alpha, IL-1, IL-6) activate the ubiquitin-proteasome pathway in muscle and increase fat breakdown', 'Correct. Cancer cachexia is driven by cytokines (TNF-alpha, IL-6, IL-1) and tumor factors (proteolysis-inducing factor). They activate the ubiquitin-proteasome pathway in muscle, increase lipolysis, cause anorexia and raise energy use. Unlike starvation, it is not reversed by feeding alone.'],
  ['Malabsorption of protein only', 'Malabsorption may add to weight loss but does not explain cytokine-driven muscle loss.'],
  ['Increased growth hormone', 'GH promotes protein synthesis.']
 ], a:3,
 k:'Cancer cachexia: TNF-alpha, IL-1, IL-6 (and tumor factors) → ubiquitin-proteasome muscle breakdown, lipolysis, anorexia; not reversed by nutrition alone.'
},
{
 id:'hm55', s:'Heme & onc', d:'Pathology',
 q:'A 6-day-old boy is brought to the emergency department because of bleeding from the umbilical stump and blood in his stool. He was born at 39 weeks at home with a lay midwife after an uncomplicated pregnancy; the delivery was spontaneous and atraumatic, and his parents, who hold strong views about injections, declined the intramuscular vitamin K, erythromycin eye ointment and hepatitis B vaccine ordinarily given after birth. He has been exclusively breastfed and has fed well, with six wet diapers a day and appropriate weight gain. Yesterday his mother noticed that the umbilical stump, which had begun to separate, oozed blood that soaked through two gauze pads, and this morning his stool contained dark red streaks and clots. She has also noticed a large bruise on his left thigh where she had gripped him while changing a diaper. There is no family history of bleeding disorders, no consanguinity, and no male relatives with prolonged bleeding after circumcision or surgery. The mother takes no anticonvulsants, warfarin, isoniazid or rifampin, and she had no cholestasis of pregnancy. On examination the infant is alert, vigorous and well perfused, afebrile, with normal tone and a normal suck. The umbilical stump is partly separated with fresh blood oozing from its base and no surrounding erythema, induration or foul odor. There is a 4 cm ecchymosis on the left thigh and scattered bruises on the trunk, but no petechiae and no mucosal bleeding from the gums or nose. The anterior fontanelle is soft and flat and the neurologic examination is normal. Platelet count and morphology are normal, and both the prothrombin time and activated partial thromboplastin time are prolonged.',
 labs:[['Platelets','318,000/mm³'],['PT/INR','42 s / 4.6'],['aPTT','78 s'],['Fibrinogen','268 mg/dL'],['D-dimer','normal'],['Factor VIII activity','124%'],['Factor V activity','98%'],['Factor VII activity','9%'],['Hemoglobin','11.4 g/dL'],['Mixing study','corrects']],
 ask:'Which mechanism best explains his bleeding?',
 c:[
  ['Von Willebrand disease', 'This prolongs bleeding time and sometimes aPTT, but not PT.'],
  ['Immune destruction of platelets from maternal antibodies', 'Platelets are normal.'],
  ['Liver failure from biliary atresia', 'He is otherwise well, without jaundice.'],
  ['X-linked factor VIII deficiency', 'Factor VIII is normal, and PT would be normal in hemophilia.'],
  ['Lack of gamma-carboxylation of factors II, VII, IX and X because the newborn has very little vitamin K', 'Correct. Vitamin K deficiency bleeding of the newborn: little vitamin K crosses the placenta, breast milk is low in it, and the newborn gut is sterile (no bacterial vitamin K). Without vitamin K, factors II, VII, IX, X and proteins C and S cannot be gamma-carboxylated. PT and aPTT are prolonged; platelets are normal. Prevented by vitamin K at birth.'],
  ['Disseminated intravascular coagulation', 'Fibrinogen and platelets are normal, and he is well.']
 ], a:4,
 k:'Vitamin K deficiency bleeding (newborn): low placental transfer, low breast milk content, sterile gut → ↓factors II, VII, IX, X, C, S; ↑PT and aPTT, normal platelets. Prevent with vitamin K at birth.'
},
{
 id:'hm56', s:'Heme & onc', d:'Pharmacology',
 q:'A 24-year-old man with a stage II nonseminomatous germ cell tumor of the left testis begins a three-drug chemotherapy regimen following orchiectomy. One component is a semisynthetic derivative of podophyllotoxin, a lignan extracted from the roots of the American mayapple, and the pharmacology service reviews its mechanism with the medical students on the ward. In cell-free experiments, the compound does not intercalate DNA or alkylate bases; instead it stabilizes the transient covalent intermediate formed between a nuclear enzyme and DNA after the enzyme has introduced a transient double-strand break and passed an intact duplex through it, so that the enzyme cannot religate the cut ends. Accumulation of these trapped cleavage complexes generates persistent double-strand breaks, triggers the DNA damage response, and arrests cells in late S and G2 phase; cell lines engineered to express reduced amounts of the target enzyme are relatively resistant, whereas lines with high enzyme expression are hypersensitive. Pulsed-field gel electrophoresis of treated cells shows accumulation of fragmented genomic DNA, and immunoblotting shows the enzyme covalently linked to DNA. The students are also shown long-term follow-up data from cooperative-group trials: among survivors of testicular cancer and small cell lung cancer treated with cumulative doses of this agent, there is a small but definite excess of a secondary acute leukemia that arises after a short latency of 2 to 3 years without a preceding myelodysplastic phase, and whose blasts characteristically carry balanced translocations involving the KMT2A (MLL) gene at chromosome band 11q23. They are asked to name the enzyme that the drug inhibits.',
 labs:[['Mechanism in vitro','stabilizes enzyme-DNA cleavage complex'],['Cell cycle arrest','late S and G2'],['DNA intercalation','none'],['Resistant cells','reduced target enzyme expression'],['Immunoblot','enzyme covalently bound to DNA'],['Secondary leukemia latency','2-3 years'],['Secondary leukemia cytogenetics','11q23 (KMT2A) rearrangement'],['Preceding myelodysplasia','absent'],['Nadir ANC','600/mm³'],['Tumor markers','AFP and hCG falling']],
 ask:'Which enzyme is targeted by this drug?',
 c:[
  ['Topoisomerase II', 'Correct. Etoposide (and teniposide) inhibit topoisomerase II, stabilizing the cleaved DNA complex and causing double-strand breaks; they act in late S and G2. Uses: testicular cancer, small cell lung cancer, lymphomas. Toxicities: myelosuppression, alopecia, and secondary AML with 11q23 (KMT2A) rearrangements.'],
  ['DNA polymerase', 'Cytarabine inhibits DNA polymerase.'],
  ['Ribonucleotide reductase', 'Hydroxyurea inhibits ribonucleotide reductase.'],
  ['Thymidylate synthase', '5-FU inhibits thymidylate synthase.'],
  ['Topoisomerase I', 'Irinotecan and topotecan inhibit topoisomerase I.'],
  ['Tubulin polymerization', 'Vinca alkaloids inhibit tubulin polymerization.']
 ], a:0,
 k:'Etoposide/teniposide: topoisomerase II inhibitors (late S/G2); testicular, small cell lung cancer; myelosuppression, secondary AML (11q23). Irinotecan/topotecan: topoisomerase I.'
},
{
 id:'hm57', s:'Heme & onc', d:'Pathology',
 q:'A 4-year-old girl is brought to the pediatric emergency department after 3 weeks of progressive fatigue, pallor and irritability. Her parents report that she has stopped running with her brother, asks to be carried, naps twice a day, and has been waking at night complaining of pain in both thighs and knees and refusing to walk in the mornings; she was evaluated twice for \'growing pains\'. Over the past week they have noticed bruises on her legs and trunk that appear without injury, pinpoint red dots on her shins, and bleeding from her gums when her teeth are brushed. She has had intermittent low-grade fevers to 38.1°C without an identified source, drenching night sweats and a 2 kg weight loss. On examination she is pale and listless with a temperature of 38.0°C and a heart rate of 132/min. There is non-tender, rubbery lymphadenopathy up to 2 cm in the cervical, axillary and inguinal regions, the liver edge is palpable 4 cm below the right costal margin and the spleen 5 cm below the left, and there are scattered ecchymoses and petechiae over both shins with gingival oozing; she has point tenderness over both distal femurs and the sternum. There is no mediastinal mass on chest radiography and no testicular or central nervous system involvement clinically. A complete blood count shows anemia and thrombocytopenia with a leukocyte count containing numerous large mononuclear cells with scant basophilic cytoplasm, fine chromatin and indistinct nucleoli. Bone marrow aspirate is hypercellular with more than 90% such cells, which are myeloperoxidase negative and periodic acid-Schiff positive in a block pattern. Flow cytometry shows they express terminal deoxynucleotidyl transferase, CD10, CD19, CD22 and cytoplasmic CD79a without surface immunoglobulin, and karyotype and FISH demonstrate t(12;21)(p13;q22) producing an ETV6-RUNX1 fusion.',
 labs:[['Hemoglobin','6.9 g/dL'],['Platelets','24,000/mm³'],['WBC','32,000/mm³ with 78% blasts'],['Marrow blasts','>90%'],['Myeloperoxidase','negative'],['Immunophenotype','TdT+, CD10+, CD19+, CD22+'],['Surface immunoglobulin','absent'],['Karyotype/FISH','t(12;21), ETV6-RUNX1'],['LDH','1,180 U/L'],['Uric acid','7.8 mg/dL']],
 ask:'Which statement best describes this disease?',
 c:[
  ['T-cell ALL with a mediastinal mass', 'T-ALL occurs in adolescents and is CD3+, not CD19+.'],
  ['Precursor B-cell acute lymphoblastic leukemia, the most common childhood cancer, with a favorable prognosis linked to t(12;21)', 'Correct. ALL is the most common cancer in children (peak ages 2–5), more common in Down syndrome. B-ALL blasts are TdT+, CD10+, CD19+. Good prognosis: t(12;21) (ETV6-RUNX1) and hyperdiploidy; poor: t(9;22) Philadelphia. CNS and testes are sanctuary sites needing intrathecal therapy. Tumor lysis can raise uric acid.'],
  ['Acute myeloid leukemia with Auer rods', 'AML blasts are myeloperoxidase-positive and TdT-negative.'],
  ['Chronic lymphocytic leukemia', 'CLL affects older adults with mature CD5+ B cells.'],
  ['Chronic myeloid leukemia', 'CML has t(9;22) and mature myeloid cells.'],
  ['Burkitt lymphoma', 'Burkitt cells are TdT-negative with t(8;14).']
 ], a:1,
 k:'B-ALL: children 2–5, TdT+, CD10+, CD19+; good prognosis t(12;21), hyperdiploidy; poor t(9;22). Associated with Down syndrome. CNS/testes sanctuary sites.'
},
{
 id:'hm58', s:'Heme & onc', d:'Immunology',
 q:'A 38-year-old man with intermediate-risk acute myeloid leukemia in first complete remission undergoes allogeneic hematopoietic stem cell transplantation using peripheral blood stem cells from his 10/10 HLA-matched sister, after myeloablative conditioning with busulfan and cyclophosphamide. He receives standard prophylaxis with tacrolimus and methotrexate, together with antibacterial, antifungal and antiviral prophylaxis. Neutrophil engraftment occurs on day 16 and his counts continue to recover. On day 21 after transfusion-independent engraftment, he develops a pruritic, blanching maculopapular erythematous rash that begins on the palms and soles and the pinnae of both ears and spreads over 2 days to involve the cheeks, upper trunk and the nape of the neck, covering about 40% of his body surface area without bullae or desquamation. On the same day he begins passing large-volume watery green diarrhea, increasing to 2.4 liters a day, with crampy periumbilical pain and nausea, and by day 24 his sclerae are icteric. He has received no new drugs in the preceding 2 weeks apart from his established prophylaxis, and he had no reaction to any of them earlier. Stool studies for Clostridioides difficile toxin, culture, norovirus and rotavirus are negative, and blood and stool cytomegalovirus PCR are undetectable. Upper endoscopy with duodenal biopsy shows crypt epithelial cell apoptosis with crypt dropout, and a punch biopsy of involved forearm skin shows vacuolar degeneration of the basal layer with scattered dyskeratotic, apoptotic keratinocytes, some with adjacent lymphocytes abutting them, and a sparse perivascular lymphocytic infiltrate; direct immunofluorescence is negative. Chimerism studies on peripheral blood show 100% donor cells.',
 labs:[['Total bilirubin','5.8 mg/dL'],['Alkaline phosphatase','412 U/L'],['ALT','96 U/L'],['Stool volume','2.4 L/day'],['Skin involvement','~40% body surface'],['Chimerism','100% donor'],['C. difficile toxin','negative'],['CMV PCR','undetectable'],['Neutrophil engraftment','day 16'],['Skin biopsy','apoptotic keratinocytes, basal vacuolization']],
 ask:'Which cells are causing this reaction?',
 c:[
  ['Preformed recipient antibodies against donor HLA', 'This causes hyperacute rejection of solid organs.'],
  ['Donor B cells making antibodies against recipient red cells', 'This can cause hemolysis but not this pattern.'],
  ['Recipient T cells attacking the donor marrow', 'This would cause graft rejection with falling counts.'],
  ['Cytomegalovirus infection of the gut and liver', 'CMV can cause diarrhea and hepatitis, but the skin biopsy and timing fit GVHD.'],
  ['Drug reaction to chemotherapy', 'This would not explain the biopsy findings in three organs.'],
  ['Donor T cells that recognize the recipient\'s tissues as foreign', 'Correct. Graft-versus-host disease occurs when immunocompetent donor T cells (in stem cell, bone marrow, or nonirradiated blood products) attack host tissues: skin (rash on palms, soles), gut (diarrhea) and liver (cholestasis). Even HLA-matched siblings differ in minor histocompatibility antigens. Treat with steroids; prevent with immunosuppression and irradiated blood products for at-risk patients.']
 ], a:5,
 k:'GVHD: donor T cells attack host (skin rash on palms/soles, diarrhea, cholestatic liver injury); after allogeneic stem cell transplant or non-irradiated blood. Graft-versus-tumor effect is beneficial.'
},
{
 id:'hm59', s:'Heme & onc', d:'Immunology',
 q:'A 24-year-old man with relapsed precursor B-cell acute lymphoblastic leukemia receives an infusion of his own T cells that were genetically engineered to express a receptor that recognizes CD19. Two days later he develops fever to 40.1°C, rigors, muscle aches and light-headedness. Blood cultures are drawn and broad-spectrum antibiotics are started. Over the next 12 hours his blood pressure falls to 82/48 mm Hg despite 3 L of IV fluid, and he needs supplemental oxygen at 4 L/min. He is alert and oriented, with normal handwriting and no tremor. A chest x-ray shows small bilateral pleural effusions. Blood cultures later show no growth.',
 labs:[['Leukocyte count','1,100/µL'],['Ferritin','14,800 ng/mL'],['C-reactive protein','24 mg/dL'],['Serum interleukin-6','Markedly elevated'],['Fibrinogen','140 mg/dL'],['Creatinine','1.6 mg/dL'],['Lactate','2.9 mmol/L']],
 ask:'Which mechanism best explains this reaction, and which treatment targets it?',
 c:[
  ['Release of potassium, phosphate and uric acid from dying blasts; give rasburicase', 'Tumor lysis syndrome causes electrolyte problems and kidney injury, not fever with shock and high IL-6.'],
  ['Gram-negative endotoxin triggers septic shock; broaden antibiotics only', 'Infection must be covered, but cultures are negative and the timing and IL-6 level fit cytokine release syndrome.'],
  ['Preformed antibodies against donor HLA in the infused product; give IVIG', 'The cells are autologous, so there is no HLA mismatch.'],
  ['IgE against a component of the infusion degranulates mast cells; give epinephrine', 'Anaphylaxis occurs within minutes, with urticaria and wheezing.'],
  ['Activated CAR T cells and the macrophages they stimulate release large amounts of cytokines, especially IL-6, causing capillary leak and shock; give tocilizumab, an IL-6 receptor antibody', 'Correct. Cytokine release syndrome occurs days after chimeric antigen receptor (CAR) T-cell or bispecific T-cell engager therapy. When CAR T cells meet CD19+ cells they activate (without needing MHC), proliferate and release IFN-γ and other cytokines that activate macrophages, which release IL-6, IL-1 and more. Fever, hypotension, hypoxia, high ferritin and CRP follow. Tocilizumab blocks the IL-6 receptor; corticosteroids are added for severe cases. A separate neurotoxicity syndrome (ICANS) can cause confusion and aphasia.'],
  ['TNF-α release from T cells alone; give infliximab', 'IL-6 is the main driver and the target of first-line therapy.'],
  ['Donor T cells attack host skin, gut and liver; give high-dose corticosteroids', 'Graft-versus-host disease needs allogeneic donor T cells; these are his own cells.']
 ], a:4,
 k:'CAR-T cytokine release syndrome: days after infusion, fever, hypotension, hypoxia, ↑ferritin/CRP/IL-6; treat with tocilizumab (anti-IL-6R) ± steroids; also ICANS neurotoxicity.'
},
{
 id:'hm60', s:'Heme & onc', d:'Biochemistry',
 q:'A 16-year-old boy with a high-grade osteosarcoma of the distal femur is admitted for the second cycle of neoadjuvant chemotherapy, which includes a high-dose intravenous infusion of a folate antagonist given at 12 g/m² over 4 hours. The protocol requires that his urine output exceed 100 mL/m² per hour and that his urine pH be kept above 7.0 with intravenous fluids containing sodium bicarbonate, because the drug and its 7-hydroxy metabolite are poorly soluble and crystallize in acidic tubular fluid. His baseline creatinine is 0.8 mg/dL, he has no pleural effusion or ascites that could act as a third-space reservoir, and all nonsteroidal anti-inflammatory drugs, trimethoprim-sulfamethoxazole, penicillins and proton pump inhibitors have been withheld because they reduce renal tubular secretion of the drug. Beginning exactly 24 hours after the start of the infusion, he receives a second agent every 6 hours, initially intravenously and later orally. This second agent is a reduced, already-formylated folate that does not require reduction by the enzyme the first drug inhibits, and it enters cells through the same reduced folate carrier, restoring the tetrahydrofolate pools needed for thymidylate and purine synthesis in normal marrow and gastrointestinal mucosa. Plasma concentrations of the first drug are measured at 24, 48 and 72 hours, and the dose and duration of the second agent are adjusted upward if clearance is delayed; the team notes that a markedly elevated 48-hour level with rising creatinine would prompt administration of a recombinant bacterial enzyme that hydrolyzes the drug into inactive metabolites. The ward pharmacist asks the student why giving the second drug does not simply abolish the antitumor effect of the first.',
 labs:[['Methotrexate dose','12 g/m² over 4 hours'],['24-hour methotrexate level','9.8 µmol/L'],['48-hour methotrexate level','0.6 µmol/L'],['72-hour methotrexate level','0.08 µmol/L'],['Urine pH','7.4'],['Urine output','130 mL/m²/h'],['Creatinine','0.8 mg/dL'],['Third-space fluid','none'],['Leucovorin schedule','every 6 hours from hour 24'],['Mucositis grade','1']],
 ask:'Why does the second drug protect normal cells without simply canceling the effect of the first?',
 c:[
  ['It inhibits thymidylate synthase', 'This is 5-FU, and it would add toxicity.'],
  ['It blocks methotrexate uptake into tumor cells', 'This is not how leucovorin works.'],
  ['It is mesna, which binds toxic metabolites in the bladder', 'Mesna protects against cyclophosphamide hemorrhagic cystitis.'],
  ['It is folinic acid, which supplies reduced folate downstream of dihydrofolate reductase, rescuing normal cells that take it up after the tumor has been exposed', 'Correct. Methotrexate inhibits dihydrofolate reductase, blocking production of tetrahydrofolate needed for purine and thymidine synthesis. Leucovorin (folinic acid) is already reduced, so it bypasses DHFR and restores folate in normal cells (marrow, gut) when given after a set exposure time. Alkaline urine and hydration prevent methotrexate crystal nephropathy. Glucarpidase can break down methotrexate in kidney failure.'],
  ['It is folic acid, which must be reduced by DHFR', 'Folic acid needs DHFR, which is blocked.'],
  ['It is dexrazoxane, which chelates iron in the heart', 'Dexrazoxane protects against anthracycline cardiotoxicity.']
 ], a:3,
 k:'Methotrexate: DHFR inhibitor. Leucovorin (folinic acid) rescue bypasses DHFR in normal cells; alkalinize urine and hydrate. Glucarpidase cleaves MTX in renal failure. Leucovorin enhances 5-FU.'
},
{
 id:'hm61', s:'Heme & onc', d:'Physiology',
 q:'In a coagulation laboratory, plasma from four patients is tested. Patient 1 lacks factor VII: the prothrombin time is long but the activated partial thromboplastin time is normal. Patient 2 lacks factor IX: aPTT is long and PT is normal. Patient 3 lacks factor X: both are long. Patient 4 lacks factor XII: aPTT is very long, but the patient has never had abnormal bleeding.',
 ex:[{t:'table',title:'Coagulation results',head:['Patient','Missing factor','PT','aPTT','Clinical bleeding'],rows:[['1','VII','Prolonged','Normal','Yes'],['2','IX','Normal','Prolonged','Yes'],['3','X','Prolonged','Prolonged','Yes'],['4','XII','Normal','Very prolonged','No']]}],
 ask:'Which statement best explains why patient 4 does not bleed?',
 c:[
  ['Factor XII deficiency is offset by a rise in factor VIII', 'This is not the mechanism.'],
  ['In the body, clotting starts with tissue factor and factor VII, and thrombin then activates factor XI directly, so factor XII is not needed', 'Correct. The aPTT tests the intrinsic pathway (XII, XI, IX, VIII) and common pathway (X, V, II, fibrinogen); the PT tests the extrinsic (VII) and common pathways. In vivo, tissue factor–VIIa starts clotting, and thrombin feeds back to activate XI, V and VIII. So factor XII (and prekallikrein, HMWK) deficiency prolongs the aPTT without bleeding.'],
  ['Factor XII is part of the common pathway', 'The common pathway is X, V, II and fibrinogen.'],
  ['The aPTT result is a laboratory error', 'The test is correct; the factor is not needed in vivo.'],
  ['Patient 4 has an inhibitor that blocks bleeding', 'Inhibitors cause bleeding.'],
  ['Factor XII is required only for platelet plug formation', 'Platelet plugs depend on vWF and GpIb, not factor XII.']
 ], a:1,
 k:'PT = extrinsic (VII) + common (X, V, II, I); aPTT = intrinsic (XII, XI, IX, VIII) + common. In vivo clotting starts with TF–VIIa; XII deficiency prolongs aPTT without bleeding.'
},
{
 id:'hm62', s:'Heme & onc', d:'Pathology',
 q:'A 52-year-old man who was born and raised on Kyushu in southern Japan and emigrated 15 years ago presents with 3 months of an enlarging skin rash, generalized swollen glands and fatigue. The rash consists of infiltrated violaceous plaques and several nodules over the trunk and upper arms, some with scale, and a biopsy shows a dense dermal and epidermotropic infiltrate of atypical lymphocytes forming small intraepidermal collections. He has generalized non-tender lymphadenopathy up to 2.5 cm in the cervical, axillary and inguinal chains, and a spleen palpable 5 cm below the costal margin. Over the past month he has become constipated, excessively thirsty and intermittently confused, and his wife reports he has been sleeping much of the day. He also mentions that he received multiple blood transfusions as a child after a bicycle accident, and that his mother, who was from the same prefecture, breastfed him for 2 years; a maternal uncle died of an unspecified \'blood cancer\'. He has no history of eczema since childhood, no HIV risk factors and no travel to the Caribbean. On examination he is somnolent but rousable with dry mucous membranes. Laboratory studies show marked hypercalcemia with a suppressed parathyroid hormone and an elevated parathyroid hormone-related peptide, an elevated lactate dehydrogenase, and lytic lesions in the skull and vertebrae on skeletal imaging. The peripheral blood smear shows numerous lymphocytes of medium size with grossly convoluted, multilobated nuclei resembling flower petals or clover leaves, and flow cytometry demonstrates a clonal population that is CD3 positive, CD4 positive, CD25 positive and CD7 negative. Serology for a human retrovirus is positive and clonal proviral integration is demonstrated in the tumor cells.',
 labs:[['Calcium','14.2 mg/dL'],['Parathyroid hormone','suppressed'],['PTH-related peptide','elevated'],['LDH','1,640 U/L'],['WBC','24,800/mm³ with flower cells'],['Immunophenotype','CD3+, CD4+, CD25+, CD7−'],['Retroviral serology','positive'],['Proviral integration','clonal'],['Skeletal survey','lytic lesions'],['Creatinine','1.8 mg/dL']],
 ask:'Which statement best describes this disease?',
 c:[
  ['Mycosis fungoides', 'Mycosis fungoides is a CD4 skin lymphoma with cerebriform (Sézary) cells but is not linked to HTLV-1.'],
  ['Burkitt lymphoma', 'Burkitt is a B-cell lymphoma with t(8;14).'],
  ['Adult T-cell leukemia/lymphoma caused by a retrovirus whose Tax protein drives T-cell proliferation', 'Correct. HTLV-1 (endemic in Japan, the Caribbean, West Africa) is spread by breastfeeding, blood and sex. Its Tax protein activates host genes (IL-2, IL-2R) and inactivates p53. Adult T-cell leukemia/lymphoma features CD4+ "flower cells," skin lesions, lymphadenopathy, lytic bone lesions and hypercalcemia (PTHrP, RANKL). HTLV-1 also causes tropical spastic paraparesis.'],
  ['Hairy cell leukemia', 'Hairy cell leukemia is a B-cell neoplasm (CD11c, TRAP+) with marrow fibrosis.'],
  ['Multiple myeloma', 'Myeloma involves plasma cells.'],
  ['Chronic lymphocytic leukemia', 'CLL cells are CD5+ B cells with smudge cells.']
 ], a:2,
 k:'Adult T-cell leukemia/lymphoma: HTLV-1 (Japan, Caribbean), Tax protein; CD4+ CD25+ "flower cells," skin lesions, lymphadenopathy, hypercalcemia, lytic bone lesions. HTLV-1 also causes tropical spastic paraparesis.'
},
{
 id:'im35', s:'Immunology', d:'Immunology',
 q:'A 6-year-old girl is referred after a fifth serious bacterial infection. She had pneumococcal pneumonia with empyema at ages 2 and 4, Haemophilus influenzae type b meningitis at age 3 despite complete vaccination, and meningococcal sepsis at age 5, and she has had recurrent purulent sinusitis between these episodes. At age 5 she also developed hematuria, periorbital edema and hypertension; kidney biopsy showed a membranoproliferative pattern with granular deposits of immunoglobulin and complement along capillary walls. She has had no unusual viral, fungal or mycobacterial infections, and no thrush. Her parents are unrelated, and a brother died of sepsis in infancy. Growth is at the 25th percentile. Immunoglobulin levels, vaccine-specific antibody titers, lymphocyte subsets and the neutrophil oxidative burst are all normal, and HIV testing is negative. Complement studies show an undetectable total hemolytic complement activity and an undetectable alternative pathway activity, with a profoundly low level of the central component shared by all three activation pathways; factor B and factor H are normal. Her immunologist explains which of the many jobs of complement she has lost, and why both pyogenic infection and immune complex kidney disease follow from the same defect. Her parents ask whether the kidney disease and the infections are two separate problems or one, and whether her younger sister should have complement testing before she starts school.',
 labs:[['CH50','< 10 units (undetectable)'],['AH50','< 10 units (undetectable)'],['C3','4 mg/dL (normal 90–180)'],['C4','24 mg/dL (normal)'],['Factor B','Normal'],['Factor H','Normal'],['IgG, IgA, IgM','Normal for age'],['Pneumococcal titers','Protective'],['Dihydrorhodamine assay','Normal'],['Kidney biopsy','Membranoproliferative with C3 deposits']],
 ask:'Which functions are lost because of her deficiency?',
 c:[
  ['Protection of red cells from complement lysis', 'This is DAF/CD59 deficiency in PNH.'],
  ['Antibody production', 'Antibody levels are normal.'],
  ['Only membrane attack complex formation, causing isolated Neisseria infections', 'Terminal (C5–C9) deficiencies cause only Neisseria infections.'],
  ['Control of C1 activation, causing angioedema', 'This is C1 esterase inhibitor deficiency.'],
  ['Opsonization of encapsulated bacteria and clearance of immune complexes, along with membrane attack complex formation', 'Correct. C3 is the meeting point of all complement pathways. Its cleavage product C3b opsonizes bacteria and helps clear immune complexes; without it, C5–C9 (MAC) cannot form. C3 deficiency causes severe, recurrent pyogenic infections (encapsulated organisms) and immune complex diseases such as glomerulonephritis.'],
  ['Neutrophil oxidative killing', 'This is chronic granulomatous disease.']
 ], a:4,
 k:'C3 deficiency: loss of C3b opsonization and immune complex clearance + no MAC → severe recurrent pyogenic infections (encapsulated bacteria) and immune complex GN. Low CH50 and AH50.'
},
{
 id:'im36', s:'Immunology', d:'Immunology',
 q:'A laboratory dissects complement activation using serum from healthy donors and a panel of activating surfaces. In the first condition, sheep red cells coated with rabbit IgM are added to fresh serum; hemolysis occurs, and it is abolished when serum is depleted of C1q, C4 or C2. In the second condition, purified lipopolysaccharide from a gram-negative bacterium is added to serum that has been depleted of C1q, C4 and C2 by immunoadsorption; C3 is nevertheless consumed and the terminal components are activated, and this consumption is abolished by removing factor B, factor D or properdin. In a third condition, yeast mannan is added, and activation begins with a serum lectin that binds terminal mannose residues and uses associated serine proteases to cleave C4 and C2, generating the same convertase as the first condition. In a fourth condition, serum is simply incubated at 37°C with no activator, and a slow spontaneous hydrolysis of C3 to a C3b-like molecule is detected, which is rapidly inactivated by factor H and factor I unless a protected surface is present.',
 labs:[['Hemolysis, IgM-coated cells','Abolished by C1q, C4 or C2 depletion'],['C3 consumption with LPS','Present despite C1q/C4/C2 depletion'],['LPS activation after factor B removal','Abolished'],['LPS activation after properdin removal','Markedly reduced'],['Mannan activation','Requires MBL-associated serine proteases'],['Convertase, classical and lectin','C4b2a'],['Convertase, alternative','C3bBb'],['Spontaneous C3 hydrolysis at 37°C','Detected ("tickover")'],['Regulation of fluid-phase C3b','Factor H and factor I'],['Terminal pathway','Common to all three']],
 ask:'Which statement best compares the classical and alternative pathways?',
 c:[
  ['The classical pathway is triggered by IgM or IgG bound to antigen; the alternative pathway is triggered directly by microbial surfaces and spontaneous C3 hydrolysis', 'Correct. Classical: antigen–antibody complexes (IgM, IgG) activate C1, which cleaves C4 and C2 (C3 convertase C4b2a). Alternative: spontaneous C3 hydrolysis plus microbial surfaces, factor B and D (C3 convertase C3bBb, stabilized by properdin). Lectin: mannose-binding lectin binds microbial sugars and uses MASPs to cleave C4 and C2. All converge on C3.'],
  ['The classical pathway requires factor B', 'Factor B is part of the alternative pathway.'],
  ['The classical pathway is triggered by mannose-binding lectin', 'MBL triggers the lectin pathway.'],
  ['Both pathways require antibody binding to start', 'The alternative pathway does not require antibody.'],
  ['The alternative pathway produces a different membrane attack complex', 'All pathways form the same C5b-9 MAC.'],
  ['The alternative pathway uses C1q, C2 and C4', 'These are classical pathway components.']
 ], a:0,
 k:'Complement: classical (IgM/IgG + C1 → C4b2a), alternative (spontaneous C3, microbial surfaces, factor B/D, properdin → C3bBb), lectin (MBL → C4b2a). All converge on C3 → C5 → MAC.'
},
{
 id:'im37', s:'Immunology', d:'Immunology',
 q:'A 26-year-old man underwent splenectomy 3 years ago for a shattered spleen after a motorcycle crash. He was discharged from the trauma service without vaccination and has had no primary care since. Twelve hours ago he developed fever and rigors, and over the next few hours he became confused. His girlfriend brings him in obtunded. Temperature is 39.9°C, pulse is 134/min, blood pressure is 74/38 mm Hg and respirations are 32/min. He has a spreading purpuric rash over the trunk and limbs with areas of early necrosis at the fingertips, and nuchal rigidity is absent. He is intubated, resuscitated and started on vancomycin and ceftriaxone within 30 minutes. Blood cultures drawn on arrival grow gram-positive, lancet-shaped diplococci in both bottles within 6 hours. The peripheral smear shows red cells containing small round dark purple inclusions, occasional target cells and a leukocyte count with toxic granulation; the buffy coat smear shows visible organisms within neutrophils. He asks, once extubated, why losing his spleen left him vulnerable to a sudden overwhelming infection of this kind and which vaccines he now needs. His girlfriend asks whether the infection could have been prevented and why no one warned him after the crash that an ordinary pneumococcal infection could kill him within a day.',
 labs:[['White blood cells','1,900/mm³ with 38% bands'],['Platelets','42,000/mm³'],['INR','1.9'],['Fibrinogen','96 mg/dL'],['Lactate','6.2 mmol/L'],['Creatinine','2.8 mg/dL'],['Blood cultures','Gram-positive diplococci'],['Peripheral smear','Howell-Jolly bodies, target cells'],['Buffy coat smear','Intracellular organisms'],['Vaccination history','None after splenectomy']],
 ask:'Why is he especially vulnerable to this infection?',
 c:[
  ['The spleen is the only site of antibody class switching', 'Class switching occurs in all secondary lymphoid organs.'],
  ['The spleen is needed for T-cell maturation', 'T cells mature in the thymus.'],
  ['The spleen makes complement proteins', 'Complement is mostly made by the liver.'],
  ['The spleen produces lysozyme in secretions', 'Lysozyme is in tears and saliva.'],
  ['The spleen is the main source of neutrophils', 'Neutrophils come from bone marrow.'],
  ['The spleen removes opsonized encapsulated bacteria and is a major site of IgM production against capsules', 'Correct. The spleen filters blood, clears bacteria coated with C3b and antibody, and its marginal zone B cells make IgM against polysaccharide capsules. After splenectomy, patients risk overwhelming sepsis from encapsulated organisms (S pneumoniae, H influenzae type b, N meningitidis, Salmonella). Howell-Jolly bodies show loss of splenic filtering. Vaccinate and give urgent antibiotics for fever.']
 ], a:5,
 k:'Asplenia: loss of filtering of opsonized encapsulated bacteria and marginal zone IgM → overwhelming sepsis (S pneumoniae, Hib, N meningitidis, Salmonella). Howell-Jolly bodies, target cells. Vaccinate.'
},
{
 id:'im38', s:'Immunology', d:'Immunology',
 q:'An immunology class is shown a classic experiment. A purified monoclonal IgG1 antibody directed against diphtheria toxin is incubated with the protease papain in the presence of cysteine, and the digest is separated by size-exclusion chromatography into three peaks. The two identical smaller fragments each bind the toxin in solution with the same affinity as the intact antibody and neutralize it in a cell-based assay, but neither precipitates the toxin from solution, fixes complement in a hemolytic assay, nor binds to macrophage surface receptors in a rosetting assay. The third fragment does not bind the toxin at all, yet it binds purified C1q in a plate assay, attaches to Fc receptors on monocytes, is bound by staphylococcal protein A, and is actively transported across the placenta when injected into pregnant guinea pigs, appearing in fetal serum within 48 hours. When the experiment is repeated with pepsin instead of papain, a single divalent fragment is recovered that both binds and precipitates the toxin, while the remaining heavy-chain material is degraded into small peptides. The students are asked to identify the third papain fragment and explain which antibody functions depend on it.',
 labs:[['Fragments after papain','Three (two identical, one distinct)'],['Toxin binding, small fragments','Equal to intact IgG'],['Toxin binding, third fragment','None'],['C1q binding, third fragment','Present'],['Macrophage receptor binding','Third fragment only'],['Placental transfer','Third fragment only'],['Protein A binding','Third fragment only'],['Pepsin digestion','One divalent binding fragment'],['Precipitation of toxin','Divalent fragments only'],['Complement hemolysis','Intact IgG and third fragment']],
 ask:'Which statement best describes the third fragment?',
 c:[
  ['It contains the hypervariable regions that bind antigen', 'Hypervariable regions are in Fab.'],
  ['It is the secretory component that protects IgA', 'Secretory component is attached to IgA.'],
  ['It is the J chain that links IgM pentamers', 'IgG has no J chain.'],
  ['It contains only light chains', 'Light chains are part of Fab.'],
  ['It is a Fab fragment containing the variable regions', 'Fab binds antigen.'],
  ['It is the Fc fragment, made of the constant regions of the heavy chains, which determines effector functions', 'Correct. Papain cleaves IgG into two Fab fragments (light chain + VH and CH1; antigen binding, with the hypervariable regions forming the paratope) and one Fc fragment (CH2 and CH3 of both heavy chains). Fc binds complement (C1q), Fc receptors on phagocytes and NK cells (opsonization, ADCC), FcRn (placental transfer) and determines isotype.']
 ], a:5,
 k:'Antibody: Fab (light chain + VH/CH1; antigen binding, idiotype) and Fc (CH2/CH3 heavy chains; complement, Fc receptors, placental transfer, isotype). Papain → 2 Fab + Fc.'
},
{
 id:'im39', s:'Immunology', d:'Biochemistry',
 q:'A 44-year-old woman with class IV lupus nephritis and a creatinine of 1.8 mg/dL is started on an immunosuppressant after induction with corticosteroids. The drug is a prodrug ester that is hydrolyzed to an acid, which reversibly and selectively inhibits inosine monophosphate dehydrogenase, the rate-limiting enzyme that converts inosine monophosphate to xanthosine monophosphate on the way to guanine nucleotides. Her nephrologist explains that lymphocytes are affected far more than most tissues because, unlike enterocytes, hepatocytes or marrow stromal cells, they have little hypoxanthine-guanine phosphoribosyltransferase activity and therefore cannot recycle preformed bases to make guanine nucleotides when the main route is blocked. Six weeks later she reports four or five loose stools daily and crampy abdominal pain, and her white cell count has fallen from 7,200 to 3,100/mm³ with an absolute lymphocyte count of 480/µL. Her proteinuria has improved from 3.8 to 1.2 g/day. She is counseled that the drug is teratogenic and that two forms of contraception are required, and she asks why a drug aimed at one enzyme causes both her diarrhea and her low counts while sparing most of her other tissues. She also asks whether the diarrhea means the drug must be stopped, whether a lower dose or a different formulation would help, and how her counts should be monitored while the dose is adjusted.',
 labs:[['White blood cells','3,100/mm³ (was 7,200)'],['Absolute lymphocytes','480/µL'],['Hemoglobin','11.2 g/dL'],['Platelets','190,000/mm³'],['Creatinine','1.6 mg/dL'],['Urine protein','1.2 g/day (was 3.8)'],['C3 and C4','Rising toward normal'],['Anti-dsDNA','Falling'],['CMV PCR','Not detected'],['Pregnancy test','Negative']],
 ask:'Why are lymphocytes more affected than other cells?',
 c:[
  ['Lymphocytes rely on the de novo purine synthesis pathway rather than the salvage pathway for guanine nucleotides', 'Correct. Mycophenolate mofetil inhibits IMP dehydrogenase, which converts IMP to xanthosine monophosphate on the way to GMP. Lymphocytes depend on de novo purine synthesis, so their proliferation is blocked. Side effects: GI upset, marrow suppression, infections (CMV), teratogenicity (pregnancy test and contraception required). It is used for transplant rejection and lupus nephritis.'],
  ['Lymphocytes lack purine nucleoside phosphorylase', 'PNP deficiency causes a T-cell immunodeficiency, but that is not how the drug acts.'],
  ['Lymphocytes lack the de novo pathway and use only salvage', 'The reverse is true.'],
  ['Lymphocytes depend on dihydrofolate reductase', 'This is the target of methotrexate.'],
  ['Lymphocytes depend on thymidylate synthase', 'This is the target of 5-FU.'],
  ['Lymphocytes rely on calcineurin for nucleotide synthesis', 'Calcineurin regulates IL-2 transcription.']
 ], a:0,
 k:'Mycophenolate: inhibits IMP dehydrogenase (↓GMP) → lymphocytes depend on de novo purine synthesis. Adverse: GI upset, myelosuppression, CMV, teratogen. Used for transplant, lupus nephritis.'
},
{
 id:'mu45', s:'Multisystem', d:'Microbiology',
 q:'A 32-year-old woman returns from a trip to Puerto Rico with high fever, severe headache, pain behind the eyes, and bone and muscle pain so intense that she can barely move. On day 5 her fever breaks, but she develops abdominal pain, vomiting and bleeding gums. Her blood pressure is low and her abdomen shows fluid. She had a similar but milder illness 2 years ago after a trip to Thailand.',
 labs:[['Platelets','28,000/μL'],['Hematocrit','52% (baseline 40%)'],['White cells','2,400/μL'],['AST','280 U/L'],['Albumin','2.6 g/dL'],['Tourniquet test','Positive']],
 ask:'Which mechanism best explains the severity of this second infection?',
 c:[
  ['Autoimmune destruction of platelets alone', 'This does not explain plasma leakage.'],
  ['Reactivation of a latent virus in the liver', 'Dengue does not become latent.'],
  ['Toxin produced by the mosquito', 'Mosquitoes transmit the virus; they do not produce a toxin.'],
  ['Non-neutralizing antibodies from the earlier infection with a different serotype enhance viral entry into monocytes (antibody-dependent enhancement)', 'Correct. Dengue virus (flavivirus, Aedes mosquitoes) has 4 serotypes. A second infection with a different serotype can cause severe dengue: antibodies bind but do not neutralize, aiding entry into Fc receptor–bearing cells. Cytokines cause plasma leakage (high hematocrit, low albumin, effusions), thrombocytopenia and bleeding, often when fever ends. Supportive care with careful fluids; avoid NSAIDs.'],
  ['A bacterial superinfection', 'The pattern fits severe dengue.'],
  ['Lack of any immune memory from the first infection', 'Prior infection produced antibodies that worsened this one.']
 ], a:3,
 k:'Dengue: flavivirus, Aedes; fever, retro-orbital pain, severe myalgia ("breakbone"); severe dengue with second serotype (antibody-dependent enhancement) → plasma leak (↑Hct), thrombocytopenia, bleeding. Avoid NSAIDs.'
},
{
 id:'mu46', s:'Multisystem', d:'Genetics',
 q:'A 7-year-old boy is reviewed in a multidisciplinary clinic. His seizures began at 5 months of age as clusters of sudden flexion of the trunk and arms on waking, with hypsarrhythmia on electroencephalography at the time; he now has focal seizures with impaired awareness, partially controlled on two medications. He attends a mainstream school with support, reads 2 years below his age level, and has repetitive behaviors and poor social reciprocity. Examination of the skin under a Wood lamp shows five hypopigmented, leaf-shaped macules 1 to 3 cm long on the trunk and thighs, about 25 small firm red-brown papules distributed over the nasolabial folds, nose and cheeks that appeared from age 4 and have increased, a 4 cm flesh-colored, thickened, orange-peel plaque over the lumbosacral region, and a fibrous papule on the forehead. Two toenails have periungual fibromas. Brain MRI shows multiple subependymal nodules along the lateral ventricles, several of them calcified, and cortical and subcortical tubers; one nodule near the foramen of Monro has enlarged from 6 to 13 mm over 18 months with early contrast enhancement. An echocardiogram in infancy had shown two intramural masses that have since regressed and are no longer visible. Renal ultrasonography shows four echogenic lesions containing fat on CT, the largest 3.5 cm. His mother has three similar facial papules and one hypopigmented macule, and a pathogenic variant is identified in the family.',
 labs:[['Seizure onset','5 months, infantile spasms'],['Hypopigmented macules','Five, ash-leaf shaped'],['Facial papules','About 25 angiofibromas'],['Lumbosacral plaque','Shagreen patch, 4 cm'],['Brain MRI','Subependymal nodules and cortical tubers'],['Periventricular nodule','Enlarging, 13 mm, enhancing'],['Infant echocardiogram','Two masses, since regressed'],['Renal lesions','Four fat-containing, largest 3.5 cm'],['Family history','Mother similarly affected'],['Inheritance','Autosomal dominant']],
 ask:'Which mechanism best explains the tumors in many organs?',
 c:[
  ['Loss of merlin, a cytoskeletal protein', 'This is neurofibromatosis type 2.'],
  ['Loss of neurofibromin, which increases Ras activity', 'This is neurofibromatosis type 1.'],
  ['Loss of hamartin or tuberin function, which leads to unchecked mTOR signaling and cell growth', 'Correct. Tuberous sclerosis is autosomal dominant (TSC1 hamartin, TSC2 tuberin), with variable expression. The TSC1/2 complex normally inhibits mTOR through Rheb. Loss causes hamartomas: cortical tubers, subependymal nodules and giant cell astrocytoma, cardiac rhabdomyomas, renal angiomyolipomas, facial angiofibromas, ash-leaf spots, shagreen patches and seizures. mTOR inhibitors (everolimus, sirolimus) shrink lesions.'],
  ['Loss of a DNA repair gene', 'TSC genes regulate growth signaling.'],
  ['Activating GNAQ mutation in a facial nerve distribution', 'This is Sturge-Weber syndrome.'],
  ['Loss of VHL, which stabilizes HIF', 'This is von Hippel-Lindau disease.']
 ], a:2,
 k:'Tuberous sclerosis (TSC1 hamartin/TSC2 tuberin, AD): ↑mTOR → cortical tubers, SEGA, cardiac rhabdomyoma, renal angiomyolipoma, facial angiofibromas, ash-leaf spots, shagreen patch, seizures. Treat mTOR inhibitors.'
},
{
 id:'mu47', s:'Multisystem', d:'Microbiology',
 q:'A 29-year-old man comes to the emergency department with 4 days of fever, severe headache, muscle aches and now confusion. Ten days ago he returned from a trip through rural Southeast Asia, where he hiked, swam in a river and stayed in a village guesthouse. He took no malaria prophylaxis. Temperature is 39.6°C, pulse is 118/min and blood pressure is 104/64 mm Hg. He is drowsy and disoriented but has no neck stiffness or focal deficits. The spleen is palpable 2 cm below the costal margin, and he is mildly jaundiced. A thick and thin blood smear shows ring forms in about 8% of red cells, with some cells containing two rings, and no other parasite stages; coarse granules are seen in some infected cells.',
 labs:[['Hemoglobin','8.6 g/dL'],['Platelets','42,000/µL'],['Glucose','52 mg/dL'],['Lactate','5.8 mmol/L'],['Creatinine','2.3 mg/dL'],['Total bilirubin','4.6 mg/dL'],['Arterial pH','7.28']],
 ask:'Which feature of this organism best explains the severity of his illness, and what is the most appropriate treatment?',
 c:[
  ['It replicates in hepatocytes throughout the illness, causing liver failure; give liposomal amphotericin B', 'The blood stage, not continuing liver infection, causes severe disease.'],
  ['It lyses red cells directly with a hemolysin, producing Maltese cross forms; give atovaquone-azithromycin', 'Maltese cross tetrads are seen in babesiosis.'],
  ['It produces a capsule that resists phagocytosis; give ceftriaxone', 'Malaria parasites are protozoa without capsules.'],
  ['Infected red cells express adhesive knob proteins that bind endothelium and sequester in the brain, kidneys and other organs; give intravenous artesunate', 'Correct. Plasmodium falciparum invades red cells of all ages, producing high parasitemia, and PfEMP1 knob proteins make infected cells stick to endothelium and to uninfected cells (rosetting). Sequestration causes microvascular obstruction with cerebral malaria, acute kidney injury, lactic acidosis and hypoglycemia. Only ring forms are usually seen in peripheral blood because later stages are sequestered. Severe malaria is treated with IV artesunate. P. vivax and P. ovale have dormant liver hypnozoites that need primaquine, and P. malariae causes a 72-hour fever cycle.'],
  ['It invades only old red cells, so parasitemia stays low; give oral chloroquine', 'P. malariae and P. vivax restrict their red cell preference; falciparum invades all ages and reaches high parasitemia.'],
  ['It multiplies inside neutrophils, causing morulae; give doxycycline', 'That describes Anaplasma or Ehrlichia.'],
  ['It forms dormant liver hypnozoites that reactivate; give primaquine after chloroquine', 'Hypnozoites belong to P. vivax and P. ovale and cause relapse, not severe sequestration.']
 ], a:3,
 k:'Severe falciparum malaria: PfEMP1 knobs → endothelial sequestration (cerebral malaria, AKI, lactic acidosis, hypoglycemia), high parasitemia, only ring forms on smear; IV artesunate.'
},
{
 id:'mu48', s:'Multisystem', d:'Microbiology',
 q:'A 26-year-old woman had a mild illness with low fever, a fine itchy rash, joint pain and red eyes without discharge while living in Brazil during her first trimester of pregnancy. Her baby is born with a very small head, a sloping forehead and overlapping skull bones. Brain imaging shows calcifications at the gray-white junction and thin cortex. The baby also has stiff joints and eye abnormalities.',
 labs:[['Infant head circumference','<3rd percentile'],['Infant IgM (flavivirus panel)','Positive for one virus'],['Maternal toxoplasma IgM','Negative'],['Infant CMV PCR','Negative']],
 ask:'Which organism most likely caused the infant\'s findings?',
 c:[
  ['Treponema pallidum', 'Congenital syphilis causes rash, snuffles and bone changes.'],
  ['Dengue virus', 'Dengue does not cause congenital microcephaly.'],
  ['Toxoplasma gondii', 'Toxoplasma causes diffuse calcifications, hydrocephalus and chorioretinitis; IgM is negative.'],
  ['Rubella virus', 'Rubella causes cataracts, deafness and PDA.'],
  ['Zika virus, a flavivirus spread by Aedes mosquitoes and sexual contact that infects neural progenitor cells', 'Correct. Zika virus causes a mild illness in adults (rash, conjunctivitis, arthralgia) but congenital Zika syndrome when acquired in pregnancy: severe microcephaly, subcortical calcifications, eye damage and joint contractures. It infects neural progenitor cells. It is spread by Aedes mosquitoes, sex and from mother to fetus. It is also linked to Guillain-Barré syndrome.'],
  ['Cytomegalovirus', 'CMV causes periventricular calcifications and hearing loss; PCR is negative.']
 ], a:4,
 k:'Zika: flavivirus (Aedes, sexual, vertical); mild adult illness; congenital Zika syndrome: severe microcephaly, subcortical calcifications, eye damage, contractures; Guillain-Barré association.'
},
{
 id:'mu49', s:'Multisystem', d:'Physiology',
 q:'An 84-year-old woman comes with her son for a comprehensive geriatric assessment. Over the past year she has lost 5 kg, about 9% of her body weight, without dieting; she reports feeling exhausted most days and says that everything she used to do now takes effort. Her usual gait speed over 4 m is 0.6 m/s, her grip strength is 12 kg in the dominant hand, and she reports no regular physical activity beyond walking within the house; she leaves the home less than once a week. She lives alone in a two-story house, has had two falls in 6 months without fracture, and takes nine regular medications including an anticholinergic for urinary urgency and a long-acting benzodiazepine for sleep. Examination shows a body mass index of 19 kg/m², reduced muscle bulk in the thighs and shoulders, a loss of 5 cm in height since age 60, orthostatic hypotension with a fall of 24 mm Hg systolic, and bilateral cataracts. Her Mini-Mental State Examination score is 29 of 30 and a depression screen is negative. Laboratory studies show a creatinine of 0.9 mg/dL with an estimated glomerular filtration rate of 52 mL/min/1.73 m², a normal hemoglobin, normal thyroid studies, normal vitamin B12 and a 25-hydroxyvitamin D of 18 ng/mL. Spirometry shows a preserved FEV1/FVC ratio with an increased residual volume. She asks which of her findings are an expected part of growing old and which are not.',
 labs:[['Weight change','−5 kg (9%) in 1 year'],['Gait speed','0.6 m/s'],['Grip strength','12 kg'],['Body mass index','19 kg/m²'],['Estimated glomerular filtration rate','52 mL/min/1.73 m²'],['Residual volume','Increased'],['Mini-Mental State Examination','29/30'],['Depression screen','Negative'],['Orthostatic systolic drop','24 mm Hg'],['25-hydroxyvitamin D','18 ng/mL']],
 ask:'Which change is a normal part of aging?',
 c:[
  ['An increase in total body water', 'Total body water decreases with age.'],
  ['A gradual decline in glomerular filtration rate, lung elasticity and muscle mass', 'Correct. Normal aging includes decreased GFR (often with stable creatinine because of less muscle), reduced lung elastic recoil (higher residual volume), loss of muscle mass (sarcopenia), lower bone mass, decreased thirst, slower drug clearance, and reduced sleep efficiency. Frailty (weight loss, exhaustion, slow walking, weakness, low activity) is a syndrome of reduced reserve and is not inevitable.'],
  ['A rise in lean body mass', 'Lean mass decreases and fat increases.'],
  ['Depression is an expected part of aging', 'Depression is common but not normal and should be treated.'],
  ['Increased hepatic drug clearance', 'Drug clearance generally decreases.'],
  ['Severe memory loss that impairs daily activities', 'This suggests dementia, not normal aging.']
 ], a:1,
 k:'Normal aging: ↓GFR, ↓lung elastic recoil (↑RV), sarcopenia, ↓bone mass, ↓total body water, ↓drug clearance, ↓thirst. Dementia and depression are not normal. Frailty: weight loss, exhaustion, slowness, weakness, low activity.'
},
{
 id:'mu50', s:'Multisystem', d:'Biochemistry',
 q:'A 35-year-old woman from a remote mountain region where the soil is iodine-poor, no salt is iodized and no seafood or dairy is available comes to a visiting clinic with a swelling in the front of her neck that has enlarged slowly over 12 years. Examination shows a diffusely enlarged, smooth, soft, nontender thyroid estimated at four times normal size, moving with swallowing, with no discrete nodule, no bruit, no cervical lymphadenopathy and no retrosternal extension or tracheal deviation on examination; she has no tremor, no lid lag, no ophthalmopathy and no pretibial change, and her pulse is 64/min. She reports cold intolerance, constipation and dry skin but no dysphagia or stridor. More than half of the women in her village have a similar neck swelling. She has had four pregnancies with no prenatal care and no supplementation. Her 2-year-old son, who was born at home and had no newborn screening, has coarse facial features with a flattened nasal bridge and puffy eyelids, a large protruding tongue, a hoarse cry, an umbilical hernia, persistent constipation, a wide anterior fontanelle that remains open, length and weight below the third percentile with a markedly delayed bone age, profound bilateral sensorineural hearing loss and global developmental delay; he does not yet sit unsupported and has increased muscle tone with brisk reflexes.',
 labs:[['Mother: thyroid-stimulating hormone','18 mU/L'],['Mother: free T4','0.6 ng/dL'],['Mother: thyroid peroxidase antibody','Negative'],['Mother: urinary iodine','18 µg/L'],['Mother: thyroid ultrasound','Diffuse enlargement, no nodule'],['Son: thyroid-stimulating hormone','84 mU/L'],['Son: free T4','0.2 ng/dL'],['Son: bone age','Markedly delayed'],['Son: hearing','Profound sensorineural loss'],['Village prevalence of goiter','Over 50% of women']],
 ask:'Which mechanism best explains the mother\'s goiter?',
 c:[
  ['Excess iodine blocking hormone release', 'Her iodine is low.'],
  ['A TSH-secreting pituitary tumor', 'T4 would be high.'],
  ['Autoimmune destruction of the thyroid', 'Anti-TPO is negative.'],
  ['TSH receptor–stimulating antibodies', 'This is Graves disease with high hormone levels.'],
  ['Thyroid cancer', 'A smooth diffuse goiter with low T4 and iodine deficiency fits endemic goiter.'],
  ['Low iodine reduces thyroid hormone synthesis, so TSH rises and stimulates thyroid growth', 'Correct. Iodine is needed to make T3 and T4 (iodination of thyroglobulin by thyroid peroxidase). Deficiency lowers thyroid hormone, raising TSH, which causes thyroid enlargement (endemic goiter). Deficiency in pregnancy causes congenital hypothyroidism (formerly cretinism): intellectual disability, deafness, short stature, macroglossia, umbilical hernia. Prevention: iodized salt.']
 ], a:5,
 k:'Iodine deficiency: ↓T3/T4 → ↑TSH → goiter. In pregnancy → congenital hypothyroidism (intellectual disability, deafness, macroglossia, umbilical hernia). Prevent with iodized salt.'
},
{
 id:'ms48', s:'Musculoskeletal', d:'Anatomy',
 q:'A 30-year-old restrained front-seat passenger is brought in after a head-on collision at 80 km/h in which his flexed right knee struck the dashboard with the hip flexed and adducted. He has severe right hip pain and cannot move the limb. Examination shows the right lower limb held shortened by about 4 cm, flexed at the hip, adducted across the midline and internally rotated, with the knee resting on the opposite thigh and any attempted movement producing severe pain and a fixed elastic resistance. There is an abrasion and a tense effusion over the right knee but the knee is stable to varus, valgus, anterior and posterior stress once the hip pain is controlled. Neurologic examination of the limb shows complete inability to dorsiflex the ankle or extend the toes with 0/5 strength, weak plantar flexion at 4/5, reduced knee flexion at 4−/5 from hamstring weakness, intact knee extension at 5/5 and intact hip flexion. Sensation is absent over the dorsum of the foot, the first web space and the lateral aspect of the leg below the knee, reduced over the sole, and preserved over the anterior and medial thigh and the medial aspect of the leg. The ankle reflex is absent and the patellar reflex is 2+. Dorsalis pedis and posterior tibial pulses are palpable and the limb is warm. Anteroposterior pelvic radiography shows the right femoral head lying superior and posterior to the acetabulum, appearing smaller than the left, with an associated fracture of the posterior acetabular wall.',
 labs:[['Mechanism','Dashboard impact, hip flexed and adducted'],['Limb position','Shortened, flexed, adducted, internally rotated'],['Ankle dorsiflexion','0/5'],['Plantar flexion','4/5'],['Knee extension','5/5'],['Sensory loss','Dorsum of foot, lateral leg'],['Anterior thigh sensation','Preserved'],['Ankle reflex','Absent'],['Pulses','Palpable'],['Radiograph','Femoral head posterosuperior, posterior wall fracture']],
 ask:'Which nerve has most likely been injured, and why?',
 c:[
  ['The sciatic nerve, which lies directly behind the hip joint where the femoral head is displaced', 'Correct. Posterior hip dislocation (most common, from dashboard injury) causes a shortened, adducted, internally rotated limb and can injure the sciatic nerve (common fibular division is most vulnerable: foot drop, sensory loss on dorsum of foot). Prompt reduction also lowers the risk of avascular necrosis of the femoral head.'],
  ['The femoral nerve, which runs in front of the hip', 'Femoral nerve injury causes weak knee extension.'],
  ['The tibial nerve at the knee', 'This causes loss of plantar flexion, not foot drop.'],
  ['The superior gluteal nerve', 'This causes a Trendelenburg gait.'],
  ['The lateral femoral cutaneous nerve', 'This causes only thigh numbness.'],
  ['The obturator nerve, which crosses the medial thigh', 'Obturator injury weakens hip adduction.']
 ], a:0,
 k:'Posterior hip dislocation (dashboard): shortened, adducted, internally rotated leg; sciatic nerve injury (fibular part → foot drop). Anterior dislocation: abducted, externally rotated.'
},
{
 id:'ms49', s:'Musculoskeletal', d:'Pathology',
 q:'A 5-year-old boy is referred after sustaining his sixth fracture, a transverse mid-shaft fracture of the right radius after tripping on a rug. His previous fractures include both clavicles in infancy, a left femoral shaft fracture at 18 months from a fall from standing, two metatarsal fractures and a vertebral compression deformity found incidentally. All were low-energy injuries witnessed by more than one adult, and the accounts have been detailed, consistent and developmentally plausible. Examination shows a child at the 10th percentile for height with a triangular face and frontal bossing, sclerae that are a distinct blue-grey colour, teeth that are discoloured an opalescent grey-brown with visible enamel chipping and two crowns already placed for attrition, mild ligamentous laxity with a Beighton score of 6, and no bruising of any age, no burns, no bite marks, no torn frenulum, no retinal hemorrhage and no injury in a site suspicious for inflicted trauma; audiometry shows a mild conductive and sensorineural hearing loss at high frequencies. His mother sustained nine fractures before the age of 16, wears bilateral hearing aids fitted at 38, and has blue-grey sclerae; his maternal grandfather had the same history. Radiographs show generalized osteopenia with gracile, thin-cortexed long bones, several healed fractures in good alignment with abundant callus, and wormian bones in the lambdoid sutures of the skull. Serum calcium, phosphate, alkaline phosphatase, parathyroid hormone, 25-hydroxyvitamin D and urinary calcium are all normal, as are a full blood count and coagulation screen. A skeletal survey shows no metaphyseal corner fractures and no posterior rib fractures.',
 labs:[['Fractures to date','Six, all low energy'],['Sclerae','Blue-grey'],['Teeth','Opalescent, chipping enamel'],['Hearing','Mild mixed loss'],['Family history','Mother and grandfather affected'],['Skull radiograph','Wormian bones'],['Calcium and phosphate','Normal'],['Alkaline phosphatase','Normal'],['25-hydroxyvitamin D','Normal'],['Metaphyseal corner fractures','Absent']],
 ask:'Which molecular defect best explains his condition?',
 c:[
  ['Defective osteoclast function', 'This causes osteopetrosis with dense bones.'],
  ['FGFR3 gain of function', 'This causes achondroplasia.'],
  ['A defect in fibrillin-1', 'This causes Marfan syndrome.'],
  ['A mutation in the gene for type I collagen (COL1A1 or COL1A2), often causing abnormal glycine substitutions in the triple helix', 'Correct. Osteogenesis imperfecta is usually autosomal dominant, with defective or reduced type I collagen. Features: multiple fractures with minor trauma, blue sclerae (thin collagen shows the choroid), dentinogenesis imperfecta, and hearing loss (abnormal middle ear bones). It can be mistaken for child abuse. Calcium, phosphate and ALP are normal.'],
  ['A defect in type III collagen', 'This causes vascular Ehlers-Danlos syndrome.'],
  ['Vitamin D deficiency', 'Vitamin D is normal.']
 ], a:3,
 k:'Osteogenesis imperfecta: type I collagen (COL1A1/2), AD; multiple fractures, blue sclerae, dentinogenesis imperfecta, hearing loss; normal labs; can mimic child abuse.'
},
{
 id:'ms50', s:'Musculoskeletal', d:'Histology',
 q:'A histology student is given three unlabelled tissue sections to identify, each stained with hematoxylin and eosin, with adjacent sections stained with Verhoeff-van Gieson for elastic fibers, picrosirius red viewed under polarized light, and safranin O for proteoglycan, together with immunostains for individual collagen types. Section A, taken from the articular surface of the femoral condyle at the knee, shows chondrocytes lying singly and in isogenous groups of two to four within lacunae, embedded in a homogeneous, glassy, basophilic matrix in which no fibers are visible on routine staining; safranin O staining is intense, the elastic stain is negative, and the free articular surface is covered by no perichondrium. Section B, taken from the auricle of the external ear, shows closely packed chondrocytes in lacunae within a matrix containing an abundant network of dark, coarse, branching fibers that stain densely black with the elastic stain, with an overlying perichondrium. Section C, taken from the anulus fibrosus of an intervertebral disc, shows chondrocytes arranged in short parallel rows lying between thick, dense, eosinophilic parallel bundles of fibers that are strongly birefringent under polarized light, with no perichondrium at any surface and with safranin O staining weaker than in section A. All three sections are avascular and aneural, and the student is asked to name each type and the predominant collagen of its matrix.',
 labs:[['Section A source','Articular surface of femoral condyle'],['Section A matrix','Glassy, no visible fibers'],['Section A elastic stain','Negative'],['Section B source','External ear auricle'],['Section B elastic stain','Densely positive, branching network'],['Section C source','Anulus fibrosus'],['Section C matrix','Thick parallel birefringent bundles'],['Perichondrium','Present only in section B'],['Vascularity','Absent in all three'],['Safranin O','Intense in A, weak in C']],
 ask:'Which statement correctly matches the cartilage type and its main collagen?',
 c:[
  ['A is elastic cartilage with type III collagen', 'Type III collagen is in reticular fibers and blood vessels.'],
  ['A is hyaline cartilage (type II collagen), B is elastic cartilage (type II collagen and elastin), C is fibrocartilage (type I and type II collagen)', 'Correct. Hyaline cartilage (joint surfaces, trachea, costal cartilage, growth plate) has type II collagen. Elastic cartilage (ear, epiglottis) adds elastic fibers. Fibrocartilage (intervertebral disc annulus, menisci, pubic symphysis) contains abundant type I collagen and lacks perichondrium. Cartilage is avascular and heals poorly.'],
  ['C is hyaline cartilage with type IV collagen', 'Type IV collagen is in basement membranes.'],
  ['B is fibrocartilage with type I collagen', 'The ear contains elastic cartilage.'],
  ['A is fibrocartilage, B is hyaline cartilage, C is elastic cartilage', 'This mismatches the descriptions.'],
  ['All three contain mainly type I collagen', 'Type II is the main collagen in hyaline and elastic cartilage.']
 ], a:1,
 k:'Cartilage: hyaline (type II; joints, trachea, growth plate), elastic (type II + elastin; ear, epiglottis), fibrocartilage (type I + II; discs, menisci, symphysis). Avascular.'
},
{
 id:'ms51', s:'Musculoskeletal', d:'Pathology',
 q:'A newborn boy is examined in the nursery after an uncomplicated term delivery to a 29-year-old mother; his father is 46 years old. Both parents are of average height, 170 cm and 178 cm, and there is no family history of short stature, skeletal disease, consanguinity or stillbirth. Birth length is 46 cm with the shortening confined to the limbs: the upper arms and thighs are disproportionately short relative to the forearms and legs, while the trunk is of normal length, giving an upper-to-lower segment ratio well above the expected value. The head circumference is at the 90th percentile with frontal bossing, a depressed nasal bridge with midface retrusion, and a normal-sized mandible; the anterior fontanelle is large. The fingers are short and of similar length, and when the hand is extended the digits separate into a trident configuration with a persistent gap between the third and fourth fingers. There is mild thoracolumbar kyphosis, limited elbow extension, and generalized ligamentous laxity of the large joints. Neurologic examination and tone are normal and there is no respiratory distress, although the foramen magnum appears narrowed on imaging and polysomnography is planned. Radiographs show short, thick tubular bones with metaphyseal flaring and cupping, squared iliac wings with small sacrosciatic notches, horizontal acetabular roofs, and progressive narrowing rather than widening of the interpedicular distance from the upper to the lower lumbar spine. Serum calcium, phosphate, alkaline phosphatase and thyroid studies are normal.',
 labs:[['Birth length','46 cm'],['Head circumference','90th percentile'],['Limb shortening pattern','Rhizomelic'],['Hands','Trident configuration'],['Parental heights','170 cm and 178 cm'],['Paternal age','46 years'],['Interpedicular distance','Narrows caudally'],['Iliac wings','Squared, small sacrosciatic notches'],['Calcium, phosphate, alkaline phosphatase','Normal'],['Neurologic examination','Normal']],
 ask:'Which mechanism best explains this condition?',
 c:[
  ['Defective type I collagen', 'This causes osteogenesis imperfecta.'],
  ['Growth hormone deficiency', 'GH deficiency causes proportionate short stature.'],
  ['A loss-of-function mutation in FGFR3', 'The mutation is activating.'],
  ['Hypothyroidism', 'Congenital hypothyroidism causes proportionate growth failure.'],
  ['A gain-of-function mutation in fibroblast growth factor receptor 3 that inhibits chondrocyte proliferation in the growth plate', 'Correct. Achondroplasia is autosomal dominant with full penetrance, but most cases are new mutations, linked to older paternal age. Activating FGFR3 mutations inhibit endochondral ossification (long bones), while membranous ossification (skull) is normal, so the head is large. Intelligence and lifespan are usually normal.'],
  ['Defective membranous ossification', 'Membranous ossification is normal.']
 ], a:4,
 k:'Achondroplasia: FGFR3 gain of function (AD, mostly new mutations, older fathers) → ↓endochondral ossification; short limbs, normal trunk, macrocephaly, trident hands; normal intelligence.'
},
{
 id:'ms52', s:'Musculoskeletal', d:'Immunology',
 q:'A 28-year-old woman presents with 5 months of symmetric pain and 45 minutes of morning stiffness in the metacarpophalangeal and proximal interphalangeal joints of both hands and both wrists, with soft tissue swelling but no deformity and no erosions on radiography. She has a fixed erythematous eruption over both malar eminences and the bridge of the nose that spares the nasolabial folds and worsens after sun exposure, three shallow painless ulcers on the hard palate, diffuse non-scarring hair thinning, Raynaud phenomenon and profound fatigue. She has had two first-trimester miscarriages at 9 and 11 weeks. Her blood pressure is 148/94 mm Hg, she has mild ankle edema, and urinalysis shows 3+ protein with 25 dysmorphic red cells per high-power field and two red cell casts; the urine protein-to-creatinine ratio is 2.8 g/g and the creatinine is 1.1 mg/dL, up from 0.7 mg/dL 6 months ago. Serologic studies show an antinuclear antibody at 1:2560 in a speckled pattern, a strongly positive anti-double-stranded DNA antibody at 320 IU/mL that has risen from 60 IU/mL 3 months ago, a positive anti-Smith antibody, a positive anti-Ro antibody, a positive lupus anticoagulant and anticardiolipin IgG, a negative anti-histone antibody, a C3 of 42 mg/dL and a C4 of 6 mg/dL both falling from previously normal values, a hemoglobin of 9.8 g/dL with a positive direct antiglobulin test, a platelet count of 94,000/mm³ and a lymphocyte count of 700/mm³. She takes no medication known to induce a lupus-like syndrome.',
 labs:[['Antinuclear antibody','1:2560 speckled'],['Anti-double-stranded DNA','320 IU/mL (was 60)'],['Anti-Smith','Positive'],['Anti-histone','Negative'],['C3','42 mg/dL (falling)'],['C4','6 mg/dL (falling)'],['Urine protein-to-creatinine ratio','2.8 g/g'],['Urine sediment','Dysmorphic red cells, red cell casts'],['Creatinine','1.1 mg/dL (was 0.7)'],['Antiphospholipid antibodies','Positive']],
 ask:'Which statement best links her laboratory results to disease activity?',
 c:[
  ['Low complement shows a complement deficiency only', 'Low C3 and C4 here reflect consumption.'],
  ['ANA titer best tracks disease activity', 'ANA is sensitive but not used to monitor activity.'],
  ['Rising anti-dsDNA and falling complement levels reflect immune complex activity, especially lupus nephritis', 'Correct. SLE: ANA is sensitive; anti-dsDNA and anti-Smith are specific. Anti-dsDNA levels and low C3/C4 (complement consumed by immune complexes) track disease activity and nephritis. Anti-histone suggests drug-induced lupus. Antiphospholipid antibodies cause clotting and pregnancy loss. Anti-Ro (SSA) can cause neonatal heart block.'],
  ['Anti-histone antibodies are expected in her case', 'These suggest drug-induced lupus.'],
  ['Antiphospholipid antibodies explain the kidney disease', 'They explain clotting and miscarriage.'],
  ['Anti-Smith levels rise with each flare', 'Anti-Smith is specific but does not track activity.']
 ], a:2,
 k:'SLE labs: ANA (sensitive), anti-dsDNA and anti-Smith (specific); anti-dsDNA and low C3/C4 track activity/nephritis. Anti-histone = drug-induced. Antiphospholipid = clots, miscarriage. Anti-Ro = neonatal heart block.'
},
{
 id:'ms53', s:'Musculoskeletal', d:'Anatomy',
 q:'An 81-year-old woman with osteoporosis, treated hypertension and no cognitive impairment falls from standing height in her kitchen and is unable to bear weight or rise. On arrival her left lower limb is held shortened by 3 cm and externally rotated to about 45 degrees, with pain on any attempted rotation of the hip and no pain over the pubic rami, the knee or the ankle. There is no open wound, the limb is neurovascularly intact with palpable dorsalis pedis and posterior tibial pulses and normal sensation, and there is no clinical evidence of other injury. Before the fall she walked independently with a stick, climbed stairs at home, shopped and managed her own affairs. Radiographs show a complete, transcervical fracture of the left femoral neck with 100% displacement and varus angulation, with the fracture line lying entirely proximal to the intertrochanteric line and therefore within the hip joint capsule; the Garden classification is grade IV. There is no comminution of the calcar, the acetabulum is intact with no pre-existing arthritic change, and the greater and lesser trochanters are uninvolved. The femoral head is seen to be rotated out of alignment with the acetabulum. Her hemoglobin is 11.8 g/dL and she is medically fit for anesthesia. The orthopedic team recommends replacement of the femoral head rather than reduction and internal fixation with cannulated screws or a sliding hip screw, and explains to the family why fixation of this particular pattern carries an unacceptable failure rate.',
 labs:[['Limb position','Shortened 3 cm, externally rotated'],['Fracture location','Transcervical, intracapsular'],['Displacement','100%, Garden IV'],['Trochanters','Uninvolved'],['Acetabulum','Intact, no arthritis'],['Neurovascular status','Intact'],['Pre-fall mobility','Independent with a stick'],['Hemoglobin','11.8 g/dL'],['Open wound','None'],['Proposed procedure','Arthroplasty rather than fixation']],
 ask:'Why is replacement preferred over fixation for this fracture?',
 c:[
  ['The femoral artery is compressed by the fracture', 'The femoral artery is not usually injured.'],
  ['The artery of the ligamentum teres is the main blood supply in adults', 'This artery is important in children but minor in adults.'],
  ['The obturator nerve is usually injured by the fracture', 'Nerve injury is not the reason.'],
  ['The lateral circumflex femoral artery mainly supplies the head', 'The medial circumflex is the main supply.'],
  ['The main blood supply to the femoral head, the medial circumflex femoral artery, is often torn by a displaced intracapsular fracture, risking avascular necrosis', 'Correct. The femoral head is supplied mainly by retinacular branches of the medial circumflex femoral artery, which run along the femoral neck. Displaced intracapsular fractures disrupt them, causing avascular necrosis and nonunion, so older patients usually get arthroplasty. The artery of the ligamentum teres contributes little in adults.'],
  ['The fracture is outside the capsule and heals well', 'Intertrochanteric (extracapsular) fractures heal well; this fracture is intracapsular.']
 ], a:4,
 k:'Displaced femoral neck (intracapsular) fracture → disrupts medial circumflex femoral artery → AVN and nonunion; elderly get arthroplasty. Intertrochanteric fractures heal better.'
},
{
 id:'ms54', s:'Musculoskeletal', d:'Pathology',
 q:'A 9-year-old boy with sickle cell disease has fever and severe pain and swelling in his right lower leg for 5 days that is not improving with fluids and pain medicine as a pain crisis would. The area is warm and tender. MRI shows bone marrow edema and a fluid collection in the tibia. Bone biopsy culture grows a gram-negative rod that does not ferment lactose and produces hydrogen sulfide.',
 labs:[['White cells','22,000/μL'],['ESR','92 mm/h'],['CRP','140 mg/L'],['Hemoglobin','7.4 g/dL'],['Blood culture','Same organism']],
 ask:'Why are patients with sickle cell disease especially prone to infection with this organism?',
 c:[
  ['Their red cells release iron that the bacteria use exclusively', 'This is not the main explanation.'],
  ['Functional asplenia and bone infarcts provide poor defense against encapsulated organisms and dead bone for the bacteria to seed', 'Correct. Staphylococcus aureus is the most common cause of osteomyelitis overall, but Salmonella is particularly common in sickle cell disease. Splenic autoinfarction impairs clearance of encapsulated bacteria, and bone infarcts and gut microinfarcts allow seeding. Other osteomyelitis associations: Pseudomonas (puncture through a sneaker, IV drug use), Pasteurella (cat/dog bites), Staph epidermidis (prosthetics).'],
  ['They lack the ability to make IgG', 'Antibody production is normal.'],
  ['Sickle cells carry the bacteria into the bone', 'Bacteria are not carried inside red cells.'],
  ['Hydroxyurea suppresses their immune system', 'This is not the main reason.'],
  ['They have excess neutrophils that harbor the bacteria', 'Neutrophil count is not the reason.']
 ], a:1,
 k:'Osteomyelitis: S aureus most common; Salmonella in sickle cell (asplenia, bone infarcts); Pseudomonas (sneaker puncture, IVDU); Pasteurella (bites); S epidermidis (prosthetics). MRI best imaging.'
},
{
 id:'ms55', s:'Musculoskeletal', d:'Microbiology',
 q:'A 54-year-old man with diabetes cut his leg on a fence 2 days ago. He now has severe pain in the leg far out of proportion to the small red area, fever and confusion. The skin over the area is dusky with blisters, and there is crackling under the skin. His blood pressure is 82/50 mm Hg. CT shows gas tracking along the fascia. At surgery, the fascia is gray and easily separated from muscle ("dishwater" fluid), and cultures grow several organisms including anaerobes.',
 labs:[['White cells','28,000/μL'],['Sodium','128 mEq/L'],['Creatinine','2.4 mg/dL'],['Glucose','380 mg/dL'],['CRP','280 mg/L'],['Creatine kinase','2,900 U/L']],
 ask:'What is the most important treatment, and why?',
 c:[
  ['Oral antibiotics and leg elevation', 'This is inadequate for a life-threatening infection.'],
  ['Intravenous antibiotics alone and reassess in 48 hours', 'Delaying surgery greatly increases mortality.'],
  ['Urgent surgical debridement of the dead fascia plus broad-spectrum antibiotics, because infection spreads rapidly along fascial planes with poor blood supply', 'Correct. Necrotizing fasciitis spreads along fascia, destroying it and thrombosing vessels, so antibiotics cannot reach well. Type I is polymicrobial (anaerobes, gram-negatives, especially in diabetes); type II is group A strep (± S aureus). Signs: pain out of proportion, rapid spread, bullae, crepitus, shock. Treat with emergency surgery and antibiotics such as vancomycin + piperacillin-tazobactam + clindamycin (blocks toxin production).'],
  ['Intravenous immunoglobulin alone', 'IVIG may be adjunctive in strep toxic shock but is not primary treatment.'],
  ['Incision and drainage of a superficial abscess', 'The infection is deep and spreading.'],
  ['Hyperbaric oxygen therapy alone', 'This is not a substitute for surgery.']
 ], a:2,
 k:'Necrotizing fasciitis: pain out of proportion, rapid spread, bullae, crepitus, shock; type I polymicrobial (diabetes), type II group A strep. Emergency debridement + broad antibiotics (with clindamycin).'
},
{
 id:'ne59', s:'Neurology', d:'Genetics',
 q:'A 7-month-old girl cannot sit without support and has stopped kicking her legs. She was born at term after normal movement during pregnancy and was feeding well until 3 months. Exam shows profound symmetric proximal weakness of the limbs, absent deep tendon reflexes, fine fasciculations of the tongue and a bell-shaped chest with paradoxical breathing. She smiles, tracks faces and responds to sound; sensation appears normal. Creatine kinase is normal. Her parents are healthy and not related. Genetic testing shows homozygous deletion of exon 7 of a gene on chromosome 5q13, and she has two copies of a nearly identical neighboring gene.',
 ask:'Which statement best describes her disease and its treatment?',
 c:[
  ['Trinucleotide repeat expansion with anticipation', 'Myotonic dystrophy; not this deletion.'],
  ['Autoantibodies at the neuromuscular junction', 'Infant botulism or myasthenia would show ptosis and fatigability.'],
  ['Dystrophin loss causing muscle fiber necrosis', 'CK would be very high; onset later.'],
  ['Upper motor neuron degeneration with spasticity', 'She has lower motor neuron signs.'],
  ['Demyelination of peripheral nerves from PMP22 duplication', 'Charcot-Marie-Tooth presents later with sensory loss.'],
  ['Autosomal recessive loss of SMN1 causes degeneration of anterior horn motor neurons; therapies such as nusinersen (antisense oligonucleotide altering SMN2 splicing) or gene replacement increase SMN protein', 'Correct. Spinal muscular atrophy: AR SMN1 deletion (survival motor neuron); SMN2 copy number modifies severity (more copies, milder). Lower motor neuron loss causes hypotonia ("floppy baby"), areflexia, tongue fasciculations, normal cognition and sensation. Type 1 (Werdnig-Hoffmann) presents by 6 months. Nusinersen (intrathecal ASO promoting exon 7 inclusion in SMN2), risdiplam (oral SMN2 splicing modifier) and onasemnogene (AAV9 SMN1 gene therapy) have transformed outcomes. Newborn screening detects it.']
 ], a:5,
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
  ['N2 has the least time of all stages', 'N2 takes the largest share of sleep.'],
  ['Alpha waves mark deep sleep', 'Alpha waves occur when awake with eyes closed.'],
  ['N3 increases toward morning', 'N3 is most prominent early in the night.'],
  ['REM sleep shows high-amplitude delta waves', 'Delta waves define N3.']
 ], a:0,
 k:'Sleep EEG: awake (beta/alpha), N1 (theta), N2 (spindles, K complexes, most time), N3 (delta; sleepwalking, night terrors, enuresis), REM (beta-like, atonia, dreams, erections; ↑ toward morning).'
},
{
 id:'ne61', s:'Neurology', d:'Immunology',
 q:'A 36-year-old woman has severe vision loss in both eyes over a week, followed by weakness and numbness of both legs and loss of bladder control. Before that, she had 2 weeks of hiccups and nausea that would not stop. MRI shows a long spinal cord lesion spanning 5 vertebral segments and swelling of both optic nerves. The brain has few lesions. CSF shows neutrophils, and oligoclonal bands are absent.',
 labs:[['Aquaporin-4 IgG','Positive'],['MOG antibody','Negative'],['CSF white cells','60/μL (30% neutrophils)'],['Oligoclonal bands','Absent']],
 ask:'Which process best explains her disease?',
 c:[
  ['Vitamin B12 deficiency causing dorsal column damage', 'This causes subacute combined degeneration without optic neuritis this severe.'],
  ['JC virus infection of oligodendrocytes', 'This is PML.'],
  ['T cells attacking oligodendrocyte myelin in multiple brain plaques', 'This describes MS; she has few brain lesions and no oligoclonal bands.'],
  ['Antibodies against the aquaporin-4 water channel on astrocyte foot processes, causing complement-mediated astrocyte damage and secondary demyelination', 'Correct. Neuromyelitis optica spectrum disorder: anti-AQP4 IgG targets astrocytes, causing severe optic neuritis, longitudinally extensive transverse myelitis (≥3 segments) and area postrema syndrome (intractable hiccups, vomiting). CSF may have neutrophils and lacks oligoclonal bands. Treat attacks with steroids or plasma exchange; prevent with rituximab, eculizumab. Some MS drugs worsen NMO.'],
  ['Antibodies against acetylcholine receptors', 'This is myasthenia gravis.'],
  ['Antibodies against ganglioside GQ1b', 'These cause Miller Fisher syndrome.']
 ], a:3,
 k:'NMO: anti-aquaporin-4 IgG (astrocytes); optic neuritis, long transverse myelitis (≥3 segments), area postrema syndrome (hiccups, vomiting); no oligoclonal bands. Treat steroids/plasma exchange; rituximab, eculizumab.'
},
{
 id:'ne62', s:'Neurology', d:'Pathology',
 q:'A 72-year-old man is brought by his wife because of a year of cognitive change. She emphasizes that his condition varies strikingly: on some days he reads the newspaper, discusses its contents and plays cards competently, while on others, sometimes within the same day, he stares blankly for long stretches, cannot follow a simple conversation, becomes drowsy in the afternoon and appears confused about where he is; twice he has had episodes of unresponsiveness lasting several minutes that resembled a faint but with no fall or convulsion. He describes seeing, several times a week and in full detail, small children playing in the hallway and a cat sitting on the arm of the sofa; the images are vivid, silent and formed, he can describe their clothing, and he is sometimes but not always aware they are not real. He is not frightened by them. Over the same year he has become slower and stiffer, taking small steps with reduced arm swing and stooping, and has fallen three times; he has no tremor at rest. His wife adds, when asked, that for at least 8 years before any memory trouble he has shouted, punched and kicked during sleep, once striking her and once falling out of bed, and that he reports dreams of being chased. On examination there is symmetric bradykinesia and cogwheel rigidity without resting tremor, a stooped shuffling gait, orthostatic hypotension with a 28 mm Hg systolic fall, and marked impairment on tests of attention and visuospatial copying with relatively preserved delayed recall. Four weeks ago, haloperidol was prescribed for the hallucinations at another hospital; within 2 days he became severely rigid, mute and more confused, and the drug was stopped.',
 labs:[['Cognitive fluctuation','marked, within and between days'],['Visual hallucinations','detailed, formed, recurrent'],['Parkinsonism','symmetric bradykinesia and rigidity, no rest tremor'],['REM sleep behavior disorder','present, 8 years before cognitive change'],['Orthostatic drop','28 mm Hg systolic'],['Attention and visuospatial testing','markedly impaired'],['Delayed recall','relatively preserved'],['Response to haloperidol','severe rigidity and confusion'],['MRI','generalized atrophy, hippocampi relatively preserved'],['DAT imaging','reduced striatal uptake']],
 ask:'Which pathologic finding is most likely in his cortex?',
 c:[
  ['Atrophy of the caudate nucleus', 'This is Huntington disease.'],
  ['Round tau inclusions (Pick bodies) in frontal and temporal neurons', 'This is frontotemporal dementia with personality and language changes.'],
  ['Spongiform change with prion protein', 'Creutzfeldt-Jakob disease progresses rapidly with myoclonus.'],
  ['Neurofibrillary tangles of hyperphosphorylated tau and amyloid plaques', 'This is Alzheimer disease, which does not cause early hallucinations and REM behavior disorder.'],
  ['Round eosinophilic cytoplasmic inclusions of alpha-synuclein in cortical neurons', 'Correct. Dementia with Lewy bodies: fluctuating cognition, visual hallucinations, parkinsonism and REM sleep behavior disorder; dementia begins before or within a year of parkinsonism. Cortical Lewy bodies contain alpha-synuclein. Patients are very sensitive to antipsychotics (severe rigidity, confusion). Cholinesterase inhibitors help.'],
  ['Multiple small infarcts', 'Vascular dementia has stepwise decline.']
 ], a:4,
 k:'Dementia with Lewy bodies: fluctuating cognition, visual hallucinations, parkinsonism, REM sleep behavior disorder; cortical alpha-synuclein Lewy bodies; antipsychotic sensitivity.'
},
{
 id:'ne63', s:'Neurology', d:'Anatomy',
 q:'A 58-year-old man with a 40-pack-year smoking history noticed a firm lump in the right side of his neck 3 months ago. Examination showed a 3 cm hard, non-tender node at the angle of the mandible in level II, and fine-needle aspiration was non-diagnostic twice, so he underwent an open excisional biopsy of the node through an incision beneath the angle of the jaw, during which the surgeon noted dense inflammatory adhesions requiring careful dissection deep to the posterior belly of the digastric muscle. The specimen showed reactive hyperplasia without malignancy. In the recovery room he noted that his speech sounded thick and that he had difficulty clearing food from the right side of his mouth; at a follow-up visit 2 weeks later these symptoms persist. He reports no difficulty swallowing liquids, no nasal regurgitation, no hoarseness, no change in taste, no facial numbness, no shoulder weakness and no drooping of the mouth. On examination his speech shows imprecise lingual consonants, particularly \'l\', \'t\' and \'d\' sounds, while labial and guttural sounds are normal. The soft palate elevates symmetrically and the uvula remains midline on phonation, the gag reflex is intact bilaterally, and the voice is of normal volume and quality. Facial movement, including forehead elevation, eye closure and smile, is symmetric, and taste on the anterior two-thirds and posterior third of the tongue, as well as sensation to light touch and pinprick over the tongue and face, is normal. Shoulder shrug and head turning are full and symmetric. When he protrudes his tongue, it deviates consistently to the right; the right half of the tongue is visibly smaller and furrowed, with fine rippling movements visible at rest on the right side when the tongue lies relaxed on the floor of the mouth.',
 labs:[['Tongue protrusion','deviates to the right'],['Tongue bulk','right hemiatrophy with furrowing'],['Fasciculations','present, right hemitongue'],['Palate elevation / uvula','symmetric, midline'],['Gag reflex','intact bilaterally'],['Taste','normal, anterior and posterior tongue'],['Facial movement','symmetric, forehead spared'],['Voice','normal volume and quality'],['Shoulder shrug / head turn','full and symmetric'],['Surgical site','level II node, deep to digastric']],
 ask:'Which nerve was injured?',
 c:[
  ['The right hypoglossal nerve (CN XII)', 'Correct. CN XII innervates the intrinsic and most extrinsic tongue muscles (except palatoglossus, CN X). The genioglossus pushes the tongue forward and toward the opposite side, so with a lower motor neuron lesion the tongue deviates toward the weak side, with atrophy and fasciculations. Taste comes from CN VII, IX and X; general sensation from CN V3 and IX.'],
  ['The right facial nerve', 'CN VII controls facial muscles and anterior tongue taste.'],
  ['The right vagus nerve', 'CN X causes uvula deviation away from the lesion and hoarseness.'],
  ['The right glossopharyngeal nerve', 'CN IX carries taste and sensation from the posterior tongue and the gag reflex.'],
  ['The right lingual nerve', 'This carries sensation and taste, not motor function.'],
  ['The left hypoglossal nerve', 'A left LMN lesion would cause deviation to the left.']
 ], a:0,
 k:'CN XII LMN lesion: tongue deviates toward the lesion (genioglossus pushes away), with atrophy and fasciculations. CN X lesion: uvula deviates away. CN V3/VII/IX: sensation and taste.'
},
{
 id:'ne64', s:'Neurology', d:'Microbiology',
 q:'A 37-year-old man with HIV infection diagnosed 6 years ago who stopped antiretroviral therapy 2 years ago and has not been in care presents with 2 weeks of progressively severe bifrontal headache, low-grade fevers to 38.1°C, and 5 days of clumsiness and weakness of the left arm, with two episodes of confusion during which his partner found him unable to name common objects. He has lost 7 kg over 3 months. He keeps two indoor-outdoor cats and changes their litter box himself, and he eats steak rare. He takes no medications and has received no opportunistic infection prophylaxis. On examination he is febrile at 38.1°C, somnolent but rousable and oriented to person and place, with no neck stiffness and no papilledema; there is a left pronator drift with 4 out of 5 strength in the left upper limb, a left central facial weakness, hyperreflexia on the left and an extensor left plantar response. There is oral thrush but no retinal lesions on dilated funduscopy, no lymphadenopathy and no focal pulmonary findings. His CD4 count is 38/mm³ with an HIV RNA of 420,000 copies/mL. Serum Toxoplasma gondii IgG is positive and IgM negative, serum cryptococcal antigen is negative, and a tuberculin and interferon-gamma release assay are negative. MRI of the brain with contrast shows at least five ring-enhancing lesions, the largest 2.4 cm, located at the gray-white junction of both frontal lobes and in the right basal ganglia and left thalamus, each with a thin enhancing rim and extensive surrounding vasogenic edema with 4 mm of midline shift; thallium single-photon emission CT shows no increased uptake, and cerebrospinal fluid Epstein-Barr virus PCR, obtained after imaging, is negative.',
 labs:[['CD4 count','38/mm³'],['HIV RNA','420,000 copies/mL'],['Toxoplasma IgG / IgM','positive / negative'],['Cryptococcal antigen','negative'],['MRI','≥5 ring-enhancing lesions, basal ganglia and gray-white junction'],['Midline shift','4 mm'],['Thallium SPECT','no increased uptake'],['CSF EBV PCR','negative'],['Opportunistic infection prophylaxis','none'],['Exposure','cat litter, undercooked beef']],
 ask:'What is the most appropriate next step?',
 c:[
  ['Start whole-brain radiation for lymphoma', 'Lymphoma is usually a single lesion and EBV PCR is negative.'],
  ['Start pyrimethamine, sulfadiazine and leucovorin, and repeat imaging in about 2 weeks to confirm response', 'Correct. Toxoplasma gondii (from cat feces or undercooked meat) reactivates in AIDS (CD4 <100), causing multiple ring-enhancing lesions. With positive IgG, empiric treatment (pyrimethamine + sulfadiazine + leucovorin to prevent marrow toxicity) is started; improvement confirms the diagnosis. If no response, biopsy for lymphoma. Prophylaxis with TMP-SMX when CD4 <100 and IgG positive.'],
  ['Immediate brain biopsy before treatment', 'Biopsy is reserved for failure of empiric therapy.'],
  ['Start acyclovir for herpes encephalitis', 'HSV causes temporal lobe encephalitis, not ring lesions.'],
  ['Start fluconazole for cryptococcal disease', 'Cryptococcal antigen is negative.'],
  ['Lumbar puncture as the first step', 'Mass effect makes lumbar puncture risky.']
 ], a:1,
 k:'CNS toxoplasmosis (CD4 <100): multiple ring-enhancing lesions; treat pyrimethamine + sulfadiazine + leucovorin; response confirms; biopsy if none (vs CNS lymphoma: single lesion, EBV+). Prophylaxis TMP-SMX.'
},
{
 id:'ne65', s:'Neurology', d:'Pathology',
 q:'A 57-year-old man is brought by his wife because of 2 years of progressive change in his personality and conduct. Formerly a reserved and punctilious accountant, he has begun making loud remarks about strangers\' appearance in shops, told a waitress she had \'a nice body\', urinated in a parking lot in daylight, and laughed during a funeral. He has developed a craving for sweets, eating a whole box of cookies and bags of candy in a sitting, and has gained 11 kg; he puts inedible objects such as paper napkins in his mouth. He has spent $38,000 on unneeded machinery for a hobby workshop and opened three credit cards without telling his wife, and he has stopped washing or changing his clothes unless prompted. He performs the same route around the block repeatedly each afternoon and becomes agitated if interrupted. He shows no distress about any of this and says his wife is \'making a fuss\'. Notably, he remembers recent conversations, appointments and news events accurately, navigates his town without getting lost, and can still carry out multi-step household repairs. On formal testing he scores 27 of 30 on a brief cognitive screen with normal delayed recall and normal visuospatial copying, but he fails tests of response inhibition, generates only 5 words beginning with \'F\' in a minute, and perseverates on a card-sorting task; a Frontal Assessment Battery score is 8 of 18. Neurologic examination shows preserved primary modalities and a grasp reflex, with no parkinsonism, no fasciculations and no limb weakness. MRI shows severe, asymmetric right-predominant atrophy of the frontal and anterior temporal lobes with sharply thinned, knife-edge gyri and preserved hippocampal volume, and fluorodeoxyglucose PET shows frontotemporal hypometabolism.',
 labs:[['Brief cognitive screen','27/30, recall normal'],['Frontal Assessment Battery','8/18'],['Verbal fluency (F words/minute)','5'],['Delayed recall','normal'],['Navigation','intact'],['Primitive reflexes','grasp present'],['Parkinsonism / fasciculations','absent'],['MRI','knife-edge frontal and anterior temporal atrophy'],['Hippocampal volume','preserved'],['FDG-PET','frontotemporal hypometabolism']],
 ask:'Which finding would most likely be seen on autopsy?',
 c:[
  ['Spongiform vacuoles with prion protein', 'Creutzfeldt-Jakob disease is rapidly progressive.'],
  ['Alpha-synuclein Lewy bodies in cortical neurons', 'This is Lewy body dementia with hallucinations.'],
  ['Round, silver-staining inclusions of tau protein in neurons of the frontal and temporal lobes', 'Correct. Frontotemporal dementia (Pick disease is one type) begins earlier than Alzheimer disease, with disinhibition, apathy, compulsive behaviors, hyperorality and language problems, while memory is spared early. Atrophy of the frontal and temporal lobes; inclusions can be tau (Pick bodies) or TDP-43 (also in ALS). Can be linked to C9orf72 mutations.'],
  ['Loss of dopaminergic neurons in the substantia nigra', 'This is Parkinson disease.'],
  ['Demyelinated plaques in white matter', 'This is multiple sclerosis.'],
  ['Neurofibrillary tangles and amyloid plaques in the hippocampus', 'This is Alzheimer disease with early memory loss.']
 ], a:2,
 k:'Frontotemporal dementia: early behavioral change (disinhibition, apathy, hyperorality) or language deficits; memory spared early; frontal/temporal atrophy; Pick bodies (tau) or TDP-43.'
},
{
 id:'ne66', s:'Neurology', d:'Physiology',
 q:'A 45-year-old woman is examined 10 days after the onset of painful visual blurring in the left eye. She first noticed a dull ache behind the left eye that was distinctly worse when she looked from side to side or up and down, followed within 2 days by a central smudge in the vision of that eye which has since worsened so that colors appear washed out and the red of a traffic light looks \'orange and faded\' on the left. She has no pain at rest now, no redness, discharge or photophobia, no floaters and no headache. She had an episode of numbness in the right leg lasting 3 weeks 2 years ago that resolved without evaluation. On examination her visual acuity is 20/20 in the right eye and 20/80 in the left, and she identifies 14 of 14 Ishihara plates with the right eye and 4 of 14 with the left; she reports that a bright red cap appears \'faded and brownish\' when viewed with the left eye compared with the right. In room light both pupils measure 4 mm and are equal. Shining a bright light into the right eye produces brisk, full constriction of both pupils to 2 mm. Shining the same light into the left eye produces only a sluggish, incomplete constriction of both pupils. When the light is swung rapidly from the right eye to the left, both pupils paradoxically dilate; swinging it back to the right, both constrict again. Extraocular movements are full in both eyes with no ptosis and no diplopia, and the near response is intact. Funduscopy shows a normal right disc and a normal-appearing left disc with sharp margins. Automated perimetry shows a dense central scotoma on the left with a full right field.',
 labs:[['Visual acuity','20/20 right, 20/80 left'],['Ishihara plates','14/14 right, 4/14 left'],['Red desaturation','present, left eye'],['Pupil size in room light','4 mm, equal'],['Light in right eye','brisk bilateral constriction'],['Light in left eye','sluggish bilateral constriction'],['Swinging flashlight','paradoxical dilation on left'],['Extraocular movements','full, no ptosis'],['Funduscopy','both discs normal in appearance'],['Perimetry','dense central scotoma, left']],
 ask:'Where is the lesion?',
 c:[
  ['Left Edinger-Westphal nucleus', 'This would affect only the left pupil\'s constriction.'],
  ['Left oculomotor nerve (efferent limb)', 'With a CN III lesion, the left pupil would not constrict whichever eye is lit, while the right would.'],
  ['Right optic nerve', 'Light in the right eye produces normal responses.'],
  ['Left optic nerve (afferent limb), causing a left relative afferent pupillary defect', 'Correct. Pupillary light reflex: optic nerve (afferent) → pretectal nuclei → both Edinger-Westphal nuclei → CN III (efferent) → ciliary ganglion → sphincter pupillae. Light in either eye normally constricts both pupils. An afferent defect (optic neuritis, often MS) reduces both responses when the affected eye is lit; the swinging flashlight test shows dilation (Marcus Gunn pupil). Efferent (CN III) lesions cause a fixed dilated pupil on that side regardless of which eye is lit.'],
  ['Optic chiasm', 'Chiasmal lesions cause bitemporal field loss without a unilateral pupil defect.'],
  ['Left sympathetic chain', 'Horner syndrome causes a small pupil with ptosis.']
 ], a:3,
 k:'Pupillary light reflex: CN II afferent → pretectal → bilateral Edinger-Westphal → CN III efferent. RAPD (Marcus Gunn) = afferent (optic nerve) lesion; swinging flashlight → paradoxical dilation.'
},
{
 id:'ne67', s:'Neurology', d:'Biochemistry',
 q:'A 5-month-old boy, the child of first-cousin parents, is brought for evaluation of irritability and developmental regression. He was born at term with a normal newborn examination and newborn screen, smiled socially at 6 weeks, cooed, and could hold his head steady and follow objects past the midline at 3 months. Beginning at 4 months he became markedly irritable, crying inconsolably for hours and arching his back, and his parents noted that he stiffens and extends his limbs when handled or when his diaper is changed. He has had three episodes of fever to 38.5°C with no identified source, each resolving spontaneously, and he now feeds poorly with frequent coughing and has lost 400 g. His parents report that he no longer smiles, no longer follows faces, has lost head control, and does not startle or blink to a loud hand clap. On examination he is irritable and hypertonic with brisk reflexes, scissoring of the legs and clenched fists, with opisthotonic posturing when disturbed; the anterior fontanelle is flat and the head circumference is at the 30th percentile. Funduscopy shows bilateral optic disc pallor with no cherry-red spot and no hepatosplenomegaly is present. Brainstem auditory evoked responses are absent beyond wave I. Nerve conduction studies show markedly slowed motor conduction velocities of 20 m/s with prolonged distal latencies, and cerebrospinal fluid protein is elevated at 185 mg/dL with no cells. MRI shows symmetric T2 hyperintensity of the periventricular and cerebellar white matter and the posterior corpus callosum with involvement of the corticospinal tracts. Brain biopsy shows loss of myelin with astrocytic gliosis and clusters of large multinucleated macrophages distended with periodic acid-Schiff-positive material arranged around blood vessels.',
 labs:[['CSF protein','185 mg/dL, no cells'],['Motor conduction velocity','20 m/s with prolonged latencies'],['Brainstem auditory evoked responses','absent beyond wave I'],['Funduscopy','bilateral optic atrophy, no cherry-red spot'],['Hepatosplenomegaly','absent'],['Head circumference','30th percentile'],['MRI','periventricular and cerebellar white matter disease'],['Biopsy','multinucleated PAS-positive globoid macrophages'],['Parental consanguinity','first cousins'],['Course','regression from 4 months']],
 ask:'Accumulation of which substance best explains the damage?',
 c:[
  ['Very-long-chain fatty acids', 'Adrenoleukodystrophy is X-linked with adrenal insufficiency.'],
  ['Glucocerebroside', 'Gaucher disease affects macrophages in bone, liver and spleen.'],
  ['Cerebroside sulfate', 'Metachromatic leukodystrophy (arylsulfatase A) causes accumulation of sulfatide.'],
  ['GM2 ganglioside', 'Tay-Sachs disease (hexosaminidase A) causes a cherry-red spot without neuropathy.'],
  ['Sphingomyelin', 'Niemann-Pick disease causes hepatosplenomegaly and a cherry-red spot.'],
  ['Galactocerebroside and the toxic metabolite psychosine, which destroy myelin-forming cells', 'Correct. Krabbe disease (autosomal recessive) is a deficiency of galactocerebrosidase (beta-galactosidase), causing accumulation of galactocerebroside and psychosine that kills oligodendrocytes and Schwann cells. Features: irritability, spasticity, developmental regression, optic atrophy, peripheral neuropathy and globoid cells. Stem cell transplant before symptoms can help.']
 ], a:5,
 k:'Krabbe disease: galactocerebrosidase deficiency → galactocerebroside and psychosine → destroy oligodendrocytes/Schwann cells; globoid cells, peripheral neuropathy, optic atrophy, developmental regression.'
},
{
 id:'ne68', s:'Neurology', d:'Anatomy',
 q:'A 34-year-old man is brought to the emergency department after being thrown over the handlebars of his bicycle, striking the right frontal region of his unhelmeted head on the pavement; he had a brief loss of consciousness of less than a minute. CT of the head shows no intracranial hemorrhage, no skull fracture and no orbital fracture. He is discharged and returns 4 days later complaining of persistent double vision. He describes the two images as sitting one above the other with a slight tilt, present only when both eyes are open and resolving completely when either eye is covered. The separation is worst when he looks down and toward his nose, so that reading a book held in his lap and descending stairs are the most difficult tasks, and he has twice missed the last step. He has found that tilting his head toward his left shoulder makes the images fuse, and his wife has photographed him sitting with his head persistently tilted that way. He has no pain, no ptosis, no pupillary abnormality, no proptosis and no periorbital numbness, and no headache, nausea or pulsatile tinnitus. On examination visual acuity is 20/20 in each eye, pupils are 3 mm and equally reactive with no relative afferent pupillary defect, and there is no lid droop or lid retraction. Ocular motility shows that in left gaze the right eye drifts upward relative to the left, and this hypertropia increases further on right head tilt and on downgaze; cover testing confirms a right hypertropia that worsens in left gaze and with right head tilt and improves with left head tilt. There is no limitation of abduction, no adduction deficit and no nystagmus, and funduscopy shows slight extorsion of the right eye.',
 labs:[['Visual acuity','20/20 each eye'],['Pupils','3 mm, equal, no afferent defect'],['Diplopia','vertical, binocular, worse down and in'],['Head posture','tilt toward left shoulder'],['Right hypertropia','worse in left gaze'],['Right hypertropia','worse on right head tilt'],['Abduction','full bilaterally'],['Ptosis','absent'],['Funduscopy','extorsion of right eye'],['Head CT','no fracture or hemorrhage']],
 ask:'Which nerve is most likely injured?',
 c:[
  ['The medial longitudinal fasciculus', 'An MLF lesion causes internuclear ophthalmoplegia (impaired adduction).'],
  ['The left abducens nerve', 'This would cause horizontal diplopia.'],
  ['The right oculomotor nerve', 'CN III palsy causes a "down and out" eye with ptosis and a dilated pupil.'],
  ['The left trochlear nerve', 'With a left CN IV lesion, the patient tilts the head to the right.'],
  ['The right trochlear nerve (CN IV)', 'Correct. CN IV supplies the superior oblique, which depresses the eye when adducted and intorts it. A lesion causes the affected eye to drift up (hypertropia), worse when looking down and inward (reading, stairs). Patients tilt the head away from the affected side to compensate. CN IV is the only cranial nerve that exits the back of the brainstem and has the longest intracranial course, so it is vulnerable to head trauma.'],
  ['The right abducens nerve', 'CN VI palsy causes horizontal diplopia and inability to abduct.']
 ], a:4,
 k:'CN IV (superior oblique: depress adducted eye, intort) palsy: affected eye up, vertical diplopia worse looking down/in (stairs, reading); head tilt away from lesion. Vulnerable to head trauma.'
},
{
 id:'ps37', s:'Psychiatry', d:'Behavioral science',
 q:'A 32-year-old accountant has been preoccupied for 14 months with the belief that she has a brain tumor, which began the week a celebrity of similar age died of glioblastoma. Her only bodily symptoms are mild bitemporal headaches that occur after long workdays at a screen and resolve with rest and acetaminophen, and occasional lightheadedness on standing quickly; she has had no visual change, no vomiting, no seizure, no weakness, no gait disturbance and no morning headache that wakes her. She examines her pupils in the bathroom mirror four or five times a day to compare their size, tests her peripheral vision against the door frame each morning, and photographs her eyes weekly to look for asymmetry. She has had two brain MRI scans 9 months apart, both with and without contrast, and both normal, along with a normal ophthalmologic examination including dilated funduscopy and formal visual fields. She has consulted a neurologist twice and has booked an appointment with a third. After each reassurance she feels calmer for 3 or 4 days and then the conviction returns in full. She continues to perform well at work and her relationships are intact, but she spends 2 hours most evenings reading tumor forums and has twice declined weekend plans to await results. She denies depressed mood, panic attacks and any belief that cannot be influenced at all by evidence.',
 labs:[['Duration of preoccupation','14 months'],['Somatic symptoms','Mild tension headaches only'],['Brain MRI ×2','Normal'],['Funduscopy and visual fields','Normal'],['Neurologic examination','Normal'],['Checking behaviors','Multiple times daily'],['Duration of relief after reassurance','3–4 days'],['Occupational function','Preserved'],['Depressed mood','Absent'],['Fixed delusion','Absent']],
 ask:'Which diagnosis best fits her presentation?',
 c:[
  ['Delusional disorder, somatic type', 'She can be reassured briefly, so the belief is not fixed.'],
  ['Conversion disorder', 'Conversion disorder causes neurologic symptoms.'],
  ['Factitious disorder', 'She is not producing symptoms.'],
  ['Illness anxiety disorder', 'Correct. Illness anxiety disorder: preoccupation with having or getting a serious illness for at least 6 months, with no or only mild symptoms, high anxiety about health and excessive checking or avoidance. It differs from somatic symptom disorder, in which distressing physical symptoms are the main focus. Treatment: CBT, regular visits with one physician, and SSRIs.'],
  ['Somatic symptom disorder', 'Her symptoms are minimal; the focus is fear of having an illness.'],
  ['Generalized anxiety disorder', 'Her worry is focused on one illness, not many areas.']
 ], a:3,
 k:'Illness anxiety disorder: preoccupation with having serious illness ≥6 months with minimal symptoms; checking/reassurance seeking. Somatic symptom disorder: distressing symptoms are the focus.'
},
{
 id:'ps38', s:'Psychiatry', d:'Behavioral science',
 q:'Two patients are seen in a hospital. Patient 1, a 29-year-old nurse, has had repeated episodes of low blood sugar. Tests show very high insulin with low C-peptide, and syringes are found in her bag. She has no lawsuit, insurance claim or other outside benefit, and she seems to enjoy the attention of being a patient. Patient 2, a 35-year-old man facing criminal charges, says he has severe back pain that keeps him from going to court, but he moves freely when he thinks no one is watching and becomes uncooperative when examined.',
 ask:'Which diagnoses best fit patient 1 and patient 2?',
 c:[
  ['Conversion disorder for both', 'Conversion symptoms are not intentional.'],
  ['Factitious disorder for patient 1 and malingering for patient 2', 'Correct. Both involve intentionally producing or faking symptoms. Factitious disorder (Munchausen) is driven by the wish to be in the sick role, with no external reward; it is more common in health care workers. Malingering is for external gain (avoiding work or court, money, drugs) and symptoms stop when the gain is achieved. In somatic symptom and conversion disorders, symptoms are not intentional.'],
  ['Illness anxiety disorder for patient 2', 'Patient 2 is faking symptoms for external gain.'],
  ['Malingering for patient 1 and factitious disorder for patient 2', 'This is reversed.'],
  ['Somatic symptom disorder for both', 'Their symptoms are deliberately produced.'],
  ['Factitious disorder imposed on another for patient 1', 'She is producing illness in herself.']
 ], a:1,
 k:'Intentional symptoms: factitious disorder (sick role, no external gain; insulin with low C-peptide) vs malingering (external gain). Not intentional: somatic symptom, conversion, illness anxiety.'
},
{
 id:'ps39', s:'Psychiatry', d:'Pathology',
 q:'A 40-year-old man with major depressive disorder and severe initial insomnia was started 3 weeks ago on a medication taken at bedtime that potently antagonizes serotonin 5-HT2A and 5-HT2C receptors, inhibits the serotonin transporter only weakly at the doses used for sleep, and also blocks alpha-1 adrenergic and histamine H1 receptors. His sleep improved within 3 nights and he has had no nausea, no sexual dysfunction and no agitation, but he has had orthostatic lightheadedness on rising at night and his blood pressure drops from 124/78 mm Hg supine to 104/66 mm Hg standing. He now comes to the emergency department after awakening 5 hours ago with a painful erection that has persisted since, unrelated to any sexual activity and unrelieved by walking, a cold shower or ice. He has never had this before and has no history of sickle cell disease or trait, leukemia, pelvic trauma or intracavernosal injection therapy, and takes no phosphodiesterase inhibitor, alpha-blocker or antipsychotic. On examination the shaft of the penis is rigid and tender while the glans and corpus spongiosum are soft and compressible; there is no penile or perineal trauma and sensation is intact. A corporal blood gas drawn from the right corpus cavernosum is dark, with a pH of 7.12, a PO2 of 24 mm Hg and a PCO2 of 62 mm Hg, and penile Doppler ultrasonography shows minimal to absent cavernosal arterial flow.',
 labs:[['Duration of erection','5 hours'],['Shaft','Rigid and tender'],['Glans and corpus spongiosum','Soft'],['Corporal blood pH','7.12'],['Corporal PO2','24 mm Hg'],['Corporal PCO2','62 mm Hg'],['Cavernosal arterial flow','Minimal to absent'],['Supine blood pressure','124/78 mm Hg'],['Standing blood pressure','104/66 mm Hg'],['Sickle cell screen','Negative']],
 ask:'Which mechanism most likely caused his priapism?',
 c:[
  ['Sickled red cells blocking venous outflow', 'His hemoglobin electrophoresis is normal.'],
  ['Muscarinic blockade', 'Trazodone has weak anticholinergic effects; these do not cause priapism.'],
  ['Increased nitric oxide release from nerves', 'This is the mechanism of normal erection, not drug-related priapism here.'],
  ['Serotonin excess causing hyperreflexia', 'This describes serotonin syndrome.'],
  ['Dopamine blockade raising prolactin', 'Hyperprolactinemia lowers libido; it does not cause priapism.'],
  ['Alpha-1 receptor blockade prevents the sympathetic contraction that drains blood from the corpora cavernosa, so blood stays trapped', 'Correct. Trazodone blocks alpha-1 receptors, preventing detumescence (normally sympathetic). This causes low-flow (ischemic) priapism, a urologic emergency requiring aspiration and an alpha agonist (phenylephrine). Trazodone also causes sedation (H1, used for insomnia) and orthostatic hypotension. Other causes of priapism: sickle cell disease, PDE-5 inhibitors, other alpha blockers.']
 ], a:5,
 k:'Trazodone: 5-HT2 and alpha-1 antagonist, weak SERT inhibitor, H1 blocker; used for insomnia. Alpha-1 blockade → ischemic priapism (emergency: aspiration + phenylephrine), orthostatic hypotension.'
},
{
 id:'ps40', s:'Psychiatry', d:'Behavioral science',
 q:'A 23-year-old woman is admitted to the psychiatric unit after cutting both forearms superficially with a razor during an argument in which her boyfriend of 7 weeks threatened to leave; she called him immediately afterward and sent photographs of the cuts. This is her fifth such episode in 3 years, always precipitated by an actual or feared separation, and she has made one low-lethality overdose. Her history includes a series of intense relationships lasting weeks to months in which she initially describes the partner as perfect and devoted, then abruptly as cruel and worthless after a minor disappointment. She describes a chronic sense of inner emptiness, says she does not know who she is or what she believes, and has changed career plans five times in 2 years. She binge drinks to intoxication two nights a week, has accumulated 9,000 dollars of credit card debt on impulsive purchases, and has had episodes of unprotected sex with near-strangers she later regretted. Her mood shifts markedly within a single day, typically lasting hours, in response to interpersonal events, and she has transient episodes of feeling unreal and of brief paranoid suspicion when stressed. On the unit, within 24 hours she tells one nurse that she is "the only one here who understands me" and refuses to speak to another, whom she calls evil. She has no sustained elevated mood, no decreased need for sleep and no grandiosity.',
 labs:[['Age at onset of pattern','Late adolescence'],['Precipitant of self-harm','Threatened abandonment'],['Relationship pattern','Idealization then devaluation'],['Mood shift duration','Hours'],['Sustained manic episode','Absent'],['Chronic emptiness','Present'],['Impulsive domains','Spending, alcohol, sex'],['Transient stress-related paranoia','Present'],['Staff splitting on unit','Present'],['Prior suicide attempts','One, low lethality']],
 ask:'Which treatment has the best evidence for her condition?',
 c:[
  ['Electroconvulsive therapy', 'ECT is not a treatment for personality disorders.'],
  ['Long-term benzodiazepines', 'These can worsen impulsivity and dependence.'],
  ['Dialectical behavior therapy', 'Correct. Borderline personality disorder: unstable relationships, self-image and mood; impulsivity; fear of abandonment; recurrent self-harm or suicidal behavior; chronic emptiness; intense anger; and splitting (seeing people as all good or all bad). It is more common in women. Dialectical behavior therapy (DBT), which teaches emotion regulation and distress tolerance, is first-line; medicines treat specific symptoms.'],
  ['No treatment because personality disorders do not change', 'Borderline personality disorder often improves with therapy and time.'],
  ['Lithium alone as the main therapy', 'Medicines are adjuncts, not the main treatment.'],
  ['Exposure therapy for phobia', 'This is used for specific phobias.']
 ], a:2,
 k:'Borderline personality disorder: unstable relationships/mood/self-image, impulsivity, self-harm, fear of abandonment, splitting. Treatment: dialectical behavior therapy.'
},
{
 id:'ps41', s:'Psychiatry', d:'Behavioral science',
 q:'A 28-year-old man is evaluated by a forensic psychiatrist in a correctional facility after assaulting a convenience store clerk with a bottle during a robbery, causing a facial laceration. His record includes seven arrests since age 18 for theft, credit card fraud, assault and failure to appear, and he has held no job longer than 4 months, having been dismissed twice for stealing from employers. During the interview he is initially charming, flattering the examiner and offering an articulate account of being "set up," then becomes irritable when the account is questioned; he lies readily about verifiable facts, including claiming a nursing degree, in an attempt to obtain a transfer to a lower-security unit. He expresses no remorse, states that the clerk "should have handed it over," and describes victims generally as careless people who invite what happens to them. He has fathered three children with different partners and provides no support. School records from ages 11 to 15 document fire setting in a neighbor\'s shed, killing a stray cat, repeated fights causing injury, three suspensions for bullying and persistent truancy, with running away from home twice. He has no hallucinations, no delusions, no mood episodes and a normal cognitive examination, and urine toxicology is negative.',
 labs:[['Current age','28 years'],['Age at first conduct symptoms','11 years'],['Documented conduct disorder before age 15','Yes'],['Arrests since age 18','Seven'],['Longest employment','4 months'],['Remorse','Absent'],['Deceitfulness','Marked'],['Hallucinations or delusions','None'],['Mood episodes','None'],['Urine toxicology','Negative']],
 ask:'Which statement best describes the diagnosis?',
 c:[
  ['Antisocial personality disorder, which requires age 18 or older and evidence of conduct disorder before age 15', 'Correct. Antisocial personality disorder (cluster B): pervasive disregard for and violation of others\' rights, deceit, impulsivity, aggression, irresponsibility and lack of remorse. It requires age ≥18 and conduct disorder before 15. It is more common in men and associated with substance use and incarceration.'],
  ['Borderline personality disorder', 'BPD centers on unstable relationships and fear of abandonment.'],
  ['Narcissistic personality disorder', 'Narcissism centers on grandiosity and need for admiration.'],
  ['Oppositional defiant disorder', 'ODD involves defiance and anger toward authority without serious violation of others\' rights.'],
  ['Paranoid personality disorder', 'Paranoid PD involves distrust and suspicion.'],
  ['Conduct disorder, because he is still young', 'Conduct disorder is diagnosed in those under 18.']
 ], a:0,
 k:'Antisocial PD: ≥18 years, conduct disorder before 15; disregard for others\' rights, deceit, aggression, no remorse; more common in men. Under 18 = conduct disorder.'
},
{
 id:'rn50', s:'Renal', d:'Physiology',
 q:'A 34-year-old woman comes to the emergency department with 5 days of profuse watery diarrhea that began 2 days after she returned from a 10-day trip to rural South Asia. She reports 10 to 14 large-volume, non-bloody, non-mucoid stools a day without tenesmus, accompanied by diffuse crampy abdominal pain that eases after each stool. She has had no fever, no vomiting for the past 2 days, and no recent antibiotics, hospitalization or ill contacts at home. She has been drinking plain water and sports drinks but cannot keep up with her losses, and she feels profoundly weak and lightheaded whenever she stands; she nearly fainted in the waiting room. She has no past medical history, takes no medications including no acetazolamide, laxatives or topiramate, and does not use alcohol. On examination her temperature is 36.9°C, heart rate 116/min, blood pressure 96/60 mm Hg supine with a fall to 74/48 mm Hg on standing, and respirations 24/min and deep. Her mucous membranes are dry, capillary refill is 3 seconds, and skin turgor is poor. The abdomen is soft with hyperactive bowel sounds, no tenderness and no rebound. There is no edema or rash. Stool studies show no leukocytes, no occult blood and negative Clostridioides difficile toxin; stool osmotic gap is low. Her serum laboratory values and a venous blood gas are shown, along with a urine electrolyte panel obtained before fluid resuscitation.',
 labs:[['Sodium','138 mEq/L (ref 136-145)'],['Potassium','2.9 mEq/L (ref 3.5-5.0)'],['Chloride','116 mEq/L (ref 98-107)'],['Bicarbonate','13 mEq/L (ref 22-28)'],['Anion gap','9 mEq/L (ref 8-12)'],['pH','7.28 (ref 7.35-7.45)'],['PaCO₂','27 mm Hg (ref 35-45)'],['Urine sodium','28 mEq/L'],['Urine potassium','22 mEq/L'],['Urine chloride','68 mEq/L']],
 ask:'Which statement best describes her acid-base disorder?',
 c:[
  ['Normal anion gap (hyperchloremic) metabolic acidosis from loss of bicarbonate in stool, with a negative urine anion gap showing appropriate renal ammonium excretion', 'Correct. Anion gap = 136 − (114 + 14) = 8 (normal). Diarrhea loses bicarbonate, and chloride is retained. Expected PCO2 = 1.5 × 14 + 8 = 29, so compensation is appropriate. A negative urine anion gap means the kidney is excreting NH4+ (as NH4Cl) normally, pointing to GI loss; a positive urine anion gap suggests renal tubular acidosis.'],
  ['High anion gap metabolic acidosis from lactic acid', 'The anion gap is normal.'],
  ['Metabolic alkalosis from vomiting', 'Her bicarbonate is low.'],
  ['Mixed metabolic acidosis and respiratory acidosis', 'The PCO2 fits expected compensation.'],
  ['Distal renal tubular acidosis', 'RTA has a positive urine anion gap.'],
  ['Respiratory acidosis', 'PCO2 is low.']
 ], a:0,
 k:'Normal anion gap acidosis: diarrhea, RTA, acetazolamide, saline. Urine anion gap (Na + K − Cl): negative = GI loss (NH4+ excreted); positive = RTA. Winter formula for compensation.'
},
{
 id:'rn51', s:'Renal', d:'Biochemistry',
 q:'A 16-year-old boy is admitted for the third time in 3 years with acute left flank pain radiating to the groin, nausea and visible blood in his urine. Each previous episode required admission for pain control, and on two occasions he passed a small, hard, yellowish stone; a chemical analysis was never obtained. He drinks very little water, plays competitive soccer in a hot climate, and takes no supplements, vitamin C or topiramate. He has had no bowel surgery, no chronic diarrhea and no gout, and he has never had a urinary tract infection. His 19-year-old brother has also had two kidney stones and their parents, who are first cousins, have never had stones. On examination he is in obvious discomfort, afebrile, with left costovertebral angle tenderness and a soft abdomen. Non-contrast CT shows a 7 mm calculus in the mid-left ureter with proximal hydronephrosis and two additional 4 mm stones in the right kidney; the stones have a relatively low attenuation of about 450 Hounsfield units. A plain abdominal radiograph obtained for comparison shows the stones only faintly, as they are weakly radiopaque because of the sulfur they contain. Fresh urine examined under the microscope at a pH of 5.6 shows numerous flat, colorless, hexagonal plate-like crystals, some stacked on one another. A sodium cyanide-nitroprusside screening test of the urine turns deep magenta. Quantitative urine amino acid chromatography shows markedly increased excretion of four amino acids with normal excretion of neutral amino acids such as tryptophan, alanine and serine.',
 labs:[['Urine pH','5.6'],['Urine cystine','high'],['Urine ornithine','high'],['Urine lysine','high'],['Urine arginine','high'],['Urine neutral amino acids','normal'],['Nitroprusside test','positive'],['Stone density','450 HU'],['Creatinine','1.0 mg/dL'],['Serum calcium','9.5 mg/dL']],
 ask:'Which defect best explains his stones?',
 c:[
  ['Excess uric acid production', 'Uric acid stones are radiolucent and rhomboid.'],
  ['Infection with a urease-producing bacterium', 'This causes struvite stones.'],
  ['Defective reabsorption of cystine and dibasic amino acids (ornithine, lysine, arginine) in the proximal tubule', 'Correct. Cystinuria is autosomal recessive (SLC3A1/SLC7A9 transporter), causing loss of cystine, ornithine, lysine and arginine (COLA) in urine. Cystine is poorly soluble in acidic urine, forming hexagonal crystals and stones. Treat with high fluid intake, urine alkalinization, and chelating agents (penicillamine, tiopronin) that make soluble disulfides.'],
  ['Hyperparathyroidism', 'Calcium is normal.'],
  ['Defective intracellular breakdown of cystine in lysosomes', 'This is cystinosis, which causes Fanconi syndrome and renal failure.'],
  ['Excess oxalate absorption from the gut', 'Oxalate stones form envelope or dumbbell shapes.']
 ], a:2,
 k:'Cystinuria: AR defect in PCT reabsorption of cystine, ornithine, lysine, arginine (COLA); hexagonal crystals; nitroprusside test +; treat fluids, alkalinization, penicillamine/tiopronin.'
},
{
 id:'rn52', s:'Renal', d:'Pathology',
 q:'A 58-year-old woman with a 22-year history of poorly controlled type 2 diabetes mellitus (most recent hemoglobin A1c 10.4%) comes to the emergency department with 4 days of fever, right flank pain and gross hematuria. She has severe osteoarthritis of both knees and has taken over-the-counter ibuprofen 600 mg three or four times a day for more than a decade, often exceeding the label dose, and previously took a combination analgesic containing phenacetin obtained abroad. Over the past 2 days she has twice noticed small, soft, grayish pieces of tissue in the toilet after voiding, which she brought in a cup. She has had three urinary tract infections this year. On examination her temperature is 38.9°C, heart rate 112/min, blood pressure 104/64 mm Hg, and there is marked right costovertebral angle tenderness; the abdomen is soft and the left flank is non-tender. Urinalysis shows large blood, large leukocyte esterase, positive nitrites, and microscopy with innumerable white cells, white cell casts and abundant red cells; urine culture grows more than 100,000 CFU/mL of Escherichia coli. Contrast-enhanced CT urography shows right-sided caliceal blunting and irregularity with contrast-filled cavities and a \'ring shadow\' where two papillae should be, together with a filling defect in the right renal pelvis representing a sloughed papilla; the kidneys are of normal size with a slightly lobulated contour and there is no stone or hydronephrosis. Cytologic examination of the passed tissue shows necrotic renal medullary tissue with ghost outlines of tubules and no malignant cells.',
 labs:[['Temperature','38.9°C'],['WBC','18,400/mm³'],['Creatinine','2.2 mg/dL (1.3 baseline)'],['Hemoglobin A1c','10.4%'],['Urine RBC','too numerous to count'],['Urine WBC casts','present'],['Urine culture','E. coli >100,000 CFU/mL'],['Hemoglobin','10.2 g/dL'],['CT','caliceal cavities, sloughed papilla'],['Passed tissue','necrotic medullary tissue']],
 ask:'Why are the renal papillae particularly vulnerable to necrosis?',
 c:[
  ['The papillae contain glomeruli that are attacked by antibodies', 'Glomeruli are in the cortex.'],
  ['The papillae have a marginal blood supply from the vasa recta and low oxygen, so ischemia from diabetes, NSAIDs (less vasodilating prostaglandins) or infection causes necrosis', 'Correct. Renal papillary necrosis causes: diabetes, analgesic (NSAID) use, sickle cell disease or trait, acute pyelonephritis and obstruction ("SAAD papa"). NSAIDs reduce prostaglandin-mediated vasodilation of the medulla. Sloughed papillae can cause hematuria and obstruction.'],
  ['The papillae are the main site of renin release', 'Renin comes from juxtaglomerular cells.'],
  ['The papillae have the highest blood flow in the kidney', 'The cortex receives most blood flow; the medulla receives less.'],
  ['The papillae are directly attacked by E coli toxins only', 'Infection contributes, but ischemia is the key mechanism.'],
  ['The papillae are damaged by high calcium deposits', 'Nephrocalcinosis is a different process.']
 ], a:1,
 k:'Renal papillary necrosis: sickle cell, acute pyelonephritis, analgesics (NSAIDs), diabetes, obstruction; medullary hypoxia/vasa recta ischemia; sloughed papillae → hematuria, obstruction.'
},
{
 id:'rn53', s:'Renal', d:'Microbiology',
 q:'A 52-year-old man received a kidney transplant 10 months ago. He takes tacrolimus, mycophenolate and prednisone. He feels well, but his creatinine has risen from 1.2 to 2.0 mg/dL over 2 months. Urine cytology shows "decoy cells" with enlarged nuclei containing glassy inclusions. Biopsy shows tubular cells with intranuclear viral inclusions and interstitial inflammation; immunostaining for SV40 large T antigen is positive.',
 labs:[['Tacrolimus level','Therapeutic'],['Plasma viral PCR','High copies of a polyomavirus'],['Donor-specific antibodies','Negative']],
 ask:'What is the most appropriate management?',
 c:[
  ['Start ganciclovir', 'Ganciclovir treats CMV, not BK virus.'],
  ['Start acyclovir', 'Acyclovir treats herpes simplex and varicella.'],
  ['Remove the transplanted kidney immediately', 'This is not first-line.'],
  ['Start fluconazole', 'This is an antifungal.'],
  ['Reduce the immunosuppression so the immune system can control the virus', 'Correct. BK virus (polyomavirus) is latent in the urinary tract and reactivates with immunosuppression, causing BK nephropathy (rising creatinine, decoy cells, SV40 staining) and hemorrhagic cystitis after stem cell transplant. There is no reliable antiviral; the main treatment is lowering immunosuppression. JC virus, a related polyomavirus, causes PML.'],
  ['Increase immunosuppression to treat rejection', 'This would worsen viral nephropathy; there is no evidence of rejection.']
 ], a:4,
 k:'BK virus (polyomavirus): reactivates in kidney transplant → nephropathy (decoy cells, SV40+, rising creatinine); hemorrhagic cystitis after stem cell transplant. Treat by reducing immunosuppression.'
},
{
 id:'rn54', s:'Renal', d:'Physiology',
 q:'A 70-year-old woman with heart failure with reduced ejection fraction (LVEF 28%) comes to the clinic for follow-up of worsening leg swelling. Over the past 6 weeks her furosemide has been increased in steps from 40 mg daily to 80 mg twice daily, and she has also been taking metolazone 2.5 mg three times a week for the past 10 days. Her edema has improved markedly, from mid-thigh to just above the ankles, and she has lost 7 kg, but she now feels weak and dizzy on standing and has painful cramps in her calves and thighs at night that wake her. She also notes mild constipation and a tingling sensation around her mouth. Her other medications are carvedilol, sacubitril-valsartan and empagliflozin; she takes no spironolactone and has not vomited, used laxatives or taken licorice, and she follows a low-salt diet. On examination her weight is 61 kg (down from 68 kg), blood pressure 102/64 mm Hg supine falling to 88/56 mm Hg on standing, heart rate 92/min, and the jugular venous pulse is barely visible at 30 degrees. The lungs are clear, there is a soft S3, and there is trace pitting ankle edema. Mucous membranes are dry and there is mild proximal muscle weakness. An electrocardiogram shows prominent U waves and a prolonged QT interval. Her laboratory studies, including a venous blood gas and a spot urine electrolyte panel drawn the morning after her last diuretic dose, are shown below.',
 labs:[['pH','7.51 (ref 7.35-7.45)'],['PaCO₂','47 mm Hg (ref 35-45)'],['Bicarbonate','36 mEq/L (ref 22-28)'],['Potassium','2.8 mEq/L (ref 3.5-5.0)'],['Chloride','92 mEq/L (ref 98-107)'],['Sodium','137 mEq/L (ref 136-145)'],['Magnesium','1.4 mg/dL (ref 1.7-2.2)'],['Creatinine','1.6 mg/dL (1.1 baseline) (ref 0.6-1.2)'],['Urine chloride','38 mEq/L'],['BUN','48 mg/dL (ref 7-20)']],
 ask:'Which mechanism best explains her metabolic alkalosis?',
 c:[
  ['Inhibition of carbonic anhydrase', 'Acetazolamide causes acidosis.'],
  ['Loss of gastric acid from vomiting', 'She has not been vomiting.'],
  ['Increased respiratory rate lowering PCO2', 'PCO2 is high (compensation).'],
  ['Volume contraction activates renin-angiotensin-aldosterone, increasing H+ and K+ secretion in the collecting duct and bicarbonate reabsorption in the proximal tubule', 'Correct. Loop and thiazide diuretics cause "contraction alkalosis": loss of NaCl and water raises angiotensin II (↑proximal Na+/H+ exchange and HCO3− reabsorption) and aldosterone (↑distal H+ and K+ secretion). Increased sodium delivery to the distal tubule also increases K+ and H+ loss. Hypokalemia worsens alkalosis. Urine chloride is high while the diuretic acts.'],
  ['Primary hyperaldosteronism with high blood pressure', 'Her blood pressure is low, and the cause is diuretic use.'],
  ['Loss of bicarbonate in the urine', 'This would cause acidosis.']
 ], a:3,
 k:'Contraction alkalosis (loop/thiazide diuretics): ↓volume → ↑AT II (PCT HCO3− reabsorption) + ↑aldosterone (H+/K+ secretion); ↑distal Na delivery. Hypokalemia perpetuates.'
},
{
 id:'rn55', s:'Renal', d:'Immunology',
 q:'A 44-year-old woman received a deceased-donor kidney transplant 5 weeks ago. She missed several doses of her tacrolimus while traveling. She now has a low-grade fever, tenderness over the graft and less urine. Her creatinine has risen from 1.1 to 2.4 mg/dL. Biopsy shows lymphocytes invading the renal tubules (tubulitis) and the interstitium, with some lymphocytes in the walls of small arteries. Staining for C4d in peritubular capillaries is negative.',
 labs:[['Tacrolimus level','Low'],['Donor-specific antibodies','Negative'],['BK virus PCR','Negative'],['Urine culture','Negative']],
 ask:'Which mechanism best explains this rejection?',
 c:[
  ['Donor-specific antibodies binding endothelium', 'C4d and donor-specific antibodies are negative.'],
  ['Preformed antibodies against donor antigens causing immediate thrombosis', 'This is hyperacute rejection, which occurs within minutes.'],
  ['Slow fibrosis and vascular narrowing over years', 'This describes chronic rejection.'],
  ['Donor T cells attacking the recipient', 'This is graft-versus-host disease.'],
  ['Calcineurin inhibitor toxicity', 'Tacrolimus levels are low, and the biopsy shows rejection.'],
  ['Recipient CD8+ T cells recognizing donor MHC class I on graft cells, with CD4+ T cell help', 'Correct. Acute cellular rejection occurs weeks to months after transplant, especially with low immunosuppression. Host T cells (via direct and indirect allorecognition) attack the graft, causing tubulitis, interstitial infiltrates and endarteritis. It responds to steroids and increased immunosuppression. Antibody-mediated rejection shows C4d staining and donor-specific antibodies.']
 ], a:5,
 k:'Acute cellular rejection: weeks–months, T cells (CD8 vs donor MHC I), tubulitis, interstitial infiltrate, endarteritis; responds to steroids. Antibody-mediated: C4d+, DSA+. Hyperacute: minutes, preformed antibodies. Chronic: years, fibrosis.'
},
{
 id:'rn56', s:'Renal', d:'Physiology',
 q:'A 22-year-old college student is brought to the campus health center by a classmate 20 minutes before a final examination. She describes a sudden, overwhelming wave of fear that began in the hallway outside the exam room, with a pounding heart, chest tightness, a sense that she could not get enough air, and a conviction that she was about to lose control. She has been breathing rapidly ever since. She now feels lightheaded and as though the room is receding, and she reports a disturbing tingling and numbness around her mouth and in the fingertips of both hands that has spread over several minutes. In the past 10 minutes both hands have drawn into a cramped posture she cannot voluntarily release, with the fingers extended at the interphalangeal joints and flexed at the metacarpophalangeal joints and the thumb adducted across the palm. She has had three similar but milder episodes over the past year, each before a performance or examination, and she has no history of seizures, thyroid disease, neck surgery, pancreatitis, malabsorption or diuretic use, and takes no medications. On examination she is alert, anxious and tremulous with a respiratory rate of 34/min and deep sighing breaths, heart rate 118/min, blood pressure 128/78 mm Hg and oxygen saturation 100% on room air. Chvostek and Trousseau signs are both present. The lungs are clear, there is no stridor or wheeze, the thyroid is not enlarged, and there are no surgical scars. An arterial blood gas and serum chemistries, including a measured ionized calcium, are obtained.',
 labs:[['pH','7.56 (ref 7.35-7.45)'],['PaCO₂','24 mm Hg (ref 35-45)'],['PaO₂','108 mm Hg (ref 80-100)'],['Bicarbonate','21 mEq/L (ref 22-28)'],['Total calcium','9.2 mg/dL (ref 8.6-10.2)'],['Ionized calcium','0.98 mmol/L (ref 1.12-1.32)'],['Albumin','4.3 g/dL (ref 3.5-5.0)'],['Magnesium','2.0 mg/dL (ref 1.7-2.2)'],['Phosphate','2.2 mg/dL (ref 2.5-4.5)'],['Potassium','3.3 mEq/L (ref 3.5-5.0)']],
 ask:'Which mechanism explains her tingling and hand spasms despite a normal total calcium?',
 c:[
  ['Low albumin levels', 'Albumin is normal.'],
  ['Low PTH from anxiety', 'PTH is not suppressed by anxiety.'],
  ['Low magnesium from hyperventilation', 'Magnesium is not affected.'],
  ['Alkalemia causes calcium loss in the urine', 'Urinary loss is not the cause.'],
  ['Alkalemia makes albumin bind more calcium, lowering the ionized (free) calcium level', 'Correct. In acute respiratory alkalosis (hyperventilation from anxiety, pain, early salicylate toxicity, high altitude, PE), H+ leaves albumin, freeing negative binding sites that bind calcium. Total calcium is unchanged, but ionized calcium falls, increasing nerve excitability (perioral numbness, carpopedal spasm). Rebreathing slowly or treating the anxiety corrects it.'],
  ['Hyperkalemia from hyperventilation', 'Alkalosis tends to lower potassium.']
 ], a:4,
 k:'Respiratory alkalosis (hyperventilation): ↑albumin binding of Ca2+ → ↓ionized calcium → perioral tingling, carpopedal spasm; total calcium normal.'
},
{
 id:'rn57', s:'Renal', d:'Pathology',
 q:'A 26-year-old woman comes to the emergency department with 2 days of fever, shaking chills, nausea and constant right flank pain. Her illness began 5 days ago with burning on urination, urinary frequency and urgency, and suprapubic discomfort, for which she took leftover nitrofurantoin for 1 day before stopping. Over the past 48 hours the dysuria has been joined by rigors that shook the bed, drenching sweats, anorexia and three episodes of non-bloody vomiting, and the pain has moved from her lower abdomen to her right side and back. She is sexually active with one partner, uses a diaphragm with spermicide, and has had two urinary tract infections in the past year. She has no history of kidney stones, urinary tract anomalies, diabetes, immunosuppression or instrumentation, and her last menstrual period was 2 weeks ago; a urine pregnancy test is negative. On examination her temperature is 39.2°C (102.6°F), heart rate 118/min, blood pressure 108/66 mm Hg and respirations 20/min. She appears ill and flushed. There is marked tenderness to percussion over the right costovertebral angle, mild right-sided deep abdominal tenderness without guarding or rebound, and no suprapubic mass; pelvic examination shows no cervical motion tenderness or adnexal mass and no vaginal discharge. Urinalysis shows large leukocyte esterase, positive nitrites, and microscopy with more than 100 white cells per high-power field, abundant bacteria, and several cylindrical casts packed with neutrophils. Urine culture grows more than 100,000 CFU/mL of a lactose-fermenting, indole-positive gram-negative rod. Renal ultrasound shows no hydronephrosis or abscess, and blood cultures are drawn before antibiotics.',
 labs:[['Temperature','39.2°C'],['WBC','17,800/mm³ with 86% neutrophils'],['Urine WBC','>100/hpf'],['Urine WBC casts','present'],['Urine nitrites','positive'],['Urine culture','E. coli >100,000 CFU/mL'],['Creatinine','1.0 mg/dL'],['CRP','148 mg/L'],['Pregnancy test','negative'],['Renal ultrasound','no hydronephrosis or abscess']],
 ask:'Which finding best distinguishes this from a bladder infection alone?',
 c:[
  ['White blood cell casts, which form in renal tubules and show inflammation in the kidney', 'Correct. Acute pyelonephritis is usually an ascending infection (E coli with P fimbriae) causing fever, flank pain and costovertebral angle tenderness. White cell casts show tubular/interstitial inflammation (also seen in interstitial nephritis), unlike cystitis, which has pyuria without casts. Neutrophilic infiltration of the interstitium and tubules, mostly the cortex.'],
  ['Burning with urination', 'Dysuria is typical of cystitis.'],
  ['Positive leukocyte esterase', 'This is seen in cystitis too.'],
  ['Bacteria in the urine', 'Bacteriuria occurs in cystitis.'],
  ['Red cell casts', 'Red cell casts suggest glomerulonephritis.'],
  ['Positive nitrite test', 'Nitrites are positive in cystitis too.']
 ], a:0,
 k:'Acute pyelonephritis: fever, flank pain, CVA tenderness; WBC casts (renal origin); ascending E coli (P fimbriae); neutrophils in interstitium/tubules. Cystitis: pyuria without casts.'
},
{
 id:'rn58', s:'Renal', d:'Behavioral science',
 q:'A 7-year-old boy is brought to his pediatrician by both parents because he continues to wet the bed. He soaks the sheets on four to five nights a week, usually once in the first third of the night, and has never had a dry period longer than two consecutive weeks since he was toilet trained. He is completely dry during the day, has no daytime urgency, frequency, holding maneuvers or dribbling, and has never had a urinary tract infection. He drinks a large glass of milk with dinner and often another before bed. He has a bowel movement most days and his mother denies hard stools or soiling. He has no history of snoring, witnessed apnea, polyuria, polydipsia, weight loss, seizures or neurologic symptoms, and his growth has followed the 60th percentile. His father wet the bed until about age 9 and a paternal uncle did as well. Over the past 6 months the parents, increasingly frustrated, have been making him wash his own sheets and have taken away screen time on wet mornings; today they ask about medication. The boy sits with his head down, says the other boys would laugh at him, and has twice refused invitations to sleepovers and declined a school camping trip. Physical examination is entirely normal, including abdominal examination with no palpable bladder or stool mass, a normal spine with no sacral dimple, hair tuft or asymmetric gluteal cleft, normal external genitalia with a normal meatus, and normal lower extremity strength, reflexes, gait and perineal sensation.',
 labs:[['Urine specific gravity','1.022'],['Urine glucose','negative'],['Urine protein','negative'],['Urine leukocyte esterase','negative'],['Urine nitrites','negative'],['Urine culture','no growth'],['Glucose','88 mg/dL'],['Creatinine','0.4 mg/dL'],['Sodium','140 mEq/L'],['Growth percentile','60th for height and weight']],
 ask:'What is the most appropriate first-line management?',
 c:[
  ['Continue punishment to motivate him', 'Punishment worsens shame and does not help.'],
  ['Start imipramine as first-line therapy', 'Imipramine is a second-line option with cardiac risks.'],
  ['Reassure the family, stop punishment, and start behavioral treatment with a bedwetting alarm', 'Correct. Primary nocturnal enuresis (never consistently dry) is common, runs in families and usually resolves with time. Enuresis is diagnosed at age 5 or older. Rule out diabetes, UTI and constipation. First-line: education, positive reinforcement, limiting evening fluids and a bedwetting alarm (most effective long-term). Desmopressin is useful for short-term needs such as sleepovers. Punishment is harmful.'],
  ['Refer to a urologist for surgery', 'There is no structural problem.'],
  ['Have him drink large amounts of water before bed to train his bladder', 'Evening fluids should be limited.'],
  ['Order a renal ultrasound and voiding cystourethrogram', 'Imaging is not needed with a normal exam and urinalysis.']
 ], a:2,
 k:'Nocturnal enuresis (≥5 years): rule out UTI, diabetes, constipation; first-line education + bedwetting alarm; desmopressin for short-term use; avoid punishment.'
},
{
 id:'rp58', s:'Reproductive', d:'Physiology',
 q:'Endometrial biopsies are taken from a healthy 28-year-old woman with regular 28-day cycles at two times. Biopsy A, on day 9, shows straight, narrow glands with many mitoses in a compact stroma. Biopsy B, on day 22, shows coiled glands with secretions in their lumens, glycogen vacuoles, and edematous stroma with spiral arteries. The hormone levels across her cycle are shown.',
 ex:[{t:'line',title:'Ovarian hormones during the cycle',x:{label:'Cycle day',min:0,max:28,step:4},y:{label:'Relative level',min:0,max:100,step:20},series:[{name:'Estradiol',pts:[[0,10],[6,20],[12,90],[14,40],[20,60],[24,50],[28,10]]},{name:'Progesterone',dash:true,pts:[[0,5],[12,5],[14,10],[18,60],[21,95],[25,50],[28,5]]}]}],
 ask:'Which statement best explains the difference between the two biopsies?',
 c:[
  ['hCG from the placenta causes both changes', 'hCG is made only in pregnancy.'],
  ['Progesterone drives the proliferative phase; estrogen drives the secretory phase', 'This is reversed.'],
  ['FSH acts directly on the endometrium to cause secretion', 'FSH acts on the ovary, not the endometrium.'],
  ['The secretory phase varies in length the most between women', 'The follicular (proliferative) phase varies; the luteal phase is fixed at about 14 days.'],
  ['Testosterone drives endometrial secretion', 'Androgens do not cause these changes.'],
  ['Estrogen in the follicular phase drives proliferation; progesterone from the corpus luteum after ovulation converts the endometrium to a secretory state', 'Correct. Proliferative phase (estrogen from growing follicles): glands and stroma proliferate, straight glands, mitoses. After ovulation (LH surge), the corpus luteum makes progesterone: coiled glands, secretions, edema, spiral arteries (secretory phase, fixed at 14 days). Without pregnancy, falling progesterone causes menstruation. Progesterone also raises body temperature and thickens cervical mucus.']
 ], a:5,
 k:'Endometrium: proliferative phase (estrogen; straight glands, mitoses; variable length) → ovulation → secretory phase (progesterone from corpus luteum; coiled glands, secretions, spiral arteries; fixed 14 days).'
},
{
 id:'rp59', s:'Reproductive', d:'Pathology',
 q:'A 36-year-old woman, gravida 5 para 4, is admitted at 36 weeks of gestation for a scheduled repeat cesarean delivery, her fourth. Placenta previa covering the internal cervical os was identified at her 20-week anatomy scan and confirmed at 32 weeks, and a follow-up ultrasound noted loss of the normal hypoechoic retroplacental clear zone, multiple intraplacental lacunae with turbulent flow on Doppler, and thinning of the myometrium over the anterior lower uterine segment at the site of her previous hysterotomy scars. She reports two episodes of painless bright red vaginal bleeding in the third trimester, each of which stopped spontaneously. Blood is cross-matched preoperatively and a pelvic surgeon is present. A viable 2,750-g infant is delivered through a classical incision. After delivery, the placenta does not separate spontaneously despite oxytocin infusion and controlled cord traction, and attempts at manual extraction produce torrential hemorrhage from the placental bed with an estimated blood loss of 3,000 mL within 15 minutes. After uterotonics, bimanual compression and intrauterine balloon tamponade fail, an emergency peripartum hysterectomy is performed. Gross examination of the specimen shows the placenta adherent to the anterior lower uterine segment. Histologic sections demonstrate chorionic villi in direct contact with myometrial smooth muscle, with no intervening decidua basalis or Nitabuch fibrinoid layer, and no villous invasion through the full myometrial thickness.',
 labs:[['Hemoglobin on admission','11.4 g/dL (12.0-15.5)'],['Hemoglobin postoperative','7.6 g/dL (12.0-15.5)'],['Platelets','124,000/mm3 (150,000-400,000)'],['Fibrinogen','182 mg/dL (pregnancy 350-650)'],['Prothrombin time','16.2 s (11-15)'],['aPTT','42 s (25-40)'],['Units of packed red cells transfused','6'],['Estimated blood loss','3,000 mL (<1,000 cesarean)'],['Creatinine','1.0 mg/dL (0.6-1.2)'],['Calcium, ionized','1.02 mmol/L (1.12-1.32)']],
 ask:'Which abnormality best explains her condition?',
 c:[
  ['Retained placental fragments from a succenturiate lobe', 'Succenturiate lobes separate normally but may leave fragments.'],
  ['Defective decidua basalis at the site of prior cesarean scars, allowing the placenta to attach abnormally deep into the myometrium', 'Correct. Placenta accreta spectrum: the decidua basalis is missing or defective, so villi attach to (accreta), invade (increta) or go through (percreta) the myometrium. Risk factors: prior cesarean or uterine surgery and placenta previa. It causes massive bleeding at delivery, often requiring hysterectomy.'],
  ['Failure of the uterus to contract after delivery', 'Uterine atony does not prevent placental separation.'],
  ['Malignant transformation of trophoblast', 'This is choriocarcinoma.'],
  ['Infection of the membranes', 'Chorioamnionitis causes fever and tenderness.'],
  ['Premature separation of a normally placed placenta', 'This is placental abruption.']
 ], a:1,
 k:'Placenta accreta spectrum (accreta → increta → percreta): defective decidua basalis; risk = prior cesarean + placenta previa; massive postpartum bleeding, hysterectomy.'
},
{
 id:'rp60', s:'Reproductive', d:'Pharmacology',
 q:'A 63-year-old postmenopausal woman has undergone breast-conserving lumpectomy with sentinel lymph node biopsy for a 1.8-cm grade 2 invasive ductal carcinoma that is estrogen receptor positive in 95% of nuclei, progesterone receptor positive, HER2 negative by immunohistochemistry and fluorescence in situ hybridization, with a Ki-67 of 14%, negative margins and no nodal involvement; her 21-gene recurrence score is 14, indicating no benefit from chemotherapy. She completed adjuvant whole-breast radiotherapy 3 weeks ago. Her last menstrual period was 11 years ago and her follicle-stimulating hormone and estradiol confirm a postmenopausal state, so that essentially all her remaining estrogen derives from conversion of adrenal and ovarian androgens in peripheral tissues. Her oncologist recommends 5 years of an oral agent that competitively inhibits the cytochrome P450 enzyme catalyzing the conversion of androstenedione and testosterone to estrone and estradiol in subcutaneous fat, muscle, liver and breast stroma, reducing circulating estradiol by more than 95%. Before starting, a dual-energy x-ray absorptiometry scan is obtained and shows a lumbar spine T-score of -1.8 and a femoral neck T-score of -1.6, in the osteopenic range, with a 10-year FRAX major osteoporotic fracture probability of 14%. Her 25-hydroxyvitamin D is 22 ng/mL and her calcium intake is estimated at 600 mg daily; she has a maternal history of hip fracture and smoked for 20 years. She has no history of venous thromboembolism, no vaginal bleeding and no endometrial pathology on a prior ultrasound.',
 labs:[['Estrogen receptor','Positive in 95% of nuclei'],['HER2','Negative by IHC and FISH'],['21-gene recurrence score','14'],['Follicle-stimulating hormone','68 mIU/mL (postmenopausal)'],['Estradiol','<10 pg/mL'],['Lumbar spine T-score','-1.8'],['Femoral neck T-score','-1.6'],['FRAX major osteoporotic probability','14% at 10 years'],['25-hydroxyvitamin D','22 ng/mL (30-100)'],['Dietary calcium intake','~600 mg/day']],
 ask:'Why is bone density checked before this treatment?',
 c:[
  ['They block vitamin D activation', 'This is not their mechanism.'],
  ['They cause hypercalcemia from PTH release', 'This is not an effect of aromatase inhibitors.'],
  ['They act as estrogen agonists on bone and cause bone overgrowth', 'This misdescribes the drugs; SERMs like raloxifene act as agonists on bone.'],
  ['Aromatase inhibitors lower estrogen levels further, increasing bone loss and fracture risk', 'Correct. Letrozole, anastrozole and exemestane inhibit aromatase, the main source of estrogen after menopause (peripheral conversion of androgens). They are used for hormone receptor–positive breast cancer in postmenopausal women. Side effects: bone loss (osteoporosis), joint pain and hot flashes. Unlike tamoxifen, they do not increase endometrial cancer or clot risk. Letrozole is also used for ovulation induction.'],
  ['They block the estrogen receptor in the endometrium, causing cancer', 'Tamoxifen is an endometrial agonist and raises endometrial cancer risk.'],
  ['They increase the risk of venous thrombosis by acting on the liver', 'This is a risk of tamoxifen and raloxifene.']
 ], a:3,
 k:'Aromatase inhibitors (letrozole, anastrozole, exemestane): block peripheral estrogen synthesis; ER+ breast cancer in postmenopausal women; adverse: osteoporosis, arthralgia, hot flashes; no endometrial cancer or clot risk (unlike tamoxifen).'
},
{
 id:'rp61', s:'Reproductive', d:'Microbiology',
 q:'A 30-year-old woman comes to the clinic because of 5 days of intense vulvar itching and a raw burning sensation that is worse when urine touches the skin. She describes a thick, white, clumpy vaginal discharge with no odor, and pain with intercourse. She has had two similar episodes in the past year. Ten days ago she completed a 10-day course of amoxicillin-clavulanate for bacterial sinusitis. She has type 2 diabetes treated with metformin but has not checked her glucose in several months and admits to frequent sugary drinks; she has also noticed increased thirst and nocturia. She is not pregnant, does not use corticosteroids, and has had no new sexual partners. On examination the vulva is erythematous and edematous with linear excoriations and small satellite papules on the medial thighs. The vaginal walls are erythematous and coated with adherent white curd-like plaques that leave punctate bleeding when scraped. There is no cervical motion tenderness, no mucopurulent cervical discharge and no abdominal tenderness. Vaginal pH tested on the lateral wall is 4.2. A 10% potassium hydroxide preparation of the discharge shows branching septate-appearing filaments and oval budding cells; no clue cells and no motile organisms are seen on saline microscopy, and the whiff test is negative. She asks what medication will treat this.',
 labs:[['Vaginal pH','4.2 (3.8-4.5)'],['KOH preparation','Pseudohyphae and budding yeast'],['Whiff (KOH) test','Negative'],['Saline wet mount','No clue cells, no trichomonads'],['Hemoglobin A1c','10.4% (<5.7)'],['Fasting glucose','218 mg/dL (70-100)'],['Urinalysis glucose','3+'],['Urinalysis ketones','Negative'],['Urine beta-hCG','Negative'],['HIV antigen/antibody','Negative']],
 ask:'Which treatment is most appropriate?',
 c:[
  ['Topical estrogen', 'This treats atrophic vaginitis.'],
  ['Oral doxycycline', 'This treats chlamydia.'],
  ['Intramuscular ceftriaxone', 'This treats gonorrhea.'],
  ['Oral metronidazole', 'This treats bacterial vaginosis and trichomoniasis.'],
  ['Oral fluconazole or a topical azole', 'Correct. Vulvovaginal candidiasis (Candida albicans): thick white "cottage cheese" discharge, itching, redness, normal pH (<4.5), pseudohyphae and budding yeast on KOH. Risk factors: antibiotics (kill protective lactobacilli), diabetes, pregnancy, immunosuppression, high-estrogen states. Treat with a topical azole or a single dose of oral fluconazole; sexual partners need no treatment.'],
  ['Oral acyclovir', 'This treats genital herpes.']
 ], a:4,
 k:'Candida vaginitis: thick white discharge, itching, pH <4.5, pseudohyphae on KOH; risk: antibiotics, diabetes, pregnancy, immunosuppression. Treat azoles (fluconazole).'
},
{
 id:'rp62', s:'Reproductive', d:'Pathology',
 q:'A 30-year-old primigravida at 34 weeks of gestation comes to labor and delivery because of 1 day of steady pain in the right upper abdomen that radiates to her right shoulder, along with nausea, two episodes of vomiting, and a general sense of malaise and headache. She denies vaginal bleeding, leakage of fluid, or contractions, and reports normal fetal movement. Her prenatal course was notable for a blood pressure of 138/88 mm Hg at 30 weeks and trace proteinuria at 32 weeks; she has no chronic hypertension, diabetes, renal or liver disease. On arrival her blood pressure is 158/104 mm Hg on two measurements 15 minutes apart, pulse is 96/min, and she is afebrile. She has brisk patellar reflexes without clonus, mild pitting edema of both ankles and the hands, and marked tenderness to palpation beneath the right costal margin without rebound or guarding; the liver edge is not enlarged and Murphy sign is negative. The uterus is soft and nontender with a fundal height consistent with dates, and the fetal heart tracing is category I with a baseline of 140/min and moderate variability. A dipstick of a clean-catch specimen shows 2+ protein. Review of the peripheral blood smear by the hematology technologist shows numerous fragmented erythrocytes and helmet cells with polychromasia, and right upper quadrant ultrasound shows a normal gallbladder and a small subcapsular hepatic fluid collection.',
 labs:[['Blood pressure','158/104 mm Hg'],['Platelets','78,000/mm3 (150,000-400,000)'],['AST','322 U/L (10-40)'],['ALT','288 U/L (10-40)'],['Total bilirubin','2.1 mg/dL (0.1-1.0)'],['Lactate dehydrogenase','940 U/L (120-250)'],['Haptoglobin','Less than 10 mg/dL (30-200)'],['Peripheral smear','Schistocytes and helmet cells'],['Urine protein/creatinine ratio','1.4 (<0.3)'],['Creatinine','0.9 mg/dL (0.6-1.2)']],
 ask:'Which condition is most likely, and what is the definitive treatment?',
 c:[
  ['Viral hepatitis; supportive care', 'Hepatitis does not cause hemolysis and low platelets with hypertension.'],
  ['Disseminated intravascular coagulation; fresh frozen plasma', 'PT and fibrinogen are normal.'],
  ['Intrahepatic cholestasis of pregnancy; ursodeoxycholic acid', 'This causes itching and high bile acids without hemolysis.'],
  ['Acute fatty liver of pregnancy; vitamin K', 'AFLP causes liver failure with hypoglycemia and coagulopathy.'],
  ['Thrombotic thrombocytopenic purpura; plasma exchange', 'TTP is less likely with hypertension and proteinuria in late pregnancy.'],
  ['HELLP syndrome; delivery of the baby', 'Correct. HELLP (hemolysis, elevated liver enzymes, low platelets) is a severe form of preeclampsia. Abnormal placental spiral artery remodeling leads to endothelial dysfunction, microangiopathic hemolysis (schistocytes), liver damage (periportal necrosis, capsular hematoma) and platelet consumption. Right upper quadrant pain reflects stretching of the liver capsule. Delivery is definitive; give magnesium sulfate for seizure prevention and treat severe hypertension.']
 ], a:5,
 k:'HELLP: severe preeclampsia with hemolysis (schistocytes), ↑liver enzymes, ↓platelets; RUQ pain (capsule stretch, hematoma). Definitive treatment: delivery; magnesium for seizure prophylaxis.'
},
{
 id:'rp63', s:'Reproductive', d:'Physiology',
 q:'A physiology lecture on the autonomic and somatic control of the male sexual response is built around two patients. The first is a 45-year-old man who underwent open radical retropubic prostatectomy for a Gleason 4+4 adenocarcinoma 8 months ago; the operative note records that a wide non-nerve-sparing dissection was performed bilaterally, sacrificing the neurovascular bundles that run posterolaterally along the prostatic capsule at the 5 and 7 o\'clock positions. Since surgery he has been unable to achieve any tumescence, either with sexual stimulation or on waking, and nocturnal penile tumescence testing records no rigidity events over three nights; his serum testosterone is 520 ng/dL, his prolactin is normal, his penile duplex ultrasound shows normal cavernosal arterial inflow with a peak systolic velocity of 38 cm/s after intracavernosal alprostadil, and he achieves a full rigid erection with that injection, localizing the defect to neural input rather than to arterial supply, venous leak or androgen deficiency. The second is a 30-year-old man with a complete T6 spinal cord injury 2 years ago who reports that stroking of the penis produces firm reflexogenic erections lasting several minutes, and that his bulbocavernosus reflex is intact, but that he has never been able to ejaculate despite prolonged stimulation; penile vibratory stimulation fails and he requires electroejaculation for sperm retrieval, with antegrade semen obtained and no retrograde sperm in the bladder. The lecturer asks the class to assign erection, emission and ejaculation to their respective autonomic and somatic pathways and neurotransmitters.',
 labs:[['Patient 1 nocturnal tumescence','No rigidity events over 3 nights'],['Patient 1 testosterone','520 ng/dL (300-1,000)'],['Patient 1 prolactin','Normal'],['Patient 1 cavernosal peak systolic velocity','38 cm/s (>30 normal)'],['Patient 1 response to intracavernosal alprostadil','Full rigid erection'],['Patient 1 surgery','Bilateral non-nerve-sparing prostatectomy'],['Patient 2 injury level','Complete T6'],['Patient 2 reflexogenic erections','Present with tactile stimulation'],['Patient 2 bulbocavernosus reflex','Intact'],['Patient 2 ejaculation','Absent; electroejaculation required']],
 ask:'Which statement best describes the autonomic control of erection and ejaculation?',
 c:[
  ['Nitric oxide decreases cGMP to cause erection', 'NO increases cGMP.'],
  ['Erection is sympathetic and ejaculation is parasympathetic', 'This is reversed.'],
  ['Emission is controlled by the parasympathetic system', 'Emission is sympathetic.'],
  ['Erection is mainly parasympathetic (pelvic splanchnic nerves, nitric oxide), emission is sympathetic (hypogastric nerve), and ejaculation is somatic (pudendal nerve)', 'Correct. "Point, squeeze and shoot": Point = parasympathetic (S2–S4 pelvic splanchnic nerves; NO → cGMP → smooth muscle relaxation and erection). Squeeze = sympathetic (T11–L2 hypogastric nerve; emission of semen into the urethra). Shoot = somatic pudendal nerve (bulbospongiosus contraction, ejaculation). Cavernous nerves near the prostate are vulnerable during surgery.'],
  ['Both erection and ejaculation are controlled only by the pudendal nerve', 'The pudendal nerve controls only the somatic part of ejaculation.'],
  ['Erection depends on alpha-1 receptor stimulation', 'Alpha-1 stimulation causes detumescence.']
 ], a:3,
 k:'Male sexual response: erection = parasympathetic (pelvic splanchnics, NO/cGMP; "point"); emission = sympathetic (hypogastric; "squeeze"); ejaculation = somatic pudendal ("shoot"). PDE-5 inhibitors preserve cGMP.'
},
{
 id:'rp64', s:'Reproductive', d:'Histology',
 q:'A 44-year-old woman comes to the breast clinic because of a discharge from her right nipple that she first noticed 2 months ago as rust-colored spots on her bra. The discharge is spontaneous rather than expressed, comes from the right nipple only, and is bloody. She has had no breast pain, no fever and no weight loss, and she has never been pregnant. She takes no hormonal medications and has no family history of breast or ovarian cancer. On examination there is no palpable mass, no skin dimpling, no nipple inversion and no axillary lymphadenopathy; the breasts are symmetric and the skin is normal. Gentle radial pressure applied near the areola at the 3 o\'clock position reproduces a bloody discharge from a single duct orifice. Diagnostic mammography of both breasts is normal, with no mass, architectural distortion or calcifications. Targeted ultrasound of the subareolar region shows a 7-mm solid, well-circumscribed intraluminal mass within a dilated major duct 1 cm deep to the nipple. Duct excision is performed, and histologic sections show a branching, arborizing papillary growth with fibrovascular cores; each core is covered by an inner layer of cuboidal epithelial cells and an outer layer of cells that stain positively for p63 and smooth muscle actin, with no stromal invasion and no cytologic atypia.',
 labs:[['Hemoglobin','13.1 g/dL (12.0-15.5)'],['Leukocytes','6,200/mm3 (4,500-11,000)'],['Platelets','284,000/mm3 (150,000-400,000)'],['Prolactin','14 ng/mL (<25)'],['TSH','2.1 microU/mL (0.5-5.0)'],['Calcium','9.5 mg/dL (8.5-10.2)'],['Alkaline phosphatase','68 U/L (36-120)'],['Discharge cytology','Blood and benign ductal cells; no malignant cells'],['Discharge guaiac','Positive'],['Nipple discharge culture','No growth']],
 ask:'Which diagnosis is most likely?',
 c:[
  ['Fibroadenoma', 'Fibroadenomas are mobile masses without nipple discharge.'],
  ['Papillary carcinoma', 'Papillary carcinoma lacks the myoepithelial layer.'],
  ['Intraductal papilloma', 'Correct. Intraductal papilloma is a benign growth in a large lactiferous duct beneath the nipple, the most common cause of bloody nipple discharge. Papillae with fibrovascular cores are lined by epithelial and myoepithelial cells; the myoepithelial layer distinguishes it from papillary carcinoma. Usually excised; slight increase in cancer risk.'],
  ['Galactorrhea from a prolactinoma', 'Galactorrhea is milky and from both breasts.'],
  ['Paget disease of the breast', 'Paget disease causes eczematous nipple changes.'],
  ['Duct ectasia', 'Duct ectasia causes thick discharge and periareolar inflammation in older women.']
 ], a:2,
 k:'Intraductal papilloma: large duct beneath nipple, bloody nipple discharge; fibrovascular cores with epithelial + myoepithelial layers (absent in papillary carcinoma).'
},
{
 id:'rp65', s:'Reproductive', d:'Pathology',
 q:'A 19-year-old primigravida at 37 weeks of gestation is brought to the emergency department by her mother after a witnessed generalized tonic-clonic seizure at home that lasted about 90 seconds and was followed by 10 minutes of confusion. Earlier that day she had a persistent frontal headache that did not respond to acetaminophen, saw flashing lights in both visual fields, and vomited twice. She has had no prior seizures, no head trauma, no illicit drug use, and no family history of epilepsy. Her prenatal care began at 28 weeks; blood pressures at her last two visits were 142/92 and 148/96 mm Hg with 1+ proteinuria, and she had been scheduled for closer follow-up. On arrival she is drowsy but rousable and oriented to person. Her blood pressure is 170/110 mm Hg on repeated measurement, pulse is 98/min, respirations 18/min, and oxygen saturation 98% on room air. There is 2+ pitting edema of both legs and puffiness of the hands and face, brisk patellar reflexes with three beats of clonus at the right ankle, and tenderness beneath the right costal margin. Funduscopy shows arteriolar narrowing without papilledema. A dipstick of catheterized urine shows 3+ protein. The fetal heart rate baseline is 150/min with minimal variability and no decelerations, and the uterus is soft.',
 labs:[['Blood pressure','170/110 mm Hg'],['Urine protein dipstick','3+'],['Urine protein/creatinine ratio','2.6 (<0.3)'],['Platelets','142,000/mm3 (150,000-400,000)'],['AST','96 U/L (10-40)'],['ALT','88 U/L (10-40)'],['Creatinine','1.0 mg/dL (0.6-1.2)'],['Uric acid','7.4 mg/dL (2.5-6.0)'],['Lactate dehydrogenase','310 U/L (120-250)'],['Glucose','92 mg/dL (60-100)']],
 ask:'Which drug should be given first to prevent further seizures, and what must be monitored?',
 c:[
  ['Magnesium sulfate; deep tendon reflexes, respiratory rate and urine output, because toxicity causes loss of reflexes and respiratory depression', 'Correct. Eclampsia is preeclampsia with seizures. Magnesium sulfate is first-line to prevent and treat seizures (it blocks NMDA receptors and calcium channels). Monitor reflexes (lost first with toxicity), breathing and urine output (renal excretion). Calcium gluconate reverses toxicity. Also lower severe blood pressure (labetalol, hydralazine, nifedipine) and plan delivery.'],
  ['Valproic acid; liver enzymes', 'Valproate is teratogenic and not used.'],
  ['Labetalol alone; heart rate', 'Labetalol treats hypertension but does not prevent seizures.'],
  ['Levetiracetam; kidney function', 'Levetiracetam is not first-line for eclampsia.'],
  ['Diazepam alone; blood glucose', 'Benzodiazepines are not first-line for preventing eclamptic seizures.'],
  ['Phenytoin; serum phenytoin levels', 'Magnesium is superior for eclampsia.']
 ], a:0,
 k:'Eclampsia: preeclampsia + seizures. Magnesium sulfate first-line; monitor reflexes, respiration, urine output; reverse toxicity with calcium gluconate. Control BP; deliver.'
},
{
 id:'rp66', s:'Reproductive', d:'Anatomy',
 q:'Two men are discussed at an oncology tumor board. The first is a 28-year-old who noticed a firm, painless mass in his right testis 6 weeks ago; scrotal ultrasound showed a 3-cm homogeneous hypoechoic intratesticular lesion, serum alpha-fetoprotein was normal with a mildly elevated lactate dehydrogenase, and right radical inguinal orchiectomy showed a classic seminoma composed of sheets of uniform clear cells separated by fibrous septa containing lymphocytes. The second is a 70-year-old retired chimney sweep with a 2-cm ulcerated, indurated plaque on the anterolateral skin of the scrotum that has slowly enlarged over a year and bleeds when rubbed; punch biopsy shows a well-differentiated squamous cell carcinoma invading the dermis, and he reports decades of direct contact with soot and coal tar without protective clothing. Neither man has palpable inguinal nodes on examination, and neither has back pain, cough or weight loss. The radiologist is asked which nodal basin should be imaged first in each case, and the surgeon notes that the different embryologic origins of the testis and of the scrotal skin, and the courses of their respective lymphatic channels, determine the pattern of initial nodal spread and therefore the staging work-up and the design of any radiation field.',
 labs:[['Alpha-fetoprotein (patient 1)','4 ng/mL (<10)'],['Beta-hCG (patient 1)','8 mIU/mL (<5)'],['Lactate dehydrogenase (patient 1)','312 U/L (120-250)'],['Hemoglobin (patient 1)','15.1 g/dL (13.5-17.5)'],['Creatinine (patient 1)','1.0 mg/dL (0.6-1.2)'],['Hemoglobin (patient 2)','13.2 g/dL (13.5-17.5)'],['Calcium (patient 2)','9.8 mg/dL (8.5-10.2)'],['Alkaline phosphatase (patient 2)','88 U/L (36-120)'],['Albumin (patient 2)','3.8 g/dL (3.5-5.5)'],['Chest radiograph (both)','No pulmonary nodules']],
 ask:'Which lymph nodes would most likely receive the first spread in each patient?',
 c:[
  ['Para-aortic nodes for both', 'Scrotal skin drains to inguinal nodes.'],
  ['Para-aortic (retroperitoneal) nodes for the testis, and superficial inguinal nodes for the scrotum', 'Correct. The testes descend from the posterior abdominal wall, so their lymph drains along the gonadal vessels to the para-aortic nodes near the renal vessels. Scrotal skin, like other perineal skin, drains to the superficial inguinal nodes. The ovaries likewise drain to para-aortic nodes.'],
  ['Internal iliac nodes for the testis and deep inguinal nodes for the scrotum', 'The testis drains to para-aortic nodes.'],
  ['Superficial inguinal nodes for the testis and para-aortic nodes for the scrotum', 'This is reversed.'],
  ['External iliac nodes for both', 'This does not match either drainage.'],
  ['Superficial inguinal nodes for both', 'Testicular lymph follows the gonadal vessels to the para-aortic nodes.']
 ], a:1,
 k:'Lymphatic drainage: testes/ovaries → para-aortic (follow gonadal vessels); scrotum, vulva, lower vagina, anal canal below pectinate line → superficial inguinal.'
},
{
 id:'rp67', s:'Reproductive', d:'Pathology',
 q:'A 32-year-old woman is referred to a high-risk obstetrics clinic for evaluation before attempting another pregnancy. She has had three pregnancy losses, at 12, 14 and 16 weeks of gestation; in each case fetal cardiac activity had been documented previously, and karyotype analysis of the products of conception from two of the losses was normal 46,XX and 46,XY. Placental pathology from the most recent loss showed extensive infarction with decidual vasculopathy and fibrin deposition. Two years ago she had a left popliteal deep vein thrombosis while taking a combined oral contraceptive pill and completed 6 months of anticoagulation. She has no personal history of stroke, migraine with aura, malar rash, oral ulcers, photosensitivity, arthritis or renal disease, and no family history of thrombophilia. A routine preoperative evaluation last year showed an unexpectedly prolonged activated partial thromboplastin time that did not correct on 1:1 mixing with normal plasma, and a screening rapid plasma reagin was reactive with a negative confirmatory treponemal test. On examination her blood pressure is 118/72 mm Hg; there is faint, net-like, violaceous mottling of the skin over both shins that does not blanch fully with pressure, and no synovitis, rash or lymphadenopathy. Laboratory testing is performed and then deliberately repeated 12 weeks later to establish persistence before a diagnosis is made and antithrombotic therapy for a future pregnancy is planned.',
 labs:[['aPTT','54 s (25-40)'],['aPTT 1:1 mixing study','Not corrected'],['Dilute Russell viper venom time','Prolonged, corrects with phospholipid'],['Anticardiolipin IgG','82 GPL units (<20)'],['Anti-beta-2-glycoprotein I IgG','68 units (<20)'],['Repeat testing at 12 weeks','All three assays again positive'],['Rapid plasma reagin','Reactive'],['Treponemal antibody','Negative'],['Platelets','108,000/mm3 (150,000-400,000)'],['Antinuclear antibody','1:80 speckled']],
 ask:'Which statement best describes her condition and treatment during pregnancy?',
 c:[
  ['Antiphospholipid syndrome causing placental thrombosis; treat with heparin (usually low-molecular-weight) plus low-dose aspirin', 'Correct. Antiphospholipid syndrome: clots (venous, arterial) and/or pregnancy morbidity with persistent antibodies (lupus anticoagulant, anticardiolipin, anti-beta-2 glycoprotein I). Lupus anticoagulant prolongs the aPTT in the lab but causes clotting in the body. False-positive VDRL can occur. It may be primary or with SLE. In pregnancy use heparin plus aspirin; warfarin is teratogenic.'],
  ['Factor V Leiden; no treatment needed', 'Antibody tests explain her findings.'],
  ['A bleeding disorder from factor deficiency; treat with fresh frozen plasma', 'The aPTT does not correct with mixing, showing an inhibitor; she clots rather than bleeds.'],
  ['Syphilis causing pregnancy losses; treat with penicillin', 'The VDRL is a false positive from anticardiolipin antibodies.'],
  ['Immune thrombocytopenia; treat with steroids alone', 'Thrombocytopenia is mild and part of APS.'],
  ['Antiphospholipid syndrome; treat with warfarin during pregnancy', 'Warfarin is teratogenic.']
 ], a:0,
 k:'Antiphospholipid syndrome: thrombosis + pregnancy loss; lupus anticoagulant (↑aPTT, not corrected by mixing), anticardiolipin (false + VDRL), anti-β2GPI. Pregnancy: LMWH + aspirin; avoid warfarin.'
},
{
 id:'rs53', s:'Respiratory', d:'Microbiology',
 q:'A 45-year-old man from rural Wisconsin who clears brush and fallen timber along a river valley and handles decaying wood and leaf litter presents with 2 months of productive cough, intermittent fever to 38.5°C, night sweats, pleuritic chest pain and 8 kg of weight loss, unimproved after two courses of amoxicillin and a course of azithromycin. Over the past 3 weeks he has developed several skin lesions: a 3 cm raised, crusted, verrucous plaque with a heaped-up violaceous border, scattered pustules along the advancing edge and central scarring on the right cheek, and two similar smaller lesions on the right forearm; they are painless and have slowly enlarged. For 10 days he has had increasing pain in the right shin, worse at night and on weight bearing. He has no immunosuppressing condition, HIV testing is negative, and his lymphocyte count and immunoglobulins are normal. Examination shows the verrucous facial and forearm plaques, point tenderness over the mid-right tibia with overlying soft tissue swelling, and coarse crackles at the right lung base; there is no lymphadenopathy, no oral lesion and a normal prostate. Chest radiography shows a mass-like area of consolidation in the right lower lobe with an air bronchogram, mimicking a bronchogenic carcinoma, and radiography of the tibia shows a well-defined lytic lesion with minimal periosteal reaction. Punch biopsy of the facial lesion shows pseudoepitheliomatous hyperplasia of the epidermis with intraepidermal and dermal microabscesses and suppurative granulomas, within which Grocott methenamine silver and periodic acid-Schiff stains show large round yeast cells 8 to 15 µm in diameter with thick, refractile, doubly contoured walls, each bearing a single daughter cell attached by a broad base.',
 labs:[['Residence and exposure','Rural Wisconsin, river valley timber'],['Illness duration','2 months'],['Skin lesions','Verrucous crusted plaques'],['Bone lesion','Lytic lesion of tibia'],['HIV testing','Negative'],['Chest radiograph','Mass-like right lower lobe consolidation'],['Biopsy','Suppurative granulomas, pseudoepitheliomatous hyperplasia'],['Yeast size','8–15 µm'],['Yeast wall','Thick, doubly contoured'],['Budding','Single, broad-based']],
 ask:'Which organism is most likely?',
 c:[
  ['Cryptococcus neoformans', 'Cryptococcus has a thick capsule and narrow-based buds.'],
  ['Histoplasma capsulatum', 'Histoplasma forms tiny yeasts inside macrophages.'],
  ['Blastomyces dermatitidis', 'Correct. Blastomyces is found in soil near the Great Lakes and Mississippi and Ohio River basins. It causes pneumonia that can mimic cancer and spreads to skin (verrucous lesions), bone (lytic) and prostate. It forms large yeasts with broad-based budding and thick walls. Treat with itraconazole; amphotericin B for severe disease.'],
  ['Paracoccidioides brasiliensis', 'This forms "ship\'s wheel" multiple buds and occurs in Latin America.'],
  ['Sporothrix schenckii', 'Sporothrix causes lymphocutaneous nodules after plant injuries.'],
  ['Coccidioides immitis', 'Coccidioides forms spherules filled with endospores.']
 ], a:2,
 k:'Blastomyces: Great Lakes/Ohio-Mississippi; pneumonia, verrucous skin lesions, lytic bone lesions, prostate; large yeast, thick wall, broad-based single bud. Itraconazole.'
},
{
 id:'rs54', s:'Respiratory', d:'Microbiology',
 q:'A 58-year-old man comes to the emergency department after coughing up about half a cup of bright red blood. He has had smaller episodes of blood-streaked sputum for 3 months. He was treated for pulmonary tuberculosis 12 years ago and completed therapy. He has mild chronic cough but no fever, night sweats or weight loss. He does not smoke. Temperature is 37.0°C. There are a few crackles at the right apex. A chest x-ray shows a thick-walled cavity in the right upper lobe containing a round, solid mass with a crescent of air between the mass and the cavity wall. CT shows that the mass moves within the cavity when the patient changes position. Three sputum acid-fast smears and a mycobacterial PCR are negative. Serum Aspergillus IgG antibodies are strongly positive, and serum IgE is normal. His leukocyte count is normal.',
 ask:'Which statement best describes this lesion?',
 c:[
  ['A ball of Aspergillus hyphae, mucus and debris that colonizes a preexisting lung cavity without invading tissue; bleeding comes from inflamed bronchial arteries in the cavity wall', 'Correct. An aspergilloma (fungus ball) forms in old cavities from tuberculosis, sarcoidosis or bullae. It shows a mobile intracavitary mass with an air crescent (Monod sign), and Aspergillus IgG is positive. Hemoptysis, sometimes massive, comes from the bronchial (systemic) circulation; bronchial artery embolization or surgical resection treats serious bleeding. This differs from invasive aspergillosis (neutropenic patients, angioinvasion, halo sign) and allergic bronchopulmonary aspergillosis (asthma or CF, high IgE, eosinophilia).'],
  ['Septic emboli from tricuspid endocarditis', 'Septic emboli cause multiple peripheral nodules in people with fever and bacteremia.'],
  ['Angioinvasive Aspergillus infection with hemorrhagic infarction of lung tissue', 'Invasive aspergillosis occurs in neutropenic or severely immunosuppressed patients and causes fever and nodules with halo signs.'],
  ['A squamous cell carcinoma cavitating around a central tumor', 'A tumor would not move freely within a cavity, and Aspergillus serology is strongly positive.'],
  ['Reactivation tuberculosis with caseating necrosis filling the cavity', 'Repeated acid-fast tests and PCR are negative, and the mass is mobile.'],
  ['Mucormycosis with nonseptate hyphae invading vessels', 'Mucormycosis affects people with diabetic ketoacidosis or neutropenia and invades tissue.'],
  ['A type I and III hypersensitivity reaction to Aspergillus in the airways', 'That is ABPA, which has high IgE and occurs in asthma or cystic fibrosis.']
 ], a:0,
 k:'Aspergilloma: fungus ball in old cavity (TB, sarcoid); mobile mass with air crescent, ↑Aspergillus IgG; hemoptysis from bronchial arteries. Contrast invasive aspergillosis and ABPA.'
},
{
 id:'rs55', s:'Respiratory', d:'Pathology',
 q:'A 29-year-old woman has worsening shortness of breath with exercise and fainted twice while climbing stairs. Her mother died of a similar illness at 40. Examination shows a loud second heart sound at the left upper sternal border, a right ventricular heave and swollen ankles. Echocardiogram shows a dilated right ventricle with normal left heart function. Right heart catheterization shows a mean pulmonary artery pressure of 52 mm Hg with normal wedge pressure.',
 labs:[['Pulmonary capillary wedge pressure','9 mm Hg'],['BNP','620 pg/mL'],['V/Q scan','No mismatched defects'],['HIV','Negative'],['Genetic test','BMPR2 mutation']],
 ask:'Which mechanism best explains her disease?',
 c:[
  ['Left heart failure raising pulmonary venous pressure', 'Wedge pressure is normal.'],
  ['Hypoxic vasoconstriction from COPD', 'Nothing suggests COPD.'],
  ['A left-to-right shunt from an atrial septal defect', 'The echocardiogram shows no shunt.'],
  ['Chronic blood clots in the pulmonary arteries', 'The V/Q scan shows no defects.'],
  ['Loss of BMPR2 signaling, which normally restrains smooth muscle growth, leading to proliferation and remodeling of small pulmonary arteries', 'Correct. Heritable pulmonary arterial hypertension is often due to BMPR2 loss-of-function (autosomal dominant, incomplete penetrance). Vascular smooth muscle and endothelial proliferation cause medial hypertrophy, intimal fibrosis and plexiform lesions, raising pulmonary vascular resistance and causing right heart failure (cor pulmonale). Treatments: endothelin receptor antagonists (bosentan), PDE-5 inhibitors (sildenafil), prostacyclin analogs.'],
  ['Collagen deposition in the alveolar walls', 'This describes interstitial lung disease.']
 ], a:4,
 k:'PAH: BMPR2 loss of function (heritable) → smooth muscle/endothelial proliferation, plexiform lesions, ↑PVR, right heart failure. Treat bosentan, sildenafil, prostacyclins.'
},
{
 id:'rs56', s:'Respiratory', d:'Histology',
 q:'A premature boy born at 28 weeks has grunting, nasal flaring and retractions minutes after birth. Chest radiograph shows a "ground-glass" appearance with air bronchograms. He dies despite treatment, and autopsy shows collapsed alveoli lined by pink membranes. Electron microscopy of lung tissue from normal term infants shows cuboidal cells containing stacked lamellar bodies.',
 labs:[['Arterial pH','7.18'],['PaO2','40 mm Hg on oxygen'],['PaCO2','62 mm Hg'],['Amniotic L/S ratio (prenatal)','1.2 (low)']],
 ask:'Which cells normally make the substance he lacked, and what is its function?',
 c:[
  ['Club cells, which secrete surfactant and detoxify drugs', 'Club cells contribute some surfactant-like proteins but are not the main source.'],
  ['Type I pneumocytes, which secrete mucus', 'Type I cells are thin and form the gas exchange surface.'],
  ['Ciliated columnar cells, which clear surfactant', 'These cells clear mucus.'],
  ['Type II pneumocytes, which secrete surfactant (mainly dipalmitoylphosphatidylcholine) that lowers alveolar surface tension and prevents collapse', 'Correct. Type II pneumocytes (cuboidal, lamellar bodies) make surfactant starting around 20 weeks, with mature levels by about 35 weeks. Surfactant lowers surface tension (most in small alveoli), preventing collapse (law of Laplace). They also regenerate type I cells. Neonatal respiratory distress syndrome: lecithin-sphingomyelin ratio <1.5. Maternal steroids before delivery speed maturation.'],
  ['Alveolar macrophages, which secrete surfactant', 'Macrophages clear debris.'],
  ['Goblet cells, which secrete surfactant', 'Goblet cells make mucus in airways.']
 ], a:3,
 k:'Type II pneumocytes: cuboidal, lamellar bodies, make surfactant (DPPC; ↓surface tension), regenerate type I cells. NRDS: surfactant deficiency; L/S ratio <1.5; maternal steroids.'
},
{
 id:'rs57', s:'Respiratory', d:'Microbiology',
 q:'A 32-year-old man who emigrated from the Philippines and moved to Phoenix, Arizona 3 months ago presents with 3 weeks of fever to 38.8°C, a dry cough, right-sided pleuritic chest pain, profound fatigue, drenching night sweats, arthralgia of both ankles and knees, and crops of tender, warm, erythematous nodules 2 to 4 cm across on the anterior aspect of both shins; the nodules do not ulcerate and resolve with bruising. His symptoms began 10 days after a severe dust storm swept through the construction site where he works excavating foundations. He has no immunosuppressive condition, is not taking corticosteroids, and HIV testing is negative. Over the past 5 days he has developed a severe persistent occipital headache with photophobia, nausea and neck stiffness, with no focal deficit and no papilledema. Chest radiography shows a patchy infiltrate in the right lower lobe with ipsilateral hilar and right paratracheal lymphadenopathy and a small effusion; CT of the head is normal. Laboratory studies show a white cell count of 11,800/mm³ with 14% eosinophils, an erythrocyte sedimentation rate of 86 mm/h and a normal procalcitonin, and complement fixation titres against the organism are 1:128. Lumbar puncture shows an opening pressure of 26 cm H2O, 220 nucleated cells/mm³ with 62% lymphocytes and 12% eosinophils, a protein of 180 mg/dL and a glucose of 32 mg/dL against a serum glucose of 98 mg/dL, with negative Gram stain, India ink and cryptococcal antigen and negative acid-fast smear. Biopsy of the lung lesion shows granulomas containing large, thick-walled round structures 40 to 70 µm in diameter packed with numerous small endospores, with no budding yeast forms seen.',
 labs:[['Residence','Arizona, 3 months'],['Exposure','Dust storm, excavation work'],['Peripheral eosinophils','14%'],['Complement fixation titre','1:128'],['Cerebrospinal fluid cells','220/mm³, 62% lymphocytes, 12% eosinophils'],['Cerebrospinal fluid protein','180 mg/dL'],['Cerebrospinal fluid glucose','32 mg/dL (serum 98)'],['Cryptococcal antigen','Negative'],['Lung biopsy','Spherules 40–70 µm with endospores'],['Budding yeast','None seen']],
 ask:'Which organism is most likely, and which treatment is appropriate for his meningitis?',
 c:[
  ['Histoplasma capsulatum; itraconazole', 'Histoplasma forms small intracellular yeasts.'],
  ['Aspergillus fumigatus; voriconazole', 'Aspergillus forms hyphae branching at acute angles.'],
  ['Blastomyces dermatitidis; itraconazole', 'Blastomyces forms broad-based buds.'],
  ['Cryptococcus neoformans; amphotericin B plus flucytosine', 'Cryptococcus has a capsule and narrow buds.'],
  ['Mycobacterium tuberculosis; four-drug therapy', 'The biopsy shows spherules, not acid-fast bacilli.'],
  ['Coccidioides immitis; fluconazole (often lifelong for meningitis)', 'Correct. Coccidioides lives in the soil of the US Southwest and Mexico (San Joaquin Valley, Arizona) and is spread by dust (earthquakes, storms). It forms spherules with endospores in tissue. It causes pneumonia with erythema nodosum or arthralgias ("valley fever"), and disseminates more often in Filipino and African American people, pregnancy and immunosuppression, to skin, bone and meninges. Meningitis is treated with fluconazole.']
 ], a:5,
 k:'Coccidioides: Southwest US dust, spherules with endospores; valley fever (pneumonia, erythema nodosum, arthralgia); dissemination in Filipino/African American, pregnant, immunosuppressed; meningitis → fluconazole.'
},
{
 id:'rs58', s:'Respiratory', d:'Physiology',
 q:'A 55-year-old retired man presents with 2 years of insidiously progressive exertional dyspnea, now limiting him to 100 metres on the flat, and a persistent dry cough. He has never smoked, has no occupational exposure to asbestos, silica or birds, keeps no pets, uses no down bedding, has no hot tub, takes no amiodarone, nitrofurantoin or methotrexate, has had no chest radiotherapy, and has no joint pain, rash, Raynaud phenomenon, dysphagia, muscle weakness, dry eyes or dry mouth; a full autoantibody and myositis panel including rheumatoid factor, anti-cyclic citrullinated peptide, antinuclear antibody, extractable nuclear antigens, anti-synthetase antibodies and antineutrophil cytoplasmic antibodies is negative, and hypersensitivity pneumonitis serology is negative. Examination shows bilateral finger clubbing, fine, dry, velcro-like late inspiratory crackles over both lower zones posteriorly extending to the axillae, no wheeze, no rub, a normal jugular venous pressure and no edema. High-resolution CT shows a basal and subpleural predominant reticular pattern with traction bronchiectasis and clustered subpleural cystic airspaces in two to three layers producing honeycombing, with minimal ground-glass change, no mosaic attenuation, no nodules and no lymphadenopathy, a pattern read as definite usual interstitial pneumonia. Pulmonary function testing shows a total lung capacity of 62% of predicted, a residual volume of 68% of predicted, a forced vital capacity of 60% of predicted, a forced expiratory volume in 1 second of 65% of predicted, a ratio of 0.86, and a diffusing capacity for carbon monoxide of 42% of predicted corrected for hemoglobin, with a resting oxygen saturation of 95% falling to 86% after a 6-minute walk of 340 metres.',
 ex:[{t:'table',title:'Pulmonary function tests',head:['Test','Result','% predicted'],rows:[['FEV1','2.0 L','62%'],['FVC','2.3 L','56%'],['FEV1/FVC','0.87','High-normal'],['Total lung capacity','3.8 L','58%'],['DLCO','—','40%']]}],
 labs:[['Total lung capacity','62% of predicted'],['Residual volume','68% of predicted'],['Forced vital capacity','60% of predicted'],['FEV1','65% of predicted'],['FEV1/FVC ratio','0.86'],['Diffusing capacity','42% of predicted'],['Resting oxygen saturation','95%'],['Saturation after 6-minute walk','86%'],['High-resolution CT','Basal subpleural honeycombing'],['Autoantibody screen','Negative']],
 ask:'Which statement best explains his FEV1/FVC ratio?',
 c:[
  ['Airway obstruction lowers FEV1 more than FVC', 'That causes a low ratio, as in COPD.'],
  ['Stiff lungs reduce all volumes, while increased elastic recoil and radial traction keep the airways open, so FEV1 falls proportionally less than FVC', 'Correct. Restrictive lung disease (idiopathic pulmonary fibrosis here) lowers TLC, FVC and FEV1. Because FEV1 falls less than FVC, the ratio is normal or high (>80%). Intrinsic (parenchymal) restriction has low DLCO from thickened alveolar walls; extrinsic restriction (obesity, neuromuscular disease, chest wall) has normal DLCO.'],
  ['Hyperinflation raises TLC', 'TLC is reduced.'],
  ['Weakness of breathing muscles explains the findings', 'Neuromuscular disease is extrinsic restriction with normal DLCO.'],
  ['Increased compliance makes expiration faster', 'Fibrosis lowers compliance.'],
  ['DLCO is high because the alveolar walls are thick', 'Thick walls lower DLCO.']
 ], a:1,
 k:'Restrictive disease: ↓TLC, ↓FVC, ↓FEV1, FEV1/FVC normal or ↑ (>80%). Intrinsic (fibrosis): ↓DLCO. Extrinsic (obesity, neuromuscular, chest wall): normal DLCO.'
},
{
 id:'rs59', s:'Respiratory', d:'Pathology',
 q:'A 66-year-old man with a long history of heavy alcohol use, poor nutrition and no vaccinations presents to hospital on the third day of an illness that began abruptly with a single rigor, fever to 39.8°C, right-sided pleuritic chest pain and a cough productive of thick, rust-coloured sputum. He is confused on arrival with a respiratory rate of 34/min, a blood pressure of 88/54 mm Hg, a urea of 48 mg/dL and an oxygen saturation of 84% on room air. Chest radiography shows dense homogeneous consolidation occupying the entire right lower lobe with air bronchograms, sharply limited by the oblique fissure, and a small parapneumonic effusion. Blood cultures taken on admission grow lancet-shaped gram-positive diplococci in chains, and the urinary pneumococcal antigen is positive. Despite intravenous antibiotics he deteriorates and dies on the fourth day of illness. At autopsy the right lower lobe is uniformly consolidated, airless and firm with the consistency and cut surface of liver, and is notably dry rather than oozing, with a grey-brown rather than red appearance; the overlying pleura carries a fibrinous exudate and the lobe sinks in water. Microscopy of that lobe shows alveolar spaces filled by a dense fibrinosuppurative exudate composed of compacted fibrin strands and abundant neutrophils, many of which are degenerate with karyorrhectic nuclei, with progressive disintegration of the red cells that had filled the alveoli earlier in the illness so that only occasional intact erythrocytes and scattered hemosiderin-laden macrophages remain; the alveolar walls are intact, there is no necrosis, no abscess cavity, no organizing fibroblastic plug within the alveoli and no evidence of restored aeration.',
 labs:[['Day of illness at death','Fourth'],['Blood cultures','Gram-positive diplococci'],['Urinary pneumococcal antigen','Positive'],['Affected lobe','Entire right lower lobe'],['Cut surface','Grey-brown, dry, liver-like'],['Alveolar contents','Fibrin and degenerate neutrophils'],['Intact red cells in alveoli','Few'],['Hemosiderin-laden macrophages','Present'],['Alveolar walls','Intact'],['Organizing fibrosis','Absent']],
 ask:'Which stage of lobar pneumonia is described at autopsy?',
 c:[
  ['Organization with fibrosis', 'This occurs if resolution fails.'],
  ['Abscess formation', 'An abscess is a cavity with necrotic debris and pus.'],
  ['Resolution', 'Resolution shows clearing of exudate by macrophages.'],
  ['Gray hepatization', 'Correct. Lobar pneumonia (most often Streptococcus pneumoniae) goes through stages: congestion (days 1–2; vascular engorgement, edema, bacteria), red hepatization (days 3–4; red cells, neutrophils and fibrin fill alveoli; liver-like red lung), gray hepatization (days 5–7; red cells break down, leaving fibrin and neutrophils; gray-brown and dry), and resolution (enzymes digest exudate, macrophages clear it).'],
  ['Red hepatization', 'Red hepatization shows many intact red cells.'],
  ['Congestion', 'Congestion shows engorged vessels and edema without dense exudate.']
 ], a:3,
 k:'Lobar pneumonia stages: congestion (edema, bacteria) → red hepatization (RBCs, neutrophils, fibrin) → gray hepatization (RBC breakdown, fibrin + neutrophils) → resolution.'
},
{
 id:'rs60', s:'Respiratory', d:'Pharmacology',
 q:'A 34-year-old woman has a 6-year history of asthma that has become progressively more difficult to control, with daily symptoms and two courses of oral corticosteroids in the past year, together with chronic nasal obstruction, anosmia and recurrent bilateral nasal polyps that have required two endoscopic polypectomies with regrowth within 18 months. On three separate occasions, within 30 to 90 minutes of taking either aspirin 325 mg for headache or ibuprofen 400 mg for dysmenorrhea, she has developed intense nasal congestion with profuse rhinorrhea, periorbital and facial flushing, lacrimation, and wheezing with a fall in peak flow of 35%, requiring rescue bronchodilator on each occasion; acetaminophen in doses up to 650 mg has never provoked symptoms, and selective cyclooxygenase-2 inhibitors have been tolerated. She has no urticaria, no angioedema and no hypotension with these reactions, and skin prick testing to aeroallergens is negative with a total IgE of 42 IU/mL. Examination shows bilateral pale, glistening polyps filling both middle meati, and CT of the sinuses shows pansinus opacification. Her blood eosinophil count is 620/mm³, her fractional exhaled nitric oxide is 58 ppb, and her urinary leukotriene E4 is markedly elevated at baseline and rises further after aspirin challenge. Her physician adds a once-daily oral agent that competitively blocks the type 1 receptor for the cysteinyl leukotrienes LTC4, LTD4 and LTE4, and over 8 weeks her peak flow improves, her rescue inhaler use falls from daily to twice weekly and her nasal symptoms partially improve.',
 labs:[['Blood eosinophil count','620/mm³'],['Total IgE','42 IU/mL'],['Skin prick testing','Negative'],['Fractional exhaled nitric oxide','58 ppb'],['Urinary leukotriene E4','Markedly elevated'],['Reaction latency after NSAID','30–90 minutes'],['Acetaminophen tolerance','Tolerated'],['Selective COX-2 inhibitor','Tolerated'],['Urticaria or hypotension','Absent'],['Sinus CT','Pansinus opacification']],
 ask:'Which mechanism explains why NSAIDs worsen her asthma, and why this drug helps?',
 c:[
  ['NSAIDs increase IgE production; montelukast blocks IgE', 'Omalizumab, not montelukast, targets IgE.'],
  ['Blocking cyclooxygenase shifts arachidonic acid toward the lipoxygenase pathway, producing more leukotrienes; montelukast blocks their receptor', 'Correct. Aspirin-exacerbated respiratory disease (Samter triad: asthma, nasal polyps, NSAID sensitivity): COX-1 inhibition lowers protective PGE2 and diverts arachidonic acid to 5-lipoxygenase, raising cysteinyl leukotrienes, which cause bronchoconstriction, mucus and swelling. Montelukast and zafirlukast block the CysLT1 receptor; zileuton inhibits 5-lipoxygenase.'],
  ['NSAIDs inhibit 5-lipoxygenase; montelukast restores it', 'NSAIDs inhibit COX, not lipoxygenase.'],
  ['NSAIDs block beta-2 receptors; montelukast stimulates them', 'Neither drug acts on beta receptors.'],
  ['NSAIDs increase prostaglandin E2; montelukast blocks PGE2', 'NSAIDs lower PGE2.'],
  ['NSAIDs cause IgE-mediated mast cell release; montelukast blocks histamine', 'This is not IgE-mediated, and montelukast does not block histamine.']
 ], a:1,
 k:'Aspirin-exacerbated respiratory disease: COX inhibition shunts arachidonic acid to 5-LOX → ↑cysteinyl leukotrienes. Montelukast/zafirlukast block CysLT1; zileuton blocks 5-LOX.'
},
{
 id:'rs61', s:'Respiratory', d:'Physiology',
 q:'A 48-year-old man underwent a percutaneous tracheostomy 6 months ago after a 5-week intensive care admission for severe pneumonia requiring prolonged mechanical ventilation with a high-volume low-pressure cuff; the tracheostomy was decannulated 3 months ago and the stoma has healed. Over the past 6 weeks he has developed noisy breathing that his family describe as a harsh whistle audible from across a room, present both when he breathes in and when he breathes out, together with breathlessness on climbing one flight of stairs, a brassy cough and difficulty clearing secretions. He has been treated unsuccessfully with inhaled corticosteroids and bronchodilators for presumed asthma, with no change in symptoms or peak flow. He has never smoked, has no atopic history, no reflux, no voice change and no dysphagia. Examination shows harsh biphasic stridor loudest over the anterior neck and transmitted to both lung fields, with no focal wheeze, no crackles, equal chest expansion and resonant percussion; the previous stoma scar is at the level of the second tracheal ring and the neck is otherwise normal with no mass or thyroid enlargement. Spirometry shows a forced expiratory volume in 1 second of 68% of predicted and a forced vital capacity of 86% of predicted with a ratio of 0.66, a peak expiratory flow disproportionately reduced at 42% of predicted, and a ratio of forced expiratory flow to forced inspiratory flow at 50% of vital capacity of 1.0. The flow-volume loop shows plateaus of both the inspiratory and the expiratory limbs, giving a rectangular, box-like configuration, unchanged after bronchodilator. Bronchoscopy shows a circumferential fibrotic stenosis reducing the tracheal lumen to 6 mm at the level of the healed stoma, with normal airway below it.',
 ex:[{t:'line',title:'Flow-volume loop',x:{label:'Volume (L from TLC)',min:0,max:5,step:1},y:{label:'Flow (L/s)',min:-6,max:8,step:2},series:[{name:'Normal',dash:true,pts:[[0,0],[0.3,8],[1,6.5],[2,4.5],[3,2.5],[4,0.5],[4.5,0],[4,-4],[2.5,-5],[1,-4],[0,0]]},{name:'Patient',pts:[[0,0],[0.3,2.5],[1,2.5],[2,2.5],[3,2.3],[4,0.5],[4.5,0],[4,-2.5],[2.5,-2.5],[1,-2.5],[0,0]]}]}],
 labs:[['Interval since tracheostomy','6 months'],['Stridor','Biphasic'],['FEV1','68% of predicted'],['Forced vital capacity','86% of predicted'],['Peak expiratory flow','42% of predicted'],['FEF50/FIF50 ratio','1.0'],['Flow-volume loop','Both limbs plateaued'],['Response to bronchodilator','None'],['Bronchoscopy','6 mm circumferential stenosis'],['Airway distal to lesion','Normal']],
 ask:'Which abnormality is shown?',
 c:[
  ['Restrictive lung disease', 'Restriction shows a narrow loop with reduced volumes but normal shape.'],
  ['COPD', 'COPD causes a concave (scooped) expiratory limb with large volumes.'],
  ['Normal loop', 'Both limbs are clearly flattened.'],
  ['Variable extrathoracic obstruction', 'This flattens only the inspiratory limb.'],
  ['Fixed upper airway obstruction, which limits flow equally in inspiration and expiration', 'Correct. A fixed obstruction (tracheal stenosis, goiter compressing the trachea) flattens both limbs because the narrowing does not change with breathing. A variable extrathoracic obstruction (vocal cord paralysis) flattens the inspiratory limb; a variable intrathoracic obstruction (tracheomalacia, tumor in the lower trachea) flattens the expiratory limb. COPD gives a scooped expiratory limb.'],
  ['Variable intrathoracic obstruction', 'This flattens only the expiratory limb.']
 ], a:4,
 k:'Flow-volume loops: fixed upper airway obstruction → both limbs flattened; variable extrathoracic → inspiratory flattened; variable intrathoracic → expiratory flattened; COPD → scooped expiratory; restriction → narrow loop.'
},
{
 id:'sk34', s:'Skin', d:'Pharmacology',
 q:'A 35-year-old woman with long-standing atopic dermatitis is seen for follow-up. Two years ago she was prescribed clobetasol propionate 0.05% ointment twice daily for thick, lichenified plaques on the elbows, knees and shins, with written instructions to use it for no more than 2 weeks at a time and never on the face; for recurrent itchy patches on the eyelids and in the nasolabial folds she was given hydrocortisone 1% cream. Finding the strong ointment far more effective, she has applied it to her cheeks, eyelids and around the mouth most days for the past 14 months. She now presents because her facial skin looks different. Examination shows shiny, thinned, almost translucent skin over both cheeks with numerous fine telangiectasias, two pale atrophic linear striae lateral to the nasolabial folds, easy bruising from minor contact, and a cluster of small erythematous papules and pustules around the mouth with a clear rim of spared skin at the vermilion border. The eyelid skin is thin and crepey. The plaques on her elbows have responded well with no visible change in skin thickness. Her morning cortisol is low-normal. She asks why the same cream that is safe on her elbows has damaged her face.',
 labs:[['Facial skin','Atrophic with telangiectasias'],['Striae','Two, lateral to nasolabial folds'],['Perioral lesions','Papules and pustules with spared vermilion rim'],['Eyelid skin','Thinned'],['Elbow plaques','Improved, no atrophy'],['Duration of misuse','14 months'],['Potency used on face','Superpotent (class 1)'],['Morning cortisol','7 µg/dL (low-normal)'],['ACTH stimulation test','Normal response'],['Bruising','Easy, minor contact']],
 ask:'Which statement best explains choosing a mild steroid for the face?',
 c:[
  ['Creams penetrate better than ointments', 'Ointments generally penetrate better.'],
  ['Strong steroids cause hyperpigmentation only', 'They cause atrophy and telangiectasias.'],
  ['Thin skin of the face, eyelids and skin folds absorbs steroids more, raising the risk of atrophy, telangiectasia, striae and perioral dermatitis', 'Correct. Topical corticosteroids range from low potency (hydrocortisone) to super-high (clobetasol). Absorption is greater in thin skin (face, eyelids, genitals, folds), with occlusion and in infants, so low-potency agents are used there. Side effects: skin atrophy, striae, telangiectasia, acne/rosacea, perioral dermatitis, glaucoma/cataract near eyes, and HPA suppression with heavy use. Ointments penetrate better than creams.'],
  ['The face absorbs less steroid, so a mild one is enough', 'The face absorbs more.'],
  ['Strong steroids cannot be absorbed through the skin', 'They can be absorbed and cause systemic effects.'],
  ['Mild steroids work faster on the face', 'Potency is chosen for safety.']
 ], a:2,
 k:'Topical steroids: low potency for face, eyelids, folds, infants (higher absorption); high potency for thick skin. Adverse: atrophy, striae, telangiectasia, perioral dermatitis, HPA suppression.'
},
{
 id:'sk35', s:'Skin', d:'Pathology',
 q:'A 45-year-old woman of Northern European descent comes to clinic because of several years of facial redness that has become persistent. Flushing attacks of the cheeks, nose and chin, lasting 20 to 30 minutes with a burning sensation, are reliably brought on by hot coffee, spicy food, red wine, sun exposure and stressful meetings, and over the past year a background redness has remained between attacks. In the past 6 months she has developed small red papules and pustules on both cheeks and the nasal tip. Examination shows centrofacial erythema with numerous fine telangiectasias across the nose and medial cheeks, about 15 dome-shaped erythematous papules and several pustules, and no comedones anywhere; the periorbital and perioral skin is spared. The eyelid margins are red with crusting at the lash bases, and she reports that her eyes feel gritty and water through the day. Her brother has a thickened, bulbous, irregular nose. She has tried benzoyl peroxide and a glycolic acid scrub, both of which caused burning and worsened the redness. She asks what she has, why her treatments made it worse, and whether her nose will change like her brother’s. She also asks whether laser treatment would remove the visible vessels, whether she should see an eye doctor about the gritty sensation, and whether avoiding wine and coffee is the only way to keep the flushing under control.',
 labs:[['Comedones','Absent'],['Telangiectasias','Prominent, centrofacial'],['Papules and pustules','About 15 papules, several pustules'],['Eyelid margins','Erythematous with collarettes'],['Ocular symptoms','Gritty sensation, tearing'],['Family history','Brother with rhinophyma'],['Triggers','Heat, alcohol, spicy food, sun, stress'],['Response to benzoyl peroxide','Burning, worse erythema'],['Periorbital sparing','Present'],['Duration','Several years']],
 ask:'Which diagnosis is most likely?',
 c:[
  ['Perioral dermatitis', 'This occurs around the mouth, often after topical steroids.'],
  ['Seborrheic dermatitis', 'This causes greasy scaling in the nasolabial folds and scalp.'],
  ['Carcinoid syndrome', 'Carcinoid causes episodic flushing with diarrhea and wheezing.'],
  ['Systemic lupus erythematosus malar rash', 'The malar rash spares the nasolabial folds and lacks pustules.'],
  ['Acne vulgaris', 'Acne has comedones and usually starts in adolescence.'],
  ['Rosacea', 'Correct. Rosacea is a chronic inflammatory condition of central facial skin in adults (often fair-skinned): flushing triggered by heat, alcohol, spicy food and sun; persistent redness; telangiectasias; papules and pustules without comedones; ocular symptoms; and rhinophyma (thickened nose) in men. Treatment: trigger avoidance, topical metronidazole or ivermectin, oral doxycycline.']
 ], a:5,
 k:'Rosacea: central facial flushing (heat, alcohol, spicy food, sun), erythema, telangiectasia, papules/pustules without comedones, ocular symptoms, rhinophyma. Treat metronidazole, ivermectin, doxycycline.'
},
{
 id:'sk36', s:'Skin', d:'Physiology',
 q:'Three patients are assessed on the same afternoon in a regional burn unit. Patient 1, a 24-year-old man, fell asleep on a beach and has confluent erythema of the back and shoulders that is painful, warm and blanches briskly with pressure, with no blisters and intact skin; he is comfortable after ibuprofen. Patient 2, a 3-year-old girl, pulled a cup of hot tea onto her chest; she has tense, fluid-filled blisters, and where a blister has been deroofed the base is moist, bright red, exquisitely painful to air and light touch, and blanches with pressure and refills rapidly. Patient 3, a 52-year-old woman, was rescued from a house fire and has a 12% body surface area area over the anterior thighs and lower abdomen that is dry, waxy white and leathery with a few visible thrombosed vessels beneath the surface; the area does not blanch with pressure, is insensate to pinprick and light touch, and the hairs within it pull out painlessly. All three are hemodynamically stable and none has inhalation injury. The attending asks the team to classify each burn by depth, explain how the clinical signs follow from the structures destroyed, and predict which wounds will heal without surgery.',
 labs:[['Patient 1 blanching','Brisk'],['Patient 1 blisters','None'],['Patient 2 blister base','Moist, red, blanches'],['Patient 2 pain','Severe'],['Patient 3 surface','Dry, waxy white, leathery'],['Patient 3 blanching','Absent'],['Patient 3 pinprick','Insensate'],['Patient 3 hair pull','Painless, easy'],['Body surface involved (patient 3)','12%'],['Inhalation injury','None']],
 ask:'Which statement correctly describes the depth of patient 3’s burn and its healing?',
 c:[
  ['Full-thickness burn through the epidermis and dermis, destroying nerve endings and skin appendages; it needs grafting', 'Correct. Superficial (first degree): epidermis only, red and painful, heals in days. Superficial partial-thickness (second degree): into papillary dermis, blisters, very painful, blanches, heals from appendages. Deep partial-thickness: reticular dermis, less painful, may need grafting. Full-thickness (third degree): through dermis, white/leathery, painless (nerves destroyed), needs grafting. Fourth degree involves muscle or bone.'],
  ['Superficial burn of the epidermis that heals without scarring', 'This describes patient 1.'],
  ['First-degree burn that needs only moisturizer', 'This is a severe burn.'],
  ['Partial-thickness burn that is very painful', 'Patient 3 has no pain because nerves are destroyed.'],
  ['Deep burn involving muscle and bone', 'This is a fourth-degree burn.'],
  ['Superficial partial-thickness burn that heals from hair follicles', 'This describes patient 2.']
 ], a:0,
 k:'Burns: superficial (epidermis, red, painful), superficial partial (papillary dermis, blisters, very painful, blanches), deep partial (reticular dermis), full thickness (white/leathery, painless, graft), 4th degree (muscle/bone).'
},
{
 id:'sk37', s:'Skin', d:'Pathology',
 q:'A 16-year-old boy is brought by his mother because of 2 years of worsening spots on the face, chest and upper back. He washes his face three times a day with an abrasive scrub, which has made the redness worse, and he has used over-the-counter benzoyl peroxide 2.5% wash for 4 months with little benefit. He takes no medications, uses no anabolic steroids and has no excessive hair growth; his growth and puberty have followed a normal course and his voice broke at 14. Examination shows numerous open comedones over the nose and medial cheeks and closed comedones over the forehead, about 30 inflamed erythematous papules and 10 pustules on the cheeks and chin, and three tender fluctuant nodules 1 cm across over the angle of the jaw and upper back, with early scarring at two sites. There is seborrhea of the forehead and nose. He is embarrassed to be photographed for school and has stopped swimming. His dermatologist explains the four processes that together produce these lesions, and how each available treatment acts on one or more of them before proposing a combination regimen. He asks whether certain foods are to blame, whether the nodules will leave permanent scars, and whether the strongest available pill could clear everything at once before his graduation photographs.',
 labs:[['Comedones','Open and closed, numerous'],['Inflammatory lesions','30 papules, 10 pustules'],['Nodules','Three, with early scarring'],['Seborrhea','Present'],['Growth and puberty','Normal for age'],['Signs of hyperandrogenism','None'],['Medications','Benzoyl peroxide wash only'],['Scarring','Two sites'],['Distribution','Face, chest, upper back'],['Duration','2 years']],
 ask:'Which set of processes best describes acne pathogenesis?',
 c:[
  ['Androgen-driven sebum production, abnormal keratinization blocking the follicle, Cutibacterium acnes growth and inflammation', 'Correct. Acne arises in the pilosebaceous unit: androgens increase sebum, follicular hyperkeratinization creates comedones, C acnes multiplies in the blocked follicle, and inflammation produces papules, pustules and nodules. Treatments target these: retinoids (keratinization), benzoyl peroxide and antibiotics (bacteria), hormonal therapy (androgen), and isotretinoin for severe nodular acne (all four; teratogenic).'],
  ['Allergic reaction to food', 'Food allergy does not cause acne.'],
  ['Autoimmune destruction of sebaceous glands', 'Sebaceous glands are overactive, not destroyed.'],
  ['Fungal overgrowth from Malassezia only', 'Malassezia causes folliculitis and seborrheic dermatitis.'],
  ['Deficiency of androgens', 'Androgens increase sebum and acne.'],
  ['Viral infection of hair follicles', 'Acne is not viral.']
 ], a:0,
 k:'Acne: ↑sebum (androgens), follicular hyperkeratinization (comedones), C acnes, inflammation. Treat retinoids, benzoyl peroxide, antibiotics, hormonal therapy; isotretinoin for severe (teratogenic).'
},
{
 id:'sk38', s:'Skin', d:'Microbiology',
 q:'A 2-year-old unvaccinated girl has had fever, cough, runny nose and red, watery eyes for 3 days. Today, a red blotchy rash started at her hairline and is spreading downward to her trunk. On day 2, small white spots on a red base were seen on the inside of her cheeks. Her older brother, also unvaccinated, recently returned from a trip abroad.',
 labs:[['White cells','4,200/μL'],['Serum IgM (paramyxovirus)','Positive']],
 ask:'Which supplement is recommended to reduce complications, and which complication is a leading cause of death?',
 c:[
  ['Vitamin A; Reye syndrome', 'Reye syndrome follows aspirin use with influenza or varicella.'],
  ['Iron; anemia', 'Iron is not recommended for measles.'],
  ['Zinc; diarrhea only', 'Zinc helps in diarrheal disease but is not the measles recommendation.'],
  ['Vitamin A; pneumonia', 'Correct. Measles (rubeola, paramyxovirus) causes the 3 Cs (cough, coryza, conjunctivitis), Koplik spots (white spots on buccal mucosa) and a rash that spreads from the head down. Pneumonia is the most common cause of death. Other complications: encephalitis, and subacute sclerosing panencephalitis years later. Vitamin A reduces severity and death. Measles also causes "immune amnesia" (loss of memory B and T cells).'],
  ['Vitamin C; myocarditis', 'Myocarditis is not the main cause of death.'],
  ['Vitamin D; encephalitis', 'Vitamin D is not recommended.']
 ], a:3,
 k:'Measles: cough, coryza, conjunctivitis, Koplik spots, cephalocaudal rash; pneumonia (main cause of death), encephalitis, SSPE; vitamin A reduces mortality; immune amnesia.'
}
);

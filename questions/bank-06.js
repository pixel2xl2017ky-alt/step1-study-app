// Question bank, batch 06. Same format as questions-original.js; see tools/topic_map.tsv for the topic of each id.
// Written for this app (MIT License). Not yet reviewed by a physician.
window.ORIGINAL_QUESTIONS=window.ORIGINAL_QUESTIONS||[];
window.ORIGINAL_QUESTIONS.push(
{
 id:'bc51', s:'Biochem & genetics', d:'Biochemistry',
 q:'Researchers study cholesterol synthesis in cultured liver cells. When the cells are grown in serum rich in LDL, synthesis falls. When they are grown in lipid-free medium, a transcription factor is released from the endoplasmic reticulum by proteolytic cleavage in the Golgi and moves to the nucleus, increasing transcription of the rate-limiting enzyme and the LDL receptor. A drug that competitively inhibits that enzyme lowers synthesis and increases LDL receptors on the cell surface.',
 ask:'Which enzyme is rate-limiting, and how is it regulated by sterols?',
 c:[
  ['Acetyl-CoA carboxylase; citrate activates it', 'This is rate-limiting for fatty acid synthesis.'],
  ['HMG-CoA reductase; low cellular sterol activates SREBP-2, which increases its transcription and LDL receptor expression', 'Correct. Cholesterol synthesis occurs in the cytosol and ER from acetyl-CoA. HMG-CoA reductase converts HMG-CoA to mevalonate (rate-limiting; NADPH-dependent). Low sterol lets SCAP escort SREBP-2 to the Golgi, where it is cleaved and activates genes for HMG-CoA reductase and LDL receptor. High sterol speeds reductase degradation. Insulin activates it; glucagon inhibits. Statins inhibit it competitively.'],
  ['Squalene epoxidase; insulin inhibits it', 'This enzyme is a later step, the target of terbinafine in fungi.'],
  ['HMG-CoA synthase; high sterol activates it', 'Cytosolic HMG-CoA synthase is not rate-limiting.'],
  ['Lecithin-cholesterol acyltransferase; LDL activates it', 'LCAT esterifies cholesterol in HDL.'],
  ['7-alpha-hydroxylase; cholesterol inhibits it', 'This is rate-limiting for bile acid synthesis.']
 ], a:1,
 k:'Cholesterol synthesis: HMG-CoA reductase (rate-limiting; ↑insulin, ↓glucagon, ↓sterol via SREBP-2 regulation). Statins inhibit it → ↑LDL receptors.'
},
{
 id:'bc52', s:'Biochem & genetics', d:'Genetics',
 q:'A 62-year-old man has a worsening tremor when he reaches for objects, unsteady walking and memory problems over 3 years. MRI shows bright signal in the middle cerebellar peduncles. His daughter had early menopause at 36. His grandson has intellectual disability, a long face, large ears and large testes. Genetic testing of the man shows 90 CGG repeats in the FMR1 gene (normal <45, full mutation >200).',
 ask:'Which statement best explains this family\'s findings?',
 c:[
  ['Premutations cause no disease', 'Premutations can cause FXTAS and ovarian insufficiency.'],
  ['The man has a premutation that causes FXTAS and primary ovarian insufficiency in carriers, and it can expand to a full mutation when passed through a female', 'Correct. FMR1 CGG repeats: normal <45; premutation 55–200; full mutation >200 (hypermethylation, silencing of FMR1, fragile X syndrome). Premutation carriers can develop fragile X–associated tremor/ataxia syndrome (older men) and fragile X–associated primary ovarian insufficiency (women) from toxic RNA. Expansion to a full mutation occurs during maternal transmission.'],
  ['The repeats encode excess glutamine in the protein', 'CGG repeats are in the untranslated region.'],
  ['Expansion occurs mainly through paternal transmission', 'FMR1 expansion occurs through the mother; Huntington expands through the father.'],
  ['The grandson inherited a deletion of chromosome 15', 'Fragile X is a trinucleotide repeat on the X chromosome.'],
  ['The man has fragile X syndrome', 'He has a premutation, not a full mutation.']
 ], a:1,
 k:'FMR1 CGG: premutation (55–200) → FXTAS (older men), primary ovarian insufficiency (women); expands to full mutation (>200, methylation, fragile X syndrome) through maternal transmission.'
},
{
 id:'bc53', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 9-year-old boy has recurrent attacks of severe abdominal pain. His plasma looks milky when drawn after an overnight fast, and when refrigerated, a creamy layer forms on top. He has eruptive yellow papules on his buttocks, lipemia retinalis and a large liver and spleen. Post-heparin plasma shows very little lipase activity against triglyceride.',
 labs:[['Triglycerides','3,200 mg/dL'],['Total cholesterol','320 mg/dL'],['LDL','Low'],['Amylase','520 U/L'],['Apolipoprotein C-II','Normal']],
 ask:'Which lipoprotein accumulates, and why?',
 c:[
  ['HDL, because of LCAT deficiency', 'LCAT deficiency causes low HDL and corneal opacities.'],
  ['Chylomicrons, because lipoprotein lipase cannot hydrolyze their triglycerides in capillaries', 'Correct. Familial chylomicronemia (type I hyperlipoproteinemia; autosomal recessive) is caused by lipoprotein lipase deficiency (or apo C-II deficiency). Chylomicrons from dietary fat build up, causing very high triglycerides, a creamy plasma layer, recurrent pancreatitis, eruptive xanthomas, lipemia retinalis and hepatosplenomegaly. It does not raise atherosclerosis risk much. Treat with a very low-fat diet.'],
  ['IDL and chylomicron remnants, because of apo E2 homozygosity', 'This is dysbetalipoproteinemia.'],
  ['LDL, because LDL receptors are missing', 'This is familial hypercholesterolemia.'],
  ['Lipoprotein(a)', 'Lp(a) raises cardiovascular risk but does not cause milky plasma.'],
  ['VLDL, because of hepatic overproduction', 'This is familial hypertriglyceridemia; chylomicrons would not form a creamy layer.']
 ], a:1,
 k:'Type I hyperlipoproteinemia: LPL (or apo C-II) deficiency → chylomicrons (creamy layer), very high TG, pancreatitis, eruptive xanthomas, lipemia retinalis, hepatosplenomegaly.'
},
{
 id:'bc54', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 3-day-old boy who was well at birth has become lethargic, feeds poorly and is breathing fast. He has vomiting and then a seizure. His maternal uncle died in infancy. Blood ammonia is very high. Plasma amino acids show high glutamine and low citrulline. Urine shows a large amount of orotic acid. Blood glucose and ketones are normal.',
 labs:[['Ammonia','620 μmol/L'],['Blood pH','7.48'],['BUN','2 mg/dL'],['Glucose','82 mg/dL'],['Urine orotic acid','Very high'],['Plasma citrulline','Low']],
 ask:'Deficiency of which enzyme best explains his findings?',
 c:[
  ['UMP synthase', 'Hereditary orotic aciduria causes megaloblastic anemia without hyperammonemia.'],
  ['Carbamoyl phosphate synthetase I', 'CPS I deficiency has hyperammonemia without orotic aciduria.'],
  ['Propionyl-CoA carboxylase', 'Propionic acidemia causes metabolic acidosis and ketosis.'],
  ['Arginase', 'Arginase deficiency causes spastic diplegia with high arginine and mild ammonia.'],
  ['Ornithine transcarbamylase', 'Correct. OTC deficiency is the most common urea cycle disorder and is X-linked recessive. Carbamoyl phosphate cannot combine with ornithine, so it is diverted to cytosolic pyrimidine synthesis, producing excess orotic acid. Ammonia accumulates (vomiting, lethargy, respiratory alkalosis, cerebral edema). Low citrulline and low BUN. Treat with low-protein diet, sodium benzoate or phenylbutyrate, and hemodialysis if severe.'],
  ['Argininosuccinate synthetase', 'Citrullinemia has very high citrulline.']
 ], a:4,
 k:'OTC deficiency: X-linked, most common urea cycle defect; ↑ammonia, ↑orotic acid (carbamoyl phosphate → pyrimidine pathway), ↓citrulline, ↓BUN. Hereditary orotic aciduria: no hyperammonemia.'
},
{
 id:'bc55', s:'Biochem & genetics', d:'Genetics',
 q:'A 30-year-old woman has trouble letting go of objects after gripping them, such as doorknobs. She has frontal balding, cataracts at a young age and drooping eyelids, and her temporal muscles are wasted. Her ECG shows first-degree heart block. Her mother has cataracts but no weakness. Her son was born with severe weakness and needed breathing support. Genetic testing shows a CTG repeat expansion in the 3-prime untranslated region of a protein kinase gene on chromosome 19.',
 ask:'Which feature of this disease explains why her son was more severely affected?',
 c:[
  ['Uniparental disomy of chromosome 19', 'This is not the mechanism.'],
  ['X-linked inheritance', 'The gene is on chromosome 19.'],
  ['Contraction of the repeat in the son', 'Repeats expand.'],
  ['Mitochondrial inheritance from the mother', 'Myotonic dystrophy is autosomal dominant.'],
  ['Anticipation: the CTG repeat expanded further during maternal transmission, causing the congenital form', 'Correct. Myotonic dystrophy type 1 (DMPK, autosomal dominant) shows myotonia, distal weakness, frontal balding, cataracts, testicular atrophy, cardiac conduction defects and insulin resistance. Toxic RNA disrupts splicing. Anticipation is marked, and the congenital form arises almost only through maternal transmission. Other trinucleotide diseases: Huntington (CAG), fragile X (CGG), Friedreich ataxia (GAA).'],
  ['A new point mutation in the son', 'He inherited an expanded repeat.']
 ], a:4,
 k:'Trinucleotide repeat diseases: Huntington (CAG, paternal anticipation), myotonic dystrophy (CTG, DMPK, congenital form maternal), fragile X (CGG, maternal), Friedreich (GAA). Myotonic dystrophy: myotonia, cataracts, frontal balding, conduction defects.'
},
{
 id:'bc56', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 6-day-old Mennonite boy was well for 3 days and then began feeding poorly, vomiting and alternating between stiffness and floppiness. He now has seizures. His diaper and earwax have a sweet smell like burnt sugar. Newborn screening shows high levels of three amino acids. Plasma alloisoleucine is present.',
 labs:[['Leucine','Very high'],['Isoleucine','High'],['Valine','High'],['Glucose','48 mg/dL'],['Urine ketones','Positive'],['Ammonia','Mildly high']],
 ask:'Which enzyme complex is deficient, and which vitamin is a cofactor?',
 c:[
  ['Branched-chain alpha-ketoacid dehydrogenase; thiamine (B1) is one of its cofactors', 'Correct. Maple syrup urine disease (autosomal recessive) blocks breakdown of branched-chain amino acids (leucine, isoleucine, valine), so their alpha-ketoacids build up. Leucine is neurotoxic (cerebral edema, seizures). The complex uses thiamine, lipoate, CoA, FAD and NAD+ (like pyruvate dehydrogenase). Treat with restricted branched-chain amino acids; some respond to thiamine.'],
  ['Ornithine transcarbamylase; no cofactor', 'This causes hyperammonemia with orotic aciduria.'],
  ['Phenylalanine hydroxylase; tetrahydrobiopterin', 'This causes PKU with a musty odor.'],
  ['Pyruvate carboxylase; biotin', 'This causes lactic acidosis.'],
  ['Cystathionine beta-synthase; pyridoxine', 'This causes homocystinuria.'],
  ['Homogentisate oxidase; vitamin C', 'This causes alkaptonuria with dark urine.']
 ], a:0,
 k:'MSUD: branched-chain alpha-ketoacid dehydrogenase deficiency (cofactors thiamine, lipoate, CoA, FAD, NAD) → ↑leucine, isoleucine, valine; sweet urine, encephalopathy. Restrict BCAAs; thiamine.'
},
{
 id:'bc57', s:'Biochem & genetics', d:'Genetics',
 q:'Researchers sequence a gene in three patients with a recessive disease. Patient 1 has a single base change that changes a codon from GAG (glutamate) to GTG (valine). Patient 2 has a single base change that changes a codon from CAG (glutamine) to UAG. Patient 3 has a single base change that changes CUU to CUC; both encode leucine, and the protein is normal in amount and function.',
 ask:'Which mutation types are found in patients 1, 2 and 3?',
 c:[
  ['Frameshift in patient 1, nonsense in patient 2, missense in patient 3', 'No insertion or deletion occurred, and patient 3 is silent.'],
  ['Missense in all three patients', 'Patient 2 creates a stop codon and patient 3 does not change the amino acid.'],
  ['Missense in patient 1, nonsense in patient 2, silent in patient 3', 'Correct. Point mutations: silent (same amino acid, often at the third "wobble" position), missense (different amino acid; for example, sickle cell glutamate→valine), nonsense (creates a stop codon: UAA, UAG, UGA; truncated protein, often nonsense-mediated decay). Frameshifts (insertions/deletions not in multiples of 3) change all downstream codons.'],
  ['Nonsense in patient 1, missense in patient 2, silent in patient 3', 'Patient 2 has a stop codon (UAG).'],
  ['Silent in patient 1, missense in patient 2, nonsense in patient 3', 'Patient 1 changes the amino acid.'],
  ['Splice-site mutation in patient 1', 'The change is within a codon in coding sequence.']
 ], a:2,
 k:'Point mutations: silent (same amino acid), missense (different amino acid), nonsense (stop codon: UAA, UAG, UGA). Frameshift = indel not multiple of 3. Sickle cell: Glu→Val missense.'
},
{
 id:'bs53', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'In a town of 100,000 people, 500 people developed a new respiratory illness during a year. Of these, 25 died of the illness. During the same year, a total of 900 people in the town died from all causes.',
 ask:'What are the case fatality rate of the illness and the crude mortality rate of the town?',
 c:[
  ['Case fatality rate 2.8%; crude mortality rate 9 per 1,000', 'This divides illness deaths by all deaths.'],
  ['Case fatality rate 25%; crude mortality rate 9 per 100', 'These are incorrect calculations.'],
  ['Case fatality rate 0.025%; crude mortality rate 9 per 1,000', 'This divides illness deaths by the whole population.'],
  ['Case fatality rate 5%; crude mortality rate 0.25 per 1,000', 'This uses illness deaths for overall mortality.'],
  ['Case fatality rate 5%; crude mortality rate 9 per 1,000 per year', 'Correct. Case fatality rate = deaths from the disease / people with the disease = 25/500 = 5%; it measures disease severity. Crude mortality rate = all deaths / total population = 900/100,000 = 9 per 1,000 per year. Cause-specific mortality from this illness = 25/100,000 = 25 per 100,000.'],
  ['Case fatality rate 0.5%; crude mortality rate 0.9 per 1,000', 'These are off by a factor of 10.']
 ], a:4,
 k:'Case fatality rate = deaths from disease / cases (severity). Crude mortality = all deaths / population. Cause-specific mortality = deaths from disease / population.'
},
{
 id:'bs54', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A study examines deaths among 4,000 workers at a chemical plant over 10 years. Based on age- and sex-specific death rates in the general population, 40 deaths would be expected. In fact, 60 workers died. Investigators note that workers must pass a health screen to be hired.',
 ask:'What is the standardized mortality ratio, and how might hiring practices affect it?',
 c:[
  ['15 per 1,000; the healthy worker effect is recall bias', 'This is a crude rate, and the effect is selection bias.'],
  ['1.5; this proves the chemical caused the deaths', 'An SMR shows an association, not causation.'],
  ['1.5; the healthy worker effect would make the ratio overestimate risk', 'Healthier workers lower observed deaths, hiding risk.'],
  ['20 extra deaths; hiring has no effect', 'The SMR is a ratio, and hiring selection matters.'],
  ['0.67; the healthy worker effect overestimates risk', 'SMR = 60/40, not 40/60, and the effect biases toward underestimation.'],
  ['1.5; the healthy worker effect would tend to make the observed ratio underestimate the true excess risk', 'Correct. SMR = observed deaths / expected deaths = 60/40 = 1.5 (50% more deaths than expected after adjusting for age and sex). The healthy worker effect is a selection bias: employed people are healthier than the general population, so comparisons with the general population tend to underestimate occupational risks.']
 ], a:5,
 k:'SMR = observed/expected deaths (adjusted for age/sex). Healthy worker effect: selection bias making workers look healthier than the general population → underestimates occupational risk.'
},
{
 id:'bs55', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'After a wedding reception, 200 guests ate food; 150 ate chicken salad and 50 did not. Within 6 hours, many developed vomiting and cramps. Of those who ate chicken salad, 90 became ill. Of those who did not, 5 became ill. The table summarizes the data.',
 ex:[{t:'table',title:'Food history and illness',head:['Group','Ill','Not ill','Total'],rows:[['Ate chicken salad','90','60','150'],['Did not eat chicken salad','5','45','50'],['Total','95','105','200']]}],
 ask:'What are the attack rates and relative risk for chicken salad?',
 c:[
  ['Attack rate 60% vs 10%; relative risk 0.17', 'This inverts the ratio.'],
  ['Attack rate 95% vs 5%; relative risk 19', 'These use the number of ill people as the denominator.'],
  ['Odds ratio 13.5; attack rate cannot be calculated', 'Attack rates can be calculated in a defined cohort; the odds ratio is not the asked measure.'],
  ['Attack rate 45% vs 2.5%; relative risk 18', 'These use the wrong denominators.'],
  ['Attack rate 60% in those who ate it vs 10% in those who did not; relative risk 6', 'Correct. Attack rate = ill / exposed in an outbreak: 90/150 = 60% vs 5/50 = 10%. Relative risk = 60%/10% = 6. The short incubation with vomiting suggests a preformed toxin (Staphylococcus aureus or Bacillus cereus). The food with the highest attack rate in eaters and the lowest in non-eaters is the likely source.'],
  ['Attack rate 47.5% overall; relative risk 1', 'Overall attack rate does not compare groups.']
 ], a:4,
 k:'Attack rate = ill / exposed (cumulative incidence in outbreak). RR = attack rate exposed / unexposed. Short-incubation vomiting: preformed toxin (S aureus, B cereus).'
},
{
 id:'bs56', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A health department plots the number of new cases of gastroenteritis by hour of symptom onset after reports from a county fair. Cases rise sharply, peak about 36 hours after the fair\'s opening day, and fall off over the next 2 days, with no later waves. All cases had eaten at one food stand on the first day.',
 ex:[{t:'bar',title:'Cases by time of onset',cats:['0–12 h','12–24 h','24–36 h','36–48 h','48–60 h','60–72 h','72–84 h','84–96 h'],series:[{name:'New cases',vals:[1,12,38,30,14,5,1,0]}],y:{label:'Cases',min:0,max:40,step:10}}],
 ask:'Which type of outbreak does this curve show?',
 c:[
  ['A propagated outbreak with person-to-person spread', 'This would show successive peaks.'],
  ['A continuous common-source outbreak', 'This would show a plateau as exposure continues.'],
  ['A pandemic', 'A pandemic spreads across countries.'],
  ['An endemic pattern', 'Endemic disease has a steady baseline level.'],
  ['A point-source outbreak, with all cases exposed at one time and onset spread over one incubation period', 'Correct. A point-source epidemic curve rises sharply and falls within about one incubation period, with no secondary waves. The time from exposure to the peak estimates the median incubation period (here about 1–1.5 days, fitting Salmonella or norovirus). A continuous common source gives a plateau; propagated (person-to-person) spread gives successive waves spaced by the incubation period.'],
  ['A mixed outbreak with secondary cases', 'There are no later waves.']
 ], a:4,
 k:'Epidemic curves: point source (single sharp peak within one incubation period), continuous common source (plateau), propagated (successive waves). Exposure-to-peak ≈ incubation period.'
},
{
 id:'bs57', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Public health planners compare two infections. Infection X has a basic reproduction number (R0) of 15: in a fully susceptible population, each case infects about 15 others. Infection Y has an R0 of 2. A vaccine for each is about 95% effective. Planners want to know what fraction of the population must be immune to stop sustained spread of each.',
 ask:'Which statement about the herd immunity thresholds is correct?',
 c:[
  ['About 93% for infection X and 50% for infection Y, so X needs much higher vaccine coverage', 'Correct. Herd immunity threshold = 1 − 1/R0. For R0 = 15: 1 − 1/15 ≈ 0.93. For R0 = 2: 1 − 1/2 = 0.50. Highly contagious infections such as measles (R0 12–18) need over 90% immunity, so even small drops in vaccine coverage allow outbreaks. Herd immunity protects those who cannot be vaccinated (infants, immunocompromised).'],
  ['The threshold is higher for Y because it spreads more slowly', 'A lower R0 means a lower threshold.'],
  ['About 7% for X and 50% for Y', 'This uses 1/R0, not 1 − 1/R0.'],
  ['100% for both because the vaccine is not perfect', 'Herd immunity does not require 100%.'],
  ['About 15% for X and 2% for Y', 'This confuses R0 with the threshold.'],
  ['About 50% for both', 'The threshold depends on R0.']
 ], a:0,
 k:'Herd immunity threshold = 1 − 1/R0. Measles (R0 ~12–18) needs >90% immunity. Protects those who cannot be vaccinated.'
},
{
 id:'bs58', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A health ministry considers starting a national screening program. Proposal A screens adults for a common cancer that has a long preclinical phase, an accurate and acceptable test, and effective early treatment that reduces deaths in randomized trials. Proposal B screens everyone for a rare disease with no effective treatment, using an invasive test with many false positives.',
 ask:'Which principle best supports proposal A over proposal B?',
 c:[
  ['Longer survival after screening proves benefit', 'Lead-time bias can make survival look longer without reducing deaths.'],
  ['Screening is worthwhile when the disease is important, has a detectable preclinical phase, the test is accurate and acceptable, and early treatment improves outcomes', 'Correct. Screening criteria (Wilson-Jungner): important health problem, recognizable latent stage, acceptable and accurate test, effective treatment that works better when started early, and benefits that outweigh harms and cost. Screening for a rare disease with no treatment and a poor test causes harm through false positives and invasive follow-up. Beware lead-time and length-time bias in screening studies.'],
  ['Screening is beneficial whenever any disease is found', 'Finding disease without effective treatment does not help.'],
  ['Rare diseases should be screened first because they are hard to diagnose', 'Low prevalence lowers PPV and raises false positives.'],
  ['Any test with high specificity is enough', 'All criteria must be met.'],
  ['Test invasiveness does not matter', 'Acceptability affects participation and harm.']
 ], a:1,
 k:'Screening criteria: important disease, detectable preclinical phase, accurate acceptable test, effective early treatment, benefits > harms. Watch lead-time and length-time bias.'
},
{
 id:'cv84', s:'Cardiovascular', d:'Physiology',
 q:'A 72-year-old man has dizziness and fatigue. His pulse is 38/min and regular. Examining his neck veins, the physician sees intermittent very large pulsations. His ECG shows P waves at 80/min marching through regular, wide QRS complexes at 38/min with no relationship between them. His first heart sound varies in loudness from beat to beat.',
 ex:[{t:'ecg',title:'Lead II',rhythm:'av3',rate:38}],
 ask:'Which mechanism explains the large intermittent neck vein pulsations?',
 c:[
  ['Tricuspid regurgitation causing large v waves', 'This would be constant, not intermittent.'],
  ['Normal respiratory variation', 'These pulsations are not related to breathing.'],
  ['The right atrium sometimes contracts while the tricuspid valve is closed during ventricular systole, sending blood back into the jugular veins (cannon a waves)', 'Correct. Jugular venous pulse: a wave = atrial contraction; c wave = tricuspid bulging during isovolumetric contraction; x descent = atrial relaxation; v wave = atrial filling with closed tricuspid; y descent = tricuspid opening. In third-degree AV block (AV dissociation), atria sometimes contract against a closed tricuspid valve, giving cannon a waves. They also occur in ventricular tachycardia and junctional rhythms. Tricuspid stenosis gives large a waves; tricuspid regurgitation gives large v waves.'],
  ['Superior vena cava obstruction', 'SVC obstruction causes a nonpulsatile distended vein.'],
  ['Constrictive pericarditis with a steep y descent', 'Kussmaul sign and steep y descent occur in constriction.'],
  ['Absent a waves from atrial fibrillation', 'P waves are present.']
 ], a:2,
 k:'JVP: a (atrial contraction), c (tricuspid bulge), x (atrial relaxation), v (atrial filling), y (tricuspid opening). Cannon a waves = AV dissociation (3rd-degree block, VT). Large v = TR. Absent a = AF.'
},
{
 id:'cv85', s:'Cardiovascular', d:'Microbiology',
 q:'A 24-year-old man has had shortness of breath, fatigue and chest pain for 1 week, following a flu-like illness with fever and diarrhea 2 weeks ago. He has a third heart sound and crackles at both lung bases. ECG shows sinus tachycardia with diffuse T-wave changes. Echocardiogram shows a dilated left ventricle with reduced function. Cardiac MRI shows patchy enhancement under the epicardium. Endomyocardial biopsy shows lymphocytes with damage to nearby myocytes.',
 labs:[['Troponin I','4.2 ng/mL'],['BNP','880 pg/mL'],['ESR','42 mm/h'],['Viral PCR (biopsy)','Positive for an enterovirus']],
 ask:'Which organism most likely caused his illness?',
 c:[
  ['Coxsackievirus B, a nonenveloped single-stranded RNA picornavirus', 'Correct. Viral myocarditis is most often from enteroviruses such as coxsackie B (also adenovirus, parvovirus B19, HHV-6, SARS-CoV-2). Lymphocytic inflammation with myocyte damage causes chest pain, arrhythmias and heart failure; some cases progress to dilated cardiomyopathy. Coxsackie B also causes pleurodynia and pericarditis; coxsackie A causes herpangina and hand-foot-mouth disease.'],
  ['Trypanosoma cruzi', 'Chagas disease is found in Latin America and causes chronic cardiomyopathy.'],
  ['Streptococcus pyogenes', 'Rheumatic carditis follows strep throat with Aschoff bodies.'],
  ['Staphylococcus aureus', 'This causes endocarditis, not lymphocytic myocarditis.'],
  ['Corynebacterium diphtheriae', 'Diphtheria myocarditis follows a pharyngeal pseudomembrane.'],
  ['Borrelia burgdorferi', 'Lyme carditis usually causes AV block after tick exposure.']
 ], a:0,
 k:'Viral myocarditis: coxsackie B (enterovirus, picornavirus) most common; lymphocytic infiltrate with myocyte necrosis; heart failure, arrhythmia, dilated cardiomyopathy. Coxsackie B also: pleurodynia, pericarditis.'
},
{
 id:'cv86', s:'Cardiovascular', d:'Pathology',
 q:'A 45-year-old woman with adult-onset asthma and chronic sinusitis with nasal polyps now has numbness and weakness in her right foot (foot drop) and left wrist, a rash of purple spots on her legs, and shortness of breath. Chest radiograph shows patchy, shifting infiltrates. Biopsy of the skin shows small-vessel vasculitis with many eosinophils and granulomas.',
 labs:[['Eosinophils','4,800/μL (28%)'],['IgE','High'],['MPO-ANCA (p-ANCA)','Positive'],['Troponin','Mildly high'],['Creatinine','1.0 mg/dL']],
 ask:'Which diagnosis is most likely?',
 c:[
  ['Polyarteritis nodosa', 'PAN spares the lungs and is ANCA-negative.'],
  ['Allergic bronchopulmonary aspergillosis', 'ABPA does not cause vasculitis with neuropathy.'],
  ['Eosinophilic granulomatosis with polyangiitis (Churg-Strauss)', 'Correct. EGPA: asthma, sinusitis/nasal polyps, peripheral eosinophilia, migratory lung infiltrates, mononeuritis multiplex, palpable purpura, and heart involvement (a major cause of death). Necrotizing granulomatous small-vessel vasculitis with eosinophils. Often MPO-ANCA (p-ANCA) positive. Treat with steroids, mepolizumab (anti-IL-5).'],
  ['Hypereosinophilic syndrome without vasculitis', 'Biopsy shows vasculitis, and ANCA is positive.'],
  ['Granulomatosis with polyangiitis', 'GPA lacks asthma and eosinophilia and is usually PR3-ANCA.'],
  ['Microscopic polyangiitis', 'MPA lacks granulomas, asthma and eosinophilia.']
 ], a:2,
 k:'EGPA: asthma, nasal polyps, eosinophilia, migratory infiltrates, mononeuritis multiplex, purpura, cardiac involvement; granulomatous necrotizing vasculitis with eosinophils; MPO-ANCA (p-ANCA).'
},
{
 id:'cv87', s:'Cardiovascular', d:'Pharmacology',
 q:'A 58-year-old African American man has heart failure with reduced ejection fraction (30%). He has persistent symptoms despite an ACE inhibitor, a beta-blocker, a mineralocorticoid antagonist and a diuretic. His cardiologist adds a fixed combination of two vasodilators: one that relaxes mainly arterioles by increasing cGMP and one that releases nitric oxide and mainly dilates veins.',
 labs:[['Blood pressure','128/78 mm Hg'],['Potassium','4.6 mEq/L'],['Creatinine','1.3 mg/dL']],
 ask:'Why are these two drugs combined?',
 c:[
  ['The combination blocks aldosterone', 'This describes spironolactone.'],
  ['Both drugs block angiotensin II receptors', 'Neither is an ARB.'],
  ['The combination increases heart rate to raise cardiac output', 'Reflex tachycardia is a side effect, not the goal.'],
  ['Both drugs increase cardiac contractility', 'They are vasodilators, not inotropes.'],
  ['Hydralazine reduces preload and isosorbide dinitrate reduces afterload', 'This is reversed.'],
  ['Hydralazine reduces afterload while isosorbide dinitrate reduces preload, and the combination lowers mortality in this population', 'Correct. Hydralazine (arteriolar dilator, ↑cGMP) lowers afterload; isosorbide dinitrate (NO donor, venodilator) lowers preload. The combination improves survival in Black patients with HFrEF on standard therapy, and is an option if ACE inhibitors and ARBs are not tolerated. Hydralazine can cause reflex tachycardia and drug-induced lupus; nitrates cause headaches and tolerance.']
 ], a:5,
 k:'Hydralazine (arteriolar, ↓afterload; reflex tachycardia, drug-induced lupus) + isosorbide dinitrate (venodilator, ↓preload): ↓mortality in Black patients with HFrEF.'
},
{
 id:'cv88', s:'Cardiovascular', d:'Physiology',
 q:'A 25-year-old man is brought in after a stab wound to the thigh with heavy bleeding. Paramedics estimate he lost about 1.5 L of blood. His skin is pale, cool and clammy. Heart rate is 128/min and blood pressure 98/78 mm Hg. Urine output has dropped. His hemoglobin on arrival is 14 g/dL.',
 ask:'Which combination of compensatory responses is occurring?',
 c:[
  ['Decreased renin release to protect the kidneys', 'Renin increases.'],
  ['Immediate drop in hemoglobin from the bleeding', 'Hemoglobin falls only after fluid shifts or infusion.'],
  ['Baroreceptor unloading increases sympathetic outflow (tachycardia, vasoconstriction, venoconstriction), and renin-angiotensin-aldosterone and ADH increase to retain salt and water', 'Correct. After hemorrhage, less stretch of carotid and aortic baroreceptors increases sympathetic tone: tachycardia, increased contractility, arteriolar and venous constriction (narrow pulse pressure, cool skin). Renal perfusion falls, increasing renin, angiotensin II, aldosterone and ADH. Fluid shifts from interstitium into capillaries over hours. Hemoglobin may stay normal at first because whole blood is lost.'],
  ['Increased parasympathetic tone slowing the heart', 'The heart rate is high.'],
  ['Peripheral vasodilation to improve tissue perfusion', 'Vasoconstriction occurs, giving cool skin.'],
  ['Decreased ADH to promote diuresis', 'ADH increases to retain water.']
 ], a:2,
 k:'Hemorrhage: ↓baroreceptor firing → ↑sympathetic (HR, contractility, vasoconstriction; narrow pulse pressure) + ↑RAAS and ADH; capillary fluid shift; Hb initially normal.'
},
{
 id:'cv89', s:'Cardiovascular', d:'Pathology',
 q:'A 6-year-old boy has a raised purple rash on his buttocks and legs, colicky abdominal pain and swollen painful ankles, 2 weeks after an upper respiratory infection. His stool is positive for blood. Urinalysis shows red cells and red cell casts. Platelets and coagulation tests are normal. Skin biopsy shows small-vessel vasculitis with immune deposits.',
 labs:[['Platelets','310,000/μL'],['PT/aPTT','Normal'],['Creatinine','0.6 mg/dL'],['Serum IgA','High'],['C3','Normal']],
 ask:'Which immune deposits are found in his vessel walls?',
 c:[
  ['No immune deposits (pauci-immune)', 'Pauci-immune vasculitis is ANCA-associated.'],
  ['IgG anti-GBM antibodies', 'These cause Goodpasture syndrome.'],
  ['Anti-platelet IgG', 'Platelets are normal.'],
  ['IgE bound to mast cells', 'This causes urticaria, not vasculitis.'],
  ['IgA-containing immune complexes', 'Correct. IgA vasculitis (Henoch-Schönlein purpura) is the most common childhood vasculitis, often after a respiratory infection. Features: palpable purpura on buttocks and legs (normal platelets), arthritis, abdominal pain (risk of intussusception), and IgA nephropathy–like kidney disease. Deposits of IgA and C3 in small vessels. Usually self-limited.'],
  ['Cryoglobulins with hepatitis C', 'This affects adults with hepatitis C.']
 ], a:4,
 k:'IgA vasculitis (HSP): child after URI; palpable purpura (buttocks/legs, normal platelets), arthritis, abdominal pain (intussusception), IgA nephropathy; IgA immune complex deposits.'
},
{
 id:'cv90', s:'Cardiovascular', d:'Biochemistry',
 q:'A 52-year-old man with low HDL and high triglycerides is started on high-dose immediate-release niacin. Within 30 minutes of each dose he has intense warmth, redness and itching of his face and upper body. His physician suggests taking aspirin 30 minutes before each dose. Over months, his uric acid and glucose also rise.',
 labs:[['HDL before','32 mg/dL'],['HDL after','44 mg/dL'],['Triglycerides before','320 mg/dL'],['Triglycerides after','210 mg/dL'],['Uric acid','8.4 mg/dL'],['Glucose (fasting)','118 mg/dL']],
 ask:'Why does aspirin reduce his flushing?',
 c:[
  ['Aspirin raises HDL to offset the flushing', 'Aspirin does not affect HDL.'],
  ['Aspirin blocks bradykinin breakdown', 'This describes ACE inhibitor effects.'],
  ['Aspirin causes vasoconstriction by blocking nitric oxide', 'Aspirin does not block NO.'],
  ['Niacin triggers release of prostaglandins (PGD2, PGE2) from skin cells, and aspirin blocks their synthesis by inhibiting cyclooxygenase', 'Correct. Niacin (vitamin B3) inhibits lipolysis in fat (via a GPR109A receptor), lowering VLDL and LDL and raising HDL. Flushing is from prostaglandin release in the skin and can be reduced with aspirin or NSAIDs. Other side effects: hyperuricemia (gout), hyperglycemia, hepatotoxicity. It no longer has a major role because it did not reduce events in trials on top of statins.'],
  ['Aspirin blocks histamine release from mast cells', 'Aspirin does not block histamine.'],
  ['Aspirin increases niacin metabolism in the liver', 'This is not the mechanism.']
 ], a:3,
 k:'Niacin: ↓lipolysis, ↓VLDL/LDL, ↑HDL. Adverse: prostaglandin-mediated flushing (prevent with aspirin), hyperuricemia, hyperglycemia, hepatotoxicity.'
},
{
 id:'cv91', s:'Cardiovascular', d:'Anatomy',
 q:'A newborn boy, whose mother had poorly controlled diabetes during pregnancy, becomes deeply cyanotic within hours of birth. Oxygen does not improve his saturation. There is no significant murmur. Chest radiograph shows an "egg on a string" heart shape. Echocardiogram shows the aorta arising from the right ventricle and the pulmonary artery from the left ventricle, with a small atrial septal opening and a patent ductus arteriosus.',
 labs:[['Oxygen saturation','62%'],['Arterial pH','7.24'],['Glucose','38 mg/dL']],
 ask:'Which step would most directly keep him alive until surgery?',
 c:[
  ['Give high-flow oxygen only', 'Oxygen does not fix parallel circulations.'],
  ['Give prostaglandin E1 to keep the ductus arteriosus open and allow mixing between the two separate circulations', 'Correct. In transposition of the great arteries, failure of the aorticopulmonary septum to spiral creates two parallel circulations. Survival requires mixing through a PDA, ASD or VSD. Prostaglandin E1 keeps the ductus open; balloon atrial septostomy enlarges the ASD; arterial switch surgery corrects it. Risk factor: maternal diabetes.'],
  ['Give furosemide for heart failure', 'This does not address the cause of cyanosis.'],
  ['Place him in a knee-to-chest position', 'This helps tetralogy of Fallot spells.'],
  ['Give a beta-blocker to slow the heart', 'This would not improve mixing.'],
  ['Give indomethacin to close the ductus arteriosus', 'Closing the ductus would remove mixing and could be fatal.']
 ], a:1,
 k:'Transposition of great arteries: aorticopulmonary septum fails to spiral → parallel circulations; needs mixing (PDA, ASD, VSD). Keep ductus open with PGE1; balloon septostomy; arterial switch. Maternal diabetes.'
},
{
 id:'cv92', s:'Cardiovascular', d:'Physiology',
 q:'Researchers measure blood flow to the brain and heart in anesthetized animals while mean arterial pressure is changed with drugs. Between pressures of about 60 and 150 mm Hg, flow to both organs stays nearly constant. In a second experiment, raising arterial PCO2 sharply increases cerebral blood flow, while lowering it decreases flow. In a third experiment, increasing heart work (with dobutamine) increases coronary flow, with adenosine and nitric oxide levels rising in the heart.',
 ex:[{t:'line',title:'Cerebral blood flow vs mean arterial pressure',x:{label:'Mean arterial pressure (mm Hg)',min:20,max:180,step:20},y:{label:'Flow (% of normal)',min:0,max:160,step:20},series:[{name:'Cerebral flow',pts:[[20,30],[40,60],[60,95],[80,100],[100,100],[120,100],[150,105],[170,140]]}]}],
 ask:'Which factors mainly regulate blood flow in these two organs?',
 c:[
  ['Both organs are regulated mainly by ADH', 'ADH is not the main regulator.'],
  ['Brain: oxygen only; heart: sympathetic nerves', 'CO2 is the main cerebral regulator.'],
  ['Brain: sympathetic nerves; heart: angiotensin II', 'Neural and hormonal control are minor in these organs.'],
  ['Brain: hypoxic vasoconstriction; heart: hypoxic vasoconstriction', 'Hypoxic vasoconstriction occurs in the lungs.'],
  ['Brain: histamine; heart: bradykinin', 'These are not the main regulators.'],
  ['Brain: PCO2 (and pH), with myogenic autoregulation; heart: local metabolites such as adenosine, nitric oxide and CO2', 'Correct. Autoregulation keeps flow constant over a pressure range. Cerebral flow is mainly regulated by PCO2 (hyperventilation lowers PCO2, causing vasoconstriction that briefly lowers intracranial pressure). Coronary flow follows local metabolites (adenosine, NO, CO2, low O2). Skeletal muscle uses metabolites during exercise; skin uses sympathetic control for temperature; the lungs constrict with hypoxia.']
 ], a:5,
 k:'Autoregulation: brain (PCO2/pH; hyperventilation → vasoconstriction), heart (adenosine, NO, CO2, ↓O2), muscle (metabolites in exercise), skin (sympathetic), lungs (hypoxic vasoconstriction).'
},
{
 id:'cv93', s:'Cardiovascular', d:'Pathology',
 q:'A 34-year-old man who smokes two packs of cigarettes a day has pain in his calves and feet when walking, and now pain in his fingers at rest. Two fingertips have painful ulcers. His hands turn white then blue in the cold. He has had tender, red cord-like areas along superficial veins of his legs that come and go. Angiography shows segmental narrowing of small and medium arteries of the hands and feet with "corkscrew" collaterals. He has no diabetes or high cholesterol.',
 labs:[['Glucose','90 mg/dL'],['LDL','98 mg/dL'],['ANA','Negative'],['Antiphospholipid antibodies','Negative']],
 ask:'What is the most important treatment?',
 c:[
  ['A statin for atherosclerosis', 'Cholesterol is normal and this is not atherosclerosis.'],
  ['Cyclophosphamide', 'This is used for ANCA vasculitis.'],
  ['High-dose corticosteroids', 'This is not an autoimmune vasculitis that responds to steroids.'],
  ['Nicotine replacement while continuing to smoke fewer cigarettes', 'Any tobacco use, including nicotine products, can keep the disease active.'],
  ['Warfarin anticoagulation', 'Anticoagulation does not halt the disease.'],
  ['Complete smoking cessation', 'Correct. Thromboangiitis obliterans (Buerger disease) is a segmental, thrombosing vasculitis of small and medium arteries (and veins, causing migratory superficial thrombophlebitis), seen in young heavy smokers. Features: claudication, rest pain, digital ulcers and gangrene, Raynaud phenomenon. Smoking cessation is the only treatment that stops progression; continued smoking often leads to amputation.']
 ], a:5,
 k:'Buerger disease: young heavy smokers; segmental thrombosing vasculitis of small/medium arteries and veins; claudication, digital ischemia/ulcers, Raynaud, migratory thrombophlebitis. Treatment: quit smoking.'
},
{
 id:'cv94', s:'Cardiovascular', d:'Histology',
 q:'A histology section of the heart from the subendocardial region of the ventricle shows large, pale cells with few myofibrils at the edge of the cells, abundant glycogen, and central nuclei. They connect through many gap junctions. Electrophysiology studies show that impulses move through these cells at about 2–4 m/s, faster than through any other cardiac tissue, while conduction through the atrioventricular node is about 0.05 m/s.',
 ask:'What is the main function of these cells?',
 c:[
  ['Contracting forcefully to eject blood', 'Purkinje cells have few myofibrils.'],
  ['Producing atrial natriuretic peptide', 'Atrial myocytes make ANP.'],
  ['Generating the normal heart rate', 'The SA node is the normal pacemaker.'],
  ['Sensing stretch to control blood pressure', 'Baroreceptors are in the carotid sinus and aortic arch.'],
  ['Delaying conduction to allow ventricular filling', 'The AV node delays conduction.'],
  ['Rapid conduction of the impulse through the ventricles so both ventricles contract together', 'Correct. Purkinje fibers are specialized cardiac muscle cells with few myofibrils, much glycogen and many gap junctions; they conduct fastest (~2–4 m/s). Speed order: Purkinje > atria > ventricles > AV node. The AV node is slowest, allowing time for ventricular filling. Purkinje fibers can also act as a slow backup pacemaker.']
 ], a:5,
 k:'Purkinje fibers: large pale cells, few myofibrils, glycogen-rich, many gap junctions; fastest conduction (Purkinje > atria > ventricles > AV node). AV node slowest for filling.'
},
{
 id:'cv95', s:'Cardiovascular', d:'Pathology',
 q:'A 46-year-old man who stopped his blood pressure medicines months ago has severe headache, blurred vision and confusion. His blood pressure is 238/142 mm Hg. Fundus exam shows flame hemorrhages, cotton-wool spots and swelling of the optic disc. Urinalysis shows blood and protein. A peripheral smear shows schistocytes. A kidney biopsy shows small arteries with concentric, layered thickening of the wall like an onion skin, and fibrinoid necrosis.',
 labs:[['Creatinine','3.4 mg/dL (was 1.2)'],['Platelets','92,000/μL'],['LDH','520 U/L'],['Troponin','Mildly high']],
 ask:'Which vascular change is shown on biopsy, and what is the goal of initial treatment?',
 c:[
  ['Monckeberg medial calcific sclerosis; no treatment', 'This does not narrow the lumen.'],
  ['Hyaline arteriolosclerosis; lower pressure to normal immediately', 'Hyaline change is from chronic mild hypertension, and rapid lowering is harmful.'],
  ['Hyperplastic arteriolosclerosis; lower blood pressure gradually with IV drugs, by no more than about 25% in the first hour', 'Correct. Hypertensive emergency: severe hypertension with acute organ damage (brain, eyes, kidneys, heart). Small arteries show hyperplastic (onion-skin) arteriolosclerosis from smooth muscle proliferation, with fibrinoid necrosis (malignant nephrosclerosis). Microangiopathic hemolysis can occur. Use IV agents (nicardipine, labetalol, clevidipine, nitroprusside) and avoid lowering pressure too fast, which risks ischemia.'],
  ['Fibromuscular dysplasia; angioplasty', 'FMD gives a string-of-beads pattern in renal arteries.'],
  ['Atherosclerosis; start a statin', 'Atherosclerosis affects large and medium arteries.'],
  ['Hyperplastic arteriolosclerosis; oral medicines over several weeks', 'Organ damage requires prompt IV therapy.']
 ], a:2,
 k:'Hypertensive emergency: severe HTN + organ damage; hyperplastic (onion-skin) arteriolosclerosis + fibrinoid necrosis; IV nicardipine/labetalol; lower MAP ≤25% in first hour.'
},
{
 id:'en64', s:'Endocrine', d:'Anatomy',
 q:'A 50-year-old woman has a total thyroidectomy for a large multinodular goiter. The next day her voice is hoarse and breathy, and she coughs when drinking liquids. Laryngoscopy shows that her left vocal cord does not move and rests near the midline. Her calcium is normal. Voice pitch is not affected on the right.',
 ask:'Which nerve was most likely injured, and what is its relationship to nearby structures?',
 c:[
  ['The glossopharyngeal nerve', 'This carries sensation from the pharynx and posterior tongue.'],
  ['The hypoglossal nerve', 'This controls tongue movement.'],
  ['The external branch of the superior laryngeal nerve, near the superior thyroid artery', 'This affects cricothyroid and high-pitched voice, not vocal cord paralysis.'],
  ['The left recurrent laryngeal nerve, which runs in the tracheoesophageal groove close to the inferior thyroid artery', 'Correct. The recurrent laryngeal nerve supplies all intrinsic laryngeal muscles except cricothyroid. It runs near the inferior thyroid artery and is at risk during thyroidectomy (hoarseness, aspiration; bilateral injury can cause airway obstruction). On the left it loops under the aortic arch, on the right under the subclavian artery. The external branch of the superior laryngeal nerve, near the superior thyroid artery, supplies cricothyroid (voice pitch).'],
  ['The phrenic nerve', 'This controls the diaphragm.'],
  ['The internal branch of the superior laryngeal nerve', 'This carries sensation above the vocal cords.']
 ], a:3,
 k:'Recurrent laryngeal nerve: all intrinsic laryngeal muscles except cricothyroid; near inferior thyroid artery; injury → hoarseness. Left loops under aortic arch. External superior laryngeal (near superior thyroid artery) → cricothyroid (pitch).'
},
{
 id:'en65', s:'Endocrine', d:'Pathology',
 q:'A 2-year-old boy has a firm, irregular abdominal mass that crosses the midline, fever, weight loss and bruising around both eyes. His parents also noticed jerky eye movements and muscle jerks. Blood pressure is mildly high. CT shows a calcified mass in the left adrenal gland. Biopsy shows small round blue cells forming rosettes around fibrillary material.',
 labs:[['Urine homovanillic acid','High'],['Urine vanillylmandelic acid','High'],['N-myc (MYCN) amplification','Present'],['Bone marrow','Tumor cells present']],
 ask:'Which statement best describes this tumor?',
 c:[
  ['Adrenocortical carcinoma with Cushing syndrome', 'This arises from the cortex and causes hormone excess syndromes.'],
  ['Burkitt lymphoma of the abdomen', 'Burkitt is a B-cell lymphoma with a starry-sky pattern.'],
  ['Neuroblastoma from neural crest cells of the adrenal medulla; MYCN amplification predicts a poor prognosis', 'Correct. Neuroblastoma is the most common extracranial solid tumor of childhood, arising from neural crest along the sympathetic chain and adrenal medulla. Features: abdominal mass crossing midline, periorbital bruising ("raccoon eyes" from orbital metastases), opsoclonus-myoclonus, high HVA and VMA. Homer-Wright rosettes; S-100, bombesin positive. MYCN amplification = worse outcome.'],
  ['Hepatoblastoma with high AFP', 'Hepatoblastoma arises in the liver.'],
  ['Pheochromocytoma in a child with MEN2', 'Pheochromocytoma causes episodic hypertension in older patients and lacks these features.'],
  ['Wilms tumor of the kidney with WT1 mutation', 'Wilms tumor usually does not cross the midline and does not raise catecholamine metabolites.']
 ], a:2,
 k:'Neuroblastoma: neural crest (adrenal medulla), most common extracranial childhood solid tumor; mass crossing midline, raccoon eyes, opsoclonus-myoclonus; ↑HVA/VMA; Homer-Wright rosettes; MYCN amplification = poor prognosis.'
},
{
 id:'en66', s:'Endocrine', d:'Physiology',
 q:'A 60-year-old man on hemodialysis for kidney failure has bone pain and itching. Radiographs show thinning of bone at the edges of the finger bones (subperiosteal resorption) and a "rugger jersey" pattern of the spine. His laboratory values are shown.',
 labs:[['Calcium','8.2 mg/dL'],['Phosphate','7.1 mg/dL'],['PTH','860 pg/mL'],['Alkaline phosphatase','260 U/L'],['1,25-dihydroxyvitamin D','Low'],['FGF23','Very high']],
 ask:'Which sequence best explains his high PTH?',
 c:[
  ['Excess vitamin D from supplements', 'Calcitriol is low.'],
  ['Failing kidneys retain phosphate and make less calcitriol, so calcium falls and phosphate rises, both stimulating PTH secretion and parathyroid growth', 'Correct. Secondary hyperparathyroidism in CKD: ↓phosphate excretion (phosphate binds calcium and stimulates PTH), ↓1-alpha-hydroxylase (less calcitriol, less gut calcium and less suppression of PTH), and ↑FGF23. The result is renal osteodystrophy (osteitis fibrosa cystica, rugger jersey spine). Treat with phosphate binders, calcitriol or analogs, and cinacalcet. Tertiary hyperparathyroidism has autonomous PTH with high calcium.'],
  ['Increased renal calcium loss from loop diuretics', 'This is not the main mechanism in dialysis patients.'],
  ['Hypomagnesemia stimulating PTH', 'Low magnesium suppresses PTH release.'],
  ['A parathyroid adenoma secreting PTH independently', 'Calcium would be high in primary disease.'],
  ['PTH-related peptide from a tumor', 'PTH itself is high, and calcium is low.']
 ], a:1,
 k:'Secondary hyperparathyroidism (CKD): ↑phosphate, ↓calcitriol, ↓calcium, ↑FGF23 → ↑PTH → renal osteodystrophy. Treat phosphate binders, calcitriol, cinacalcet. Tertiary: autonomous PTH with ↑Ca.'
},
{
 id:'en67', s:'Endocrine', d:'Pathology',
 q:'A 38-year-old man has recurrent peptic ulcers in the duodenum and jejunum despite therapy, along with chronic diarrhea. He has had kidney stones and his calcium is high. He also has headaches and decreased libido. MRI shows a pituitary mass. His father had a similar history. Genetic testing shows a mutation in a tumor suppressor gene on chromosome 11.',
 labs:[['Calcium','11.6 mg/dL'],['PTH','98 pg/mL (high)'],['Fasting gastrin','1,200 pg/mL (high)'],['Gastric pH','1.5'],['Prolactin','140 ng/mL (high)']],
 ask:'Which syndrome is most likely?',
 c:[
  ['MEN2A (RET)', 'MEN2A causes medullary thyroid cancer, pheochromocytoma and parathyroid hyperplasia.'],
  ['MEN2B (RET)', 'MEN2B causes medullary thyroid cancer, pheochromocytoma, mucosal neuromas and a marfanoid habitus.'],
  ['Von Hippel-Lindau disease', 'VHL causes hemangioblastomas, renal cell carcinoma and pheochromocytoma.'],
  ['Multiple endocrine neoplasia type 1 (menin)', 'Correct. MEN1 (autosomal dominant, MEN1 gene encoding menin on chromosome 11): parathyroid hyperplasia (hypercalcemia), pancreatic and duodenal neuroendocrine tumors (gastrinoma causing Zollinger-Ellison, insulinoma, VIPoma) and pituitary adenomas (often prolactinoma). The "3 Ps": parathyroid, pituitary, pancreas.'],
  ['Carney complex', 'Carney complex causes myxomas, spotty pigmentation and adrenal disease.'],
  ['Neurofibromatosis type 1', 'NF1 causes café-au-lait spots and neurofibromas.']
 ], a:3,
 k:'MEN1 (menin, chr 11): parathyroid, pituitary (prolactinoma), pancreas (gastrinoma/ZES, insulinoma). MEN2A/2B (RET): medullary thyroid cancer, pheochromocytoma; 2A parathyroid, 2B mucosal neuromas/marfanoid.'
},
{
 id:'en68', s:'Endocrine', d:'Pharmacology',
 q:'A 64-year-old woman has taken oral prednisone daily for 18 months for a lung disease. She has gained weight around her abdomen and face, bruises easily, and has new purple stretch marks. She recently had a vertebral compression fracture. Her glucose has risen and she is developing cataracts. She also notes muscle weakness when climbing stairs.',
 labs:[['Glucose (fasting)','164 mg/dL'],['Potassium','3.6 mEq/L'],['White cells','13,800/μL (neutrophilia)'],['Eosinophils','0%'],['DEXA T-score','−2.8']],
 ask:'Which mechanism best explains her bone loss?',
 c:[
  ['Glucocorticoids cause hyperthyroidism', 'They do not cause hyperthyroidism.'],
  ['Glucocorticoids cause vitamin D toxicity', 'They reduce calcium absorption.'],
  ['Glucocorticoids block osteoclast activity', 'They mainly suppress osteoblasts.'],
  ['Glucocorticoids increase estrogen, which activates osteoclasts', 'Estrogen protects bone; glucocorticoids do not raise it.'],
  ['Glucocorticoids raise PTH directly to very high levels', 'This is not the main mechanism.'],
  ['Glucocorticoids inhibit osteoblast activity and promote osteoblast apoptosis, reduce gut calcium absorption and increase urine calcium loss', 'Correct. Long-term glucocorticoids cause osteoporosis (mainly by suppressing osteoblasts and bone formation), Cushingoid features, hyperglycemia (gluconeogenesis, insulin resistance), proximal myopathy, cataracts, peptic ulcer risk, infection, avascular necrosis of the femoral head, psychosis and HPA axis suppression. Neutrophilia (demargination) with low eosinophils and lymphocytes. Prevent bone loss with bisphosphonates, calcium and vitamin D.']
 ], a:5,
 k:'Glucocorticoid adverse effects: osteoporosis (↓osteoblasts), Cushingoid features, hyperglycemia, proximal myopathy, cataracts, infections, AVN, psychosis, HPA suppression; neutrophilia with ↓eosinophils/lymphocytes.'
},
{
 id:'en69', s:'Endocrine', d:'Physiology',
 q:'Two patients have adrenal insufficiency. Patient 1, a 40-year-old woman, has fatigue, weight loss, salt craving, dizziness on standing and darkened skin in her palm creases and gums. Patient 2, a 45-year-old man who had pituitary surgery, has fatigue and dizziness but pale skin and no salt craving. Their laboratory values are shown.',
 ex:[{t:'table',title:'Laboratory comparison',head:['Test','Patient 1','Patient 2'],rows:[['Cortisol (morning)','Low','Low'],['ACTH','Very high','Low'],['Sodium (mEq/L)','128','134'],['Potassium (mEq/L)','6.1','4.2'],['Renin','High','Normal'],['Aldosterone','Low','Normal']]}],
 ask:'Why does patient 1 have darker skin and high potassium, while patient 2 does not?',
 c:[
  ['Both have the same disease with different severity', 'ACTH levels show different sites of failure.'],
  ['Patient 1 makes excess melanin because of high cortisol', 'Cortisol is low.'],
  ['Patient 1 has excess aldosterone', 'Aldosterone is low in patient 1.'],
  ['Patient 1 has primary adrenal failure, so ACTH and its precursor POMC (which yields MSH) rise, and the glomerulosa is destroyed; patient 2 has low ACTH with an intact renin-angiotensin-aldosterone system', 'Correct. Primary adrenal insufficiency (Addison disease, often autoimmune) destroys all zones: low cortisol and aldosterone, high ACTH. POMC cleavage yields MSH, causing hyperpigmentation. Low aldosterone causes hyperkalemia, hyponatremia, salt craving and hypotension. Secondary (pituitary) insufficiency has low ACTH, no hyperpigmentation, and preserved aldosterone (normal potassium).'],
  ['Patient 2 has primary adrenal failure', 'Patient 2 has low ACTH, which means a pituitary cause.'],
  ['Patient 2 has high potassium hidden by dehydration', 'His potassium is normal because aldosterone is intact.']
 ], a:3,
 k:'Primary adrenal insufficiency: ↓cortisol + ↓aldosterone, ↑ACTH → hyperpigmentation, hyperkalemia, salt craving. Secondary: ↓ACTH, no hyperpigmentation, normal K+ (RAAS intact).'
},
{
 id:'en70', s:'Endocrine', d:'Genetics',
 q:'A 12-year-old girl has had severe hearing loss in both ears since birth and has worn hearing aids since infancy. She now has an enlarged, nodular thyroid gland and is clinically euthyroid. CT of the inner ear shows enlarged vestibular aqueducts. A perchlorate discharge test shows abnormal release of iodide from the thyroid. Her parents have normal hearing and are first cousins.',
 labs:[['TSH','4.8 mU/L'],['Free T4','1.0 ng/dL'],['Anti-TPO','Negative'],['Genetic test','Biallelic SLC26A4 mutations']],
 ask:'Which defect best explains her thyroid findings?',
 c:[
  ['TSH receptor–stimulating antibodies', 'These cause Graves disease with hyperthyroidism.'],
  ['Iodine deficiency from diet', 'This would not cause congenital hearing loss with enlarged aqueducts.'],
  ['Defective pendrin, the chloride-iodide transporter that moves iodide from the follicular cell into the colloid', 'Correct. Pendred syndrome (autosomal recessive, SLC26A4) impairs pendrin, which transports iodide across the apical membrane into the follicle lumen for organification. It causes congenital sensorineural hearing loss (enlarged vestibular aqueducts) and goiter, usually with normal or mildly low thyroid function. A positive perchlorate discharge test shows an organification defect.'],
  ['Antibodies against thyroid peroxidase', 'Anti-TPO is negative.'],
  ['Deficiency of deiodinase', 'This affects T4 to T3 conversion, not organification.'],
  ['Defective sodium-iodide symporter on the basolateral membrane', 'This blocks iodide uptake and causes hypothyroidism without hearing loss.']
 ], a:2,
 k:'Pendred syndrome: SLC26A4 (pendrin) AR; congenital sensorineural hearing loss (enlarged vestibular aqueduct) + goiter; organification defect (positive perchlorate discharge); usually euthyroid.'
},
{
 id:'en71', s:'Endocrine', d:'Pathology',
 q:'A 19-year-old man is tall and thin with long arms and fingers. He has small bumps on his lips and tongue and thickened eyelids. He had constipation and bowel dilation in infancy. He now has a thyroid nodule and episodes of headache, sweating and pounding heartbeat. His lens positions and aorta are normal.',
 labs:[['Calcitonin','880 pg/mL (high)'],['CEA','High'],['Plasma metanephrines','High'],['Calcium','9.4 mg/dL'],['Genetic test','RET M918T mutation']],
 ask:'Which syndrome is most likely, and why is surgery planned in a specific order?',
 c:[
  ['MEN1; parathyroidectomy is done first', 'MEN1 involves parathyroid, pituitary and pancreas.'],
  ['MEN2A; thyroidectomy is done first', 'MEN2A has parathyroid hyperplasia and no mucosal neuromas; pheochromocytoma comes first in either.'],
  ['Neurofibromatosis type 1; neurofibroma removal first', 'NF1 has café-au-lait spots and neurofibromas.'],
  ['Von Hippel-Lindau disease; nephrectomy first', 'VHL causes hemangioblastomas and renal cell carcinoma.'],
  ['MEN2B; the pheochromocytoma must be treated before thyroidectomy to avoid a hypertensive crisis', 'Correct. MEN2B (RET gain of function): medullary thyroid carcinoma (parafollicular C cells; calcitonin, amyloid stroma), pheochromocytoma, mucosal neuromas (lips, tongue), intestinal ganglioneuromatosis, and marfanoid habitus without lens or aortic changes. Unlike MEN2A, no parathyroid hyperplasia. Prophylactic thyroidectomy is recommended in RET carriers; pheochromocytoma is removed first after alpha-blockade.'],
  ['Marfan syndrome; aortic repair is done first', 'His lens and aorta are normal, and RET is mutated.']
 ], a:4,
 k:'MEN2B (RET): medullary thyroid cancer, pheochromocytoma, mucosal neuromas, marfanoid habitus; no hyperparathyroidism. Treat pheochromocytoma (alpha-blockade, removal) before thyroid surgery.'
},
{
 id:'en72', s:'Endocrine', d:'Histology',
 q:'Two thyroid biopsies are compared. Biopsy A, from a patient with untreated Graves disease, shows tall columnar follicular cells, small follicles with little colloid, and scalloped colloid edges from many vacuoles. Biopsy B, from a patient taking high doses of thyroid hormone for thyroid cancer suppression, shows flat cuboidal cells around large follicles filled with abundant colloid. Clusters of pale cells lie between follicles in both.',
 ask:'Which statement best explains the difference between the biopsies?',
 c:[
  ['Follicular cells come from neural crest', 'Follicular cells come from endoderm.'],
  ['TSH receptor stimulation increases follicular cell height and colloid uptake, while TSH suppression leaves cells flat and colloid stored', 'Correct. Thyroid follicles are lined by follicular cells around colloid (thyroglobulin). Stimulation (TSH or TSI in Graves) makes cells tall and columnar, with scalloping as colloid is taken up by endocytosis for hormone release. Low TSH (suppressive therapy) causes flat cells and abundant colloid. Pale parafollicular C cells (neural crest origin) make calcitonin and are not TSH-dependent.'],
  ['Colloid contains free T4 that is secreted directly', 'Colloid stores thyroglobulin, which is taken up and cleaved.'],
  ['The pale cells between follicles make T4 in response to TSH', 'Parafollicular cells make calcitonin.'],
  ['Biopsy A shows hypothyroidism and biopsy B hyperthyroidism', 'Biopsy A shows an active gland.'],
  ['Biopsy B shows an active gland because of large follicles', 'Large colloid-filled follicles with flat cells are inactive.']
 ], a:1,
 k:'Thyroid histology: active (↑TSH/TSI) = tall columnar cells, scalloped scant colloid; inactive (↓TSH) = flat cells, abundant colloid. Parafollicular C cells (neural crest) = calcitonin.'
},
{
 id:'et69', s:'Ethics & communication', d:'Ethics',
 q:'A third-year medical student tells her clerkship director that a senior resident on her team has made repeated comments about her appearance, touched her back when no one was watching, and hinted that her evaluation depends on "being nice to him." She is afraid of retaliation and asks that her name not be used.',
 ask:'What is the most appropriate response by the clerkship director?',
 c:[
  ['Thank her, take the report seriously, explain the institution\'s confidential reporting and anti-retaliation protections, and involve the appropriate office (for example, Title IX) while supporting her', 'Correct. Sexual harassment includes unwanted advances, comments and touching, and quid pro quo threats (evaluation tied to compliance). Supervisors must respond, follow institutional policy, protect the reporter from retaliation, and connect her with support. Promises of complete secrecy may not be possible, but confidentiality should be protected as far as policy allows, and she should be removed from his supervision if needed.'],
  ['Ask her what she did to encourage the behavior', 'This blames the victim.'],
  ['Suggest she switch to another specialty', 'This places the burden on the victim.'],
  ['Confront the resident publicly at the next team meeting', 'Public confrontation is inappropriate and may expose her.'],
  ['Tell her it is part of the culture and she should ignore it', 'This dismisses harassment.'],
  ['Promise her that nothing will be done unless she agrees', 'Supervisors may be required to report, and she should be told this honestly.']
 ], a:0,
 k:'Sexual harassment report: take seriously, follow policy (Title IX/HR), protect from retaliation, support the reporter, be honest about confidentiality limits, and change supervision if needed.'
},
{
 id:'et70', s:'Ethics & communication', d:'Ethics',
 q:'An oncologist is the lead investigator on a trial of a new drug. The drug company paying for the trial also pays her as a consultant and gave her stock options. She is preparing to present the results at a conference and to recommend the drug to her patients. The data show modest benefit.',
 ask:'What is the most appropriate action regarding her financial relationship?',
 c:[
  ['Keep the relationship private because it does not affect the science', 'Undisclosed conflicts damage trust and can bias work.'],
  ['Disclose only if asked directly', 'Disclosure should be proactive.'],
  ['Have the company present the data instead', 'This does not address her conflict.'],
  ['Disclose the relationship to her institution, journals, conference audiences and research participants, and follow conflict-of-interest management rules', 'Correct. Financial conflicts of interest can bias research and clinical decisions. They must be disclosed (institution, IRB, publications, presentations, patients when relevant) and managed (independent data analysis, limits on involvement, or divestment). Results should be reported accurately regardless of sponsor.'],
  ['Sell the stock after the presentation without telling anyone', 'This does not address the conflict during the work.'],
  ['Report only the positive results to satisfy the sponsor', 'Selective reporting is research misconduct.']
 ], a:3,
 k:'Conflicts of interest: disclose (institution, IRB, journals, audiences, patients) and manage (independent analysis, recusal, divestment); report results fully.'
},
{
 id:'et71', s:'Ethics & communication', d:'Ethics',
 q:'Researchers propose a study testing a new antipsychotic in prisoners with schizophrenia. Participants would receive extra privileges and a small payment. Another arm of the study would enroll children with autism. The study poses more than minimal risk without the prospect of direct benefit for the children\'s arm.',
 ask:'Which statement best describes the ethical protections needed?',
 c:[
  ['Prisoners can consent freely, so no extra protections are needed', 'Their circumstances make coercion a concern.'],
  ['Children can enroll with only their own consent', 'Children give assent; parents give permission.'],
  ['Payment removes concerns about coercion', 'Payment and privileges can be undue inducement.'],
  ['Any risk is acceptable if the research is important', 'Risks must be justified and limited.'],
  ['Prisoners and children are vulnerable groups; the institutional review board must apply extra safeguards, avoid undue inducement, and obtain parental permission plus the child\'s assent', 'Correct. Federal rules require extra protections for vulnerable populations: prisoners (risk of coercion, undue inducement, limited choice), children (parental permission and child assent; strict limits on risk without direct benefit), pregnant women and fetuses, and adults lacking capacity. Research with more than minimal risk and no direct benefit to children faces very tight limits. The IRB reviews risks, benefits and consent.'],
  ['IRB review is optional for prison studies', 'IRB review is required.']
 ], a:4,
 k:'Vulnerable research populations (prisoners, children, pregnant women/fetuses, adults lacking capacity): IRB safeguards, avoid coercion/undue inducement; children need parental permission + assent; strict limits on risk without benefit.'
},
{
 id:'et72', s:'Ethics & communication', d:'Behavioral science',
 q:'A 58-year-old man had a biopsy last week that shows pancreatic cancer that has spread to the liver. He arrives for his results with his wife. The physician has a quiet room set aside and has silenced his pager. The patient says, "I\'ve been worried all week. Just tell me what\'s going on."',
 ask:'What is the most appropriate next step by the physician?',
 c:[
  ['Ask what he already understands about the tests, then give a warning shot that the news is not good before sharing the diagnosis in plain language', 'Correct. SPIKES protocol: Setting (private, uninterrupted), Perception (ask what the patient understands), Invitation (how much he wants to know), Knowledge (warning shot, plain language, small chunks), Emotions (respond with empathy, allow silence), Strategy and Summary (next steps). "Ask-tell-ask" checks understanding.'],
  ['Tell his wife privately first and let her tell him', 'He asked for his own results and has the right to them.'],
  ['Reassure him that everything will be fine', 'False reassurance is dishonest.'],
  ['Begin with the 5-year survival statistics', 'Starting with numbers before checking understanding overwhelms patients.'],
  ['Hand him the pathology report and leave him to read it', 'Results should be discussed, not handed over.'],
  ['Use technical terms like "metastatic adenocarcinoma" to be precise', 'Plain language is best.']
 ], a:0,
 k:'Breaking bad news (SPIKES): Setting, Perception, Invitation, Knowledge (warning shot, plain words), Emotions (empathy, silence), Strategy/Summary. Ask-tell-ask.'
},
{
 id:'et73', s:'Ethics & communication', d:'Ethics',
 q:'A research team plans a randomized trial of a new drug for major depression. They propose giving one group a placebo for 12 weeks. An effective antidepressant already exists. Some participants have had suicide attempts. A team member argues that a placebo arm is needed because placebo responses are high in depression trials.',
 ask:'Which statement best reflects ethical standards for placebo use in this trial?',
 c:[
  ['The study can proceed without IRB review', 'IRB review is required.'],
  ['A placebo arm is unethical whenever any treatment exists', 'Placebo may be acceptable with safeguards when harm risk is low.'],
  ['A placebo arm is acceptable for all participants because they consented', 'Consent does not justify serious risk.'],
  ['Placebo arms remove the need for monitoring', 'Monitoring is essential.'],
  ['A placebo arm is acceptable only if withholding proven treatment does not expose participants to serious or irreversible harm, with close monitoring and rescue criteria; high-risk patients should be excluded or receive active treatment', 'Correct. When proven effective treatment exists, placebo controls are acceptable only when there are compelling scientific reasons and participants will not face serious or irreversible harm (Declaration of Helsinki). Safeguards: excluding high-risk patients (such as recent suicide attempts), close monitoring, rescue therapy, and an independent data safety monitoring board. Otherwise, compare with active treatment.'],
  ['Participants do not need to know a placebo arm exists', 'Informed consent requires disclosure of the placebo arm.']
 ], a:4,
 k:'Placebo controls when effective treatment exists: only if no serious/irreversible harm, compelling scientific reason, exclusions of high-risk patients, monitoring, rescue therapy, DSMB; full disclosure in consent.'
},
{
 id:'et74', s:'Ethics & communication', d:'Ethics',
 q:'A physician is recruiting participants for a trial of a new diabetes drug. She plans to ask her own patients during their clinic visits. One patient, who depends on her for ongoing care and receives free medicine samples from the clinic, says he is worried she might be upset if he says no.',
 ask:'What is the most appropriate way to handle recruitment?',
 c:[
  ['Have a neutral research coordinator approach patients, and make clear that declining will not affect their care', 'Correct. When a treating physician recruits her own patients, the power imbalance may make patients feel pressured (undue influence). Safeguards: recruitment by a third party, clear statements that participation is voluntary and refusal will not affect care, and time to decide. Consent must be free of coercion.'],
  ['Offer him a large cash payment to join', 'Large payments can be undue inducement.'],
  ['Tell him that continuing free samples depends on joining', 'This is coercion.'],
  ['Exclude all of her patients from the study', 'This is not necessary with proper safeguards.'],
  ['Enroll him without explaining the study fully to save time', 'Consent must be informed.'],
  ['Reassure him that she would not be upset and enroll him today', 'This does not remove pressure.']
 ], a:0,
 k:'Research recruitment: avoid coercion/undue influence (treating physician power imbalance, large payments, linking care); use neutral recruiters; voluntary participation without effect on care.'
},
{
 id:'et75', s:'Ethics & communication', d:'Ethics',
 q:'A 42-year-old woman tests positive for a pathogenic BRCA1 mutation after being diagnosed with breast cancer. She has two sisters and a daughter. She tells her physician she does not want her family to know because she is estranged from them and does not want them to learn about her cancer.',
 ask:'What is the most appropriate action by the physician?',
 c:[
  ['Explain the benefits to her relatives of knowing, encourage her to share the information (offering help such as a family letter), and respect her confidentiality', 'Correct. Genetic results belong to the patient and are confidential. Physicians should strongly encourage patients to tell at-risk relatives and offer tools (letters, genetic counseling). Disclosing without consent is generally not allowed; in rare cases, where serious, preventable harm is likely and the patient refuses, ethics consultation may consider limited disclosure, but this is an exception, not the first step.'],
  ['Tell her that genetic results are not private', 'They are private health information.'],
  ['Tell her family that she has cancer but not about the mutation', 'This still breaches confidentiality.'],
  ['Contact her sisters and daughter directly without her consent', 'Disclosure without consent breaches confidentiality as a first step.'],
  ['Record nothing about the result in her chart', 'Results must be documented.'],
  ['Refuse to continue her care unless she tells her family', 'This is coercive and abandons the patient.']
 ], a:0,
 k:'Genetic results: confidential; encourage patient to inform at-risk relatives (family letter, genetic counseling); disclosure without consent only in rare serious-harm situations after ethics review.'
},
{
 id:'et76', s:'Ethics & communication', d:'Behavioral science',
 q:'A 61-year-old woman has just been told that her breast cancer has come back and spread to her bones. She looks down and is quiet, with tears in her eyes. The physician feels uncomfortable with the silence and is tempted to start explaining treatment options right away.',
 ask:'What is the most appropriate response by the physician?',
 c:[
  ['Change the subject to something more cheerful', 'This avoids her concerns.'],
  ['Allow a pause, offer a tissue, and acknowledge her emotion before moving to treatment details', 'Correct. Silence gives patients time to absorb bad news and express emotion. Physicians should resist filling it, acknowledge feelings (for example, "This is a lot to take in"), and respond with empathy (NURSE: Name, Understand, Respect, Support, Explore). Detailed information is poorly retained during strong emotion.'],
  ['Tell her not to cry because the treatment is very effective', 'This dismisses her emotion and may be false reassurance.'],
  ['Ask her family to calm her down', 'The physician should respond directly with empathy.'],
  ['Leave the room to give her privacy and return next week', 'Leaving abandons her at a hard moment.'],
  ['Begin explaining chemotherapy schedules right away', 'Information is poorly absorbed during strong emotion.']
 ], a:1,
 k:'Using silence: allow pauses after bad news, acknowledge emotion (NURSE statements), delay detailed information until the patient is ready.'
},
{
 id:'et77', s:'Ethics & communication', d:'Ethics',
 q:'A 50-year-old man has a CT scan of the abdomen for suspected kidney stones. The scan confirms a small stone but also shows a 1.8-cm nodule in the lower lobe of the right lung, partly visible at the top of the image. The radiologist reports it. The patient\'s pain has resolved and he is eager to go home.',
 ask:'What is the most appropriate action by the physician?',
 c:[
  ['Do not mention it because it was not the reason for the scan', 'Significant incidental findings must be disclosed.'],
  ['Mention it only in the discharge summary without telling him', 'He must be told directly.'],
  ['Wait until his next routine physical in a year', 'This delays evaluation of a possibly malignant nodule.'],
  ['Order a lung biopsy immediately without discussing it', 'Testing requires discussion and consent.'],
  ['Tell only his primary care physician', 'The patient must also be told.'],
  ['Tell him about the lung nodule, explain why it needs follow-up, and arrange the next steps before discharge', 'Correct. Incidental findings with possible clinical significance must be disclosed to the patient, with an explanation and a follow-up plan, and documented. Failing to communicate them is a common cause of harm and liability. The patient can then make informed decisions.']
 ], a:5,
 k:'Incidental findings: disclose to the patient, explain significance, arrange and document follow-up; communicate with primary care.'
},
{
 id:'gi76', s:'Gastrointestinal', d:'Physiology',
 q:'A 74-year-old man has trouble starting a swallow, coughing during meals and food sticking in his throat. He sometimes regurgitates undigested food hours after eating and has bad breath. A barium swallow shows an outpouching of the posterior pharyngeal wall just above the upper esophageal sphincter. Manometry shows the cricopharyngeus muscle does not relax fully during swallowing.',
 ask:'Which statement best explains this outpouching?',
 c:[
  ['A true diverticulum of all layers in the mid-esophagus from traction', 'Traction diverticula are mid-esophageal, often from mediastinal inflammation.'],
  ['A mucosal web in the upper esophagus with iron deficiency', 'This is Plummer-Vinson syndrome.'],
  ['High pressure from incomplete relaxation of the upper esophageal sphincter pushes mucosa through a weak area between parts of the inferior pharyngeal constrictor (Killian triangle)', 'Correct. Zenker diverticulum is a false (pulsion) diverticulum through Killian triangle, above the cricopharyngeus. It causes dysphagia, regurgitation of old food, halitosis, aspiration and a neck mass. The upper esophageal sphincter (cricopharyngeus) is skeletal muscle that relaxes during swallowing via the swallowing center (CN IX, X). Treatment is surgical or endoscopic myotomy.'],
  ['Herniation of the stomach through the diaphragm', 'This is a hiatal hernia.'],
  ['Failure of the lower esophageal sphincter to relax', 'This is achalasia.'],
  ['A congenital duplication cyst', 'Duplication cysts are present from birth.']
 ], a:2,
 k:'Zenker diverticulum: false pulsion diverticulum through Killian triangle (above cricopharyngeus/UES); dysphagia, regurgitation, halitosis, aspiration; older adults.'
},
{
 id:'gi77', s:'Gastrointestinal', d:'Pathology',
 q:'A 58-year-old woman who had an appendectomy and a hysterectomy years ago has crampy abdominal pain, vomiting and abdominal swelling for 1 day. She has not passed gas or stool for 12 hours. Her abdomen is distended with high-pitched, tinkling bowel sounds. Radiographs show dilated small bowel loops with air-fluid levels in a step-ladder pattern and little gas in the colon.',
 labs:[['White cells','11,200/μL'],['Lactate','1.4 mmol/L'],['Potassium','3.2 mEq/L'],['Bicarbonate','30 mEq/L'],['BUN','30 mg/dL'],['Creatinine','1.2 mg/dL']],
 ask:'Which is the most common cause of her condition?',
 c:[
  ['Sigmoid volvulus', 'This causes large bowel obstruction with a coffee-bean sign.'],
  ['Gallstone ileus', 'This is a rare cause, usually in older women with air in the biliary tree.'],
  ['Fibrous adhesions from previous abdominal surgery', 'Correct. Adhesions (fibrous bands from prior surgery) are the most common cause of small bowel obstruction in adults, followed by hernias and tumors. Findings: colicky pain, vomiting, distension, no flatus, high-pitched bowel sounds, dilated loops with air-fluid levels. Vomiting causes hypokalemic metabolic alkalosis. Signs of strangulation (fever, constant pain, high lactate) need urgent surgery; otherwise bowel rest and decompression.'],
  ['Intussusception', 'This is the most common cause in young children.'],
  ['Colon cancer', 'Colon cancer is a common cause of large bowel obstruction.'],
  ['Crohn disease stricture', 'Crohn disease is a less common cause.']
 ], a:2,
 k:'Small bowel obstruction: adhesions (most common in adults), hernias, tumors; colicky pain, vomiting, distension, air-fluid levels; hypokalemic metabolic alkalosis; strangulation = surgery.'
},
{
 id:'gi78', s:'Gastrointestinal', d:'Pharmacology',
 q:'A 70-year-old man in the intensive care unit on a ventilator needs a drug to prevent stress ulcers. His physician prefers to avoid raising gastric pH because of concerns about hospital pneumonia. The chosen drug forms a sticky gel in an acidic environment that binds to ulcer bases and protects them from acid and pepsin. The patient also takes ciprofloxacin and levothyroxine.',
 ask:'Which drug was chosen, and what important interaction should be considered?',
 c:[
  ['Omeprazole; it inhibits CYP2C19', 'Omeprazole raises gastric pH.'],
  ['Misoprostol; it causes diarrhea', 'Misoprostol is a prostaglandin analog, not a gel-forming agent.'],
  ['Famotidine; it causes confusion', 'Famotidine raises gastric pH.'],
  ['Bismuth; it turns stool black', 'Bismuth coats ulcers but does not form a sticky gel in acid in this way.'],
  ['Aluminum hydroxide; it causes diarrhea', 'Aluminum antacids cause constipation and neutralize acid.'],
  ['Sucralfate; it binds other drugs such as fluoroquinolones and levothyroxine in the gut, so doses should be separated', 'Correct. Sucralfate is an aluminum-containing sucrose sulfate that polymerizes in acid to coat ulcers. It needs an acidic environment, so it should not be given with antacids, PPIs or H2 blockers. It can bind other drugs (fluoroquinolones, levothyroxine, warfarin, digoxin), reducing their absorption, and can cause constipation and aluminum buildup in kidney failure.']
 ], a:5,
 k:'Sucralfate: forms gel in acid, coats ulcer base; needs acid (avoid with PPIs/H2 blockers/antacids); binds fluoroquinolones, levothyroxine, warfarin; constipation; aluminum in renal failure.'
},
{
 id:'gi79', s:'Gastrointestinal', d:'Microbiology',
 q:'A 24-year-old student traveling in Mexico develops watery diarrhea with cramps, no blood and no fever, 3 days after arrival. Stool culture grows lactose-fermenting gram-negative rods. Studies show the organism produces two toxins: one that raises cyclic AMP in intestinal cells and one that raises cyclic GMP.',
 ask:'Which organism most likely caused his illness?',
 c:[
  ['Enterotoxigenic E coli', 'Correct. ETEC is the most common cause of travelers\' diarrhea. It produces heat-labile toxin (activates adenylate cyclase, ↑cAMP, like cholera toxin) and heat-stable toxin (activates guanylate cyclase, ↑cGMP), causing secretion of chloride and water without invasion, so the diarrhea is watery without blood or fever. Treatment is usually fluids.'],
  ['Enterohemorrhagic E coli O157:H7', 'EHEC causes bloody diarrhea and HUS (Shiga-like toxin).'],
  ['Shigella sonnei', 'Shigella causes bloody diarrhea and does not ferment lactose.'],
  ['Enteroinvasive E coli', 'EIEC invades cells and causes dysentery.'],
  ['Clostridioides difficile', 'C difficile follows antibiotic use.'],
  ['Vibrio cholerae', 'Cholera does not ferment lactose and has only a cAMP-raising toxin.']
 ], a:0,
 k:'ETEC: travelers\' diarrhea; heat-labile toxin (↑cAMP) + heat-stable toxin (↑cGMP); watery, no invasion. EHEC: Shiga-like toxin, bloody, HUS. EIEC: invasive dysentery.'
},
{
 id:'gi80', s:'Gastrointestinal', d:'Pathology',
 q:'An 82-year-old nursing home resident with chronic constipation and Parkinson disease has abdominal distension, cramping pain and no bowel movement for 3 days. His abdomen is markedly distended and tympanic. Abdominal radiograph shows a massively dilated loop of colon shaped like a bent inner tube, rising from the pelvis toward the right upper quadrant ("coffee bean" sign).',
 labs:[['White cells','10,400/μL'],['Lactate','1.6 mmol/L'],['Potassium','3.4 mEq/L']],
 ask:'Which condition is most likely, and what is the first-line treatment if there are no signs of gangrene?',
 c:[
  ['Colonic pseudo-obstruction (Ogilvie); neostigmine', 'Ogilvie has diffuse colonic dilation without a twist.'],
  ['Toxic megacolon; IV steroids', 'Toxic megacolon occurs with colitis and systemic toxicity.'],
  ['Diverticulitis; antibiotics', 'Diverticulitis causes left lower quadrant pain and fever.'],
  ['Sigmoid volvulus; endoscopic (flexible sigmoidoscopy) detorsion followed by elective surgery', 'Correct. Sigmoid volvulus (twisting of a redundant sigmoid on its mesentery) occurs in older, bedbound or institutionalized patients with chronic constipation or neurologic disease. The "coffee bean" or bent inner tube sign is typical. Without peritonitis or ischemia, endoscopic detorsion is first; recurrence is common, so elective resection follows. Cecal volvulus occurs in younger adults and needs surgery.'],
  ['Cecal volvulus; colonoscopic decompression', 'Cecal volvulus forms a dilated loop in the left upper quadrant and usually needs surgery.'],
  ['Small bowel obstruction from adhesions; nasogastric decompression', 'The colon, not small bowel, is dilated.']
 ], a:3,
 k:'Sigmoid volvulus: elderly, constipation, neurologic disease; coffee-bean sign; endoscopic detorsion then elective resection. Cecal volvulus: younger, surgery. Ogilvie: diffuse dilation, neostigmine.'
},
{
 id:'gi81', s:'Gastrointestinal', d:'Histology',
 q:'A 46-year-old man who drinks a liter of vodka daily has fever, jaundice and right upper quadrant pain for 1 week after a binge. His liver is enlarged and tender. Liver biopsy shows swollen hepatocytes containing tangled pink cytoplasmic inclusions, neutrophils around the damaged cells, fat droplets and fibrosis around central veins.',
 labs:[['AST','220 U/L'],['ALT','90 U/L'],['GGT','480 U/L'],['Total bilirubin','8.6 mg/dL'],['White cells','15,400/μL'],['INR','1.8'],['MCV','104 fL']],
 ask:'What are the inclusions made of, and why is the AST higher than the ALT?',
 c:[
  ['Hemosiderin; iron overload lowers ALT', 'Hemosiderin is brown granular pigment.'],
  ['Damaged intermediate filaments (keratin) forming Mallory-Denk bodies; alcohol damages mitochondria (where much AST is found) and causes pyridoxal phosphate deficiency, which lowers ALT more', 'Correct. Alcoholic hepatitis shows ballooned hepatocytes, Mallory-Denk bodies (ubiquitinated keratin 8/18), neutrophils and perivenular fibrosis. AST:ALT ratio is usually over 2:1 because alcohol injures mitochondria (mitochondrial AST) and B6 deficiency lowers ALT activity. GGT and MCV are high. Severe disease is treated with steroids and abstinence.'],
  ['Councilman bodies from apoptosis; viral hepatitis raises AST more', 'Viral hepatitis usually raises ALT more than AST.'],
  ['Alpha-1 antitrypsin globules; ALT is higher', 'AAT globules are PAS-positive in periportal cells, and ALT is not higher here.'],
  ['Ground-glass hepatocytes from hepatitis B surface antigen', 'This is chronic hepatitis B.'],
  ['Copper deposits; Wilson disease raises AST', 'Copper is not the inclusion.']
 ], a:1,
 k:'Alcoholic hepatitis: ballooning, Mallory-Denk bodies (keratin), neutrophils, perivenular fibrosis; AST:ALT >2 (mitochondrial injury, B6 deficiency); ↑GGT, ↑MCV.'
},
{
 id:'gi82', s:'Gastrointestinal', d:'Physiology',
 q:'A 54-year-old woman has fatigue, a sore smooth tongue and numbness in her feet. She has vitiligo and hypothyroidism. Blood tests show macrocytic anemia and a low vitamin B12 level. Antibodies against a protein secreted by gastric parietal cells are positive. Endoscopy shows thin gastric mucosa in the body and fundus with sparing of the antrum.',
 labs:[['Hemoglobin','9.0 g/dL'],['MCV','118 fL'],['Vitamin B12','90 pg/mL'],['Methylmalonic acid','High'],['Gastrin','Very high'],['Anti-intrinsic factor antibody','Positive']],
 ask:'Which step in B12 absorption is most directly impaired, and where is the vitamin normally absorbed?',
 c:[
  ['B12 cannot be stored in the liver', 'Liver storage is normal; absorption is impaired.'],
  ['B12 is destroyed by bacterial overgrowth', 'Bacterial overgrowth can consume B12, but antibodies point to pernicious anemia.'],
  ['B12 cannot bind intrinsic factor, so the complex cannot be absorbed by receptors in the terminal ileum', 'Correct. Dietary B12 is released by stomach acid and pepsin, binds haptocorrin (R-binder) from saliva, is freed by pancreatic proteases in the duodenum, then binds intrinsic factor (from parietal cells). The B12–IF complex is absorbed in the terminal ileum (cubilin receptor). Pernicious anemia: autoimmune destruction of parietal cells and anti-IF antibodies (with achlorhydria and high gastrin). Treat with IM or high-dose oral B12.'],
  ['B12 cannot be absorbed in the duodenum', 'B12 is absorbed in the terminal ileum.'],
  ['B12 cannot be released from haptocorrin because of pancreatic failure', 'Pancreatic insufficiency can cause this, but antibodies here target intrinsic factor.'],
  ['B12 cannot be released from food because of high stomach acid', 'She has low acid (atrophic gastritis).']
 ], a:2,
 k:'B12 absorption: acid/pepsin release → haptocorrin → pancreatic proteases free B12 → binds intrinsic factor (parietal cells) → terminal ileum (cubilin). Pernicious anemia: anti-IF/parietal cell antibodies, ↑gastrin.'
},
{
 id:'gi83', s:'Gastrointestinal', d:'Behavioral science',
 q:'A 19-year-old college student is brought in by her roommate, who has heard her vomiting after meals. The student has a normal body mass index. Examination shows swollen cheeks below the ears, calluses on the backs of her knuckles, and erosion of the inner surfaces of her front teeth. She admits to eating very large amounts of food in a short time, feeling out of control, and then making herself vomit several times a week for months.',
 labs:[['Sodium','138 mEq/L'],['Potassium','2.9 mEq/L'],['Chloride','90 mEq/L'],['Bicarbonate','34 mEq/L'],['Amylase','Elevated (salivary type)']],
 ask:'Which feature best distinguishes her condition from anorexia nervosa?',
 c:[
  ['Normal or near-normal body weight with binge eating and purging', 'Correct. Bulimia nervosa: recurrent binges with compensatory behavior (vomiting, laxatives, exercise) at least weekly for 3 months, with normal or above-normal weight. Signs: parotid enlargement, Russell sign (knuckle calluses), dental erosion, hypokalemic hypochloremic metabolic alkalosis, high salivary amylase. Anorexia nervosa has significantly low weight. Treatment: CBT and SSRIs (fluoxetine); avoid bupropion (seizures).'],
  ['Dental erosion', 'This occurs with purging in either condition.'],
  ['Fear of gaining weight', 'This occurs in both.'],
  ['Amenorrhea', 'Amenorrhea is more typical of anorexia.'],
  ['Metabolic alkalosis', 'This can occur in purging anorexia too.'],
  ['Self-induced vomiting', 'Vomiting can occur in the binge-purge type of anorexia.']
 ], a:0,
 k:'Bulimia nervosa: binge + purge, normal/high weight; parotid swelling, Russell sign, dental erosion, hypokalemic metabolic alkalosis. Anorexia: low weight. Treat CBT, SSRIs; avoid bupropion.'
},
{
 id:'gi84', s:'Gastrointestinal', d:'Pathology',
 q:'A 10-month-old boy has episodes of sudden, severe crying, drawing his knees up to his chest, followed by quiet periods. He has vomited several times. His last diaper had stool mixed with dark red mucus. A sausage-shaped mass is felt in the right upper abdomen, and the right lower quadrant feels empty. He had a viral illness last week. Ultrasound shows a "target" sign.',
 ask:'Which process best explains his condition, and what is the usual first treatment?',
 c:[
  ['Absent ganglion cells in the rectum; resection', 'Hirschsprung disease causes constipation and distension.'],
  ['Inflammation of the appendix; appendectomy', 'Appendicitis does not cause a sausage-shaped mass and currant jelly stool.'],
  ['Hypertrophy of the pylorus; pyloromyotomy', 'Pyloric stenosis causes nonbilious vomiting at 2–6 weeks.'],
  ['A segment of bowel telescopes into the next, usually at the ileocecal junction with enlarged lymphoid tissue as the lead point; an air or contrast enema can reduce it', 'Correct. Intussusception is the most common cause of bowel obstruction in children aged 6 months to 3 years. Enlarged Peyer patches after a viral infection (or the rotavirus vaccine, rarely) act as a lead point; in adults or older children, think of Meckel diverticulum, polyps, tumors or IgA vasculitis. "Currant jelly" stool reflects venous congestion and ischemia. Air or contrast enema is diagnostic and therapeutic.'],
  ['Twisting of the midgut around the SMA; immediate surgery', 'Volvulus causes bilious vomiting in younger infants.'],
  ['Bleeding from ectopic gastric mucosa; resection', 'Meckel diverticulum causes painless bleeding.']
 ], a:3,
 k:'Intussusception: 6–36 months, ileocolic; colicky pain, currant jelly stool, sausage mass, target sign on ultrasound; lead point = Peyer patches (post-viral), Meckel, polyps, IgA vasculitis. Air/contrast enema.'
},
{
 id:'gi85', s:'Gastrointestinal', d:'Microbiology',
 q:'A 12-year-old boy has fever, right lower quadrant pain and diarrhea for 3 days. He is taken to surgery for suspected appendicitis, but the appendix is normal. The terminal ileum is inflamed and the mesenteric lymph nodes are enlarged. Culture of a lymph node at room temperature grows a gram-negative rod. His family recently made homemade chitterlings (pork intestines) for a holiday.',
 ask:'Which organism most likely caused his illness?',
 c:[
  ['Campylobacter jejuni', 'Campylobacter comes from poultry and grows at 42°C.'],
  ['Salmonella Typhi', 'Typhoid causes prolonged fever and rose spots.'],
  ['Entamoeba histolytica', 'Amebiasis causes bloody diarrhea and liver abscesses.'],
  ['Yersinia enterocolitica', 'Correct. Yersinia enterocolitica (from pork, unpasteurized milk, contaminated water) causes enterocolitis and mesenteric adenitis that mimics appendicitis ("pseudoappendicitis"). It grows at cold temperatures (4°C enrichment), which allows spread in refrigerated foods and blood products. Iron overload increases risk. Reactive arthritis and erythema nodosum may follow.'],
  ['Shigella', 'Shigella causes dysentery and does not mimic appendicitis this way.'],
  ['Clostridium perfringens', 'This causes short-lived watery diarrhea after reheated meat.']
 ], a:3,
 k:'Yersinia enterocolitica: pork (chitterlings), milk; mesenteric adenitis/pseudoappendicitis; grows in cold; iron overload risk; reactive arthritis, erythema nodosum.'
},
{
 id:'gp80', s:'General principles', d:'Pathology',
 q:'A 34-year-old man with newly diagnosed HIV is about to start antiretroviral therapy. His physician orders a genetic test before prescribing one of the nucleoside reverse transcriptase inhibitors. The test shows that he carries a specific HLA class I allele. The physician chooses a different drug.',
 labs:[['CD4 count','420/μL'],['HIV viral load','68,000 copies/mL'],['HLA-B*57:01','Positive'],['Hepatitis B surface antigen','Negative'],['Creatinine','0.9 mg/dL']],
 ask:'Which drug was avoided, and why?',
 c:[
  ['Lamivudine, because of pancreatitis', 'Lamivudine is well tolerated.'],
  ['Maraviroc, because of CCR5 status', 'Maraviroc requires a tropism test, not HLA typing.'],
  ['Efavirenz, because of psychiatric effects', 'Efavirenz is an NNRTI and not linked to HLA-B*57:01.'],
  ['Zidovudine, because of bone marrow suppression', 'This is not linked to HLA.'],
  ['Abacavir, because carriers of HLA-B*57:01 have a high risk of a life-threatening hypersensitivity reaction', 'Correct. Abacavir hypersensitivity (fever, rash, GI and respiratory symptoms, worsening with each dose) is strongly linked to HLA-B*57:01; the drug peptide changes the peptides presented by this HLA molecule, activating CD8 T cells. Screening before use is standard; patients who react must never be rechallenged. Other HLA-drug links: HLA-B*15:02 and carbamazepine (SJS), HLA-B*58:01 and allopurinol.'],
  ['Tenofovir, because of kidney toxicity', 'Tenofovir toxicity is not linked to HLA-B*57:01.']
 ], a:4,
 k:'HLA-drug hypersensitivity: HLA-B*57:01 – abacavir (screen first); HLA-B*15:02 – carbamazepine SJS/TEN; HLA-B*58:01 – allopurinol SJS/TEN.'
},
{
 id:'gp81', s:'General principles', d:'Physiology',
 q:'A 68-year-old woman cannot empty her bladder 2 days after hip surgery. She has no obstruction on bladder ultrasound other than a large residual volume, and a catheter drains 900 mL. She had spinal anesthesia and received opioids. Her physician prescribes a drug that directly stimulates muscarinic receptors on the detrusor muscle and resists breakdown by cholinesterases.',
 ask:'Which drug was prescribed, and which receptor property makes it useful here?',
 c:[
  ['Neostigmine; it activates nicotinic receptors directly', 'Neostigmine inhibits acetylcholinesterase.'],
  ['Tamsulosin; it blocks alpha-1 receptors', 'Tamsulosin relaxes the prostate and bladder neck and helps obstruction, but it is not a cholinergic agonist.'],
  ['Atropine; it blocks muscarinic receptors', 'Atropine would worsen retention.'],
  ['Oxybutynin; it blocks M3 receptors', 'Oxybutynin treats urge incontinence and would worsen retention.'],
  ['Bethanechol; it activates muscarinic M3 receptors on the bladder and gut but has little effect on nicotinic receptors', 'Correct. Bethanechol is a direct cholinergic agonist (a carbamate ester resistant to acetylcholinesterase) selective for muscarinic receptors. It is used for postoperative and neurogenic urinary retention and ileus. Side effects: salivation, sweating, cramps, bradycardia, bronchospasm. Contraindicated with mechanical obstruction. Pilocarpine is another direct agonist (glaucoma, dry mouth); carbachol and methacholine (asthma challenge test) are others.'],
  ['Methacholine; it is used for urinary retention', 'Methacholine is used for bronchial challenge testing.']
 ], a:4,
 k:'Direct cholinergic agonists: bethanechol (bladder/bowel; postop retention, ileus), carbachol and pilocarpine (eye), methacholine (asthma challenge). Indirect: AChE inhibitors (neostigmine, pyridostigmine).'
},
{
 id:'gp82', s:'General principles', d:'Histology',
 q:'Researchers studying red cell membranes find that a toxin that binds a specific lipid only causes lysis after the lipid is moved to the outer layer. In healthy cells, phosphatidylserine is kept almost entirely on the inner layer by an ATP-dependent enzyme. When cells age or undergo apoptosis, it appears on the outer layer and macrophages remove them. The membrane also contains cholesterol, which affects fluidity.',
 ask:'Which statement best describes the plasma membrane?',
 c:[
  ['It is an asymmetric fluid bilayer of phospholipids, cholesterol and proteins, with phosphatidylserine normally kept on the inner leaflet', 'Correct. The plasma membrane is a phospholipid bilayer with cholesterol, glycolipids and proteins. It is asymmetric: phosphatidylserine and phosphatidylethanolamine are mostly inner, phosphatidylcholine and sphingomyelin mostly outer, maintained by flippases. Exposure of phosphatidylserine signals apoptosis ("eat me") and supports clotting on activated platelets. Cholesterol stabilizes fluidity across temperatures.'],
  ['Cholesterol is found only in the cytoplasm', 'Cholesterol is a key membrane component.'],
  ['Membrane proteins cannot move within the bilayer', 'Most proteins diffuse laterally (fluid mosaic).'],
  ['It is a symmetric bilayer with equal lipids on both sides', 'The membrane is asymmetric.'],
  ['Phosphatidylserine is normally on the outer surface of healthy cells', 'It is normally inner.'],
  ['Flippases move phosphatidylserine to the outer leaflet in healthy cells', 'Flippases keep it on the inner leaflet; scramblases expose it.']
 ], a:0,
 k:'Plasma membrane: asymmetric fluid mosaic bilayer; phosphatidylserine inner (flippases); exposure → apoptosis signal, platelet procoagulant surface; cholesterol moderates fluidity.'
},
{
 id:'gp83', s:'General principles', d:'Pharmacology',
 q:'A 7-year-old girl has a cough that comes in spells followed by a loud gasp and vomiting for 2 weeks. She was not fully vaccinated. PCR of a nasopharyngeal swab is positive for Bordetella pertussis. Her physician prescribes an antibiotic that binds the 23S rRNA of the 50S ribosomal subunit and blocks translocation. Her grandmother, who lives with her and takes simvastatin, is also given the same drug class for prophylaxis.',
 labs:[['White cells','28,000/μL (lymphocytes 72%)'],['QTc (grandmother)','470 ms']],
 ask:'Which concern applies most to the grandmother taking this drug class?',
 c:[
  ['Some macrolides inhibit CYP3A4, raising simvastatin levels, and all can prolong the QT interval', 'Correct. Macrolides (azithromycin, clarithromycin, erythromycin) block translocation at the 50S subunit. Uses: pertussis, atypical pneumonia (Mycoplasma, Chlamydophila, Legionella), chlamydia, MAC. Adverse effects: GI upset (motilin agonism), QT prolongation, cholestatic hepatitis, and CYP3A4 inhibition (clarithromycin, erythromycin; less with azithromycin), raising statin, warfarin and other drug levels. Azithromycin is preferred for older adults on interacting drugs.'],
  ['They cause gray baby syndrome', 'This is chloramphenicol in newborns.'],
  ['They cause disulfiram-like reactions', 'This is metronidazole.'],
  ['They cause red man syndrome', 'This is vancomycin.'],
  ['They cause tooth discoloration in older adults', 'Tetracyclines discolor teeth in children.'],
  ['They cause tendon rupture', 'This is a fluoroquinolone effect.']
 ], a:0,
 k:'Macrolides: 50S, block translocation; pertussis, atypical pneumonia, chlamydia, MAC. Adverse: GI motility (motilin), QT prolongation, cholestatic hepatitis, CYP3A4 inhibition (clarithromycin, erythromycin).'
},
{
 id:'gp84', s:'General principles', d:'Microbiology',
 q:'In a virology laboratory, students compare the replication of several viruses. Virus A has a single-stranded RNA genome of positive sense; its purified RNA alone can cause infection when injected into cells. Virus B has negative-sense single-stranded RNA; its purified RNA is not infectious unless an enzyme packaged in the virion is also present. Virus C has double-stranded DNA and replicates in the nucleus.',
 ask:'Which statement explains why virus B must carry its own enzyme?',
 c:[
  ['The enzyme removes the viral capsid', 'Uncoating does not need this enzyme.'],
  ['The enzyme is needed to cut the host DNA', 'This describes integrase.'],
  ['Negative-sense RNA must be reverse-transcribed into DNA', 'Reverse transcription is a retrovirus feature.'],
  ['Host cells cannot translate any viral RNA', 'Host ribosomes translate viral mRNA.'],
  ['Negative-sense RNA must first be copied into positive-sense mRNA, and host cells have no RNA-dependent RNA polymerase', 'Correct. Positive-sense RNA genomes can be translated directly by ribosomes, so the naked RNA is infectious (for example, picornaviruses, flaviviruses, coronaviruses). Negative-sense viruses (orthomyxo-, paramyxo-, rhabdo-, filo-, arena-, bunyaviruses) carry an RNA-dependent RNA polymerase in the virion. Most DNA viruses replicate in the nucleus (poxviruses are the exception); most RNA viruses replicate in the cytoplasm (influenza and retroviruses are exceptions).'],
  ['Negative-sense RNA is directly translated by ribosomes', 'Only positive-sense RNA is translated directly.']
 ], a:4,
 k:'Positive-sense RNA = mRNA (naked RNA infectious). Negative-sense RNA viruses carry RNA-dependent RNA polymerase. DNA viruses replicate in nucleus (except poxvirus); RNA in cytoplasm (except influenza, retroviruses).'
},
{
 id:'gp85', s:'General principles', d:'Pathology',
 q:'Researchers study cardiac muscle cells in an animal model of coronary occlusion. After 15 minutes of ischemia, cells swell, glycogen is lost and mitochondria swell, but restoring flow allows full recovery. After 60 minutes, electron microscopy shows breaks in the plasma membrane, large dense deposits in mitochondria, and nuclear shrinkage. Troponin starts rising in the blood. These cells do not recover even when flow is restored.',
 ask:'Which finding best marks the point at which the injury became irreversible?',
 c:[
  ['Loss of glycogen', 'This is an early reversible change.'],
  ['Damage to the plasma membrane and mitochondrial membranes, with calcium-rich densities in mitochondria', 'Correct. Reversible injury: cellular swelling, loss of microvilli, membrane blebs, ribosome detachment, mitochondrial swelling, fatty change. Irreversible injury: membrane rupture (plasma, lysosomal, mitochondrial), large amorphous mitochondrial densities (calcium), and nuclear changes (pyknosis, karyorrhexis, karyolysis). Membrane damage releases enzymes such as troponin and CK.'],
  ['Fatty change in the cytoplasm', 'This is reversible.'],
  ['Cellular swelling from failed Na/K-ATPase', 'Swelling is reversible.'],
  ['Detachment of ribosomes from the ER', 'This is reversible.'],
  ['Formation of membrane blebs', 'Blebs can be reversible.']
 ], a:1,
 k:'Irreversible injury: plasma/organelle membrane damage, mitochondrial amorphous (Ca2+) densities, nuclear pyknosis/karyorrhexis/karyolysis, enzyme leakage. Reversible: swelling, blebs, ribosome detachment, fatty change.'
},
{
 id:'gp86', s:'General principles', d:'Pharmacology',
 q:'A 56-year-old man has foul-smelling sputum and fever 1 week after he passed out drunk and vomited. CT shows a cavity with an air-fluid level in the posterior segment of the right upper lobe. He is treated with an antibiotic that binds the 50S subunit and blocks peptide transfer (translocation). Ten days later, he develops severe watery diarrhea with fever and abdominal pain.',
 labs:[['White cells','24,000/μL'],['Stool toxin PCR','Positive for C difficile'],['Creatinine','1.6 mg/dL']],
 ask:'Which antibiotic was given, and which treatment is appropriate for his diarrhea?',
 c:[
  ['Clindamycin; oral vancomycin or fidaxomicin', 'Correct. Clindamycin (50S, blocks translocation) covers anaerobes above the diaphragm (aspiration pneumonia, lung abscess), gram-positives including some MRSA, and group A strep toxin production (necrotizing fasciitis, toxic shock). It is one of the antibiotics most linked to C difficile colitis. Treat C difficile with oral vancomycin or fidaxomicin; stop the inciting drug when possible.'],
  ['Gentamicin; probiotics alone', 'Gentamicin does not cover anaerobes.'],
  ['Chloramphenicol; oral metronidazole alone', 'Chloramphenicol is rarely used; oral vancomycin or fidaxomicin is preferred.'],
  ['Linezolid; IV metronidazole alone', 'Linezolid blocks initiation and is not a classic C difficile trigger.'],
  ['Doxycycline; loperamide', 'Antimotility agents are avoided in severe C difficile infection.'],
  ['Azithromycin; IV vancomycin', 'IV vancomycin does not reach the colon.']
 ], a:0,
 k:'Clindamycin: 50S, blocks translocation; anaerobes above diaphragm (aspiration, lung abscess), some MRSA, toxin suppression in GAS. Major C difficile risk → oral vancomycin or fidaxomicin.'
},
{
 id:'gp87', s:'General principles', d:'Histology',
 q:'In a cell biology experiment, a newly made lysosomal enzyme is tracked with radioactive labels. It is made on ribosomes attached to the rough endoplasmic reticulum, then moves to the Golgi apparatus. In the cis-Golgi, a phosphate is added to a mannose residue, and receptors in the trans-Golgi then send it to lysosomes. In cells from a child with coarse facial features, joint stiffness and very high levels of lysosomal enzymes in the blood, this step fails.',
 labs:[['Plasma lysosomal enzymes','Markedly high'],['Fibroblast inclusions','Present']],
 ask:'Which enzyme defect and consequence best explain the child\'s disease?',
 c:[
  ['Missing a single lysosomal hydrolase', 'Single-enzyme deficiencies (such as Tay-Sachs) do not raise plasma enzymes.'],
  ['Defective N-acetylglucosamine-1-phosphotransferase prevents mannose-6-phosphate tagging, so lysosomal enzymes are secreted out of the cell instead of reaching lysosomes', 'Correct. I-cell disease (inclusion cell disease, mucolipidosis type II) is autosomal recessive. Without the mannose-6-phosphate signal, enzymes are secreted, and undigested material builds up in lysosomes (inclusions). Features: coarse facies, gingival hyperplasia, clouded corneas, joint restriction, high plasma lysosomal enzymes; often fatal in childhood. Rough ER makes secreted, membrane and lysosomal proteins; Golgi modifies and sorts them.'],
  ['Defective peroxisomal fatty acid oxidation', 'This is Zellweger syndrome or adrenoleukodystrophy.'],
  ['Defective signal recognition particle so proteins are not made on rough ER', 'This is not the defect.'],
  ['Defective COPI vesicles returning proteins to the ER', 'This is not the defect.'],
  ['Defective proteasome breakdown of cytosolic proteins', 'Proteasomes handle ubiquitinated proteins.']
 ], a:1,
 k:'I-cell disease: N-acetylglucosamine-1-phosphotransferase defect → no mannose-6-phosphate → lysosomal enzymes secreted (high plasma levels); coarse facies, gingival hyperplasia, corneal clouding, restricted joints.'
},
{
 id:'gp88', s:'General principles', d:'Behavioral science',
 q:'A 15-year-old girl comes in for a sports physical. Her mother is in the waiting room. The girl seems withdrawn. Her grades have dropped this year, and she has quit the soccer team. The physician wants to find out about risky behaviors and her emotional health in a structured way.',
 ask:'What is the most appropriate approach?',
 c:[
  ['Tell her mother all her answers afterward', 'This breaks confidentiality without a safety reason.'],
  ['Ask about sexual activity first to save time', 'Starting with sensitive topics can reduce trust.'],
  ['Skip the psychosocial history because this is a sports physical', 'Her changes warrant screening.'],
  ['Promise complete confidentiality for anything she says', 'Confidentiality has limits for serious harm.'],
  ['Interview her alone, explain the limits of confidentiality, and use a structured psychosocial history covering home, education, activities, drugs, sexuality, suicide/depression and safety', 'Correct. Adolescents should be interviewed privately for part of the visit. Confidentiality is explained, with exceptions for risk of serious harm (suicide, abuse). The HEADSS (or HEEADSSS) interview covers Home, Education/Employment, Eating, Activities, Drugs, Sexuality, Suicide/depression and Safety. Starting with less sensitive topics builds trust.'],
  ['Interview her with her mother present for all questions', 'Adolescents are less likely to disclose sensitive issues with a parent present.']
 ], a:4,
 k:'Adolescent interview: see alone, explain confidentiality limits (risk of serious harm), HEADSS (Home, Education, Activities, Drugs, Sexuality, Suicide, Safety), start with less sensitive topics.'
},
{
 id:'gp89', s:'General principles', d:'Pharmacology',
 q:'A 62-year-old man has an infected surgical wound that grows vancomycin-resistant Enterococcus faecium. He is started on an oral antibiotic that binds the 23S rRNA of the 50S subunit and prevents formation of the initiation complex. After 3 weeks, his platelet count has fallen. He also takes sertraline for depression and develops agitation, tremor, sweating and muscle jerks.',
 labs:[['Platelets','68,000/μL (was 240,000)'],['Temperature','38.4°C'],['Clonus','Present in lower limbs'],['Lactate','2.8 mmol/L']],
 ask:'Which drug did he receive, and why did the neurologic symptoms develop?',
 c:[
  ['Vancomycin; it causes red man syndrome', 'The organism is vancomycin-resistant.'],
  ['Quinupristin-dalfopristin; it causes arthralgias', 'This is a streptogramin with infusion reactions.'],
  ['Linezolid; it blocks dopamine receptors', 'Linezolid does not block dopamine receptors.'],
  ['Tigecycline; it binds the 30S subunit', 'Tigecycline binds 30S.'],
  ['Linezolid; it is a weak monoamine oxidase inhibitor, which with an SSRI can cause serotonin syndrome', 'Correct. Linezolid (oxazolidinone) blocks the 50S initiation complex; it covers MRSA and VRE. Adverse effects: myelosuppression (especially thrombocytopenia, with longer use), lactic acidosis, peripheral and optic neuropathy, and serotonin syndrome with serotonergic drugs because of MAO inhibition.'],
  ['Daptomycin; it causes muscle damage', 'Daptomycin is a lipopeptide that causes myopathy and raises CK.']
 ], a:4,
 k:'Linezolid: 50S initiation complex; MRSA/VRE. Adverse: thrombocytopenia/myelosuppression, lactic acidosis, neuropathy, serotonin syndrome with SSRIs (weak MAOI).'
},
{
 id:'gp90', s:'General principles', d:'Pathology',
 q:'Two patients have calcium deposits found in tissues. Patient 1, a 76-year-old man, has a stiff, calcified aortic valve and calcified areas in an old tuberculous lymph node; his serum calcium and phosphate are normal. Patient 2, a 58-year-old woman on dialysis with very high phosphate and calcium-phosphate product, has calcium deposits in her lungs, kidneys and the walls of blood vessels that were previously healthy.',
 labs:[['Patient 1 calcium','9.4 mg/dL'],['Patient 1 phosphate','3.6 mg/dL'],['Patient 2 calcium','10.2 mg/dL'],['Patient 2 phosphate','8.4 mg/dL']],
 ask:'Which statement best distinguishes the two patients\' calcification?',
 c:[
  ['Both have dystrophic calcification', 'Patient 2 has calcification of normal tissue from high phosphate.'],
  ['Calcification in patient 1 requires hypercalcemia', 'Dystrophic calcification occurs with normal calcium.'],
  ['Patient 1 has metastatic and patient 2 dystrophic calcification', 'This is reversed.'],
  ['Calcification in patient 2 occurs only in necrotic tissue', 'Metastatic calcification affects normal tissue.'],
  ['Patient 1 has dystrophic calcification in damaged tissue with normal serum calcium; patient 2 has metastatic calcification in normal tissue because of high calcium-phosphate levels', 'Correct. Dystrophic calcification forms in dead or damaged tissue (atherosclerosis, damaged valves, TB granulomas, psammoma bodies, fat necrosis) with normal serum levels. Metastatic calcification forms in normal tissues (lungs, kidneys, gastric mucosa, vessels) when calcium or phosphate is high (CKD, hyperparathyroidism, vitamin D excess, bone destruction).'],
  ['Both have metastatic calcification', 'Patient 1 has normal serum levels.']
 ], a:4,
 k:'Dystrophic calcification: damaged/necrotic tissue, normal serum Ca (valves, atheroma, TB, psammoma). Metastatic: normal tissue (lungs, kidneys, stomach, vessels) with ↑Ca or phosphate (CKD, hyperparathyroidism, vitamin D excess).'
},
{
 id:'hm63', s:'Heme & onc', d:'Pathology',
 q:'A 60-year-old man has itching after hot showers, headaches and a burning pain with redness in his hands and feet. His face is ruddy and his spleen is enlarged. He had a portal vein thrombosis last year. His oxygen saturation is normal and he does not smoke.',
 labs:[['Hemoglobin','19.4 g/dL'],['Hematocrit','58%'],['White cells','14,200/μL'],['Platelets','620,000/μL'],['Erythropoietin','Low'],['JAK2 V617F','Positive'],['Uric acid','8.6 mg/dL']],
 ask:'Which mechanism best explains his high red cell mass?',
 c:[
  ['A gain-of-function JAK2 mutation causes erythropoietin-independent signaling and proliferation of marrow precursors', 'Correct. Polycythemia vera is a myeloproliferative neoplasm with JAK2 V617F (about 95%). Constant cytokine receptor signaling increases red cells (and often white cells and platelets) independent of EPO, so EPO is low. Features: aquagenic pruritus (basophil histamine release), erythromelalgia, thrombosis (including Budd-Chiari and portal vein), splenomegaly, gout. Treat with phlebotomy, aspirin and hydroxyurea; ruxolitinib inhibits JAK.'],
  ['BCR-ABL fusion', 'This is CML.'],
  ['Carbon monoxide exposure from smoking', 'He does not smoke, and EPO is low.'],
  ['EPO from a renal tumor', 'EPO is low.'],
  ['High erythropoietin from hypoxia', 'His EPO is low and oxygen saturation normal.'],
  ['Dehydration causing relative polycythemia', 'Red cell mass and other lines are high.']
 ], a:0,
 k:'Polycythemia vera: JAK2 V617F → EPO-independent proliferation; ↓EPO, ↑RBC/WBC/platelets; aquagenic pruritus, erythromelalgia, thrombosis (Budd-Chiari), splenomegaly. Phlebotomy, aspirin, hydroxyurea, ruxolitinib.'
},
{
 id:'hm64', s:'Heme & onc', d:'Pharmacology',
 q:'A 58-year-old man with metastatic colon cancer is treated with a regimen that includes a camptothecin derivative. The drug binds to a DNA enzyme that makes single-strand nicks to relieve supercoiling, and stops the nicks from being resealed. A few days after each cycle, he has severe watery diarrhea and, in one cycle, low white cells. Genetic testing shows he has reduced UGT1A1 activity (UGT1A1*28 homozygous).',
 labs:[['White cells','1,600/μL'],['Absolute neutrophils','700/μL'],['Total bilirubin','1.9 mg/dL (unconjugated)']],
 ask:'Which drug and enzyme target explain his treatment and side effects?',
 c:[
  ['Etoposide, a topoisomerase II inhibitor; UGT1A1 is not relevant', 'Etoposide targets topoisomerase II.'],
  ['Irinotecan, a topoisomerase I inhibitor; reduced UGT1A1 slows inactivation of its active metabolite SN-38, increasing diarrhea and neutropenia', 'Correct. Irinotecan and topotecan inhibit topoisomerase I (S phase). Irinotecan is converted to SN-38, which is inactivated by UGT1A1 glucuronidation; people with Gilbert-type UGT1A1 variants have more toxicity. Adverse effects: severe diarrhea (early cholinergic and late) and myelosuppression. Etoposide targets topoisomerase II.'],
  ['Oxaliplatin, a DNA cross-linker; causes cold-induced neuropathy', 'Oxaliplatin is a platinum drug.'],
  ['Bevacizumab, an anti-VEGF antibody; causes bleeding', 'This is a monoclonal antibody.'],
  ['Irinotecan, a topoisomerase II inhibitor; UGT1A1 increases its activation', 'Irinotecan targets topoisomerase I, and UGT1A1 inactivates SN-38.'],
  ['5-fluorouracil, a thymidylate synthase inhibitor; DPD deficiency causes toxicity', 'DPD deficiency affects 5-FU, but this drug is a camptothecin.']
 ], a:1,
 k:'Irinotecan/topotecan: topoisomerase I inhibitors; irinotecan → SN-38, inactivated by UGT1A1 (variants ↑toxicity); diarrhea, myelosuppression. Etoposide = topoisomerase II.'
},
{
 id:'hm65', s:'Heme & onc', d:'Pathology',
 q:'A 55-year-old woman has headaches, burning pain in her toes and a recent transient episode of vision loss. Blood counts show a very high platelet count with normal hemoglobin and white count. Iron studies are normal, and there is no infection, inflammation or prior splenectomy. Bone marrow shows many large, mature megakaryocytes with hyperlobulated nuclei. No BCR-ABL fusion is found.',
 labs:[['Platelets','1,150,000/μL'],['Hemoglobin','13.8 g/dL'],['White cells','9,200/μL'],['Ferritin','90 ng/mL'],['CRP','Normal'],['JAK2 V617F','Positive']],
 ask:'Which diagnosis is most likely?',
 c:[
  ['Polycythemia vera', 'Hemoglobin is normal.'],
  ['Essential thrombocythemia', 'Correct. Essential thrombocythemia is a myeloproliferative neoplasm with sustained high platelets from megakaryocyte proliferation, often with JAK2, CALR or MPL mutations. It causes both thrombosis and bleeding (acquired von Willebrand defect at very high platelet counts), erythromelalgia and vasomotor symptoms. Rule out reactive causes (iron deficiency, infection, inflammation, splenectomy) and CML. Treat with aspirin and hydroxyurea for high risk.'],
  ['Chronic myeloid leukemia', 'BCR-ABL is negative.'],
  ['Reactive thrombocytosis from iron deficiency', 'Iron is normal.'],
  ['Immune thrombocytopenia', 'Platelets are high, not low.'],
  ['Primary myelofibrosis', 'Myelofibrosis has fibrosis, teardrop cells and splenomegaly.']
 ], a:1,
 k:'Essential thrombocythemia: MPN, very high platelets, large hyperlobulated megakaryocytes; JAK2/CALR/MPL; thrombosis, bleeding, erythromelalgia. Exclude reactive causes and CML.'
},
{
 id:'hm66', s:'Heme & onc', d:'Biochemistry',
 q:'A 60-year-old woman with colon cancer receives a pyrimidine analog infused with folinic acid. The drug is converted to a nucleotide that forms a stable complex with an enzyme and its folate cofactor, blocking production of thymidine. After the first cycle she has severe mouth sores, diarrhea and very low white counts. Testing shows deficiency of the enzyme that normally breaks down this drug.',
 labs:[['White cells','900/μL'],['Platelets','40,000/μL'],['Dihydropyrimidine dehydrogenase activity','Very low']],
 ask:'Which enzyme does the drug inhibit, and why does folinic acid increase its effect?',
 c:[
  ['Dihydrofolate reductase; folinic acid rescues normal cells', 'This describes methotrexate.'],
  ['Topoisomerase I; folinic acid prevents diarrhea', 'Irinotecan inhibits topoisomerase I.'],
  ['DNA polymerase; folinic acid is a chain terminator', 'Cytarabine inhibits DNA polymerase.'],
  ['Thymidylate synthase; folinic acid supplies methylene-tetrahydrofolate, which stabilizes the drug–enzyme complex', 'Correct. 5-Fluorouracil becomes 5-FdUMP, which forms a covalent ternary complex with thymidylate synthase and N5,N10-methylene-THF, stopping dTMP synthesis ("thymineless death"). Leucovorin enhances this (unlike with methotrexate, where it rescues). DPD deficiency prevents 5-FU breakdown, causing severe toxicity (mucositis, diarrhea, myelosuppression, hand-foot syndrome). Uridine triacetate is an antidote.'],
  ['IMP dehydrogenase; folinic acid inhibits purine synthesis', 'Mycophenolate inhibits IMP dehydrogenase.'],
  ['Ribonucleotide reductase; folinic acid blocks the enzyme', 'Hydroxyurea inhibits ribonucleotide reductase.']
 ], a:3,
 k:'5-FU → 5-FdUMP inhibits thymidylate synthase (ternary complex with methylene-THF); leucovorin enhances 5-FU (rescues methotrexate). DPD deficiency → severe toxicity. Antidote: uridine triacetate.'
},
{
 id:'hm67', s:'Heme & onc', d:'Pathology',
 q:'A 68-year-old man has fatigue, weight loss and early fullness after eating. His spleen is massively enlarged, reaching the pelvis. A blood smear shows teardrop-shaped red cells, nucleated red cells and immature white cells. Attempts to aspirate bone marrow yield no fluid ("dry tap"). Bone marrow biopsy shows extensive reticulin and collagen fibrosis with clusters of abnormal megakaryocytes.',
 labs:[['Hemoglobin','8.8 g/dL'],['White cells','14,000/μL (with myelocytes)'],['Platelets','140,000/μL'],['LDH','720 U/L'],['JAK2 V617F','Positive'],['BCR-ABL','Negative']],
 ask:'Which process best explains the teardrop cells and huge spleen?',
 c:[
  ['Abnormal megakaryocytes release growth factors (such as PDGF and TGF-beta) that cause marrow fibrosis, forcing blood production into the spleen and liver', 'Correct. Primary myelofibrosis is a myeloproliferative neoplasm (JAK2, CALR or MPL). Megakaryocyte-derived fibroblast growth factors cause marrow fibrosis, so blood cells are made in the spleen and liver (extramedullary hematopoiesis), causing massive splenomegaly. Red cells squeezed out of fibrotic marrow form teardrop cells (dacrocytes); the leukoerythroblastic smear shows immature cells. Ruxolitinib reduces symptoms.'],
  ['Infiltration of marrow by metastatic cancer', 'This can cause similar smears, but JAK2 and fibrosis with megakaryocytes fit myelofibrosis.'],
  ['Gaucher cells in marrow and spleen', 'Gaucher cells have crumpled tissue paper cytoplasm.'],
  ['Hemolysis of red cells in the spleen from antibodies', 'Hemolysis causes spherocytes, not teardrop cells.'],
  ['Portal hypertension from cirrhosis', 'This causes congestive splenomegaly without marrow fibrosis.'],
  ['Clonal B cells in the spleen', 'This describes splenic lymphoma.']
 ], a:0,
 k:'Primary myelofibrosis: JAK2/CALR/MPL; megakaryocyte growth factors → marrow fibrosis (dry tap) → extramedullary hematopoiesis, massive splenomegaly, teardrop cells, leukoerythroblastic smear.'
},
{
 id:'hm68', s:'Heme & onc', d:'Microbiology',
 q:'A 45-year-old man had a liver transplant 9 months ago and takes tacrolimus and mycophenolate. He now has fever, night sweats, weight loss and enlarged lymph nodes in his neck. Biopsy of a lymph node shows sheets of large atypical B cells that stain for a viral latent membrane protein and contain viral RNA (EBER) on in situ hybridization. Before transplant, he was seronegative for this virus, but his donor was seropositive.',
 labs:[['Plasma viral DNA (PCR)','High'],['LDH','520 U/L'],['CD20 on tumor cells','Positive']],
 ask:'Which process best explains this tumor, and what is the first step in management?',
 c:[
  ['CMV infection of lymph nodes; ganciclovir', 'CMV does not cause B-cell lymphomas.'],
  ['Translocation t(14;18) with BCL2 overexpression; watchful waiting', 'This describes follicular lymphoma.'],
  ['HHV-8 infection of endothelial cells; antiviral drugs', 'HHV-8 causes Kaposi sarcoma and primary effusion lymphoma.'],
  ['Graft rejection; increase immunosuppression', 'Increasing immunosuppression would worsen PTLD.'],
  ['EBV drives B-cell proliferation that cytotoxic T cells cannot control because of immunosuppression; reduce immunosuppression (often with rituximab)', 'Correct. Post-transplant lymphoproliferative disorder is usually driven by Epstein-Barr virus in B cells when T-cell surveillance is suppressed. Risk is highest in EBV-negative recipients of EBV-positive organs. EBV latent proteins (LMP1 mimics CD40 signaling) promote B-cell growth. First step: reduce immunosuppression; add rituximab (anti-CD20) and chemotherapy if needed.'],
  ['HTLV-1 infection of CD4 T cells; zidovudine', 'HTLV-1 causes adult T-cell leukemia.']
 ], a:4,
 k:'PTLD: EBV-driven B-cell proliferation with T-cell suppression (EBV− recipient, EBV+ donor); reduce immunosuppression, rituximab. EBV also: Burkitt, Hodgkin, nasopharyngeal carcinoma, CNS lymphoma in AIDS.'
},
{
 id:'hm69', s:'Heme & onc', d:'Histology',
 q:'A histology student examines a normal lymph node. In the outer cortex are round follicles, some with pale germinal centers. Between the follicles and deeper in the node is the paracortex. In the medulla are cords of plasma cells and sinuses with macrophages. In a child with DiGeorge syndrome, one region of the lymph nodes is poorly developed. In a child with X-linked agammaglobulinemia, a different region is missing.',
 ask:'Which regions are affected in each child?',
 c:[
  ['The medulla is missing in both', 'The medulla is not the main area affected.'],
  ['Germinal centers contain mostly T cells', 'Germinal centers are mostly B cells with some helper T cells.'],
  ['High endothelial venules are located in the follicles', 'They are in the paracortex.'],
  ['Both affect the paracortex only', 'XLA affects B-cell follicles.'],
  ['The paracortex (T cells) is poorly developed in DiGeorge syndrome; follicles and germinal centers (B cells) are missing in X-linked agammaglobulinemia', 'Correct. Lymph node regions: follicles in the cortex hold B cells (germinal centers form after activation); the paracortex holds T cells and has high endothelial venules where lymphocytes enter; the medulla has medullary cords (plasma cells) and sinuses (macrophages). Thymic aplasia (DiGeorge) leaves the paracortex small; Bruton agammaglobulinemia lacks follicles. The paracortex enlarges in viral infections.'],
  ['Follicles are missing in DiGeorge; the paracortex is missing in XLA', 'This is reversed.']
 ], a:4,
 k:'Lymph node: follicles (B cells; germinal centers), paracortex (T cells, HEVs; underdeveloped in DiGeorge, enlarged in viral infection), medulla (plasma cell cords, macrophage sinuses). XLA lacks follicles.'
},
{
 id:'hm70', s:'Heme & onc', d:'Pathology',
 q:'An 8-year-old boy has a rapidly enlarging mass in his right lower abdomen over 2 weeks, causing pain and vomiting. CT shows a large mass involving the terminal ileum. Biopsy shows sheets of medium-sized B cells with a very high mitotic rate and many scattered pale macrophages that have eaten dead cells, giving a "starry sky" appearance. Nearly 100% of cells stain for Ki-67.',
 labs:[['Uric acid','10.8 mg/dL'],['Potassium','5.6 mEq/L'],['Phosphate','6.4 mg/dL'],['LDH','2,400 U/L'],['Cytogenetics','t(8;14)'],['CD20','Positive']],
 ask:'Which genetic change drives this tumor?',
 c:[
  ['Translocation t(9;22) with BCR-ABL', 'This is CML and some ALL.'],
  ['Loss of p53 alone', 'This is not the defining change.'],
  ['Translocation t(15;17) with PML-RARA', 'This is APL.'],
  ['Translocation t(14;18) with BCL2 overexpression', 'This is follicular lymphoma.'],
  ['Translocation of MYC on chromosome 8 next to the immunoglobulin heavy chain locus on chromosome 14, causing MYC overexpression', 'Correct. Burkitt lymphoma has t(8;14) placing MYC (transcription factor driving growth) under immunoglobulin heavy-chain promoters. Endemic (African) form is linked to EBV and involves the jaw; sporadic form involves the abdomen (ileocecal). Very fast growth (starry sky, Ki-67 ~100%) leads to tumor lysis syndrome (high uric acid, potassium, phosphate; low calcium). Treat with intensive chemotherapy and tumor lysis prevention (hydration, rasburicase).'],
  ['Translocation t(11;14) with cyclin D1 overexpression', 'This is mantle cell lymphoma.']
 ], a:4,
 k:'Burkitt lymphoma: t(8;14) MYC; starry sky, Ki-67 ~100%; endemic (EBV, jaw) vs sporadic (abdomen); tumor lysis syndrome risk. Follicular t(14;18) BCL2; mantle t(11;14) cyclin D1.'
},
{
 id:'hm71', s:'Heme & onc', d:'Pharmacology',
 q:'A 62-year-old man with metastatic colon cancer starts chemotherapy plus a monoclonal antibody that binds a growth factor needed to form new blood vessels in tumors. Over the next months, his blood pressure rises, his urine shows protein, and he has a nosebleed. Eight weeks after starting, he has a delayed wound healing problem after a minor procedure, and later he develops sudden abdominal pain from a bowel perforation.',
 labs:[['Blood pressure','164/98 mm Hg'],['Urine protein','2+'],['Platelets','210,000/μL']],
 ask:'Which drug is he receiving?',
 c:[
  ['Bevacizumab, an antibody against vascular endothelial growth factor A', 'Correct. Bevacizumab binds VEGF-A, blocking tumor angiogenesis. Uses: colorectal, lung, kidney and ovarian cancers, glioblastoma, and (intraocular related drugs) wet macular degeneration. Adverse effects: hypertension, proteinuria, bleeding, thrombosis, impaired wound healing and GI perforation. Hold before surgery.'],
  ['Cetuximab, an antibody against EGFR', 'Cetuximab causes acneiform rash and hypomagnesemia.'],
  ['Imatinib, a BCR-ABL tyrosine kinase inhibitor', 'Imatinib is a small molecule for CML and GIST.'],
  ['Trastuzumab, an antibody against HER2', 'Trastuzumab causes cardiomyopathy.'],
  ['Pembrolizumab, an antibody against PD-1', 'Pembrolizumab causes immune-related side effects.'],
  ['Rituximab, an antibody against CD20', 'Rituximab is used for B-cell cancers.']
 ], a:0,
 k:'Bevacizumab: anti-VEGF-A; colorectal, lung, renal, ovarian cancers, glioblastoma. Adverse: hypertension, proteinuria, bleeding, thrombosis, poor wound healing, GI perforation.'
},
{
 id:'im40', s:'Immunology', d:'Immunology',
 q:'A researcher compares antibody classes. Antibody 1 crosses the placenta and protects newborns for the first months of life. Antibody 2 is a pentamer that is the first made in a primary response and activates complement strongly. Antibody 3 is a dimer in tears, saliva and breast milk that protects mucosal surfaces. Antibody 4 binds mast cells and basophils and mediates allergy and defense against worms. Antibody 5 is found on naive B cells along with antibody 2.',
 ask:'Which pairing is correct?',
 c:[
  ['Antibody 4 IgD', 'IgE mediates allergy.'],
  ['Antibody 1 IgG, antibody 2 IgM, antibody 3 IgA, antibody 4 IgE, antibody 5 IgD', 'Correct. IgG: most abundant in serum, crosses the placenta (FcRn), opsonizes, activates complement, neutralizes toxins; main secondary response. IgM: pentamer, first in primary response, strong complement activation, on naive B cells. IgA: dimer with J chain and secretory component in secretions, breast milk. IgE: binds FcεRI on mast cells/basophils; allergy and helminths. IgD: on naive B cells, function unclear.'],
  ['Antibody 5 IgG', 'IgD is co-expressed with IgM on naive B cells.'],
  ['Antibody 1 IgM, antibody 2 IgG', 'IgM does not cross the placenta.'],
  ['Antibody 3 IgE, antibody 4 IgA', 'This is reversed.'],
  ['Antibody 2 IgA, antibody 3 IgM', 'IgM is the pentamer; IgA is in secretions.']
 ], a:1,
 k:'Isotypes: IgG (placenta, opsonization, secondary response), IgM (pentamer, primary, complement), IgA (secretory dimer, breast milk), IgE (mast cells, allergy, worms), IgD (naive B cells).'
},
{
 id:'im41', s:'Immunology', d:'Immunology',
 q:'A 28-year-old woman who had a kidney transplant 1 year ago takes tacrolimus and mycophenolate. She plans to travel and asks which vaccines she can receive. Her physician reviews her record: she needs measles-mumps-rubella, varicella, yellow fever for travel, an influenza vaccine, and a pneumococcal vaccine.',
 ask:'Which vaccines should she avoid, and why?',
 c:[
  ['Injected influenza vaccine, because it contains live virus', 'The injected vaccine is inactivated.'],
  ['Inactivated vaccines, because they can revert to virulence', 'Inactivated vaccines cannot replicate.'],
  ['All vaccines, because none will work', 'Non-live vaccines are recommended.'],
  ['Live attenuated vaccines (MMR, varicella, yellow fever and intranasal influenza), because the weakened organisms can multiply and cause disease when the immune system is suppressed', 'Correct. Live attenuated vaccines contain weakened replicating organisms; they give strong, long-lasting cellular and humoral immunity but can cause disease in immunosuppressed people and in pregnancy. Inactivated, subunit, toxoid, conjugate and mRNA vaccines (injected influenza, pneumococcal, hepatitis B, tetanus) are safe, though responses may be weaker. Ideally give live vaccines before transplant.'],
  ['None; live vaccines are safe with any immunosuppression', 'Live vaccines are contraindicated.'],
  ['Pneumococcal vaccine, because it is a live vaccine', 'Pneumococcal vaccines are polysaccharide or conjugate vaccines.']
 ], a:3,
 k:'Live attenuated vaccines (MMR, varicella, yellow fever, intranasal flu, oral polio, rotavirus, BCG, oral typhoid): avoid in immunosuppression and pregnancy. Inactivated/subunit/toxoid/conjugate/mRNA: safe.'
},
{
 id:'im42', s:'Immunology', d:'Pharmacology',
 q:'A 50-year-old man with a kidney transplant has developed worsening kidney function from his calcineurin inhibitor. His physician switches him to a drug that binds FKBP12 but, unlike tacrolimus, does not inhibit calcineurin; instead the complex blocks a kinase that drives cells from G1 to S phase in response to IL-2. Months later, his cholesterol and triglycerides rise, and a minor surgical wound heals slowly.',
 labs:[['Creatinine','1.4 mg/dL (improved)'],['Triglycerides','380 mg/dL'],['LDL','170 mg/dL'],['Platelets','118,000/μL'],['Urine protein','1+']],
 ask:'Which drug is he taking, and what is its target?',
 c:[
  ['Mycophenolate; IMP dehydrogenase', 'Mycophenolate blocks purine synthesis.'],
  ['Tacrolimus; calcineurin', 'Tacrolimus binds FKBP12 but inhibits calcineurin.'],
  ['Cyclosporine; calcineurin', 'Cyclosporine binds cyclophilin and inhibits calcineurin.'],
  ['Sirolimus; mTOR', 'Correct. Sirolimus (rapamycin) and everolimus bind FKBP12 and inhibit mTOR, blocking IL-2–driven T-cell proliferation (G1→S). They are not nephrotoxic, which makes them useful when calcineurin inhibitors harm the kidney. Adverse effects: hyperlipidemia, thrombocytopenia and anemia, poor wound healing, mouth ulcers, pneumonitis, proteinuria. Also used on drug-eluting stents and for tuberous sclerosis tumors.'],
  ['Basiliximab; IL-2 receptor alpha (CD25)', 'Basiliximab is an antibody used for induction.'],
  ['Belatacept; CD80/86 costimulation', 'Belatacept blocks costimulation.']
 ], a:3,
 k:'Sirolimus/everolimus: bind FKBP12, inhibit mTOR (IL-2 signaling, G1→S). Not nephrotoxic. Adverse: hyperlipidemia, cytopenias, poor wound healing, mouth ulcers, pneumonitis. Tacrolimus: FKBP12 → calcineurin.'
},
{
 id:'im43', s:'Immunology', d:'Immunology',
 q:'A study compares two pneumococcal vaccines in adults aged 70. Vaccine A contains capsular polysaccharides from 23 serotypes. Vaccine B contains fewer polysaccharides, each linked to a carrier protein. Antibody levels are measured after a first dose and after a second dose given 1 year later. The results are shown.',
 ex:[{t:'bar',title:'Antibody levels (relative units)',cats:['After 1st dose','After 2nd dose'],series:[{name:'Vaccine A (polysaccharide)',vals:[40,38]},{name:'Vaccine B (conjugate)',vals:[45,90]}],y:{label:'Antibody level',min:0,max:100,step:20}}],
 ask:'Why does vaccine B produce a stronger response to the second dose?',
 c:[
  ['Polysaccharides are presented on MHC class II', 'Polysaccharides cannot be presented on MHC.'],
  ['Vaccine B is a live vaccine that replicates', 'Conjugate vaccines are not live.'],
  ['The protein carrier engages helper T cells, producing memory B cells and class-switched, higher-affinity IgG that respond more on re-exposure', 'Correct. Pure polysaccharides cross-link B-cell receptors without T-cell help (T-independent): mostly IgM, little affinity maturation and no memory, so repeat doses do not boost (and may blunt) responses. Conjugate vaccines are T-dependent: B cells present carrier peptides on MHC II, receive CD40L and cytokine help, form germinal centers and memory, so a booster increases antibody. Conjugate vaccines work in infants and give better memory in older adults.'],
  ['Vaccine A induces too many memory cells, causing tolerance', 'Polysaccharide vaccines produce few memory cells.'],
  ['Vaccine B contains more serotypes', 'It contains fewer serotypes.'],
  ['The carrier protein activates complement directly', 'The benefit is T-cell help, not complement activation.']
 ], a:2,
 k:'T-independent (polysaccharide): IgM, no memory, no booster effect, poor in children <2. T-dependent (conjugate): CD4 help via MHC II/CD40L → germinal centers, class switching, affinity maturation, memory.'
},
{
 id:'im44', s:'Immunology', d:'Immunology',
 q:'A 34-year-old man who has never been vaccinated against rabies is bitten on the hand by a bat while cleaning his attic. The wound is washed thoroughly. He is given human rabies immune globulin infiltrated around the wound and the first dose of rabies vaccine at a different site, with more vaccine doses over the next 2 weeks.',
 ask:'Why are both products given?',
 c:[
  ['Both products are passive immunity', 'The vaccine induces active immunity.'],
  ['The immune globulin provides immediate passive protection while the vaccine induces his own active, long-lasting immunity', 'Correct. Passive immunity (preformed antibodies: immune globulin, maternal IgG, antitoxins) acts immediately but fades within weeks and creates no memory. Active immunity (infection or vaccination) takes days to weeks but produces memory. Combined passive-active immunization is used for rabies, hepatitis B exposure in newborns, tetanus-prone wounds in unvaccinated people, and varicella in some high-risk exposures. They are given at different sites so the antibody does not neutralize the vaccine.'],
  ['They are given at the same site so they mix', 'They are given at different sites.'],
  ['The immune globulin creates memory cells', 'Passive antibodies do not create memory.'],
  ['The immune globulin prevents a reaction to the vaccine', 'It is given for protection, not to prevent reactions.'],
  ['The vaccine works immediately, and the immune globulin gives long-term protection', 'This is reversed.']
 ], a:1,
 k:'Passive immunity: preformed antibody, immediate, short-lived, no memory. Active: vaccine/infection, slower, memory. Combined for rabies, HBV newborns, tetanus, some VZV exposures; give at different sites.'
},
{
 id:'mu51', s:'Multisystem', d:'Microbiology',
 q:'A 35-year-old nurse returns from caring for patients during an outbreak in West Africa. Eight days later she develops fever, severe weakness, headache and muscle pain, followed by vomiting and profuse diarrhea. On day 6 of illness, she has bleeding from her gums and IV sites. She is placed in strict isolation.',
 labs:[['White cells','2,100/μL'],['Platelets','38,000/μL'],['AST','820 U/L'],['ALT','310 U/L'],['Creatinine','2.6 mg/dL'],['PT','Prolonged'],['Blood RT-PCR','Positive for a filovirus']],
 ask:'Which statement best describes this infection?',
 c:[
  ['An airborne virus spread like measles', 'Ebola is not airborne in typical settings.'],
  ['A mosquito-borne flavivirus', 'Yellow fever and dengue are flaviviruses spread by mosquitoes.'],
  ['A protozoan spread by mosquitoes', 'Malaria is a protozoan disease.'],
  ['A rodent-borne arenavirus spread only by urine', 'Lassa fever is spread by rodent excreta; this nurse had patient contact and a filovirus.'],
  ['A filamentous negative-sense RNA virus spread by contact with blood and body fluids, causing hemorrhagic fever with endothelial damage and DIC', 'Correct. Ebola virus (filovirus) is transmitted by direct contact with body fluids of infected people or animals (bats, primates) and contaminated objects. Incubation 2–21 days. It infects macrophages, dendritic cells and endothelium, causing cytokine storm, liver injury, DIC, bleeding and shock. Strict contact and droplet precautions. Treatments include monoclonal antibodies; an approved vaccine exists for Zaire ebolavirus.'],
  ['A bacterium spread by ticks', 'This is a viral infection.']
 ], a:4,
 k:'Ebola (filovirus, filamentous −ssRNA): contact with body fluids (bats, primates, patients); fever, GI losses, hemorrhage, liver injury, DIC; strict contact precautions; monoclonal antibodies, vaccine.'
},
{
 id:'mu52', s:'Multisystem', d:'Pathology',
 q:'A 64-year-old man has painless jaundice, swelling of both submandibular glands and both lacrimal glands, and weight loss. CT shows a diffusely enlarged "sausage-shaped" pancreas, thickening of the bile ducts and a retroperitoneal mass around the aorta. Pancreatic biopsy shows dense lymphocytes and plasma cells, swirling (storiform) fibrosis and inflammation of veins that obliterates them. Many plasma cells stain for one antibody subclass.',
 labs:[['Serum IgG4','480 mg/dL (high)'],['Total bilirubin','5.2 mg/dL'],['CA 19-9','Mildly high'],['Lipase','Normal']],
 ask:'Which statement best describes this disease and its usual treatment?',
 c:[
  ['Pancreatic adenocarcinoma with perineural invasion', 'Biopsy shows inflammation and fibrosis, not carcinoma.'],
  ['Chronic alcoholic pancreatitis', 'Alcoholic pancreatitis causes calcifications and no IgG4 plasma cells.'],
  ['Primary sclerosing cholangitis with ulcerative colitis', 'PSC lacks IgG4-rich infiltrates and does not respond to steroids.'],
  ['IgG4-related disease, a fibroinflammatory condition with IgG4-positive plasma cells, storiform fibrosis and obliterative phlebitis, which usually responds to corticosteroids', 'Correct. IgG4-related disease can affect the pancreas (autoimmune pancreatitis type 1), bile ducts, salivary and lacrimal glands (formerly Mikulicz syndrome), retroperitoneum (retroperitoneal fibrosis), thyroid (Riedel thyroiditis), kidneys and aorta. Histology: lymphoplasmacytic infiltrate rich in IgG4+ plasma cells, storiform fibrosis, obliterative phlebitis. It can mimic cancer. Steroids work well; rituximab for relapse.'],
  ['Sarcoidosis with noncaseating granulomas', 'Granulomas are not described.'],
  ['Sjögren syndrome with lymphoma', 'Sjögren causes dry eyes and mouth with anti-Ro/La antibodies.']
 ], a:3,
 k:'IgG4-related disease: autoimmune pancreatitis, sclerosing cholangitis, salivary/lacrimal swelling, retroperitoneal fibrosis, Riedel thyroiditis; IgG4+ plasma cells, storiform fibrosis, obliterative phlebitis; steroid-responsive.'
},
{
 id:'mu53', s:'Multisystem', d:'Biochemistry',
 q:'A 45-year-old woman with short bowel syndrome after multiple bowel resections receives all her nutrition intravenously through a central catheter for 2 years. She now has fatigue, jaundice and an enlarged liver. She also had a recent fever with chills that started within minutes of each infusion. Blood cultures from the catheter grow budding yeast.',
 labs:[['ALT','110 U/L'],['Alkaline phosphatase','420 U/L'],['Total bilirubin','3.8 mg/dL'],['Glucose (during infusion)','240 mg/dL'],['Triglycerides','310 mg/dL']],
 ask:'Which set of complications fits long-term total parenteral nutrition?',
 c:[
  ['Vitamin overload with bone growth', 'This is not a typical TPN complication.'],
  ['Hypoglycemia, bowel overgrowth and kidney stones only', 'Hyperglycemia is more typical during infusion.'],
  ['Catheter-related bloodstream infections (including Candida), parenteral nutrition–associated cholestatic liver disease, hyperglycemia and gallstones', 'Correct. TPN complications: line infections (staphylococci, Candida), thrombosis, hyperglycemia (dextrose load), refeeding syndrome (hypophosphatemia), electrolyte and trace element problems, cholestasis and fatty liver (from lack of enteral feeding, lipid emulsions, excess calories), and gallstones and sludge (gallbladder stasis without CCK release). Enteral nutrition is preferred when possible.'],
  ['Strengthened gut mucosa from rest', 'The gut mucosa atrophies without enteral feeding.'],
  ['Increased gallbladder contraction', 'Lack of enteral feeding reduces CCK and gallbladder emptying.'],
  ['Pancreatitis from excess lipase', 'TPN does not cause excess lipase.']
 ], a:2,
 k:'TPN complications: line infection (staph, Candida), thrombosis, hyperglycemia, refeeding syndrome, cholestasis/steatosis, gallbladder sludge/stones (↓CCK), gut mucosal atrophy.'
},
{
 id:'mu54', s:'Multisystem', d:'Microbiology',
 q:'During winter in a crowded refugee camp with poor hygiene, a 40-year-old man has a sudden high fever, severe headache and muscle aches. Five days later, a rash appears on his trunk and spreads outward to the arms and legs, sparing the palms, soles and face. He is confused. Many people in the camp have body lice.',
 labs:[['Platelets','88,000/μL'],['Sodium','131 mEq/L'],['Weil-Felix test','Positive (OX19)'],['Serology','Rickettsia prowazekii IgM positive']],
 ask:'Which statement best describes this disease?',
 c:[
  ['Measles', 'Measles rash starts on the face and has prodromal cough and Koplik spots.'],
  ['Meningococcemia', 'Meningococcemia causes petechiae and shock within hours.'],
  ['Epidemic typhus, caused by an obligate intracellular rickettsia spread by body louse feces, with a rash that begins centrally and spreads outward', 'Correct. Rickettsia prowazekii causes epidemic typhus, spread by body lice (louse feces scratched into skin) in crowded, unhygienic conditions; flying squirrels are another reservoir. Rickettsiae infect endothelial cells, causing vasculitis. Rash starts on the trunk and spreads outward, sparing palms and soles (unlike Rocky Mountain spotted fever, which starts on wrists and ankles and spreads inward). Treat with doxycycline. Recrudescence (Brill-Zinsser) can occur years later.'],
  ['Louse-borne relapsing fever caused by Borrelia recurrentis', 'Relapsing fever has recurring fevers without this centrifugal rash.'],
  ['Rocky Mountain spotted fever, spread by ticks with a rash starting on the palms and soles', 'RMSF rash starts at wrists and ankles and spreads inward.'],
  ['Endemic (murine) typhus, spread by fleas from rats', 'Murine typhus is milder and spread by fleas.']
 ], a:2,
 k:'Epidemic typhus: R prowazekii, body louse feces, crowding; rash central → peripheral, spares palms/soles; doxycycline; Brill-Zinsser recrudescence. RMSF: tick, rash peripheral → central incl. palms/soles.'
},
{
 id:'mu56', s:'Multisystem', d:'Pathology',
 q:'A 66-year-old man has fatigue, swelling of his legs and shortness of breath. He has an enlarged tongue with indentations from his teeth, purple bruising around his eyes after coughing, and numbness in his feet and both hands at night. Echocardiogram shows thick ventricular walls, a "sparkling" myocardium and poor relaxation, but the ECG shows low voltage. Abdominal fat pad biopsy stains with Congo red and shows apple-green birefringence.',
 labs:[['Urine protein','6 g/day'],['Albumin','2.4 g/dL'],['Serum free light chains','Lambda markedly high, abnormal ratio'],['Bone marrow plasma cells','12% (clonal lambda)'],['Troponin','Mildly high']],
 ask:'Which statement best explains his multisystem disease?',
 c:[
  ['Beta-2 microglobulin from dialysis', 'He is not on dialysis.'],
  ['Serum amyloid A from chronic inflammation', 'He has no chronic inflammation and has a monoclonal light chain.'],
  ['Misfolded immunoglobulin light chains from a plasma cell clone deposit as beta-pleated sheet fibrils in many organs', 'Correct. AL (primary) amyloidosis comes from a plasma cell dyscrasia producing light chains (more often lambda). Deposits affect heart (restrictive cardiomyopathy with thick walls but low ECG voltage), kidney (nephrotic syndrome), nerves (neuropathy, carpal tunnel), tongue (macroglossia), blood vessels (periorbital purpura) and gut. Congo red shows apple-green birefringence. Treat the plasma cell clone (for example, bortezomib-based therapy).'],
  ['Hypertrophic cardiomyopathy from a sarcomere mutation', 'HCM has high ECG voltage and no systemic deposits.'],
  ['Iron overload from hemochromatosis', 'Iron does not stain with Congo red.'],
  ['Wild-type transthyretin in the heart only', 'Senile ATTR does not cause nephrotic syndrome or macroglossia.']
 ], a:2,
 k:'AL amyloidosis: light chains (lambda > kappa) from plasma cell clone; heart (thick walls, low voltage), kidney (nephrotic), neuropathy, macroglossia, periorbital purpura; Congo red apple-green birefringence.'
},
{
 id:'mu55', s:'Multisystem', d:'Pharmacology',
 q:'A 58-year-old man with hypertension is brought to the emergency department after accidentally taking extra tablets of his extended-release verapamil. He is drowsy but arousable. His heart rate is 38/min and blood pressure 72/40 mm Hg. His lungs are clear. ECG shows sinus bradycardia with a prolonged PR interval. His blood glucose is high even though he does not have diabetes.',
 labs:[['Glucose','248 mg/dL'],['Potassium','4.1 mEq/L'],['Lactate','4.2 mmol/L'],['Calcium','9.0 mg/dL']],
 ask:'Which mechanism explains his high glucose, and which therapy targets the cause of his heart failure to pump?',
 c:[
  ['Increased glucagon release; give glucagon alone', 'Glucagon helps beta-blocker toxicity more; hyperglycemia here comes from reduced insulin release.'],
  ['Insulin resistance from cortisol; give hydrocortisone', 'Stress hormones play a minor role.'],
  ['Sodium channel blockade; give sodium bicarbonate', 'This treats tricyclic antidepressant toxicity with wide QRS.'],
  ['Beta-blocker toxicity; give atropine alone', 'Beta-blocker toxicity tends to cause low glucose; atropine is often insufficient.'],
  ['L-type calcium channel blockade in pancreatic beta cells reduces insulin release; high-dose insulin with glucose improves heart muscle use of glucose and contractility', 'Correct. Non-dihydropyridine calcium channel blockers (verapamil, diltiazem) block L-type channels in the SA and AV nodes and myocardium (bradycardia, AV block, poor contractility) and in vessels (hypotension). Blocking beta-cell calcium entry reduces insulin release, causing hyperglycemia (unlike beta-blocker toxicity, which tends to cause hypoglycemia). Treatment includes IV calcium, high-dose insulin–euglycemia therapy (the stressed heart depends on glucose), vasopressors and lipid emulsion in refractory cases.'],
  ['Digoxin toxicity; give digoxin immune Fab', 'Digoxin causes hyperkalemia and arrhythmias, not hyperglycemia.']
 ], a:4,
 k:'Non-DHP CCB toxicity (verapamil, diltiazem): bradycardia, AV block, hypotension, hyperglycemia (↓insulin release). Treat IV calcium, high-dose insulin–euglycemia, vasopressors, lipid emulsion. Beta-blocker toxicity: hypoglycemia, glucagon.'
}
);

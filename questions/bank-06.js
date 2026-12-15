// Question bank, batch 06. Same format as questions-original.js; see tools/topic_map.tsv for the topic of each id.
// Written for this app (MIT License). Not yet reviewed by a physician.
window.ORIGINAL_QUESTIONS=window.ORIGINAL_QUESTIONS||[];
window.ORIGINAL_QUESTIONS.push(
{
 id:'bc51', s:'Biochem & genetics', d:'Biochemistry',
 q:'A laboratory studies the regulation of cholesterol synthesis in cultured human hepatocytes using deuterium incorporation to measure the rate of sterol synthesis and immunoblotting to measure the abundance of pathway proteins. When the cells are grown in medium containing 10% serum rich in low-density lipoprotein, sterol synthesis falls by 85% within 12 hours, the abundance of the rate-limiting enzyme falls through both reduced transcription and accelerated sterol-dependent degradation of the enzyme at the endoplasmic reticulum membrane, and cell-surface low-density lipoprotein receptors measured by labelled ligand binding fall by 70%. When the same cells are transferred to lipoprotein-deficient, cholesterol-free medium, a membrane-bound transcription factor resident in the endoplasmic reticulum is escorted to the Golgi by its sterol-sensing chaperone, where two sequential proteolytic cleavages release the amino-terminal basic helix-loop-helix domain, which enters the nucleus, binds sterol regulatory elements and increases transcription of both the rate-limiting enzyme of the pathway and the low-density lipoprotein receptor gene; synthesis and receptor number both rise markedly. Finally, adding a competitive inhibitor that is a structural analogue of the enzyme\'s substrate and binds its active site with roughly 1,000-fold higher affinity than the natural substrate reduces sterol synthesis by 90% and, through the same transcriptional response to the resulting fall in intracellular sterol, increases cell-surface low-density lipoprotein receptor number by 150%, increasing clearance of lipoprotein particles from the medium.',
 labs:[['Synthesis in LDL-rich serum','−85%'],['LDL receptors in LDL-rich serum','−70%'],['Transcription factor location when sterols are high','Endoplasmic reticulum'],['Site of proteolytic activation','Golgi'],['Cleavage events','Two, sequential'],['Nuclear target sequence','Sterol regulatory element'],['Genes induced','Rate-limiting enzyme and LDL receptor'],['Inhibitor mechanism','Competitive, substrate analogue'],['Synthesis with inhibitor','−90%'],['LDL receptors with inhibitor','+150%']],
 ask:'Which enzyme is rate-limiting, and how is it regulated by sterols?',
 c:[
  ['HMG-CoA reductase; low cellular sterol activates SREBP-2, which increases its transcription and LDL receptor expression', 'Correct. Cholesterol synthesis occurs in the cytosol and ER from acetyl-CoA. HMG-CoA reductase converts HMG-CoA to mevalonate (rate-limiting; NADPH-dependent). Low sterol lets SCAP escort SREBP-2 to the Golgi, where it is cleaved and activates genes for HMG-CoA reductase and LDL receptor. High sterol speeds reductase degradation. Insulin activates it; glucagon inhibits. Statins inhibit it competitively.'],
  ['Acetyl-CoA carboxylase; citrate activates it', 'This is rate-limiting for fatty acid synthesis.'],
  ['Squalene epoxidase; insulin inhibits it', 'This enzyme is a later step, the target of terbinafine in fungi.'],
  ['HMG-CoA synthase; high sterol activates it', 'Cytosolic HMG-CoA synthase is not rate-limiting.'],
  ['Lecithin-cholesterol acyltransferase; LDL activates it', 'LCAT esterifies cholesterol in HDL.'],
  ['7-alpha-hydroxylase; cholesterol inhibits it', 'This is rate-limiting for bile acid synthesis.']
 ], a:0,
 k:'Cholesterol synthesis: HMG-CoA reductase (rate-limiting; ↑insulin, ↓glucagon, ↓sterol via SREBP-2 regulation). Statins inhibit it → ↑LDL receptors.'
},
{
 id:'bc52', s:'Biochem & genetics', d:'Genetics',
 q:'A 62-year-old man is referred with a 3-year history of progressive neurologic decline. He first noticed a tremor of the right hand that is absent at rest but appears and worsens as he reaches for a cup, with overshoot on the last few centimetres; the tremor is now bilateral and he spills liquids. He has become unsteady, walks with a broad base, cannot perform tandem gait, and has fallen four times in the past year. His wife reports word-finding difficulty, loss of the thread of conversations and poor short-term recall over 2 years, and he has stopped managing the household accounts. Examination shows bilateral intention tremor, dysmetria on finger-to-nose and heel-to-shin testing, dysdiadochokinesia, gaze-evoked nystagmus, a wide-based ataxic gait, mildly increased tone with brisk reflexes and reduced vibration sense at the toes; there is no resting tremor, no bradykinesia and no rigidity of the parkinsonian type. MRI of the brain shows symmetric T2 hyperintensity of the middle cerebellar peduncles with cerebellar and generalized cerebral volume loss and patchy periventricular white matter change. His 38-year-old daughter entered menopause at 36 after 3 years of irregular cycles and was found to have a raised follicle-stimulating hormone. Her 6-year-old son has intellectual disability, autistic features, a long narrow face with a prominent jaw, large protuberant ears, joint hypermobility and macroorchidism. Repeat-primed polymerase chain reaction with Southern blot confirmation shows 90 CGG repeats in the 5-prime untranslated region of FMR1 in the man, unmethylated, with normal FMR1 messenger RNA raised 3-fold and reduced FMRP.',
 labs:[['CGG repeat number (patient)','90, unmethylated'],['Normal repeat range','Under 45'],['Full mutation range','Over 200'],['FMR1 messenger RNA','Elevated 3-fold'],['FMRP level','Reduced'],['MRI','Middle cerebellar peduncle T2 hyperintensity'],['Tremor type','Intention'],['Daughter','Menopause at 36, raised FSH'],['Grandson','Intellectual disability, macroorchidism'],['Transmission to grandson','Through the daughter']],
 ask:'Which statement best explains this family\'s findings?',
 c:[
  ['Premutations cause no disease', 'Premutations can cause FXTAS and ovarian insufficiency.'],
  ['The man has a premutation that causes FXTAS and primary ovarian insufficiency in carriers, and it can expand to a full mutation when passed through a female', 'Correct. FMR1 CGG repeats: normal <45; premutation 55–200; full mutation >200 (hypermethylation, silencing of FMR1, fragile X syndrome). Premutation carriers can develop fragile X–associated tremor/ataxia syndrome (older men) and fragile X–associated primary ovarian insufficiency (women) from toxic RNA. Expansion to a full mutation occurs during maternal transmission.'],
  ['The man has fragile X syndrome', 'He has a premutation, not a full mutation.'],
  ['The repeats encode excess glutamine in the protein', 'CGG repeats are in the untranslated region.'],
  ['The grandson inherited a deletion of chromosome 15', 'Fragile X is a trinucleotide repeat on the X chromosome.'],
  ['Expansion occurs mainly through paternal transmission', 'FMR1 expansion occurs through the mother; Huntington expands through the father.']
 ], a:1,
 k:'FMR1 CGG: premutation (55–200) → FXTAS (older men), primary ovarian insufficiency (women); expands to full mutation (>200, methylation, fragile X syndrome) through maternal transmission.'
},
{
 id:'bc53', s:'Biochem & genetics', d:'Biochemistry',
 q:'Researchers study the synthesis of a pancreatic digestive enzyme in a cell-free system made from wheat germ extract. When the mRNA for the enzyme is translated in the extract alone, the protein produced is about 20 amino acids longer than the enzyme purified from pancreatic juice, and it stays in solution. When dog pancreas rough microsomes (ER vesicles) are added at the start of translation, the protein is found inside the vesicles, is protected from added protease, and has the same length as the mature secreted enzyme. When the microsomes are added only after translation is complete, the longer protein stays outside the vesicles and is digested by the added protease. In a further experiment, an antibody that blocks a cytosolic ribonucleoprotein particle is added together with the microsomes at the start of translation, and the longer protein again stays outside the vesicles.',
 ex:[{t:'table',title:'Results',head:['Condition','Protein size','Location','Protease-protected?'],rows:[['No microsomes','Longer','Outside','No'],['Microsomes at start','Mature size','Inside vesicles','Yes'],['Microsomes after translation','Longer','Outside','No'],['Microsomes at start + blocking antibody','Longer','Outside','No']]}],
 ask:'Which statement best explains these results?',
 c:[
  ['The completed protein is unfolded by chaperones and imported after translation through the TOM/TIM complex', 'TOM/TIM import proteins into mitochondria after translation; these are ER microsomes and import after translation failed.'],
  ['A nuclear localization signal is cleaved by proteases inside the microsomes', 'Nuclear localization signals are not cleaved and direct proteins to the nucleus.'],
  ['An N-terminal signal sequence is recognized during translation by the signal recognition particle, which brings the ribosome to the ER membrane; the signal is cleaved as the protein enters the ER lumen', 'Correct. Secreted, lysosomal and membrane proteins begin with a hydrophobic N-terminal signal peptide. As it leaves the ribosome, the signal recognition particle (SRP, a cytosolic ribonucleoprotein) binds it, pauses translation and docks the ribosome on the SRP receptor and translocon in the rough ER. The chain is threaded into the lumen during translation (cotranslational), and signal peptidase removes the signal, giving the shorter mature protein. Adding microsomes after translation is too late, and blocking SRP prevents targeting.'],
  ['A C-terminal KDEL sequence returns the protein to the ER after it is fully made', 'KDEL retrieves ER-resident proteins from the Golgi; it does not mediate entry or explain loss of 20 N-terminal amino acids.'],
  ['Mannose-6-phosphate added in the Golgi directs the protein into the vesicles', 'Mannose-6-phosphate targets lysosomal enzymes after the ER; it would not explain cleavage during translation.'],
  ['The extra amino acids are removed by the proteasome after ubiquitination', 'Proteasomes destroy whole proteins; they do not trim a signal peptide inside ER vesicles.']
 ], a:2,
 k:'Secretory protein targeting: N-terminal signal peptide → SRP pauses translation, docks at ER → cotranslational entry, signal peptidase cleaves; failure leaves protein in cytosol.'
},
{
 id:'bc54', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 6-day-old boy is brought to the emergency department because of poor feeding, vomiting and increasing sleepiness for 2 days. He was born at term after an uncomplicated pregnancy and was well for the first 3 days while breastfeeding. He is now lethargic and breathing rapidly and deeply. His temperature is 36.4°C, pulse is 168/min and respirations are 64/min. He has poor tone and a weak suck. Newborn screening results are pending. Intravenous dextrose and fluids are started. Urine organic acid analysis shows a large amount of one dicarboxylic acid. Serum vitamin B12 and homocysteine levels are normal. Enzyme studies in cultured fibroblasts show near-absent activity of a mitochondrial enzyme that needs adenosylcobalamin as a cofactor.',
 labs:[['Arterial pH','7.14'],['Serum bicarbonate','8 mEq/L'],['Anion gap','28 mEq/L'],['Ammonia','310 µmol/L (normal <50)'],['Glucose','52 mg/dL'],['Urine ketones','Large'],['Blood lactate','2.8 mmol/L'],['Plasma glycine','Elevated'],['Neutrophils','900/µL']],
 ask:'The deficient enzyme normally converts which substrate to which product?',
 c:[
  ['Carbamoyl phosphate and ornithine to citrulline', 'Ornithine transcarbamylase deficiency causes hyperammonemia with respiratory alkalosis and orotic aciduria, not a severe anion gap acidosis.'],
  ['L-methylmalonyl-CoA to succinyl-CoA, the step that lets odd-chain fatty acids and some amino acids enter the TCA cycle', 'Correct. This is methylmalonic acidemia from methylmalonyl-CoA mutase deficiency. Valine, isoleucine, methionine, threonine, odd-chain fatty acids and cholesterol side chains are broken down to propionyl-CoA, which is carboxylated (biotin) to methylmalonyl-CoA and then isomerized by the mutase (adenosylcobalamin) to succinyl-CoA. Blocked flow causes ketoacidosis, hyperammonemia (organic acids inhibit N-acetylglutamate synthase), hypoglycemia and marrow suppression. Normal B12 and homocysteine point to a mutase defect rather than B12 deficiency. Treatment is a low-protein diet restricting these amino acids, carnitine and sometimes hydroxocobalamin.'],
  ['Pyruvate to acetyl-CoA, using thiamine pyrophosphate', 'PDH deficiency causes lactic acidosis with high pyruvate and alanine, not methylmalonic aciduria.'],
  ['Homocysteine to methionine, using methylcobalamin', 'Methionine synthase defects raise homocysteine, which is normal here.'],
  ['Branched-chain α-keto acids to their acyl-CoA derivatives', 'Maple syrup urine disease raises leucine, isoleucine and valine and gives sweet-smelling urine.'],
  ['Medium-chain acyl-CoA to enoyl-CoA', 'MCAD deficiency causes hypoketotic hypoglycemia; this infant has large ketones.'],
  ['Propionyl-CoA to methylmalonyl-CoA, using biotin as a cofactor', 'That is propionyl-CoA carboxylase (propionic acidemia); it uses biotin, not adenosylcobalamin, and methylmalonic acid would not build up.']
 ], a:1,
 k:'Methylmalonic acidemia: methylmalonyl-CoA mutase (adenosyl-B12) defect → ketoacidosis, hyperammonemia, neutropenia in newborns; propionyl-CoA → methylmalonyl-CoA → succinyl-CoA.'
},
{
 id:'bc55', s:'Biochem & genetics', d:'Genetics',
 q:'A genetic counselor is asked to provide estimates for a public health program in a large, randomly mating national population that can be treated as being in Hardy-Weinberg equilibrium for the locus in question. The condition under consideration is X-linked recessive, caused by loss-of-function variants in a single gene on the X chromosome, and is diagnosed in approximately 1 in 10,000 newborn boys. The condition is fully penetrant in males who carry a variant allele on their single X chromosome, female heterozygotes are clinically unaffected because of the presence of a normal allele on the second X chromosome, and skewed X inactivation severe enough to produce disease in heterozygotes is sufficiently rare to be disregarded for this calculation. Importantly, the condition does not reduce reproductive fitness: affected males survive to adulthood and have the same number of children as unaffected men, so no selection against the allele occurs. New mutations arise at a negligible rate and can be ignored, there is no immigration or population substructure, mating with respect to this locus is random, and the allele frequency has been stable over many generations. The program wishes to publish three figures: the frequency of the disease-causing allele in the population, the proportion of women in the population who are heterozygous carriers, and the expected proportion of women who are homozygous and therefore affected.',
 labs:[['Affected newborn boys','1 in 10,000'],['Inheritance','X-linked recessive'],['Penetrance in males','Complete'],['Heterozygous females','Unaffected'],['Skewed X inactivation','Disregarded'],['Effect on reproductive fitness','None'],['New mutation rate','Negligible'],['Mating','Random'],['Population substructure','None'],['Allele frequency over generations','Stable']],
 ask:'Which set of estimates is most accurate?',
 c:[
  ['Allele frequency 1/10,000; carrier women 1/10,000; affected women 1/20,000', 'Carrier women are about twice the allele frequency, and affected women are q².'],
  ['Allele frequency 1/100; carrier women 1/50; affected women 1/10,000', 'Taking the square root is used for autosomal recessive diseases, not for male frequency in X-linked disease.'],
  ['Allele frequency 1/5,000; carrier women 1/2,500; affected women 1/25,000,000', 'The male frequency equals q, not 2q.'],
  ['The frequencies cannot be estimated because X-linked disorders do not follow Hardy-Weinberg', 'Hardy-Weinberg can be applied to X-linked loci with the male frequency equal to q.'],
  ['Allele frequency 1/10,000; carrier women 1/5,000; affected women 1/5,000', 'Affected women need two copies of the allele, giving q².'],
  ['Allele frequency 1/20,000; carrier women 1/10,000; affected women 1/400,000,000', 'This halves the allele frequency incorrectly.'],
  ['Allele frequency 1/10,000; frequency of carrier women about 1/5,000; frequency of affected women about 1/100,000,000', 'Correct. For X-linked recessive disorders, males have one X, so the frequency of affected males equals the allele frequency (q = 1/10,000). Carrier females occur at 2pq ≈ 2q = 1/5,000, and affected females at q² = 1/100,000,000, which is why affected females are so rare. For an autosomal recessive disease, by contrast, the disease frequency equals q² and carriers are about 2√(frequency).']
 ], a:6,
 k:'X-linked Hardy-Weinberg: affected male frequency = q; carrier females ≈ 2q; affected females = q². Autosomal recessive: disease = q², carriers ≈ 2q.'
},
{
 id:'bc56', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 6-day-old boy born at term to Old Order Mennonite parents who are distantly related was entirely well for the first 3 days of life, feeding and behaving normally and discharged at 36 hours. On day 4 he began to feed poorly, taking only half his usual volume, and vomited after most feeds. By day 5 his mother noticed that he alternated between episodes of marked extensor stiffness with fisting and arching, and intervals of profound floppiness with a weak cry, in a pattern she describes as cycling every few hours. Today he has had two generalized seizures and is lethargic between them, with a bulging anterior fontanelle, opisthotonic posturing, poor suck and absent Moro reflex. His mother and the nurse both remark on a distinctive sweet odor, likened to burnt sugar or maple syrup, in his diaper and most strongly in his cerumen. There is no fever, the anterior fontanelle is not sunken, and a full septic screen including blood culture, urine culture and cerebrospinal fluid analysis shows no organisms and no pleocytosis. A sibling died at 9 days of age with a similar illness and no diagnosis. Newborn screening by tandem mass spectrometry, reported today, shows a markedly elevated sum of three amino acids, and quantitative plasma amino acids confirm marked elevation of leucine with lesser elevations of isoleucine and valine; alloisoleucine, which is pathognomonic, is present at 42 µmol/L. Urine dinitrophenylhydrazine testing is positive and brain MRI shows symmetric cytotoxic edema of the deep cerebellar white matter, brainstem and internal capsule.',
 labs:[['Plasma leucine','2,180 µmol/L'],['Plasma isoleucine','410 µmol/L'],['Plasma valine','690 µmol/L'],['Alloisoleucine','42 µmol/L (normally absent)'],['Urine odor','Maple syrup / burnt sugar'],['Dinitrophenylhydrazine test','Positive'],['Arterial pH','7.28'],['Anion gap','19'],['Cerebrospinal fluid','No pleocytosis, sterile'],['Brain MRI','Symmetric deep white matter edema']],
 ask:'Which enzyme complex is deficient, and which vitamin is a cofactor?',
 c:[
  ['Homogentisate oxidase; vitamin C', 'This causes alkaptonuria with dark urine.'],
  ['Ornithine transcarbamylase; no cofactor', 'This causes hyperammonemia with orotic aciduria.'],
  ['Cystathionine beta-synthase; pyridoxine', 'This causes homocystinuria.'],
  ['Pyruvate carboxylase; biotin', 'This causes lactic acidosis.'],
  ['Branched-chain alpha-ketoacid dehydrogenase; thiamine (B1) is one of its cofactors', 'Correct. Maple syrup urine disease (autosomal recessive) blocks breakdown of branched-chain amino acids (leucine, isoleucine, valine), so their alpha-ketoacids build up. Leucine is neurotoxic (cerebral edema, seizures). The complex uses thiamine, lipoate, CoA, FAD and NAD+ (like pyruvate dehydrogenase). Treat with restricted branched-chain amino acids; some respond to thiamine.'],
  ['Phenylalanine hydroxylase; tetrahydrobiopterin', 'This causes PKU with a musty odor.']
 ], a:4,
 k:'MSUD: branched-chain alpha-ketoacid dehydrogenase deficiency (cofactors thiamine, lipoate, CoA, FAD, NAD) → ↑leucine, isoleucine, valine; sweet urine, encephalopathy. Restrict BCAAs; thiamine.'
},
{
 id:'bc57', s:'Biochem & genetics', d:'Genetics',
 q:'A research laboratory sequences the full coding region of a single gene in three unrelated patients referred with the same autosomal recessive disorder, confirming in each case that both alleles carry the same change and that the parents are heterozygous carriers. In Patient 1, a single base substitution in exon 2 changes the sixth codon of the open reading frame from GAG to GTG; the resulting protein is produced in normal amounts and is of normal length, but the substituted residue lies in a surface pocket and the protein polymerizes abnormally under defined conditions. In Patient 2, a single base substitution in exon 4 changes a codon from CAG to UAG in the messenger RNA; immunoblotting shows a truncated protein product in minimal quantity, and quantitative polymerase chain reaction shows that the transcript is present at only 20% of control levels, consistent with surveillance and degradation of the aberrant message. In Patient 3, a single base substitution in exon 7 changes a codon from CUU to CUC; both triplets specify leucine, and the protein is normal in amount, size, charge and specific activity in a functional assay, with no change in messenger RNA abundance or splicing on complementary DNA analysis. In none of the three patients is there any insertion or deletion, so the reading frame downstream of each change is preserved in every case, and none of the changes lies at a canonical splice site.',
 labs:[['Patient 1 codon change','GAG → GTG'],['Patient 1 protein','Full length, altered residue'],['Patient 2 codon change','CAG → UAG'],['Patient 2 protein','Truncated, minimal'],['Patient 2 transcript level','20% of control'],['Patient 3 codon change','CUU → CUC'],['Patient 3 encoded amino acid','Leucine in both'],['Patient 3 protein function','Normal'],['Insertions or deletions','None'],['Splice site involvement','None']],
 ask:'Which mutation types are found in patients 1, 2 and 3?',
 c:[
  ['Frameshift in patient 1, nonsense in patient 2, missense in patient 3', 'No insertion or deletion occurred, and patient 3 is silent.'],
  ['Splice-site mutation in patient 1', 'The change is within a codon in coding sequence.'],
  ['Nonsense in patient 1, missense in patient 2, silent in patient 3', 'Patient 2 has a stop codon (UAG).'],
  ['Missense in patient 1, nonsense in patient 2, silent in patient 3', 'Correct. Point mutations: silent (same amino acid, often at the third "wobble" position), missense (different amino acid; for example, sickle cell glutamate→valine), nonsense (creates a stop codon: UAA, UAG, UGA; truncated protein, often nonsense-mediated decay). Frameshifts (insertions/deletions not in multiples of 3) change all downstream codons.'],
  ['Missense in all three patients', 'Patient 2 creates a stop codon and patient 3 does not change the amino acid.'],
  ['Silent in patient 1, missense in patient 2, nonsense in patient 3', 'Patient 1 changes the amino acid.']
 ], a:3,
 k:'Point mutations: silent (same amino acid), missense (different amino acid), nonsense (stop codon: UAA, UAG, UGA). Frameshift = indel not multiple of 3. Sickle cell: Glu→Val missense.'
},
{
 id:'bs53', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A public health department compiles the annual statistics for a town with a stable mid-year population of 100,000 residents, with no appreciable in- or out-migration during the year and complete death registration audited against hospital and coroner records. During the calendar year, 500 residents met the case definition for a newly recognized respiratory illness, confirmed by a specific molecular assay; none of these illnesses began before the start of the year, and no prevalent cases existed at the start of the year because the pathogen had not previously circulated in the town. Of the 500 confirmed cases, 25 died and the illness was certified as the underlying cause of death in each of those 25 deaths. During the same calendar year, 900 residents died of all causes combined, including the 25 attributed to the new illness; the remaining 875 deaths were attributed to cardiovascular disease, cancer, injury and other causes in proportions similar to previous years. Among the 500 cases, 180 required hospital admission and 40 required mechanical ventilation. The department wishes to publish a short table reporting the severity of the illness among those who contracted it and the overall burden of death in the town, and a trainee is asked to supply the two figures using the appropriate numerators and denominators for each.',
 labs:[['Mid-year population','100,000'],['New confirmed cases','500'],['Deaths from the illness','25'],['Deaths from all causes','900'],['Prevalent cases at year start','0'],['Hospitalizations','180'],['Mechanical ventilation','40'],['Death registration','Complete'],['Net migration','Negligible'],['Observation period','1 calendar year']],
 ask:'What are the case fatality rate of the illness and the crude mortality rate of the town?',
 c:[
  ['Case fatality rate 0.025%; crude mortality rate 9 per 1,000', 'This divides illness deaths by the whole population.'],
  ['Case fatality rate 25%; crude mortality rate 9 per 100', 'These are incorrect calculations.'],
  ['Case fatality rate 2.8%; crude mortality rate 9 per 1,000', 'This divides illness deaths by all deaths.'],
  ['Case fatality rate 0.5%; crude mortality rate 0.9 per 1,000', 'These are off by a factor of 10.'],
  ['Case fatality rate 5%; crude mortality rate 0.25 per 1,000', 'This uses illness deaths for overall mortality.'],
  ['Case fatality rate 5%; crude mortality rate 9 per 1,000 per year', 'Correct. Case fatality rate = deaths from the disease / people with the disease = 25/500 = 5%; it measures disease severity. Crude mortality rate = all deaths / total population = 900/100,000 = 9 per 1,000 per year. Cause-specific mortality from this illness = 25/100,000 = 25 per 100,000.']
 ], a:5,
 k:'Case fatality rate = deaths from disease / cases (severity). Crude mortality = all deaths / population. Cause-specific mortality = deaths from disease / population.'
},
{
 id:'bs54', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'An occupational epidemiologist studies mortality among 4,000 men employed for at least 1 year at a chemical manufacturing plant handling aromatic amines, following them for 10 years through national death registries with complete ascertainment and only 1% loss to follow-up. Using age-specific and sex-specific death rates from the general population of the same country and the same calendar period, applied to the person-years accumulated in each 5-year age stratum of the cohort, 40 deaths would have been expected over the follow-up period. In fact, 60 deaths occurred among the workers. The investigators note two features of the workforce. First, applicants must pass a pre-employment medical examination including spirometry, an exercise tolerance assessment, and exclusion of anyone with known cardiac, respiratory, hepatic or renal disease or a disability that would prevent shift work, so that people in the poorest health never enter the cohort at all. Second, workers who become seriously ill during employment tend to leave the plant and are therefore less likely to accrue person-years at the ages when they are most likely to die. A reviewer asks the investigators to report the ratio of observed to expected deaths and to state the direction in which these selection features would be expected to bias that ratio relative to the true occupational excess risk.',
 labs:[['Cohort size','4,000 workers'],['Follow-up','10 years'],['Expected deaths','40'],['Observed deaths','60'],['Standardization','Age and sex specific'],['Loss to follow-up','1%'],['Pre-employment medical screen','Required'],['Exclusion of chronic disease at hire','Yes'],['Departure of workers who fall ill','Common'],['Comparison population','General population, same period']],
 ask:'What is the standardized mortality ratio, and how might hiring practices affect it?',
 c:[
  ['1.5; this proves the chemical caused the deaths', 'An SMR shows an association, not causation.'],
  ['1.5; the healthy worker effect would tend to make the observed ratio underestimate the true excess risk', 'Correct. SMR = observed deaths / expected deaths = 60/40 = 1.5 (50% more deaths than expected after adjusting for age and sex). The healthy worker effect is a selection bias: employed people are healthier than the general population, so comparisons with the general population tend to underestimate occupational risks.'],
  ['1.5; the healthy worker effect would make the ratio overestimate risk', 'Healthier workers lower observed deaths, hiding risk.'],
  ['20 extra deaths; hiring has no effect', 'The SMR is a ratio, and hiring selection matters.'],
  ['15 per 1,000; the healthy worker effect is recall bias', 'This is a crude rate, and the effect is selection bias.'],
  ['0.67; the healthy worker effect overestimates risk', 'SMR = 60/40, not 40/60, and the effect biases toward underestimation.']
 ], a:1,
 k:'SMR = observed/expected deaths (adjusted for age/sex). Healthy worker effect: selection bias making workers look healthier than the general population → underestimates occupational risk.'
},
{
 id:'bs55', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'After a wedding reception, 200 guests ate food; 150 ate chicken salad and 50 did not. Within 6 hours, many developed vomiting and cramps. Of those who ate chicken salad, 90 became ill. Of those who did not, 5 became ill. The table summarizes the data.',
 ex:[{t:'table',title:'Food history and illness',head:['Group','Ill','Not ill','Total'],rows:[['Ate chicken salad','90','60','150'],['Did not eat chicken salad','5','45','50'],['Total','95','105','200']]}],
 ask:'What are the attack rates and relative risk for chicken salad?',
 c:[
  ['Attack rate 95% vs 5%; relative risk 19', 'These use the number of ill people as the denominator.'],
  ['Attack rate 45% vs 2.5%; relative risk 18', 'These use the wrong denominators.'],
  ['Odds ratio 13.5; attack rate cannot be calculated', 'Attack rates can be calculated in a defined cohort; the odds ratio is not the asked measure.'],
  ['Attack rate 60% vs 10%; relative risk 0.17', 'This inverts the ratio.'],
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
  ['A point-source outbreak, with all cases exposed at one time and onset spread over one incubation period', 'Correct. A point-source epidemic curve rises sharply and falls within about one incubation period, with no secondary waves. The time from exposure to the peak estimates the median incubation period (here about 1–1.5 days, fitting Salmonella or norovirus). A continuous common source gives a plateau; propagated (person-to-person) spread gives successive waves spaced by the incubation period.'],
  ['A propagated outbreak with person-to-person spread', 'This would show successive peaks.'],
  ['A pandemic', 'A pandemic spreads across countries.'],
  ['A continuous common-source outbreak', 'This would show a plateau as exposure continues.'],
  ['A mixed outbreak with secondary cases', 'There are no later waves.'],
  ['An endemic pattern', 'Endemic disease has a steady baseline level.']
 ], a:0,
 k:'Epidemic curves: point source (single sharp peak within one incubation period), continuous common source (plateau), propagated (successive waves). Exposure-to-peak ≈ incubation period.'
},
{
 id:'bs57', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Public health planners preparing a national immunization strategy compare two infections circulating in a wholly susceptible population. Infection X is transmitted by the airborne route, remains infectious in room air for up to 2 hours after an infectious person has left, and has a basic reproduction number estimated from historical outbreak data at 15, meaning that one infectious case in a fully susceptible, well-mixed population generates on average 15 secondary cases. Infection Y is transmitted by respiratory droplets over short distances and has a basic reproduction number of 2 in the same population. Both infections confer lifelong immunity after natural infection or after successful vaccination, neither has a non-human reservoir, and neither has a carrier state. The vaccines available against each have an efficacy of about 95% against infection and against onward transmission after a complete course, with no waning over the time horizon considered. The planners must advise on the proportion of the population that must be immune for sustained transmission to cease, and then on the proportion that must actually be vaccinated to achieve that level of immunity given imperfect vaccine efficacy, bearing in mind that a substantial number of infants under 12 months, pregnant people and immunocompromised individuals cannot receive a live vaccine and depend on indirect protection.',
 labs:[['Infection X: basic reproduction number','15'],['Infection Y: basic reproduction number','2'],['Transmission route, X','Airborne, persists 2 hours'],['Transmission route, Y','Droplet'],['Vaccine efficacy (both)','About 95%'],['Immunity after infection','Lifelong'],['Non-human reservoir','None'],['Carrier state','None'],['Waning immunity','Not modelled'],['Groups unable to be vaccinated','Infants, pregnancy, immunocompromised']],
 ask:'Which statement about the herd immunity thresholds is correct?',
 c:[
  ['About 50% for both', 'The threshold depends on R0.'],
  ['The threshold is higher for Y because it spreads more slowly', 'A lower R0 means a lower threshold.'],
  ['About 93% for infection X and 50% for infection Y, so X needs much higher vaccine coverage', 'Correct. Herd immunity threshold = 1 − 1/R0. For R0 = 15: 1 − 1/15 ≈ 0.93. For R0 = 2: 1 − 1/2 = 0.50. Highly contagious infections such as measles (R0 12–18) need over 90% immunity, so even small drops in vaccine coverage allow outbreaks. Herd immunity protects those who cannot be vaccinated (infants, immunocompromised).'],
  ['About 15% for X and 2% for Y', 'This confuses R0 with the threshold.'],
  ['About 7% for X and 50% for Y', 'This uses 1/R0, not 1 − 1/R0.'],
  ['100% for both because the vaccine is not perfect', 'Herd immunity does not require 100%.']
 ], a:2,
 k:'Herd immunity threshold = 1 − 1/R0. Measles (R0 ~12–18) needs >90% immunity. Protects those who cannot be vaccinated.'
},
{
 id:'bs58', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A national health ministry with limited resources must choose between two proposed population screening programs. Proposal A concerns a cancer with an incidence of 60 per 100,000 per year and a well-characterized preclinical detectable phase lasting on average 4 years, during which a non-invasive test with a sensitivity of 88% and a specificity of 96% can detect it; the test is acceptable to the public, with uptake above 70% in pilot programs, and three large randomized trials with 15 years of follow-up show a 22% reduction in disease-specific mortality among those invited to screening, with treatment of screen-detected early disease being markedly more effective than treatment of symptomatic disease. The program would cost 18,000 dollars per quality-adjusted life year gained. Proposal B concerns a disease with an incidence of 1 per 100,000 per year for which no disease-modifying treatment exists at any stage, using an invasive test requiring tissue sampling under sedation, with a sensitivity of 70% and a specificity of 85%, so that in the population to be screened the great majority of positive results would be false, each prompting further invasive investigation with a 1 in 500 risk of serious complication; no trial has examined whether screening changes any outcome. Both programs would cost the same to run. The ministry asks its advisory committee to justify its recommendation against a standard set of screening principles.',
 labs:[['Proposal A: incidence','60 per 100,000 per year'],['Proposal A: preclinical phase','About 4 years'],['Proposal A: test sensitivity/specificity','88%/96%'],['Proposal A: mortality reduction in trials','22%'],['Proposal A: cost per QALY','$18,000'],['Proposal B: incidence','1 per 100,000 per year'],['Proposal B: effective treatment','None'],['Proposal B: test','Invasive, sedation required'],['Proposal B: test sensitivity/specificity','70%/85%'],['Proposal B: outcome evidence','None']],
 ask:'Which principle best supports proposal A over proposal B?',
 c:[
  ['Rare diseases should be screened first because they are hard to diagnose', 'Low prevalence lowers PPV and raises false positives.'],
  ['Test invasiveness does not matter', 'Acceptability affects participation and harm.'],
  ['Screening is beneficial whenever any disease is found', 'Finding disease without effective treatment does not help.'],
  ['Screening is worthwhile when the disease is important, has a detectable preclinical phase, the test is accurate and acceptable, and early treatment improves outcomes', 'Correct. Screening criteria (Wilson-Jungner): important health problem, recognizable latent stage, acceptable and accurate test, effective treatment that works better when started early, and benefits that outweigh harms and cost. Screening for a rare disease with no treatment and a poor test causes harm through false positives and invasive follow-up. Beware lead-time and length-time bias in screening studies.'],
  ['Any test with high specificity is enough', 'All criteria must be met.'],
  ['Longer survival after screening proves benefit', 'Lead-time bias can make survival look longer without reducing deaths.']
 ], a:3,
 k:'Screening criteria: important disease, detectable preclinical phase, accurate acceptable test, effective early treatment, benefits > harms. Watch lead-time and length-time bias.'
},
{
 id:'cv84', s:'Cardiovascular', d:'Physiology',
 q:'A 72-year-old man comes to the emergency department because of 2 weeks of worsening dizziness, exertional fatigue and two episodes in which he nearly fainted while walking to his mailbox. He denies chest pain, palpitations, orthopnea and edema. He takes amlodipine and atorvastatin and specifically no beta-blocker, calcium channel blocker with nodal effects, digoxin or antiarrhythmic drug. He has no history of Lyme disease, cardiac surgery, rheumatic fever or sarcoidosis. Temperature is 36.8 C, pulse is 38/min and regular, respirations are 16/min, and blood pressure is 158/62 mm Hg. He is alert and in no distress at rest. On inspection of the neck veins with the patient at 45 degrees, the mean jugular venous pressure is 7 cm of water with a normal waveform most of the time, but every few beats there is an abrupt, very large single positive pulsation that rises to the angle of the jaw and is not synchronous with the carotid upstroke; these large pulsations occur irregularly and are not seen on every beat. The first heart sound varies markedly in loudness from beat to beat, from nearly inaudible to unusually loud, and there is no murmur, rub or gallop. The 12-lead ECG shows regular P waves at a rate of 80/min and regular wide QRS complexes at 38/min with a left bundle branch morphology, with the P waves marching through the tracing at a fixed interval and bearing no consistent relationship to the QRS complexes; some P waves fall within the QRS, some just before it with a short interval, and some after it. Echocardiography shows normal valves and an ejection fraction of 55%.',
 ex:[{t:'ecg',title:'Lead II',rhythm:'av3',rate:38}],
 labs:[['Atrial rate','80/min'],['Ventricular rate','38/min'],['PR relationship','None (complete dissociation)'],['QRS morphology','Wide, left bundle branch pattern'],['Left ventricular ejection fraction','55% (>=55)'],['Potassium','4.2 mEq/L (3.5-5.0)'],['Calcium','9.4 mg/dL (8.5-10.2)'],['TSH','2.2 microU/mL (0.4-4.0)'],['Lyme serology','Negative'],['Troponin I','0.02 ng/mL (<0.04)']],
 ask:'Which mechanism explains the large intermittent neck vein pulsations?',
 c:[
  ['Tricuspid regurgitation causing large v waves', 'This would be constant, not intermittent.'],
  ['Superior vena cava obstruction', 'SVC obstruction causes a nonpulsatile distended vein.'],
  ['Absent a waves from atrial fibrillation', 'P waves are present.'],
  ['Normal respiratory variation', 'These pulsations are not related to breathing.'],
  ['Constrictive pericarditis with a steep y descent', 'Kussmaul sign and steep y descent occur in constriction.'],
  ['The right atrium sometimes contracts while the tricuspid valve is closed during ventricular systole, sending blood back into the jugular veins (cannon a waves)', 'Correct. Jugular venous pulse: a wave = atrial contraction; c wave = tricuspid bulging during isovolumetric contraction; x descent = atrial relaxation; v wave = atrial filling with closed tricuspid; y descent = tricuspid opening. In third-degree AV block (AV dissociation), atria sometimes contract against a closed tricuspid valve, giving cannon a waves. They also occur in ventricular tachycardia and junctional rhythms. Tricuspid stenosis gives large a waves; tricuspid regurgitation gives large v waves.']
 ], a:5,
 k:'JVP: a (atrial contraction), c (tricuspid bulge), x (atrial relaxation), v (atrial filling), y (tricuspid opening). Cannon a waves = AV dissociation (3rd-degree block, VT). Large v = TR. Absent a = AF.'
},
{
 id:'cv85', s:'Cardiovascular', d:'Microbiology',
 q:'A 24-year-old man has had shortness of breath, fatigue and chest pain for 1 week, following a flu-like illness with fever and diarrhea 2 weeks ago. He has a third heart sound and crackles at both lung bases. ECG shows sinus tachycardia with diffuse T-wave changes. Echocardiogram shows a dilated left ventricle with reduced function. Cardiac MRI shows patchy enhancement under the epicardium. Endomyocardial biopsy shows lymphocytes with damage to nearby myocytes.',
 labs:[['Troponin I','4.2 ng/mL'],['BNP','880 pg/mL'],['ESR','42 mm/h'],['Viral PCR (biopsy)','Positive for an enterovirus']],
 ask:'Which organism most likely caused his illness?',
 c:[
  ['Corynebacterium diphtheriae', 'Diphtheria myocarditis follows a pharyngeal pseudomembrane.'],
  ['Coxsackievirus B, a nonenveloped single-stranded RNA picornavirus', 'Correct. Viral myocarditis is most often from enteroviruses such as coxsackie B (also adenovirus, parvovirus B19, HHV-6, SARS-CoV-2). Lymphocytic inflammation with myocyte damage causes chest pain, arrhythmias and heart failure; some cases progress to dilated cardiomyopathy. Coxsackie B also causes pleurodynia and pericarditis; coxsackie A causes herpangina and hand-foot-mouth disease.'],
  ['Streptococcus pyogenes', 'Rheumatic carditis follows strep throat with Aschoff bodies.'],
  ['Trypanosoma cruzi', 'Chagas disease is found in Latin America and causes chronic cardiomyopathy.'],
  ['Borrelia burgdorferi', 'Lyme carditis usually causes AV block after tick exposure.'],
  ['Staphylococcus aureus', 'This causes endocarditis, not lymphocytic myocarditis.']
 ], a:1,
 k:'Viral myocarditis: coxsackie B (enterovirus, picornavirus) most common; lymphocytic infiltrate with myocyte necrosis; heart failure, arrhythmia, dilated cardiomyopathy. Coxsackie B also: pleurodynia, pericarditis.'
},
{
 id:'cv86', s:'Cardiovascular', d:'Pathology',
 q:'A 45-year-old woman comes to the clinic because of new numbness and weakness in her right foot and left hand. She developed asthma at age 38, requiring escalating inhaled and intermittent oral corticosteroids, and has had chronic rhinosinusitis with recurrent nasal polypectomy twice in 4 years. Over the past 3 months she has had low-grade fevers, 7 kg of weight loss, migratory myalgias and worsening dyspnea, and in the past 3 weeks she has noticed that she catches her right toes on steps and cannot extend her left wrist. A purple spotted rash appeared on both shins 10 days ago. She has had no hemoptysis, no sinus crusting with bridge collapse, no hematuria and no oral or genital ulcers. Temperature is 37.9 C, pulse is 96/min, respirations are 22/min, and blood pressure is 134/82 mm Hg. There are scattered palpable purpuric papules 2 to 5 mm across over both shins and ankles, with two shallow ulcers. Neurologic examination shows right foot drop with weak ankle dorsiflexion and eversion and sensory loss over the dorsum of the right foot, and left wrist drop with sensory loss over the first dorsal web space, in a pattern of discrete named peripheral nerves rather than a stocking-glove distribution. Expiratory wheezes are heard diffusely. Chest radiograph shows patchy bilateral non-segmental infiltrates that differ in location from those on a film taken 6 weeks earlier. Echocardiography shows mild global hypokinesis with an ejection fraction of 48%. Biopsy of a purpuric lesion shows necrotizing small-vessel vasculitis with a dense eosinophilic infiltrate and extravascular granulomas with eosinophilic necrosis.',
 labs:[['Eosinophils','32% (1-6)'],['Absolute eosinophil count','4,800/mm3 (<500)'],['Total IgE','1,240 IU/mL (<100)'],['MPO-ANCA (p-ANCA)','Positive, 1:640'],['PR3-ANCA (c-ANCA)','Negative'],['Erythrocyte sedimentation rate','82 mm/h (0-15)'],['Creatinine','1.0 mg/dL (0.6-1.2)'],['Urinalysis','No blood or casts'],['Troponin I','0.08 ng/mL (<0.04)'],['Left ventricular ejection fraction','48% (>=55)']],
 ask:'Which diagnosis is most likely?',
 c:[
  ['Granulomatosis with polyangiitis', 'GPA lacks asthma and eosinophilia and is usually PR3-ANCA.'],
  ['Allergic bronchopulmonary aspergillosis', 'ABPA does not cause vasculitis with neuropathy.'],
  ['Microscopic polyangiitis', 'MPA lacks granulomas, asthma and eosinophilia.'],
  ['Polyarteritis nodosa', 'PAN spares the lungs and is ANCA-negative.'],
  ['Eosinophilic granulomatosis with polyangiitis (Churg-Strauss)', 'Correct. EGPA: asthma, sinusitis/nasal polyps, peripheral eosinophilia, migratory lung infiltrates, mononeuritis multiplex, palpable purpura, and heart involvement (a major cause of death). Necrotizing granulomatous small-vessel vasculitis with eosinophils. Often MPO-ANCA (p-ANCA) positive. Treat with steroids, mepolizumab (anti-IL-5).'],
  ['Hypereosinophilic syndrome without vasculitis', 'Biopsy shows vasculitis, and ANCA is positive.']
 ], a:4,
 k:'EGPA: asthma, nasal polyps, eosinophilia, migratory infiltrates, mononeuritis multiplex, purpura, cardiac involvement; granulomatous necrotizing vasculitis with eosinophils; MPO-ANCA (p-ANCA).'
},
{
 id:'cv87', s:'Cardiovascular', d:'Pharmacology',
 q:'A 58-year-old African American man comes to the heart failure clinic because of persistent breathlessness and reduced exercise capacity. He has nonischemic dilated cardiomyopathy with an ejection fraction of 30% diagnosed 4 years ago, and he has been on guideline-directed therapy for 2 years: lisinopril 40 mg daily, carvedilol 25 mg twice daily, spironolactone 25 mg daily and furosemide 40 mg twice daily. He takes every dose, restricts sodium to under 2 g daily, weighs himself each morning and attends cardiac rehabilitation. Despite this he becomes short of breath walking across a parking lot and climbing one flight of stairs, and he has had one admission for congestion in the past year. He has no angina, syncope or palpitations. Temperature is 36.8 C, pulse is 68/min and regular, respirations are 18/min, and blood pressure is 118/72 mm Hg. Jugular venous pressure is 8 cm of water, the apical impulse is displaced laterally, there is a soft S3, and the lungs are clear with trace ankle edema. Attempts to increase the lisinopril further caused symptomatic hypotension, and his creatinine and potassium leave little room for additional neurohormonal blockade. His cardiologist therefore adds a fixed-dose combination tablet containing two vasodilators with complementary hemodynamic effects: one acts principally on arteriolar smooth muscle through a cyclic GMP-dependent mechanism and may provoke reflex tachycardia and a lupus-like syndrome in slow acetylators, while the other is denitrated in vascular smooth muscle to liberate nitric oxide and acts predominantly on venous capacitance vessels. He is counseled that this combination has been shown in a randomized trial restricted to self-identified Black patients with advanced systolic heart failure to reduce mortality when added to standard therapy.',
 labs:[['Left ventricular ejection fraction','30% (>=55)'],['Creatinine','1.8 mg/dL (0.6-1.2)'],['Potassium','5.1 mEq/L (3.5-5.0)'],['Sodium','136 mEq/L (135-145)'],['B-type natriuretic peptide','520 pg/mL (<100)'],['Blood pressure','118/72 mm Hg'],['Heart rate','68/min'],['Hemoglobin','12.8 g/dL (13.5-17.5)'],['Antinuclear antibody (baseline)','Negative'],['Six-minute walk distance','284 m']],
 ask:'Why are these two drugs combined?',
 c:[
  ['Hydralazine reduces afterload while isosorbide dinitrate reduces preload, and the combination lowers mortality in this population', 'Correct. Hydralazine (arteriolar dilator, ↑cGMP) lowers afterload; isosorbide dinitrate (NO donor, venodilator) lowers preload. The combination improves survival in Black patients with HFrEF on standard therapy, and is an option if ACE inhibitors and ARBs are not tolerated. Hydralazine can cause reflex tachycardia and drug-induced lupus; nitrates cause headaches and tolerance.'],
  ['The combination increases heart rate to raise cardiac output', 'Reflex tachycardia is a side effect, not the goal.'],
  ['The combination blocks aldosterone', 'This describes spironolactone.'],
  ['Hydralazine reduces preload and isosorbide dinitrate reduces afterload', 'This is reversed.'],
  ['Both drugs block angiotensin II receptors', 'Neither is an ARB.'],
  ['Both drugs increase cardiac contractility', 'They are vasodilators, not inotropes.']
 ], a:0,
 k:'Hydralazine (arteriolar, ↓afterload; reflex tachycardia, drug-induced lupus) + isosorbide dinitrate (venodilator, ↓preload): ↓mortality in Black patients with HFrEF.'
},
{
 id:'cv88', s:'Cardiovascular', d:'Physiology',
 q:'A 25-year-old man is brought to the emergency department by ambulance 20 minutes after being stabbed in the medial left thigh during an altercation. Bystanders described pulsatile bleeding, and the paramedics estimate blood loss of approximately 1.5 L before a tourniquet controlled the hemorrhage en route. He has no medical problems, takes no medications and has no known bleeding disorder. He is awake, agitated and asking repeatedly for water. Temperature is 36.3 C, pulse is 128/min, respirations are 28/min, and blood pressure is 98/78 mm Hg. His skin is pale, cool and clammy, with a capillary refill time of 3 seconds and collapsed peripheral veins, and his jugular veins are flat with the head of the bed down. Breath sounds are equal and the abdomen is soft; focused ultrasound shows no intraperitoneal fluid, a small hyperdynamic left ventricle and a collapsible inferior vena cava. Urine output through a newly placed catheter is 10 mL of dark concentrated urine over the first 30 minutes. His hemoglobin drawn on arrival is 14.0 g/dL, which the trauma team notes does not yet reflect the magnitude of blood loss. Over the next 30 minutes, before any transfusion and with only 500 mL of crystalloid given, his pulse pressure remains narrow, his extremities remain cool, his urine sodium measures 8 mEq/L, and laboratory studies drawn serially show rising plasma renin activity, aldosterone and antidiuretic hormone with a falling hemoglobin as interstitial fluid is drawn into the vascular space.',
 labs:[['Hemoglobin (arrival)','14.0 g/dL (13.5-17.5)'],['Hemoglobin (1 hour)','10.6 g/dL'],['Pulse pressure','20 mm Hg (30-50)'],['Urine sodium','8 mEq/L'],['Urine output','10 mL/30 min (>=0.5 mL/kg/h)'],['Plasma renin activity','16.2 ng/mL/h (0.5-4.0)'],['Aldosterone','58 ng/dL (4-31)'],['Antidiuretic hormone','22 pg/mL (1-5)'],['Lactate','4.0 mmol/L (0.5-2.2)'],['Base deficit','-7 mEq/L (-2 to +2)']],
 ask:'Which combination of compensatory responses is occurring?',
 c:[
  ['Immediate drop in hemoglobin from the bleeding', 'Hemoglobin falls only after fluid shifts or infusion.'],
  ['Decreased renin release to protect the kidneys', 'Renin increases.'],
  ['Baroreceptor unloading increases sympathetic outflow (tachycardia, vasoconstriction, venoconstriction), and renin-angiotensin-aldosterone and ADH increase to retain salt and water', 'Correct. After hemorrhage, less stretch of carotid and aortic baroreceptors increases sympathetic tone: tachycardia, increased contractility, arteriolar and venous constriction (narrow pulse pressure, cool skin). Renal perfusion falls, increasing renin, angiotensin II, aldosterone and ADH. Fluid shifts from interstitium into capillaries over hours. Hemoglobin may stay normal at first because whole blood is lost.'],
  ['Peripheral vasodilation to improve tissue perfusion', 'Vasoconstriction occurs, giving cool skin.'],
  ['Decreased ADH to promote diuresis', 'ADH increases to retain water.'],
  ['Increased parasympathetic tone slowing the heart', 'The heart rate is high.']
 ], a:2,
 k:'Hemorrhage: ↓baroreceptor firing → ↑sympathetic (HR, contractility, vasoconstriction; narrow pulse pressure) + ↑RAAS and ADH; capillary fluid shift; Hb initially normal.'
},
{
 id:'cv89', s:'Cardiovascular', d:'Pathology',
 q:'A 6-year-old boy is brought to the clinic because of a rash and abdominal pain. Two weeks ago he had 4 days of sore throat, runny nose and low-grade fever that resolved. Five days ago his parents noticed raised reddish-purple spots on his buttocks and the backs of both legs that do not blanch when pressed and have become more numerous; the spots do not itch. Three days ago he began having intermittent crampy periumbilical pain lasting several minutes at a time, with two episodes of vomiting, and yesterday his parents saw dark streaks in the toilet. He has also complained of painful, swollen ankles and knees that make him reluctant to walk. He has had no high fever, no neck stiffness, no bleeding from the gums or nose, and no recent medications other than acetaminophen. Temperature is 37.4 C, pulse is 98/min, respirations are 22/min, and blood pressure is 104/64 mm Hg. There are numerous palpable purpuric papules 2 to 10 mm in diameter over the buttocks, posterior thighs and shins with a few over the elbows, sparing the trunk and face. Both ankles are swollen, warm and tender with painful limitation of movement, and there is periarticular edema of the dorsum of the feet. The abdomen is soft with periumbilical tenderness and no mass, rebound or guarding; stool is positive for occult blood. Platelet count, prothrombin time and activated partial thromboplastin time are normal. Urinalysis shows 30 red cells per high-power field with dysmorphic forms and occasional red cell casts, with 1+ protein. Skin biopsy of a purpuric lesion shows leukocytoclastic vasculitis of dermal postcapillary venules, and direct immunofluorescence shows granular deposits in the vessel walls.',
 labs:[['Platelet count','368,000/mm3 (150,000-450,000)'],['Prothrombin time','12 s (11-15)'],['Activated partial thromboplastin time','30 s (25-35)'],['Urinalysis','30 RBC/hpf, red cell casts, 1+ protein'],['Creatinine','0.5 mg/dL (0.3-0.7)'],['C3 and C4','Normal'],['Antistreptolysin O','Mildly elevated'],['Stool occult blood','Positive'],['Skin biopsy','Leukocytoclastic vasculitis'],['Direct immunofluorescence','Granular vessel wall deposits']],
 ask:'Which immune deposits are found in his vessel walls?',
 c:[
  ['Anti-platelet IgG', 'Platelets are normal.'],
  ['No immune deposits (pauci-immune)', 'Pauci-immune vasculitis is ANCA-associated.'],
  ['IgG anti-GBM antibodies', 'These cause Goodpasture syndrome.'],
  ['IgE bound to mast cells', 'This causes urticaria, not vasculitis.'],
  ['Cryoglobulins with hepatitis C', 'This affects adults with hepatitis C.'],
  ['IgA-containing immune complexes', 'Correct. IgA vasculitis (Henoch-Schönlein purpura) is the most common childhood vasculitis, often after a respiratory infection. Features: palpable purpura on buttocks and legs (normal platelets), arthritis, abdominal pain (risk of intussusception), and IgA nephropathy–like kidney disease. Deposits of IgA and C3 in small vessels. Usually self-limited.']
 ], a:5,
 k:'IgA vasculitis (HSP): child after URI; palpable purpura (buttocks/legs, normal platelets), arthritis, abdominal pain (intussusception), IgA nephropathy; IgA immune complex deposits.'
},
{
 id:'cv90', s:'Cardiovascular', d:'Biochemistry',
 q:'A 52-year-old man with a high-density lipoprotein cholesterol of 28 mg/dL, triglycerides of 340 mg/dL and a strong family history of premature coronary disease is started on high-dose immediate-release niacin, titrated to 1.5 g twice daily, in addition to a statin. Within 20 to 30 minutes of each dose, and most severely after the morning dose taken with coffee, he develops intense warmth that begins on the forehead and spreads over the face, neck, ears and upper trunk, with visible brick-red erythema, prickling and itching that lasts about 45 minutes and then fades completely; he has no urticaria, no lip or tongue swelling, no wheeze and no hypotension during these episodes, and his serum tryptase measured during an episode is normal. The reaction becomes somewhat less intense over several weeks of continued dosing and is markedly worse if he misses doses for 2 days and then restarts, or if he takes the dose with alcohol or a hot drink. His physician advises taking aspirin 325 mg 30 minutes before each dose and taking the niacin with a low-fat snack, after which the flushing is much reduced. Over 6 months of therapy his HDL cholesterol rises to 42 mg/dL and triglycerides fall to 180 mg/dL, but he also develops an acutely painful, swollen, erythematous first metatarsophalangeal joint, his fasting glucose rises, and his transaminases increase modestly.',
 labs:[['HDL cholesterol (before)','28 mg/dL (>40)'],['HDL cholesterol (after)','42 mg/dL'],['Triglycerides (before)','340 mg/dL (<150)'],['Triglycerides (after)','180 mg/dL'],['Serum tryptase during flush','3 ng/mL (<11)'],['Uric acid (before)','6.2 mg/dL (3.5-7.2)'],['Uric acid (after)','9.8 mg/dL'],['Fasting glucose (before)','96 mg/dL (70-100)'],['Fasting glucose (after)','124 mg/dL'],['ALT','68 U/L (10-40)']],
 ask:'Why does aspirin reduce his flushing?',
 c:[
  ['Aspirin blocks bradykinin breakdown', 'This describes ACE inhibitor effects.'],
  ['Aspirin blocks histamine release from mast cells', 'Aspirin does not block histamine.'],
  ['Aspirin causes vasoconstriction by blocking nitric oxide', 'Aspirin does not block NO.'],
  ['Niacin triggers release of prostaglandins (PGD2, PGE2) from skin cells, and aspirin blocks their synthesis by inhibiting cyclooxygenase', 'Correct. Niacin (vitamin B3) inhibits lipolysis in fat (via a GPR109A receptor), lowering VLDL and LDL and raising HDL. Flushing is from prostaglandin release in the skin and can be reduced with aspirin or NSAIDs. Other side effects: hyperuricemia (gout), hyperglycemia, hepatotoxicity. It no longer has a major role because it did not reduce events in trials on top of statins.'],
  ['Aspirin increases niacin metabolism in the liver', 'This is not the mechanism.'],
  ['Aspirin raises HDL to offset the flushing', 'Aspirin does not affect HDL.']
 ], a:3,
 k:'Niacin: ↓lipolysis, ↓VLDL/LDL, ↑HDL. Adverse: prostaglandin-mediated flushing (prevent with aspirin), hyperuricemia, hyperglycemia, hepatotoxicity.'
},
{
 id:'cv91', s:'Cardiovascular', d:'Anatomy',
 q:'A newborn boy, whose mother had poorly controlled diabetes during pregnancy, becomes deeply cyanotic within hours of birth. Oxygen does not improve his saturation. There is no significant murmur. Chest radiograph shows an "egg on a string" heart shape. Echocardiogram shows the aorta arising from the right ventricle and the pulmonary artery from the left ventricle, with a small atrial septal opening and a patent ductus arteriosus.',
 labs:[['Oxygen saturation','62%'],['Arterial pH','7.24'],['Glucose','38 mg/dL']],
 ask:'Which step would most directly keep him alive until surgery?',
 c:[
  ['Give prostaglandin E1 to keep the ductus arteriosus open and allow mixing between the two separate circulations', 'Correct. In transposition of the great arteries, failure of the aorticopulmonary septum to spiral creates two parallel circulations. Survival requires mixing through a PDA, ASD or VSD. Prostaglandin E1 keeps the ductus open; balloon atrial septostomy enlarges the ASD; arterial switch surgery corrects it. Risk factor: maternal diabetes.'],
  ['Give furosemide for heart failure', 'This does not address the cause of cyanosis.'],
  ['Place him in a knee-to-chest position', 'This helps tetralogy of Fallot spells.'],
  ['Give indomethacin to close the ductus arteriosus', 'Closing the ductus would remove mixing and could be fatal.'],
  ['Give high-flow oxygen only', 'Oxygen does not fix parallel circulations.'],
  ['Give a beta-blocker to slow the heart', 'This would not improve mixing.']
 ], a:0,
 k:'Transposition of great arteries: aorticopulmonary septum fails to spiral → parallel circulations; needs mixing (PDA, ASD, VSD). Keep ductus open with PGE1; balloon septostomy; arterial switch. Maternal diabetes.'
},
{
 id:'cv92', s:'Cardiovascular', d:'Physiology',
 q:'Researchers measure blood flow to the brain and heart in anesthetized animals while mean arterial pressure is changed with drugs. Between pressures of about 60 and 150 mm Hg, flow to both organs stays nearly constant. In a second experiment, raising arterial PCO2 sharply increases cerebral blood flow, while lowering it decreases flow. In a third experiment, increasing heart work (with dobutamine) increases coronary flow, with adenosine and nitric oxide levels rising in the heart.',
 ex:[{t:'line',title:'Cerebral blood flow vs mean arterial pressure',x:{label:'Mean arterial pressure (mm Hg)',min:20,max:180,step:20},y:{label:'Flow (% of normal)',min:0,max:160,step:20},series:[{name:'Cerebral flow',pts:[[20,30],[40,60],[60,95],[80,100],[100,100],[120,100],[150,105],[170,140]]}]}],
 ask:'Which factors mainly regulate blood flow in these two organs?',
 c:[
  ['Brain: hypoxic vasoconstriction; heart: hypoxic vasoconstriction', 'Hypoxic vasoconstriction occurs in the lungs.'],
  ['Both organs are regulated mainly by ADH', 'ADH is not the main regulator.'],
  ['Brain: histamine; heart: bradykinin', 'These are not the main regulators.'],
  ['Brain: PCO2 (and pH), with myogenic autoregulation; heart: local metabolites such as adenosine, nitric oxide and CO2', 'Correct. Autoregulation keeps flow constant over a pressure range. Cerebral flow is mainly regulated by PCO2 (hyperventilation lowers PCO2, causing vasoconstriction that briefly lowers intracranial pressure). Coronary flow follows local metabolites (adenosine, NO, CO2, low O2). Skeletal muscle uses metabolites during exercise; skin uses sympathetic control for temperature; the lungs constrict with hypoxia.'],
  ['Brain: oxygen only; heart: sympathetic nerves', 'CO2 is the main cerebral regulator.'],
  ['Brain: sympathetic nerves; heart: angiotensin II', 'Neural and hormonal control are minor in these organs.']
 ], a:3,
 k:'Autoregulation: brain (PCO2/pH; hyperventilation → vasoconstriction), heart (adenosine, NO, CO2, ↓O2), muscle (metabolites in exercise), skin (sympathetic), lungs (hypoxic vasoconstriction).'
},
{
 id:'cv93', s:'Cardiovascular', d:'Pathology',
 q:'A 34-year-old man who smokes two packs of cigarettes a day has pain in his calves and feet when walking, and now pain in his fingers at rest. Two fingertips have painful ulcers. His hands turn white then blue in the cold. He has had tender, red cord-like areas along superficial veins of his legs that come and go. Angiography shows segmental narrowing of small and medium arteries of the hands and feet with "corkscrew" collaterals. He has no diabetes or high cholesterol.',
 labs:[['Glucose','90 mg/dL'],['LDL','98 mg/dL'],['ANA','Negative'],['Antiphospholipid antibodies','Negative']],
 ask:'What is the most important treatment?',
 c:[
  ['Nicotine replacement while continuing to smoke fewer cigarettes', 'Any tobacco use, including nicotine products, can keep the disease active.'],
  ['Cyclophosphamide', 'This is used for ANCA vasculitis.'],
  ['Complete smoking cessation', 'Correct. Thromboangiitis obliterans (Buerger disease) is a segmental, thrombosing vasculitis of small and medium arteries (and veins, causing migratory superficial thrombophlebitis), seen in young heavy smokers. Features: claudication, rest pain, digital ulcers and gangrene, Raynaud phenomenon. Smoking cessation is the only treatment that stops progression; continued smoking often leads to amputation.'],
  ['A statin for atherosclerosis', 'Cholesterol is normal and this is not atherosclerosis.'],
  ['High-dose corticosteroids', 'This is not an autoimmune vasculitis that responds to steroids.'],
  ['Warfarin anticoagulation', 'Anticoagulation does not halt the disease.']
 ], a:2,
 k:'Buerger disease: young heavy smokers; segmental thrombosing vasculitis of small/medium arteries and veins; claudication, digital ischemia/ulcers, Raynaud, migratory thrombophlebitis. Treatment: quit smoking.'
},
{
 id:'cv94', s:'Cardiovascular', d:'Histology',
 q:'A cardiac electrophysiology laboratory studies conduction in an explanted human heart obtained at transplantation, correlating histology with microelectrode recordings. A section taken from the subendocardial region of the left ventricular free wall, just beneath the endocardium and within the trabeculae carneae, shows a distinct population of cells that are two to three times the diameter of neighboring working ventricular myocytes, with pale eosinophilic cytoplasm that stains strongly with periodic acid-Schiff indicating abundant glycogen, sparse myofibrils confined to the cell periphery, one or two centrally placed nuclei, and no transverse tubules. Immunohistochemistry shows intense staining for connexin-40 at numerous end-to-end and side-to-side junctions, and electron microscopy confirms unusually large and abundant gap junctions within poorly organized intercalated discs. Microelectrode recordings from these cells show a resting potential of -90 mV, a phase 0 upstroke velocity of 500 V/s, a long action potential duration with a prominent plateau, and intrinsic spontaneous phase 4 depolarization at 25 to 40 impulses per minute. Measured conduction velocity along strands of these cells is 2 to 4 m/s, compared with 1 m/s in atrial muscle, 0.4 m/s in working ventricular muscle and 0.05 m/s in the atrioventricular node. Optical mapping of the intact ventricle shows that an impulse entering this network at the His bundle reaches the apical and basal endocardium within 25 ms and spreads from endocardium to epicardium thereafter.',
 labs:[['Cell diameter','2-3x working myocytes'],['PAS staining','Strongly positive (glycogen)'],['Myofibrils','Sparse, peripheral'],['Connexin-40','Intensely positive'],['Resting membrane potential','-90 mV'],['Phase 0 upstroke velocity','500 V/s'],['Intrinsic rate','25-40/min'],['Conduction velocity (these cells)','2-4 m/s'],['Conduction velocity (AV node)','0.05 m/s'],['Endocardial activation time','25 ms']],
 ask:'What is the main function of these cells?',
 c:[
  ['Sensing stretch to control blood pressure', 'Baroreceptors are in the carotid sinus and aortic arch.'],
  ['Generating the normal heart rate', 'The SA node is the normal pacemaker.'],
  ['Delaying conduction to allow ventricular filling', 'The AV node delays conduction.'],
  ['Producing atrial natriuretic peptide', 'Atrial myocytes make ANP.'],
  ['Contracting forcefully to eject blood', 'Purkinje cells have few myofibrils.'],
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
  ['Hyperplastic arteriolosclerosis; oral medicines over several weeks', 'Organ damage requires prompt IV therapy.'],
  ['Hyperplastic arteriolosclerosis; lower blood pressure gradually with IV drugs, by no more than about 25% in the first hour', 'Correct. Hypertensive emergency: severe hypertension with acute organ damage (brain, eyes, kidneys, heart). Small arteries show hyperplastic (onion-skin) arteriolosclerosis from smooth muscle proliferation, with fibrinoid necrosis (malignant nephrosclerosis). Microangiopathic hemolysis can occur. Use IV agents (nicardipine, labetalol, clevidipine, nitroprusside) and avoid lowering pressure too fast, which risks ischemia.'],
  ['Hyaline arteriolosclerosis; lower pressure to normal immediately', 'Hyaline change is from chronic mild hypertension, and rapid lowering is harmful.'],
  ['Monckeberg medial calcific sclerosis; no treatment', 'This does not narrow the lumen.'],
  ['Atherosclerosis; start a statin', 'Atherosclerosis affects large and medium arteries.'],
  ['Fibromuscular dysplasia; angioplasty', 'FMD gives a string-of-beads pattern in renal arteries.']
 ], a:1,
 k:'Hypertensive emergency: severe HTN + organ damage; hyperplastic (onion-skin) arteriolosclerosis + fibrinoid necrosis; IV nicardipine/labetalol; lower MAP ≤25% in first hour.'
},
{
 id:'en64', s:'Endocrine', d:'Anatomy',
 q:'A 50-year-old woman undergoes total thyroidectomy for a large multinodular goiter that had caused positional dyspnea and dysphagia, with substernal extension and tracheal deviation on CT. The operation lasts 3 hours and is described as technically difficult because of dense adhesions and prominent vascularity around the inferior poles, where the surgeon dissected close to the tracheoesophageal groove while ligating branches of the inferior thyroid artery; four parathyroid glands were identified and preserved in situ. On the first postoperative day she reports that her voice has become hoarse and breathy and that she must pause for breath mid-sentence, and she coughs and chokes when drinking thin liquids but not when eating soft solids. She has no perioral tingling, no carpopalmal spasm, no neck swelling and no stridor at rest. Temperature is 37.0 C, pulse is 82/min, respirations are 18/min, and blood pressure is 126/78 mm Hg; oxygen saturation is 97% on room air. The neck incision is clean with no hematoma. Chvostek and Trousseau signs are negative and her serum calcium, ionized calcium and parathyroid hormone are normal. Her ability to produce high-pitched notes and to project a loud voice is tested and is preserved, and she can still sing up the scale as she could before surgery. Flexible laryngoscopy shows the left vocal fold immobile and resting close to the midline in the paramedian position, with normal overlying mucosa, while the right fold abducts and adducts fully and crosses the midline to partially compensate on phonation; the cricothyroid muscle contracts symmetrically on effort.',
 labs:[['Calcium','9.2 mg/dL (8.5-10.2)'],['Ionized calcium','1.22 mmol/L (1.1-1.4)'],['Parathyroid hormone','34 pg/mL (15-65)'],['Chvostek and Trousseau signs','Negative'],['Laryngoscopy','Left fold immobile, paramedian'],['Right vocal fold','Full mobility'],['Voice pitch range','Preserved'],['Oxygen saturation','97% on room air'],['Stridor at rest','Absent'],['Neck hematoma','Absent']],
 ask:'Which nerve was most likely injured, and what is its relationship to nearby structures?',
 c:[
  ['The glossopharyngeal nerve', 'This carries sensation from the pharynx and posterior tongue.'],
  ['The internal branch of the superior laryngeal nerve', 'This carries sensation above the vocal cords.'],
  ['The phrenic nerve', 'This controls the diaphragm.'],
  ['The external branch of the superior laryngeal nerve, near the superior thyroid artery', 'This affects cricothyroid and high-pitched voice, not vocal cord paralysis.'],
  ['The left recurrent laryngeal nerve, which runs in the tracheoesophageal groove close to the inferior thyroid artery', 'Correct. The recurrent laryngeal nerve supplies all intrinsic laryngeal muscles except cricothyroid. It runs near the inferior thyroid artery and is at risk during thyroidectomy (hoarseness, aspiration; bilateral injury can cause airway obstruction). On the left it loops under the aortic arch, on the right under the subclavian artery. The external branch of the superior laryngeal nerve, near the superior thyroid artery, supplies cricothyroid (voice pitch).'],
  ['The hypoglossal nerve', 'This controls tongue movement.']
 ], a:4,
 k:'Recurrent laryngeal nerve: all intrinsic laryngeal muscles except cricothyroid; near inferior thyroid artery; injury → hoarseness. Left loops under aortic arch. External superior laryngeal (near superior thyroid artery) → cricothyroid (pitch).'
},
{
 id:'en65', s:'Endocrine', d:'Pathology',
 q:'A 2-year-old boy is brought to the emergency department because of 6 weeks of intermittent fever, irritability, poor appetite and a 2-kg weight loss, and because his parents felt a hard lump in his abdomen while bathing him. Over the past 2 weeks they have also noticed rapid, chaotic, multidirectional eye movements and sudden brief jerks of the trunk and limbs, and he has become unsteady and unwilling to walk. He has had no diarrhea, no bone pain until recently, and no bleeding. Temperature is 38.1 C, pulse is 132/min, respirations are 28/min, and blood pressure is 112/74 mm Hg, which is above the 95th percentile for his age and height. He is pale and irritable with periorbital ecchymoses and proptosis of the left eye, often described as raccoon eyes. The abdomen is distended, and a firm, nodular, irregular, fixed mass is palpable in the left upper quadrant extending across the midline to the right of the umbilicus and downward into the pelvis; it does not move with respiration. There are several non-tender subcutaneous bluish nodules over the trunk, and the liver edge is 4 cm below the costal margin. Neurologic examination confirms opsoclonus and myoclonus with truncal ataxia. CT of the abdomen shows a 9-cm heterogeneous suprarenal mass arising from the left adrenal gland with coarse stippled calcifications, encasing and displacing the aorta and left renal vessels and crossing the midline, with multiple hepatic lesions. Core biopsy shows sheets of small round cells with scant cytoplasm and hyperchromatic nuclei forming circular arrangements around central eosinophilic fibrillary neuropil, positive for synaptophysin and neuron-specific enolase.',
 labs:[['Urine homovanillic acid','Markedly elevated'],['Urine vanillylmandelic acid','Markedly elevated'],['Hemoglobin','8.2 g/dL (11.5-15.5)'],['Platelet count','96,000/mm3 (150,000-450,000)'],['Lactate dehydrogenase','1,240 U/L (100-250)'],['Ferritin','Elevated'],['Blood pressure','112/74 mm Hg (>95th percentile)'],['Bone marrow aspirate','Tumor cell clusters present'],['MIBG scan','Avid uptake, primary and bone'],['MYCN status','Amplified (>10 copies)']],
 ask:'Which statement best describes this tumor?',
 c:[
  ['Hepatoblastoma with high AFP', 'Hepatoblastoma arises in the liver.'],
  ['Neuroblastoma from neural crest cells of the adrenal medulla; MYCN amplification predicts a poor prognosis', 'Correct. Neuroblastoma is the most common extracranial solid tumor of childhood, arising from neural crest along the sympathetic chain and adrenal medulla. Features: abdominal mass crossing midline, periorbital bruising ("raccoon eyes" from orbital metastases), opsoclonus-myoclonus, high HVA and VMA. Homer-Wright rosettes; S-100, bombesin positive. MYCN amplification = worse outcome.'],
  ['Adrenocortical carcinoma with Cushing syndrome', 'This arises from the cortex and causes hormone excess syndromes.'],
  ['Pheochromocytoma in a child with MEN2', 'Pheochromocytoma causes episodic hypertension in older patients and lacks these features.'],
  ['Wilms tumor of the kidney with WT1 mutation', 'Wilms tumor usually does not cross the midline and does not raise catecholamine metabolites.'],
  ['Burkitt lymphoma of the abdomen', 'Burkitt is a B-cell lymphoma with a starry-sky pattern.']
 ], a:1,
 k:'Neuroblastoma: neural crest (adrenal medulla), most common extracranial childhood solid tumor; mass crossing midline, raccoon eyes, opsoclonus-myoclonus; ↑HVA/VMA; Homer-Wright rosettes; MYCN amplification = poor prognosis.'
},
{
 id:'en66', s:'Endocrine', d:'Physiology',
 q:'A 60-year-old man who has been on maintenance hemodialysis for 7 years because of diabetic nephropathy comes to the clinic because of deep aching pain in his hips, ribs and lower back that is worse with weight bearing, and intractable generalized itching that disturbs his sleep. He has had two low-trauma rib fractures in the past year and proximal muscle weakness that makes rising from a chair difficult. He takes calcium acetate with meals inconsistently, often skipping doses when eating out, and he stopped his active vitamin D analogue 8 months ago after moving. He has missed an average of two dialysis sessions a month. Temperature is 36.8 C, pulse is 78/min, respirations are 16/min, and blood pressure is 156/88 mm Hg. He has excoriations over the trunk and arms, bony tenderness over both anterior superior iliac spines and the lower ribs, and a waddling gait with weak hip flexion. There is no palpable neck mass, no corneal band keratopathy and no tendon xanthoma. Hand radiographs show subperiosteal resorption along the radial aspect of the middle phalanges of the index and middle fingers with terminal tuft erosion and a granular salt-and-pepper appearance of the skull. Lateral spine radiographs show dense bands of sclerosis along the superior and inferior endplates of the vertebral bodies with relative lucency centrally, producing a striped rugger-jersey appearance, and the pelvis shows a lucent, expansile lesion in the left superior pubic ramus. Bone densitometry shows a low T-score at the distal radius, and a tetracycline-labeled iliac crest biopsy later shows high-turnover osteitis fibrosa cystica with marrow fibrosis.',
 labs:[['Calcium','7.8 mg/dL (8.5-10.2)'],['Phosphate','7.4 mg/dL (2.5-4.5)'],['Intact parathyroid hormone','1,180 pg/mL (15-65)'],['25-hydroxyvitamin D','16 ng/mL (30-100)'],['1,25-dihydroxyvitamin D','9 pg/mL (18-72)'],['Alkaline phosphatase','486 U/L (36-120)'],['FGF23','Markedly elevated'],['Creatinine','8.2 mg/dL (0.6-1.2)'],['Bicarbonate','19 mEq/L (22-28)'],['Hemoglobin','9.8 g/dL (13.5-17.5)']],
 ask:'Which sequence best explains his high PTH?',
 c:[
  ['PTH-related peptide from a tumor', 'PTH itself is high, and calcium is low.'],
  ['Excess vitamin D from supplements', 'Calcitriol is low.'],
  ['Hypomagnesemia stimulating PTH', 'Low magnesium suppresses PTH release.'],
  ['A parathyroid adenoma secreting PTH independently', 'Calcium would be high in primary disease.'],
  ['Increased renal calcium loss from loop diuretics', 'This is not the main mechanism in dialysis patients.'],
  ['Failing kidneys retain phosphate and make less calcitriol, so calcium falls and phosphate rises, both stimulating PTH secretion and parathyroid growth', 'Correct. Secondary hyperparathyroidism in CKD: ↓phosphate excretion (phosphate binds calcium and stimulates PTH), ↓1-alpha-hydroxylase (less calcitriol, less gut calcium and less suppression of PTH), and ↑FGF23. The result is renal osteodystrophy (osteitis fibrosa cystica, rugger jersey spine). Treat with phosphate binders, calcitriol or analogs, and cinacalcet. Tertiary hyperparathyroidism has autonomous PTH with high calcium.']
 ], a:5,
 k:'Secondary hyperparathyroidism (CKD): ↑phosphate, ↓calcitriol, ↓calcium, ↑FGF23 → ↑PTH → renal osteodystrophy. Treat phosphate binders, calcitriol, cinacalcet. Tertiary: autonomous PTH with ↑Ca.'
},
{
 id:'en67', s:'Endocrine', d:'Pathology',
 q:'A 38-year-old man comes to the clinic because of recurrent peptic ulceration and chronic diarrhea. Over 4 years he has had five documented ulcers, including two in the second part of the duodenum and one in the proximal jejunum, with one episode of perforation requiring omental patch repair; the ulcers have recurred despite confirmed eradication of Helicobacter pylori, no nonsteroidal anti-inflammatory drug use and continuous high-dose proton pump inhibitor therapy. He has 6 to 8 loose, greasy stools daily that improve markedly when acid suppression is increased. Separately, he passed two calcium oxalate kidney stones in the past 3 years and was found to have a serum calcium of 11.4 mg/dL with an intact parathyroid hormone of 132 pg/mL. He has also had 10 months of bitemporal headaches, decreased libido, erectile dysfunction and occasional milky nipple discharge. His father had kidney stones, \'stomach ulcers all his life\' and died at 56 after an operation on his pancreas, and a paternal aunt had a pituitary tumor. Temperature is 36.8 C, pulse is 78/min, respirations are 14/min, and blood pressure is 128/80 mm Hg. He has bilateral galactorrhea on expression, soft testes and a bitemporal superior quadrantanopia on confrontation testing. Laboratory studies show hypercalcemia with an inappropriately elevated parathyroid hormone, a markedly elevated fasting serum gastrin while on proton pump inhibitor with a gastric pH of 1.8, and hyperprolactinemia. Magnetic resonance imaging shows a 1.4-cm pituitary macroadenoma with suprasellar extension, and gallium-68 DOTATATE PET shows two somatostatin receptor-avid lesions in the duodenal wall and pancreatic head. Germline sequencing identifies a heterozygous inactivating frameshift variant in a tumor suppressor gene on the long arm of chromosome 11 encoding a nuclear scaffold protein.',
 labs:[['Calcium','11.4 mg/dL (8.5-10.2)'],['Intact parathyroid hormone','132 pg/mL (15-65)'],['Fasting gastrin (on PPI)','1,840 pg/mL (<100)'],['Gastric pH','1.8 (1.5-3.5)'],['Prolactin','284 ng/mL (<20 men)'],['Testosterone','182 ng/dL (300-1,000)'],['Pituitary MRI','1.4-cm macroadenoma with suprasellar extension'],['DOTATATE PET','Duodenal and pancreatic head lesions'],['Chromogranin A','Elevated'],['Germline testing','Inactivating MEN1 (menin) variant']],
 ask:'Which syndrome is most likely?',
 c:[
  ['Carney complex', 'Carney complex causes myxomas, spotty pigmentation and adrenal disease.'],
  ['Von Hippel-Lindau disease', 'VHL causes hemangioblastomas, renal cell carcinoma and pheochromocytoma.'],
  ['Neurofibromatosis type 1', 'NF1 causes café-au-lait spots and neurofibromas.'],
  ['Multiple endocrine neoplasia type 1 (menin)', 'Correct. MEN1 (autosomal dominant, MEN1 gene encoding menin on chromosome 11): parathyroid hyperplasia (hypercalcemia), pancreatic and duodenal neuroendocrine tumors (gastrinoma causing Zollinger-Ellison, insulinoma, VIPoma) and pituitary adenomas (often prolactinoma). The "3 Ps": parathyroid, pituitary, pancreas.'],
  ['MEN2B (RET)', 'MEN2B causes medullary thyroid cancer, pheochromocytoma, mucosal neuromas and a marfanoid habitus.'],
  ['MEN2A (RET)', 'MEN2A causes medullary thyroid cancer, pheochromocytoma and parathyroid hyperplasia.']
 ], a:3,
 k:'MEN1 (menin, chr 11): parathyroid, pituitary (prolactinoma), pancreas (gastrinoma/ZES, insulinoma). MEN2A/2B (RET): medullary thyroid cancer, pheochromocytoma; 2A parathyroid, 2B mucosal neuromas/marfanoid.'
},
{
 id:'en68', s:'Endocrine', d:'Pharmacology',
 q:'A 64-year-old woman with idiopathic pulmonary fibrosis has taken oral prednisone 20 to 40 mg daily without interruption for 18 months. She comes to the clinic because of several new problems. She has gained 14 kg, almost entirely around the abdomen, with thinning of her arms and legs, and her face has become round and flushed with a fatty prominence over the lower posterior neck. She bruises after minimal contact and has developed wide purple striae over the abdomen and both thighs. Three weeks ago she developed sudden mid-thoracic back pain while lifting a laundry basket and radiographs show a T9 compression fracture with 40% height loss; she has lost 4 cm of height. Her fasting glucose has risen from 94 to 168 mg/dL and her hemoglobin A1c is 7.6%. An ophthalmologist has diagnosed bilateral posterior subcapsular cataracts. She also reports difficulty rising from a low chair and climbing stairs without using the handrail, and her thigh muscles ache. Temperature is 36.7 C, pulse is 84/min, respirations are 18/min, and blood pressure is 158/92 mm Hg. She has facial plethora, supraclavicular and dorsocervical fat pads, thin skin with multiple ecchymoses over the forearms, and symmetric proximal muscle weakness graded 4-/5 at the hip flexors with no tenderness and normal creatine kinase. Dual-energy x-ray absorptiometry shows a lumbar spine T-score of -2.9 and a femoral neck T-score of -2.4, with a 1.4-point fall at the spine since a scan done 20 months ago. Her 25-hydroxyvitamin D is adequate at 34 ng/mL, her calcium is low-normal, her parathyroid hormone is mildly elevated, and her 24-hour urine calcium is high.',
 labs:[['Lumbar spine T-score','-2.9 (>= -1.0 normal)'],['Femoral neck T-score','-2.4'],['25-hydroxyvitamin D','34 ng/mL (30-100)'],['Calcium','8.6 mg/dL (8.5-10.2)'],['Parathyroid hormone','78 pg/mL (15-65)'],['24-hour urine calcium','368 mg (100-300)'],['Hemoglobin A1c','7.6% (<5.7)'],['Creatine kinase','84 U/L (30-200)'],['Leukocyte count','13,800/mm3 with neutrophilia, low eosinophils'],['Bone turnover: osteocalcin','Low']],
 ask:'Which mechanism best explains her bone loss?',
 c:[
  ['Glucocorticoids inhibit osteoblast activity and promote osteoblast apoptosis, reduce gut calcium absorption and increase urine calcium loss', 'Correct. Long-term glucocorticoids cause osteoporosis (mainly by suppressing osteoblasts and bone formation), Cushingoid features, hyperglycemia (gluconeogenesis, insulin resistance), proximal myopathy, cataracts, peptic ulcer risk, infection, avascular necrosis of the femoral head, psychosis and HPA axis suppression. Neutrophilia (demargination) with low eosinophils and lymphocytes. Prevent bone loss with bisphosphonates, calcium and vitamin D.'],
  ['Glucocorticoids cause hyperthyroidism', 'They do not cause hyperthyroidism.'],
  ['Glucocorticoids increase estrogen, which activates osteoclasts', 'Estrogen protects bone; glucocorticoids do not raise it.'],
  ['Glucocorticoids raise PTH directly to very high levels', 'This is not the main mechanism.'],
  ['Glucocorticoids cause vitamin D toxicity', 'They reduce calcium absorption.'],
  ['Glucocorticoids block osteoclast activity', 'They mainly suppress osteoblasts.']
 ], a:0,
 k:'Glucocorticoid adverse effects: osteoporosis (↓osteoblasts), Cushingoid features, hyperglycemia, proximal myopathy, cataracts, infections, AVN, psychosis, HPA suppression; neutrophilia with ↓eosinophils/lymphocytes.'
},
{
 id:'en69', s:'Endocrine', d:'Physiology',
 q:'Two patients have adrenal insufficiency. Patient 1, a 40-year-old woman, has fatigue, weight loss, salt craving, dizziness on standing and darkened skin in her palm creases and gums. Patient 2, a 45-year-old man who had pituitary surgery, has fatigue and dizziness but pale skin and no salt craving. Their laboratory values are shown.',
 ex:[{t:'table',title:'Laboratory comparison',head:['Test','Patient 1','Patient 2'],rows:[['Cortisol (morning)','Low','Low'],['ACTH','Very high','Low'],['Sodium (mEq/L)','128','134'],['Potassium (mEq/L)','6.1','4.2'],['Renin','High','Normal'],['Aldosterone','Low','Normal']]}],
 ask:'Why does patient 1 have darker skin and high potassium, while patient 2 does not?',
 c:[
  ['Patient 1 has excess aldosterone', 'Aldosterone is low in patient 1.'],
  ['Both have the same disease with different severity', 'ACTH levels show different sites of failure.'],
  ['Patient 2 has high potassium hidden by dehydration', 'His potassium is normal because aldosterone is intact.'],
  ['Patient 2 has primary adrenal failure', 'Patient 2 has low ACTH, which means a pituitary cause.'],
  ['Patient 1 has primary adrenal failure, so ACTH and its precursor POMC (which yields MSH) rise, and the glomerulosa is destroyed; patient 2 has low ACTH with an intact renin-angiotensin-aldosterone system', 'Correct. Primary adrenal insufficiency (Addison disease, often autoimmune) destroys all zones: low cortisol and aldosterone, high ACTH. POMC cleavage yields MSH, causing hyperpigmentation. Low aldosterone causes hyperkalemia, hyponatremia, salt craving and hypotension. Secondary (pituitary) insufficiency has low ACTH, no hyperpigmentation, and preserved aldosterone (normal potassium).'],
  ['Patient 1 makes excess melanin because of high cortisol', 'Cortisol is low.']
 ], a:4,
 k:'Primary adrenal insufficiency: ↓cortisol + ↓aldosterone, ↑ACTH → hyperpigmentation, hyperkalemia, salt craving. Secondary: ↓ACTH, no hyperpigmentation, normal K+ (RAAS intact).'
},
{
 id:'en70', s:'Endocrine', d:'Genetics',
 q:'A 12-year-old girl is referred for a neck mass. She has had profound bilateral sensorineural hearing loss identified on newborn screening and confirmed by auditory brainstem response at 3 months, and she has worn hearing aids since infancy and attends a school with signing support; her hearing has fluctuated and stepwise worsened after minor head knocks on two occasions. Her parents are first cousins and both have normal hearing, as do her two siblings. She has no history of maternal infection, ototoxic drug exposure, meningitis or craniofacial anomaly. Over the past year her parents have noticed a gradually enlarging swelling in the front of her neck. She has no symptoms of thyroid dysfunction: no cold intolerance, constipation, weight change, fatigue, palpitations or tremor, and her growth and school performance are normal. She lives in a region with iodized salt and has normal urinary iodine excretion. Temperature is 36.8 C, pulse is 76/min, respirations are 16/min, and blood pressure is 106/66 mm Hg. Height and weight are at the 50th percentile. The thyroid is diffusely enlarged to about three times normal with a firm, multinodular surface, non-tender, with no bruit; there is no proptosis, no pretibial change and no cervical adenopathy. Thyroid studies show a normal free thyroxine with a thyroid-stimulating hormone at the upper limit of normal, and thyroid peroxidase and thyroglobulin antibodies are negative. High-resolution CT of the temporal bones shows bilaterally enlarged vestibular aqueducts measuring 2.4 mm at the midpoint with an incomplete partition type II cochlear malformation. A perchlorate discharge test shows a 38% release of previously trapped radioiodide from the gland within 1 hour of administration, indicating that iodide is taken up normally but is not retained.',
 labs:[['TSH','4.0 microU/mL (0.4-4.0)'],['Free T4','1.0 ng/dL (0.8-1.8)'],['Thyroid peroxidase antibody','Negative'],['Thyroglobulin antibody','Negative'],['Urinary iodine','Normal'],['Perchlorate discharge','38% release (<10 normal)'],['Radioiodine uptake','Normal to increased'],['Vestibular aqueduct diameter','2.4 mm bilaterally (<1.5)'],['Cochlear morphology','Incomplete partition type II'],['Auditory brainstem response','Profound bilateral sensorineural loss']],
 ask:'Which defect best explains her thyroid findings?',
 c:[
  ['Deficiency of deiodinase', 'This affects T4 to T3 conversion, not organification.'],
  ['Antibodies against thyroid peroxidase', 'Anti-TPO is negative.'],
  ['Defective pendrin, the chloride-iodide transporter that moves iodide from the follicular cell into the colloid', 'Correct. Pendred syndrome (autosomal recessive, SLC26A4) impairs pendrin, which transports iodide across the apical membrane into the follicle lumen for organification. It causes congenital sensorineural hearing loss (enlarged vestibular aqueducts) and goiter, usually with normal or mildly low thyroid function. A positive perchlorate discharge test shows an organification defect.'],
  ['Iodine deficiency from diet', 'This would not cause congenital hearing loss with enlarged aqueducts.'],
  ['Defective sodium-iodide symporter on the basolateral membrane', 'This blocks iodide uptake and causes hypothyroidism without hearing loss.'],
  ['TSH receptor–stimulating antibodies', 'These cause Graves disease with hyperthyroidism.']
 ], a:2,
 k:'Pendred syndrome: SLC26A4 (pendrin) AR; congenital sensorineural hearing loss (enlarged vestibular aqueduct) + goiter; organification defect (positive perchlorate discharge); usually euthyroid.'
},
{
 id:'en71', s:'Endocrine', d:'Pathology',
 q:'A 19-year-old man is referred for a thyroid nodule found when his primary physician palpated his neck during a sports physical. He is 193 cm tall and slender with disproportionately long arms, legs and fingers, a high-arched palate, pectus excavatum, hyperextensible joints and pes planus. His parents note that he has had lifelong constipation, was hospitalized at 3 weeks of age for abdominal distension and delayed passage of stool, and had a contrast study then showing a dilated colon; he still requires daily laxatives and has had two episodes of pseudo-obstruction. On close examination of the face, there are multiple small, soft, pink, sessile nodules 1 to 3 mm in diameter studding the vermilion border of both lips, the anterior third of the tongue, and the buccal mucosa, and his eyelids appear thickened and everted with prominent corneal nerves visible on slit-lamp examination. Over the past 6 months he has had episodic attacks of pounding headache, profuse sweating, pallor and forceful palpitations lasting 20 minutes, during which his wife measured his blood pressure at home as 210/118 mm Hg. Critically, slit-lamp examination shows no lens subluxation and echocardiography and CT angiography show a normal aortic root and arch with no dilation or dissection, arguing against a fibrillinopathy. Temperature is 36.8 C, pulse is 96/min, respirations are 16/min, and blood pressure is 148/88 mm Hg between attacks. A firm 1.8-cm nodule is palpable in the right thyroid lobe with two firm ipsilateral level III nodes. Fine-needle aspiration shows plasmacytoid cells with amyloid stroma staining with Congo red, and calcitonin and carcinoembryonic antigen are markedly elevated; plasma free metanephrines are more than four times the upper limit, and CT shows bilateral adrenal masses.',
 labs:[['Calcitonin','2,840 pg/mL (<10)'],['Carcinoembryonic antigen','42 ng/mL (<3)'],['Plasma free metanephrines','>4x upper limit of normal'],['CT adrenals','Bilateral masses, 3.2 and 2.6 cm'],['Calcium','9.4 mg/dL (8.5-10.2)'],['Intact parathyroid hormone','34 pg/mL (15-65)'],['Aortic root diameter','Normal'],['Slit-lamp examination','Prominent corneal nerves, no lens subluxation'],['Fine-needle aspiration','Plasmacytoid cells, Congo red-positive stroma'],['Germline testing','RET M918T variant']],
 ask:'Which syndrome is most likely, and why is surgery planned in a specific order?',
 c:[
  ['MEN2A; thyroidectomy is done first', 'MEN2A has parathyroid hyperplasia and no mucosal neuromas; pheochromocytoma comes first in either.'],
  ['Marfan syndrome; aortic repair is done first', 'His lens and aorta are normal, and RET is mutated.'],
  ['Von Hippel-Lindau disease; nephrectomy first', 'VHL causes hemangioblastomas and renal cell carcinoma.'],
  ['Neurofibromatosis type 1; neurofibroma removal first', 'NF1 has café-au-lait spots and neurofibromas.'],
  ['MEN1; parathyroidectomy is done first', 'MEN1 involves parathyroid, pituitary and pancreas.'],
  ['MEN2B; the pheochromocytoma must be treated before thyroidectomy to avoid a hypertensive crisis', 'Correct. MEN2B (RET gain of function): medullary thyroid carcinoma (parafollicular C cells; calcitonin, amyloid stroma), pheochromocytoma, mucosal neuromas (lips, tongue), intestinal ganglioneuromatosis, and marfanoid habitus without lens or aortic changes. Unlike MEN2A, no parathyroid hyperplasia. Prophylactic thyroidectomy is recommended in RET carriers; pheochromocytoma is removed first after alpha-blockade.']
 ], a:5,
 k:'MEN2B (RET): medullary thyroid cancer, pheochromocytoma, mucosal neuromas, marfanoid habitus; no hyperparathyroidism. Treat pheochromocytoma (alpha-blockade, removal) before thyroid surgery.'
},
{
 id:'en72', s:'Endocrine', d:'Histology',
 q:'In a histopathology teaching session, two thyroid specimens are compared side by side at high power to illustrate how follicular epithelium reflects the prevailing trophic drive. Biopsy A comes from a 32-year-old woman with untreated Graves disease whose thyroid-stimulating hormone was undetectable, free thyroxine was 4.0 ng/dL and thyroid-stimulating immunoglobulin was strongly positive, and whose 24-hour radioiodine uptake was 68%; she had a diffuse goiter with a bruit and proptosis. The section shows small, irregular, closely packed follicles lined by tall columnar cells with basally placed nuclei and apical cytoplasmic projections, scant pale colloid, and prominent clear resorption vacuoles along the colloid-epithelial interface producing a scalloped margin; papillary infoldings of hyperplastic epithelium project into the lumina and there is a patchy lymphocytic infiltrate with germinal centers. Biopsy B comes from a 58-year-old man receiving suppressive levothyroxine after total thyroidectomy for papillary carcinoma, whose thyroid-stimulating hormone has been maintained below 0.1 microU/mL for 3 years; the specimen is from a small remnant left at the ligament of Berry. It shows large, widely spaced follicles distended with abundant densely eosinophilic colloid and lined by flattened cuboidal to squamoid cells with small dark nuclei, with no resorption vacuoles and no scalloping. In both sections, small clusters of larger, pale-staining polygonal cells with granular cytoplasm lie singly and in nests within the follicular basement membrane and in the interfollicular stroma, and immunostaining shows these cells to be positive for a hormone unrelated to iodine metabolism and negative for thyroglobulin.',
 labs:[['Biopsy A: TSH','<0.01 microU/mL (0.4-4.0)'],['Biopsy A: free T4','4.0 ng/dL (0.8-1.8)'],['Biopsy A: TSI','Strongly positive'],['Biopsy A: radioiodine uptake','68% (10-30)'],['Biopsy A: epithelium','Tall columnar, scalloped colloid'],['Biopsy B: TSH','<0.1 microU/mL (suppressed by therapy)'],['Biopsy B: epithelium','Flat cuboidal, abundant colloid'],['Interfollicular pale cells','Positive for calcitonin'],['Interfollicular pale cells','Negative for thyroglobulin'],['Embryologic origin of pale cells','Neural crest (ultimobranchial body)']],
 ask:'Which statement best explains the difference between the biopsies?',
 c:[
  ['Biopsy B shows an active gland because of large follicles', 'Large colloid-filled follicles with flat cells are inactive.'],
  ['The pale cells between follicles make T4 in response to TSH', 'Parafollicular cells make calcitonin.'],
  ['TSH receptor stimulation increases follicular cell height and colloid uptake, while TSH suppression leaves cells flat and colloid stored', 'Correct. Thyroid follicles are lined by follicular cells around colloid (thyroglobulin). Stimulation (TSH or TSI in Graves) makes cells tall and columnar, with scalloping as colloid is taken up by endocytosis for hormone release. Low TSH (suppressive therapy) causes flat cells and abundant colloid. Pale parafollicular C cells (neural crest origin) make calcitonin and are not TSH-dependent.'],
  ['Follicular cells come from neural crest', 'Follicular cells come from endoderm.'],
  ['Biopsy A shows hypothyroidism and biopsy B hyperthyroidism', 'Biopsy A shows an active gland.'],
  ['Colloid contains free T4 that is secreted directly', 'Colloid stores thyroglobulin, which is taken up and cleaved.']
 ], a:2,
 k:'Thyroid histology: active (↑TSH/TSI) = tall columnar cells, scalloped scant colloid; inactive (↓TSH) = flat cells, abundant colloid. Parafollicular C cells (neural crest) = calcitonin.'
},
{
 id:'et69', s:'Ethics & communication', d:'Ethics',
 q:'A third-year medical student requests an urgent meeting with her clerkship director in the third week of her six-week surgery rotation. She reports that a senior resident who supervises her daily and writes one of her two clinical evaluations has, over the past 2 weeks, repeatedly commented on her appearance in front of others and alone, telling her she looks \'better with your hair down\' and asking what she wears outside the hospital; that on three occasions he has placed his hand on the small of her back and let it rest there while they stood at a workstation, each time when no one else was in the room; and that two days ago, when she asked for feedback on her note-writing, he said with a smile that her evaluation \'depends a lot on how nice you are to me\' and suggested they discuss it over drinks. She has not told anyone else, says she feels nauseated before each shift, has started arriving early to avoid being alone with him, and has considered saying she is ill. She is performing well academically. She states twice that she is afraid of retaliation affecting her evaluation and her application to a surgical residency, asks that her name not be used, and says she does not want \'to make a thing of it\' or to be known as the student who complained. She asks the director what will happen if she reports and whether she can simply be moved to another team quietly. The institution has a Title IX office, a confidential ombudsperson, written anti-retaliation protections and a policy that requires designated employees to report such allegations.',
 labs:[['Reporter','third-year student, week 3 of 6'],['Alleged conduct','appearance comments, unwanted touching'],['Alleged quid pro quo','evaluation linked to \'being nice\''],['Supervisory relationship','resident writes her evaluation'],['Prior reports','none'],['Student\'s stated fear','retaliation, residency application'],['Student\'s request','anonymity, quiet team change'],['Institutional resources','Title IX office, ombudsperson'],['Anti-retaliation policy','in writing'],['Director\'s reporting duty','designated mandatory reporter']],
 ask:'What is the most appropriate response by the clerkship director?',
 c:[
  ['Suggest she switch to another specialty', 'This places the burden on the victim.'],
  ['Thank her, take the report seriously, explain the institution\'s confidential reporting and anti-retaliation protections, and involve the appropriate office (for example, Title IX) while supporting her', 'Correct. Sexual harassment includes unwanted advances, comments and touching, and quid pro quo threats (evaluation tied to compliance). Supervisors must respond, follow institutional policy, protect the reporter from retaliation, and connect her with support. Promises of complete secrecy may not be possible, but confidentiality should be protected as far as policy allows, and she should be removed from his supervision if needed.'],
  ['Tell her it is part of the culture and she should ignore it', 'This dismisses harassment.'],
  ['Promise her that nothing will be done unless she agrees', 'Supervisors may be required to report, and she should be told this honestly.'],
  ['Confront the resident publicly at the next team meeting', 'Public confrontation is inappropriate and may expose her.'],
  ['Ask her what she did to encourage the behavior', 'This blames the victim.']
 ], a:1,
 k:'Sexual harassment report: take seriously, follow policy (Title IX/HR), protect from retaliation, support the reporter, be honest about confidentiality limits, and change supervision if needed.'
},
{
 id:'et70', s:'Ethics & communication', d:'Ethics',
 q:'A medical oncologist is the global lead investigator for a phase III randomized trial comparing a new oral agent with standard therapy in advanced gastric cancer. The company that manufactures the drug and funds the trial also retains her as a paid consultant at $4,000 per advisory board meeting, has paid her speaking honoraria at four international meetings, and granted her stock options now worth approximately $180,000 that vest over 3 years; the company also funded her institution\'s clinical research unit and employs the statistician who performed the primary analysis. She is preparing to present the results in a plenary session at a major international conference and to publish them in a high-impact journal, and she intends to begin recommending the drug to her own patients and to write it into her institution\'s treatment pathway. The data show a statistically significant but modest benefit: median progression-free survival improved from 5.2 to 6.1 months with no significant difference in overall survival, at the cost of grade 3 or higher diarrhea in 22% versus 6% and treatment discontinuation for toxicity in 14%. The conference requires disclosure of financial relationships, the journal requires a competing interests statement, her institution has a conflict-of-interest committee with a management policy that can require recusal, independent data analysis or divestment, and the trial\'s participants signed consent forms that did not mention the investigator\'s equity holdings. A junior colleague asks her whether any of this needs to be mentioned, noting that \'everyone in the field has industry ties\'.',
 labs:[['Role','global lead investigator'],['Consulting payments','$4,000 per advisory board'],['Equity','stock options, ~$180,000, vesting'],['Speaking honoraria','four international meetings'],['Statistician','employed by sponsor'],['Median PFS','6.1 vs 5.2 months'],['Overall survival','no significant difference'],['Grade ≥3 diarrhea','22% vs 6%'],['Discontinuation for toxicity','14%'],['Equity disclosed in consent forms','no']],
 ask:'What is the most appropriate action regarding her financial relationship?',
 c:[
  ['Sell the stock after the presentation without telling anyone', 'This does not address the conflict during the work.'],
  ['Keep the relationship private because it does not affect the science', 'Undisclosed conflicts damage trust and can bias work.'],
  ['Disclose only if asked directly', 'Disclosure should be proactive.'],
  ['Disclose the relationship to her institution, journals, conference audiences and research participants, and follow conflict-of-interest management rules', 'Correct. Financial conflicts of interest can bias research and clinical decisions. They must be disclosed (institution, IRB, publications, presentations, patients when relevant) and managed (independent data analysis, limits on involvement, or divestment). Results should be reported accurately regardless of sponsor.'],
  ['Report only the positive results to satisfy the sponsor', 'Selective reporting is research misconduct.'],
  ['Have the company present the data instead', 'This does not address her conflict.']
 ], a:3,
 k:'Conflicts of interest: disclose (institution, IRB, journals, audiences, patients) and manage (independent analysis, recusal, divestment); report results fully.'
},
{
 id:'et71', s:'Ethics & communication', d:'Ethics',
 q:'An institutional review board receives a protocol from an industry-sponsored investigator proposing a 12-week randomized placebo-controlled trial of a new second-generation antipsychotic. The first arm would enroll 120 adults with schizophrenia who are incarcerated in a state prison system; participants would be recruited by correctional health staff, would receive a payment of $250 at completion, and, according to the protocol, would be granted additional recreation yard time, access to a separate dayroom and a letter noting their participation that could be placed in their file. The second arm would enroll 60 children aged 6 to 12 with autism spectrum disorder and no psychotic symptoms, in whom the drug would be studied for irritability; this arm includes two lumbar punctures for cerebrospinal fluid pharmacokinetics and a 4-week placebo lead-in during which existing behavioral medications would be withdrawn. The board\'s reviewers note that the lumbar punctures and medication withdrawal carry more than minimal risk and offer no prospect of direct benefit to the individual children enrolled, and that the children cannot provide legally effective consent. They also note that the recruitment of prisoners is to be conducted by the same clinicians who make housing and privilege recommendations, that the payment is roughly ten times the monthly wage available in prison work assignments, and that the protocol does not specify how participation will be kept out of parole considerations. The sponsor argues that both populations are understudied, that excluding them perpetuates a lack of evidence, and that the compensation simply reflects respect for participants\' time. The board must decide what additional protections are required before the study may proceed.',
 labs:[['Arm 1 population','120 incarcerated adults with schizophrenia'],['Arm 1 payment','$250, ~10x prison monthly wage'],['Arm 1 added benefits','recreation time, dayroom, file letter'],['Arm 1 recruiters','clinicians who advise on privileges'],['Arm 2 population','60 children aged 6-12 with autism'],['Arm 2 procedures','two lumbar punctures'],['Arm 2 lead-in','4-week placebo, medications withdrawn'],['Arm 2 risk level','greater than minimal'],['Arm 2 direct benefit','none anticipated'],['Consent capacity (children)','absent']],
 ask:'Which statement best describes the ethical protections needed?',
 c:[
  ['Prisoners and children are vulnerable groups; the institutional review board must apply extra safeguards, avoid undue inducement, and obtain parental permission plus the child\'s assent', 'Correct. Federal rules require extra protections for vulnerable populations: prisoners (risk of coercion, undue inducement, limited choice), children (parental permission and child assent; strict limits on risk without direct benefit), pregnant women and fetuses, and adults lacking capacity. Research with more than minimal risk and no direct benefit to children faces very tight limits. The IRB reviews risks, benefits and consent.'],
  ['Payment removes concerns about coercion', 'Payment and privileges can be undue inducement.'],
  ['Children can enroll with only their own consent', 'Children give assent; parents give permission.'],
  ['IRB review is optional for prison studies', 'IRB review is required.'],
  ['Any risk is acceptable if the research is important', 'Risks must be justified and limited.'],
  ['Prisoners can consent freely, so no extra protections are needed', 'Their circumstances make coercion a concern.']
 ], a:0,
 k:'Vulnerable research populations (prisoners, children, pregnant women/fetuses, adults lacking capacity): IRB safeguards, avoid coercion/undue inducement; children need parental permission + assent; strict limits on risk without benefit.'
},
{
 id:'et72', s:'Ethics & communication', d:'Behavioral science',
 q:'A 38-year-old warehouse supervisor comes to clinic with 10 days of low back pain that began the day after he helped a friend move furniture, including carrying a sofa up a flight of stairs. The pain is across the lower lumbar region, is worse with bending and prolonged sitting and better with walking and heat, and has improved modestly since day 3. He specifically denies fever, chills, night sweats, unintentional weight loss, any history of cancer, intravenous drug use, recent spinal injection or surgery, immunosuppression, trauma other than the lifting, pain that wakes him at night or is worse lying down, leg weakness, numbness or paresthesia, saddle anesthesia, urinary retention or incontinence, and fecal incontinence. He takes no glucocorticoids and has no osteoporosis risk factors. On examination he is afebrile, moves stiffly but with a normal gait, has tenderness over the right lumbar paraspinal musculature without midline spinous process tenderness, a negative straight leg raise bilaterally to 70 degrees, normal strength including great toe dorsiflexion and heel and toe walking, symmetric patellar and Achilles reflexes, intact sensation in all lumbosacral dermatomes, and no perianal sensory loss; there is no abdominal mass or pulsatile swelling. He leans forward and says, \'My friend got an MRI right away and they found a disc problem. I want one today, or I am going to another doctor who will order it.\' He adds that he cannot afford to be off work and wants to know exactly what is torn.',
 labs:[['Duration','10 days, improving since day 3'],['Mechanism','lifting furniture'],['Red flag symptoms','none elicited'],['Temperature','36.8°C'],['Straight leg raise','negative to 70° bilaterally'],['Strength','5/5 throughout, normal heel/toe walk'],['Reflexes','symmetric'],['Sensation','intact, including perianal'],['Midline tenderness','absent'],['Patient\'s demand','MRI today or will change physician']],
 ask:'What is the most appropriate response?',
 c:[
  ['Order the MRI to keep him satisfied', 'Nonbeneficial testing should not be ordered on demand.'],
  ['Prescribe opioids instead of imaging', 'Not first-line.'],
  ['End the visit if he insists', 'Patient-centered negotiation is better.'],
  ['Refer him to a spine surgeon', 'No indication.'],
  ['Acknowledge his concern, explain that imaging is not helpful without red flags and can find incidental findings that lead to unnecessary treatment, and agree on a plan with clear return precautions', 'Correct. Acute nonspecific low back pain without red flags (cancer, infection, fracture, cauda equina, progressive deficits) usually improves within weeks; early imaging does not improve outcomes and finds many incidental disc bulges. Physicians are not obliged to provide nonbeneficial tests. Explore his worries and expectations, explain reasoning, offer effective treatments (activity, heat, NSAIDs, physical therapy) and safety-net advice.'],
  ['Tell him he is overreacting', 'Dismissive.']
 ], a:4,
 k:'Request for nonindicated test: explore concerns, explain why it won\'t help (incidental findings), offer effective care and red-flag return precautions; no duty to provide nonbeneficial tests.'
},
{
 id:'et73', s:'Ethics & communication', d:'Ethics',
 q:'A research team submits to an institutional review board a protocol for a 12-week randomized, double-blind trial of a novel glutamatergic agent for major depressive disorder, in which 200 adults would be randomly assigned to the investigational drug or to placebo. Several effective antidepressants of proven benefit already exist and are widely available, and the team acknowledges that participants assigned to placebo would receive no active antidepressant for the full 12 weeks. The proposed eligibility criteria permit enrollment of patients with Hamilton Depression Rating Scale scores up to 35, do not exclude patients with suicidal ideation, and would permit enrollment of patients with a suicide attempt within the past 6 months; 14 of the 60 patients pre-screened at the lead site have such a history. The protocol specifies study visits every 4 weeks, does not define rescue criteria or a mechanism for early withdrawal to active treatment, and proposes no independent data and safety monitoring board, reasoning that the agent\'s safety profile is well characterized from trials in another indication. A team member argues forcefully in the cover letter that a placebo arm is scientifically indispensable because placebo response rates in depression trials commonly exceed 30%, that an active comparator would require a far larger sample and might yield an uninterpretable result, and that a trial without placebo would not satisfy regulators. The draft consent form states that participants \'may receive either the study drug or an inactive comparison\' without stating the probability of assignment, the duration without active treatment, or the alternative of effective treatment outside the study.',
 labs:[['Design','randomized, double-blind, placebo-controlled'],['Placebo duration','12 weeks'],['Sample size','200 adults'],['Proven effective treatments available','yes'],['HAM-D eligibility ceiling','35'],['Suicidal ideation','not an exclusion'],['Recent suicide attempt','permitted; 14 of 60 pre-screened'],['Visit interval','every 4 weeks'],['Rescue criteria','not specified'],['Data and safety monitoring board','not proposed']],
 ask:'Which statement best reflects ethical standards for placebo use in this trial?',
 c:[
  ['The study can proceed without IRB review', 'IRB review is required.'],
  ['A placebo arm is acceptable for all participants because they consented', 'Consent does not justify serious risk.'],
  ['Placebo arms remove the need for monitoring', 'Monitoring is essential.'],
  ['A placebo arm is unethical whenever any treatment exists', 'Placebo may be acceptable with safeguards when harm risk is low.'],
  ['A placebo arm is acceptable only if withholding proven treatment does not expose participants to serious or irreversible harm, with close monitoring and rescue criteria; high-risk patients should be excluded or receive active treatment', 'Correct. When proven effective treatment exists, placebo controls are acceptable only when there are compelling scientific reasons and participants will not face serious or irreversible harm (Declaration of Helsinki). Safeguards: excluding high-risk patients (such as recent suicide attempts), close monitoring, rescue therapy, and an independent data safety monitoring board. Otherwise, compare with active treatment.'],
  ['Participants do not need to know a placebo arm exists', 'Informed consent requires disclosure of the placebo arm.']
 ], a:4,
 k:'Placebo controls when effective treatment exists: only if no serious/irreversible harm, compelling scientific reason, exclusions of high-risk patients, monitoring, rescue therapy, DSMB; full disclosure in consent.'
},
{
 id:'et74', s:'Ethics & communication', d:'Ethics',
 q:'An endocrinologist in a single-specialty group practice is the site principal investigator for an industry-sponsored randomized trial of a new once-weekly agent for type 2 diabetes. Enrollment at her site has lagged badly: she has recruited 3 of a target 25 participants with 2 months left in the enrollment window, and the sponsor has written to say that underperforming sites may be closed. The protocol requires participants to attend eight extra visits, keep a glucose diary and undergo two mixed-meal tolerance tests, and compensates them $75 per visit. To meet her target, she plans to raise the study herself with eligible patients during their regular clinic appointments, immediately after reviewing their hemoglobin A1c and adjusting their medications, and to obtain consent in the same encounter. One of the patients she approaches this way is a 58-year-old man with an A1c of 8.4% who has been her patient for 9 years, who has no insurance and relies on the clinic\'s supply of manufacturer sample pens for his current medication, and who has told her before that she is \'the only doctor who ever listened\'. After she describes the study he hesitates, asks whether being in it would mean he keeps getting his samples, and then says quietly that he will do it if she thinks he should, adding that he is worried she might be upset or might not be able to keep seeing him if he says no. The practice employs a research coordinator who has no role in clinical care.',
 labs:[['Site enrollment','3 of 25 target'],['Enrollment window remaining','2 months'],['Sponsor communication','underperforming sites may close'],['Study burden','8 extra visits, 2 tolerance tests'],['Compensation','$75 per visit'],['Recruiter','treating physician, during clinic visit'],['Patient relationship','9 years, strong dependence'],['Patient\'s insurance','none; relies on clinic samples'],['Patient\'s stated concern','physician may be upset if he declines'],['Research coordinator','employed, no clinical role']],
 ask:'What is the most appropriate way to handle recruitment?',
 c:[
  ['Offer him a large cash payment to join', 'Large payments can be undue inducement.'],
  ['Have a neutral research coordinator approach patients, and make clear that declining will not affect their care', 'Correct. When a treating physician recruits her own patients, the power imbalance may make patients feel pressured (undue influence). Safeguards: recruitment by a third party, clear statements that participation is voluntary and refusal will not affect care, and time to decide. Consent must be free of coercion.'],
  ['Tell him that continuing free samples depends on joining', 'This is coercion.'],
  ['Enroll him without explaining the study fully to save time', 'Consent must be informed.'],
  ['Reassure him that she would not be upset and enroll him today', 'This does not remove pressure.'],
  ['Exclude all of her patients from the study', 'This is not necessary with proper safeguards.']
 ], a:1,
 k:'Research recruitment: avoid coercion/undue influence (treating physician power imbalance, large payments, linking care); use neutral recruiters; voluntary participation without effect on care.'
},
{
 id:'et75', s:'Ethics & communication', d:'Ethics',
 q:'A 42-year-old woman was diagnosed 2 months ago with a triple-negative invasive ductal carcinoma of the right breast and, because of her age and tumor subtype, underwent germline testing, which identified a pathogenic frameshift variant in BRCA1. At her post-test visit she absorbs the implications for her own management, including the recommendation for bilateral mastectomy and risk-reducing salpingo-oophorectomy after childbearing, and agrees to proceed. When the clinician explains that her first-degree relatives each have a 50% chance of carrying the same variant, that testing is available to them, and that identified carriers can be offered intensive breast surveillance beginning at 25, risk-reducing surgery and screening that substantially lowers mortality, she becomes firm: she has two sisters, aged 39 and 46, and a 19-year-old daughter, and she does not want any of them informed. She explains that she has been estranged from both sisters for 6 years following a bitter dispute over their mother\'s estate, that she has not spoken to either since, and that she does not want them to learn she has cancer at all because she believes they would use it against her or treat her with pity. She says her daughter, who lives with her father, is \'too young to handle it\' and that she will tell her \'someday\'. She is fully informed, has capacity, and is not depressed on screening. The clinician offers a family letter that the patient could send without disclosing her own diagnosis, offers to see relatives separately, and asks whether a genetic counselor could help her think about timing; she declines all of these today.',
 labs:[['Variant','pathogenic BRCA1 frameshift'],['Tumor subtype','triple-negative invasive ductal carcinoma'],['At-risk relatives','two sisters (39, 46), daughter (19)'],['Relatives\' carrier probability','50% each'],['Available interventions for carriers','surveillance from 25, risk-reducing surgery'],['Patient capacity','intact'],['Depression screen','negative'],['Reason given','estrangement, privacy'],['Family letter offered','declined'],['Genetic counseling for disclosure','declined today']],
 ask:'What is the most appropriate action by the physician?',
 c:[
  ['Record nothing about the result in her chart', 'Results must be documented.'],
  ['Tell her that genetic results are not private', 'They are private health information.'],
  ['Explain the benefits to her relatives of knowing, encourage her to share the information (offering help such as a family letter), and respect her confidentiality', 'Correct. Genetic results belong to the patient and are confidential. Physicians should strongly encourage patients to tell at-risk relatives and offer tools (letters, genetic counseling). Disclosing without consent is generally not allowed; in rare cases, where serious, preventable harm is likely and the patient refuses, ethics consultation may consider limited disclosure, but this is an exception, not the first step.'],
  ['Contact her sisters and daughter directly without her consent', 'Disclosure without consent breaches confidentiality as a first step.'],
  ['Tell her family that she has cancer but not about the mutation', 'This still breaches confidentiality.'],
  ['Refuse to continue her care unless she tells her family', 'This is coercive and abandons the patient.']
 ], a:2,
 k:'Genetic results: confidential; encourage patient to inform at-risk relatives (family letter, genetic counseling); disclosure without consent only in rare serious-harm situations after ethics review.'
},
{
 id:'et76', s:'Ethics & communication', d:'Behavioral science',
 q:'A 61-year-old woman returns to the oncology clinic for the results of imaging performed because of 6 weeks of worsening mid-thoracic back pain. She completed treatment for a stage II hormone receptor-positive breast cancer 4 years ago with lumpectomy, radiation and 5 years of planned anastrozole, and has been well since, having returned to work as a school librarian and recently become a grandmother. A bone scan and CT now show multiple osteoblastic lesions in the thoracic and lumbar spine, both iliac bones and the right femoral neck, with a biopsy of the iliac lesion confirming metastatic hormone receptor-positive, HER2-negative adenocarcinoma consistent with her prior primary; there is no visceral involvement, and systemic therapy with a CDK4/6 inhibitor and endocrine therapy is likely to control the disease for a considerable time. She attends alone, having told her husband she would call him afterward. After the oncologist explains in plain language that the cancer has returned and has spread to her bones, she stops asking questions, looks down at her hands, and becomes silent; her eyes fill with tears and she does not reach for the tissue box on the far side of the desk. The silence extends past 10 seconds. The oncologist, who has four more patients waiting and who finds the silence uncomfortable, notices an impulse to fill it by moving directly into an explanation of the proposed regimen, its dosing schedule, the monitoring blood counts and the 5-year survival statistics, and has already pulled the printed treatment plan toward himself.',
 labs:[['Prior stage','II, hormone receptor positive'],['Disease-free interval','4 years'],['Current sites','thoracic/lumbar spine, iliac bones, femoral neck'],['Visceral involvement','none'],['Biopsy','HR-positive, HER2-negative adenocarcinoma'],['Planned therapy','CDK4/6 inhibitor plus endocrine therapy'],['Expected disease control','prolonged'],['Support present','none; attended alone'],['Patient\'s response','silence, tears, 10+ seconds'],['Clinic pressure','four patients waiting']],
 ask:'What is the most appropriate response by the physician?',
 c:[
  ['Leave the room to give her privacy and return next week', 'Leaving abandons her at a hard moment.'],
  ['Begin explaining chemotherapy schedules right away', 'Information is poorly absorbed during strong emotion.'],
  ['Ask her family to calm her down', 'The physician should respond directly with empathy.'],
  ['Allow a pause, offer a tissue, and acknowledge her emotion before moving to treatment details', 'Correct. Silence gives patients time to absorb bad news and express emotion. Physicians should resist filling it, acknowledge feelings (for example, "This is a lot to take in"), and respond with empathy (NURSE: Name, Understand, Respect, Support, Explore). Detailed information is poorly retained during strong emotion.'],
  ['Change the subject to something more cheerful', 'This avoids her concerns.'],
  ['Tell her not to cry because the treatment is very effective', 'This dismisses her emotion and may be false reassurance.']
 ], a:3,
 k:'Using silence: allow pauses after bad news, acknowledge emotion (NURSE statements), delay detailed information until the patient is ready.'
},
{
 id:'et77', s:'Ethics & communication', d:'Ethics',
 q:'A 50-year-old man presents to the emergency department at 11 PM with 6 hours of severe left flank pain radiating to the groin, nausea and gross hematuria, and undergoes a non-contrast CT of the abdomen and pelvis. The scan confirms a 4 mm stone at the left ureterovesical junction with mild hydronephrosis, and he passes the stone spontaneously in the department about 2 hours later with complete resolution of his pain. The radiologist\'s final report, issued at 1:30 AM, also notes an incidental finding: a 1.8 cm solid, partly spiculated nodule in the right lower lobe, visible on the two most superior slices at the top of the imaged field, with recommendation for dedicated chest CT and correlation with any prior imaging. The patient is a 30-pack-year current smoker, has no respiratory symptoms, has never had chest imaging, and has no prior studies available for comparison; a nodule of this size and morphology in a smoker of his age carries a substantial probability of malignancy and is well above the threshold at which guidelines recommend prompt dedicated evaluation rather than observation. At 2 AM he is comfortable, has eaten crackers, has a normal creatinine, and is anxious to leave: he says his wife is waiting in the parking lot, that he has to be at work at 7 AM, and he asks the physician twice to \'just sign the papers\' so he can go. He has no primary care physician, having last seen a doctor 9 years ago, and gives a cell phone number but no mailing address he is confident about, mentioning that he moved 2 months ago.',
 labs:[['Stone','4 mm at left UVJ, passed spontaneously'],['Creatinine','1.0 mg/dL'],['Incidental finding','1.8 cm spiculated right lower lobe nodule'],['Prior chest imaging','none available'],['Smoking history','30 pack-years, current'],['Respiratory symptoms','none'],['Radiology recommendation','dedicated chest CT'],['Primary care physician','none; last visit 9 years ago'],['Contact information','cell phone; address uncertain'],['Patient\'s stated wish','immediate discharge']],
 ask:'What is the most appropriate action by the physician?',
 c:[
  ['Tell him about the lung nodule, explain why it needs follow-up, and arrange the next steps before discharge', 'Correct. Incidental findings with possible clinical significance must be disclosed to the patient, with an explanation and a follow-up plan, and documented. Failing to communicate them is a common cause of harm and liability. The patient can then make informed decisions.'],
  ['Mention it only in the discharge summary without telling him', 'He must be told directly.'],
  ['Wait until his next routine physical in a year', 'This delays evaluation of a possibly malignant nodule.'],
  ['Tell only his primary care physician', 'The patient must also be told.'],
  ['Do not mention it because it was not the reason for the scan', 'Significant incidental findings must be disclosed.'],
  ['Order a lung biopsy immediately without discussing it', 'Testing requires discussion and consent.']
 ], a:0,
 k:'Incidental findings: disclose to the patient, explain significance, arrange and document follow-up; communicate with primary care.'
},
{
 id:'gi76', s:'Gastrointestinal', d:'Physiology',
 q:'A 58-year-old man had a truncal vagotomy and pyloroplasty years ago for refractory peptic ulcer disease. He now feels full after a few bites, with epigastric pressure and discomfort after meals. In a research study, a balloon is placed in the stomach of healthy volunteers and of patients like him, and pressure is recorded as the balloon is filled. In healthy volunteers, intragastric pressure rises very little as volume increases to 800 mL, and pressure drops slightly as soon as they swallow. In vagotomized patients, pressure rises steeply with filling and there is no fall with swallowing.',
 ex:[{t:'line',title:'Intragastric pressure during balloon filling',x:{label:'Volume (mL)',min:0,max:800,step:200},y:{label:'Pressure (mm Hg)',min:0,max:20},series:[{name:'Healthy',pts:[[0,4],[200,4.5],[400,5],[600,6],[800,7]]},{name:'After vagotomy',pts:[[0,4],[200,7],[400,11],[600,15],[800,19]],dash:true}]}],
 ask:'Which mechanism explains the difference?',
 c:[
  ['Sympathetic nerves are the main mediators of fundic relaxation', 'Vagal inhibitory pathways dominate.'],
  ['Gastrin release from G cells relaxes the fundus', 'Gastrin mainly stimulates acid secretion and growth.'],
  ['Interstitial cells of Cajal cause receptive relaxation', 'They generate slow waves for peristalsis.'],
  ['Motilin causes relaxation of the fundus after meals', 'Motilin drives the fasting migrating motor complex.'],
  ['Vagotomy increases nitric oxide release from enteric neurons', 'It removes vagal activation of these neurons.'],
  ['Vagovagal reflexes normally release nitric oxide and VIP from enteric inhibitory neurons to relax the proximal stomach (receptive relaxation and accommodation), which vagotomy abolishes', 'Correct. Receptive relaxation (with swallowing) and gastric accommodation (with filling) are mediated by vagal afferents and efferents that activate inhibitory myenteric neurons releasing NO and VIP, relaxing the fundus and body. Loss after vagotomy or in diabetic neuropathy, and impaired accommodation in functional dyspepsia, cause early satiety and fullness. The distal stomach (antrum) grinds and empties food via peristalsis driven by slow waves (interstitial cells of Cajal).']
 ], a:5,
 k:'Receptive relaxation/accommodation: vagovagal reflex → NO/VIP inhibitory neurons relax fundus; lost after vagotomy or in diabetic neuropathy → early satiety.'
},
{
 id:'gi77', s:'Gastrointestinal', d:'Pathology',
 q:'A 58-year-old woman who had an appendectomy and a hysterectomy years ago has crampy abdominal pain, vomiting and abdominal swelling for 1 day. She has not passed gas or stool for 12 hours. Her abdomen is distended with high-pitched, tinkling bowel sounds. Radiographs show dilated small bowel loops with air-fluid levels in a step-ladder pattern and little gas in the colon.',
 labs:[['White cells','11,200/μL'],['Lactate','1.4 mmol/L'],['Potassium','3.2 mEq/L'],['Bicarbonate','30 mEq/L'],['BUN','30 mg/dL'],['Creatinine','1.2 mg/dL']],
 ask:'Which is the most common cause of her condition?',
 c:[
  ['Fibrous adhesions from previous abdominal surgery', 'Correct. Adhesions (fibrous bands from prior surgery) are the most common cause of small bowel obstruction in adults, followed by hernias and tumors. Findings: colicky pain, vomiting, distension, no flatus, high-pitched bowel sounds, dilated loops with air-fluid levels. Vomiting causes hypokalemic metabolic alkalosis. Signs of strangulation (fever, constant pain, high lactate) need urgent surgery; otherwise bowel rest and decompression.'],
  ['Colon cancer', 'Colon cancer is a common cause of large bowel obstruction.'],
  ['Intussusception', 'This is the most common cause in young children.'],
  ['Sigmoid volvulus', 'This causes large bowel obstruction with a coffee-bean sign.'],
  ['Crohn disease stricture', 'Crohn disease is a less common cause.'],
  ['Gallstone ileus', 'This is a rare cause, usually in older women with air in the biliary tree.']
 ], a:0,
 k:'Small bowel obstruction: adhesions (most common in adults), hernias, tumors; colicky pain, vomiting, distension, air-fluid levels; hypokalemic metabolic alkalosis; strangulation = surgery.'
},
{
 id:'gi78', s:'Gastrointestinal', d:'Pharmacology',
 q:'A 70-year-old man is in the medical intensive care unit on day 3 of mechanical ventilation for severe community-acquired pneumonia complicated by septic shock, now off vasopressors. He has been intubated for more than 48 hours and has a coagulopathy with an INR of 1.8 and a platelet count of 88,000/µL, two independent indications for stress ulcer prophylaxis, and he is receiving enteral feeds through a nasogastric tube. The intensivist wishes to avoid agents that raise intragastric pH, citing unit data and published trials associating acid suppression in ventilated patients with an increased incidence of ventilator-associated pneumonia and with Clostridioides difficile infection, and also wishes to avoid the thrombocytopenia and delirium attributed to histamine-2 receptor antagonists in his unit. The agent selected is a basic aluminum salt of sucrose octasulfate that is minimally absorbed and requires an acidic environment to be activated: in acid it polymerizes into a viscous, sticky paste that binds electrostatically to positively charged proteins exposed in ulcer craters and areas of mucosal injury, forming a physical barrier against acid, pepsin and bile salts, and also stimulates local prostaglandin, bicarbonate and mucus production, all without altering gastric pH. It is ordered as a slurry four times daily through the nasogastric tube. The patient\'s other medications administered enterally include ciprofloxacin for a urinary isolate, levothyroxine 100 µg daily for long-standing hypothyroidism, phenytoin, and warfarin that was held on admission; his renal function shows a creatinine of 1.6 mg/dL with an estimated glomerular filtration rate of 42 mL/min/1.73 m². The pharmacist reviewing the orders notes that all four of these enteral medications are scheduled at the same times as the new agent and recommends a change.',
 labs:[['INR','1.8'],['Platelets','88,000/µL'],['Days of mechanical ventilation','3'],['Creatinine / eGFR','1.6 mg/dL / 42 mL/min'],['Gastric pH goal','unchanged (no acid suppression)'],['Drug activation requirement','acidic environment'],['Systemic absorption','minimal'],['Enteral co-medications','ciprofloxacin, levothyroxine, phenytoin, warfarin'],['Dosing','four times daily via nasogastric tube'],['Unit concern','ventilator-associated pneumonia with acid suppression']],
 ask:'Which drug was chosen, and what important interaction should be considered?',
 c:[
  ['Famotidine; it causes confusion', 'Famotidine raises gastric pH.'],
  ['Bismuth; it turns stool black', 'Bismuth coats ulcers but does not form a sticky gel in acid in this way.'],
  ['Sucralfate; it binds other drugs such as fluoroquinolones and levothyroxine in the gut, so doses should be separated', 'Correct. Sucralfate is an aluminum-containing sucrose sulfate that polymerizes in acid to coat ulcers. It needs an acidic environment, so it should not be given with antacids, PPIs or H2 blockers. It can bind other drugs (fluoroquinolones, levothyroxine, warfarin, digoxin), reducing their absorption, and can cause constipation and aluminum buildup in kidney failure.'],
  ['Misoprostol; it causes diarrhea', 'Misoprostol is a prostaglandin analog, not a gel-forming agent.'],
  ['Aluminum hydroxide; it causes diarrhea', 'Aluminum antacids cause constipation and neutralize acid.'],
  ['Omeprazole; it inhibits CYP2C19', 'Omeprazole raises gastric pH.']
 ], a:2,
 k:'Sucralfate: forms gel in acid, coats ulcer base; needs acid (avoid with PPIs/H2 blockers/antacids); binds fluoroquinolones, levothyroxine, warfarin; constipation; aluminum in renal failure.'
},
{
 id:'gi79', s:'Gastrointestinal', d:'Microbiology',
 q:'A 24-year-old exchange student develops diarrhea 3 days after arriving in central Mexico, where she has been eating from street vendors and drinking fresh fruit drinks made with local ice. Over 24 hours she has passed 11 large-volume, watery, non-bloody, non-mucoid stools accompanied by crampy periumbilical pain that eases after each movement, with mild nausea but no vomiting. She specifically denies fever, chills, tenesmus, and any blood or visible mucus in the stool, and she has no urgency between movements beyond the volume itself. She has taken no antibiotics in the past year, has not been hospitalized, has no ill contacts beyond two classmates with similar symptoms on the same trip, and has not swum in fresh water. On examination her temperature is 36.9°C, heart rate 104/min and blood pressure 108/66 mm Hg with mild postural dizziness; her mucous membranes are dry, capillary refill is 2 seconds, the abdomen is soft with hyperactive bowel sounds and mild diffuse tenderness without rebound or guarding, and rectal examination shows no blood. Stool studies show no fecal leukocytes and a negative fecal occult blood test, no ova or parasites on three specimens, and negative immunoassays for Shiga toxin, Clostridioides difficile toxin, Giardia, Cryptosporidium and Entamoeba histolytica. Stool culture on MacConkey agar grows lactose-fermenting, indole-positive gram-negative rods that are sorbitol-fermenting and non-invasive in a HeLa cell assay. Further characterization in a reference laboratory shows the isolate elaborates two plasmid-encoded enterotoxins: one an AB5 toxin that ADP-ribosylates Gs, raising intracellular cyclic AMP and driving chloride secretion through CFTR, and a second small, heat-stable peptide that activates guanylate cyclase C and raises intracellular cyclic GMP.',
 labs:[['Stool frequency','11 watery stools in 24 hours'],['Fecal leukocytes','absent'],['Fecal occult blood','negative'],['Temperature','36.9°C'],['Ova and parasites (x3)','negative'],['Shiga toxin immunoassay','negative'],['Culture','lactose-fermenting, indole-positive gram-negative rods'],['HeLa cell invasion assay','non-invasive'],['Toxin 1','AB5, ADP-ribosylates Gs, raises cAMP'],['Toxin 2','heat-stable, activates guanylate cyclase C']],
 ask:'Which organism most likely caused his illness?',
 c:[
  ['Enteroinvasive E coli', 'EIEC invades cells and causes dysentery.'],
  ['Enterohemorrhagic E coli O157:H7', 'EHEC causes bloody diarrhea and HUS (Shiga-like toxin).'],
  ['Vibrio cholerae', 'Cholera does not ferment lactose and has only a cAMP-raising toxin.'],
  ['Clostridioides difficile', 'C difficile follows antibiotic use.'],
  ['Shigella sonnei', 'Shigella causes bloody diarrhea and does not ferment lactose.'],
  ['Enterotoxigenic E coli', 'Correct. ETEC is the most common cause of travelers\' diarrhea. It produces heat-labile toxin (activates adenylate cyclase, ↑cAMP, like cholera toxin) and heat-stable toxin (activates guanylate cyclase, ↑cGMP), causing secretion of chloride and water without invasion, so the diarrhea is watery without blood or fever. Treatment is usually fluids.']
 ], a:5,
 k:'ETEC: travelers\' diarrhea; heat-labile toxin (↑cAMP) + heat-stable toxin (↑cGMP); watery, no invasion. EHEC: Shiga-like toxin, bloody, HUS. EIEC: invasive dysentery.'
},
{
 id:'gi80', s:'Gastrointestinal', d:'Pathology',
 q:'An 82-year-old man who lives in a nursing home is brought to the emergency department because of 3 days of progressive abdominal distension, crampy lower abdominal pain and absence of bowel movements or flatus. He has Parkinson disease treated with carbidopa-levodopa, chronic constipation requiring regular laxatives, and takes amitriptyline for sleep. The nursing staff report two similar but milder episodes in the past year that resolved with enemas. He has not vomited until this morning, when he had one episode of feculent emesis. He has had no fever, melena or hematochezia. Temperature is 37.2 C, pulse is 98/min, respirations are 20/min, and blood pressure is 142/82 mm Hg. He is thin and mildly confused at baseline per staff. The abdomen is markedly distended, tympanitic to percussion throughout, and minimally tender with no rebound, guarding or rigidity. Bowel sounds are sparse and high-pitched. Rectal examination finds an empty, ballooned rectal vault with no mass or impacted stool. Abdominal radiograph shows a massively dilated loop of colon arising from the pelvis and extending toward the right upper quadrant, with the apex under the left hemidiaphragm, loss of haustral markings and two adjacent limbs separated by a dense line resembling a coffee bean; the proximal colon is dilated and there is no free air under the diaphragm. CT with contrast confirms a twist of the mesentery at the base of the dilated loop with a whirl sign, preserved bowel wall enhancement, no pneumatosis and no portal venous gas.',
 labs:[['Leukocyte count','11,900/mm3 (4,500-11,000)'],['Hemoglobin','12.6 g/dL (13.5-17.5)'],['Sodium','138 mEq/L (135-145)'],['Potassium','3.4 mEq/L (3.5-5.0)'],['Chloride','101 mEq/L (98-107)'],['Bicarbonate','25 mEq/L (22-28)'],['Urea nitrogen','28 mg/dL (7-18)'],['Creatinine','1.2 mg/dL (0.6-1.2)'],['Lactate','1.6 mmol/L (0.5-2.2)'],['C-reactive protein','2.1 mg/dL (<0.5)']],
 ask:'Which condition is most likely, and what is the first-line treatment if there are no signs of gangrene?',
 c:[
  ['Diverticulitis; antibiotics', 'Diverticulitis causes left lower quadrant pain and fever.'],
  ['Colonic pseudo-obstruction (Ogilvie); neostigmine', 'Ogilvie has diffuse colonic dilation without a twist.'],
  ['Toxic megacolon; IV steroids', 'Toxic megacolon occurs with colitis and systemic toxicity.'],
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
  ['Ground-glass hepatocytes from hepatitis B surface antigen', 'This is chronic hepatitis B.'],
  ['Damaged intermediate filaments (keratin) forming Mallory-Denk bodies; alcohol damages mitochondria (where much AST is found) and causes pyridoxal phosphate deficiency, which lowers ALT more', 'Correct. Alcoholic hepatitis shows ballooned hepatocytes, Mallory-Denk bodies (ubiquitinated keratin 8/18), neutrophils and perivenular fibrosis. AST:ALT ratio is usually over 2:1 because alcohol injures mitochondria (mitochondrial AST) and B6 deficiency lowers ALT activity. GGT and MCV are high. Severe disease is treated with steroids and abstinence.'],
  ['Councilman bodies from apoptosis; viral hepatitis raises AST more', 'Viral hepatitis usually raises ALT more than AST.'],
  ['Alpha-1 antitrypsin globules; ALT is higher', 'AAT globules are PAS-positive in periportal cells, and ALT is not higher here.'],
  ['Hemosiderin; iron overload lowers ALT', 'Hemosiderin is brown granular pigment.'],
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
  ['B12 is destroyed by bacterial overgrowth', 'Bacterial overgrowth can consume B12, but antibodies point to pernicious anemia.'],
  ['B12 cannot be absorbed in the duodenum', 'B12 is absorbed in the terminal ileum.'],
  ['B12 cannot be stored in the liver', 'Liver storage is normal; absorption is impaired.'],
  ['B12 cannot be released from food because of high stomach acid', 'She has low acid (atrophic gastritis).'],
  ['B12 cannot bind intrinsic factor, so the complex cannot be absorbed by receptors in the terminal ileum', 'Correct. Dietary B12 is released by stomach acid and pepsin, binds haptocorrin (R-binder) from saliva, is freed by pancreatic proteases in the duodenum, then binds intrinsic factor (from parietal cells). The B12–IF complex is absorbed in the terminal ileum (cubilin receptor). Pernicious anemia: autoimmune destruction of parietal cells and anti-IF antibodies (with achlorhydria and high gastrin). Treat with IM or high-dose oral B12.'],
  ['B12 cannot be released from haptocorrin because of pancreatic failure', 'Pancreatic insufficiency can cause this, but antibodies here target intrinsic factor.']
 ], a:4,
 k:'B12 absorption: acid/pepsin release → haptocorrin → pancreatic proteases free B12 → binds intrinsic factor (parietal cells) → terminal ileum (cubilin). Pernicious anemia: anti-IF/parietal cell antibodies, ↑gastrin.'
},
{
 id:'gi83', s:'Gastrointestinal', d:'Behavioral science',
 q:'A 19-year-old college student is brought in by her roommate, who has heard her vomiting after meals. The student has a normal body mass index. Examination shows swollen cheeks below the ears, calluses on the backs of her knuckles, and erosion of the inner surfaces of her front teeth. She admits to eating very large amounts of food in a short time, feeling out of control, and then making herself vomit several times a week for months.',
 labs:[['Sodium','138 mEq/L'],['Potassium','2.9 mEq/L'],['Chloride','90 mEq/L'],['Bicarbonate','34 mEq/L'],['Amylase','Elevated (salivary type)']],
 ask:'Which feature best distinguishes her condition from anorexia nervosa?',
 c:[
  ['Dental erosion', 'This occurs with purging in either condition.'],
  ['Amenorrhea', 'Amenorrhea is more typical of anorexia.'],
  ['Normal or near-normal body weight with binge eating and purging', 'Correct. Bulimia nervosa: recurrent binges with compensatory behavior (vomiting, laxatives, exercise) at least weekly for 3 months, with normal or above-normal weight. Signs: parotid enlargement, Russell sign (knuckle calluses), dental erosion, hypokalemic hypochloremic metabolic alkalosis, high salivary amylase. Anorexia nervosa has significantly low weight. Treatment: CBT and SSRIs (fluoxetine); avoid bupropion (seizures).'],
  ['Self-induced vomiting', 'Vomiting can occur in the binge-purge type of anorexia.'],
  ['Metabolic alkalosis', 'This can occur in purging anorexia too.'],
  ['Fear of gaining weight', 'This occurs in both.']
 ], a:2,
 k:'Bulimia nervosa: binge + purge, normal/high weight; parotid swelling, Russell sign, dental erosion, hypokalemic metabolic alkalosis. Anorexia: low weight. Treat CBT, SSRIs; avoid bupropion.'
},
{
 id:'gi84', s:'Gastrointestinal', d:'Pathology',
 q:'A 10-month-old previously healthy boy is brought to the emergency department by his parents because of episodes of sudden, severe crying that began about 14 hours ago. During each episode he draws his knees up toward his chest, turns pale and sweats, and cannot be consoled; the episodes last 2 to 3 minutes and recur every 15 to 20 minutes. Between episodes he is quiet and, over the past few hours, increasingly sleepy and difficult to rouse. He has vomited six times, and the vomitus has become green-tinged. His last diaper, passed 2 hours ago, contained scant stool mixed with dark red mucus. He had a febrile illness with runny nose and loose stools 8 days ago that resolved without treatment. He was born at term, takes no medications, and his immunizations are up to date. Temperature is 37.8 C, pulse is 158/min, respirations are 34/min, and blood pressure is 88/52 mm Hg. He is lethargic between episodes, with dry mucous membranes and a capillary refill time of 3 seconds. The abdomen is soft but mildly distended; during a quiet interval a firm, sausage-shaped mass is palpated in the right upper quadrant, and the right lower quadrant feels unusually empty. Rectal examination shows dark red mucoid stool on the examining finger. Bowel sounds are high-pitched. Abdominal ultrasound performed at the bedside shows a 3.4-cm concentric ring of alternating hypoechoic and hyperechoic layers in transverse section, described by the radiologist as a target sign, with a prominent mesenteric lymph node drawn into the lesion. There is no free intraperitoneal fluid and Doppler flow is preserved.',
 labs:[['Hemoglobin','12.4 g/dL (10.5-13.5)'],['Leukocyte count','16,800/mm3 (5,000-15,000)'],['Platelet count','412,000/mm3 (150,000-450,000)'],['Sodium','134 mEq/L (135-145)'],['Potassium','3.3 mEq/L (3.5-5.0)'],['Chloride','96 mEq/L (98-107)'],['Bicarbonate','18 mEq/L (22-28)'],['Urea nitrogen','24 mg/dL (7-18)'],['Creatinine','0.4 mg/dL (0.3-0.7)'],['Lactate','2.6 mmol/L (0.5-2.2)']],
 ask:'Which process best explains his condition, and what is the usual first treatment?',
 c:[
  ['Twisting of the midgut around the SMA; immediate surgery', 'Volvulus causes bilious vomiting in younger infants.'],
  ['Absent ganglion cells in the rectum; resection', 'Hirschsprung disease causes constipation and distension.'],
  ['Inflammation of the appendix; appendectomy', 'Appendicitis does not cause a sausage-shaped mass and currant jelly stool.'],
  ['Bleeding from ectopic gastric mucosa; resection', 'Meckel diverticulum causes painless bleeding.'],
  ['A segment of bowel telescopes into the next, usually at the ileocecal junction with enlarged lymphoid tissue as the lead point; an air or contrast enema can reduce it', 'Correct. Intussusception is the most common cause of bowel obstruction in children aged 6 months to 3 years. Enlarged Peyer patches after a viral infection (or the rotavirus vaccine, rarely) act as a lead point; in adults or older children, think of Meckel diverticulum, polyps, tumors or IgA vasculitis. "Currant jelly" stool reflects venous congestion and ischemia. Air or contrast enema is diagnostic and therapeutic.'],
  ['Hypertrophy of the pylorus; pyloromyotomy', 'Pyloric stenosis causes nonbilious vomiting at 2–6 weeks.']
 ], a:4,
 k:'Intussusception: 6–36 months, ileocolic; colicky pain, currant jelly stool, sausage mass, target sign on ultrasound; lead point = Peyer patches (post-viral), Meckel, polyps, IgA vasculitis. Air/contrast enema.'
},
{
 id:'gi85', s:'Gastrointestinal', d:'Microbiology',
 q:'A 12-year-old boy is brought to the emergency department with 3 days of fever to 38.9°C, worsening right lower quadrant abdominal pain and six to eight loose, watery stools a day that on the second day contained small amounts of blood and mucus. He has anorexia and has vomited twice. On examination his temperature is 38.7°C, there is tenderness and voluntary guarding in the right lower quadrant with maximal tenderness at a point slightly medial and superior to McBurney point, mild rebound, and a positive psoas sign; bowel sounds are present and there is no mass. His white cell count is 16,200/µL with a left shift and his C-reactive protein is 88 mg/L; a urinalysis is clean and ultrasonography is technically limited by bowel gas and reported as equivocal with a non-visualized appendix. He is taken to laparoscopy for presumed appendicitis. At operation the appendix appears entirely normal with no inflammation, perforation or fecalith, but the terminal 25 cm of ileum is thickened, edematous and hyperemic with fibrinous exudate on the serosa, and there is striking enlargement of the ileocecal and mesenteric lymph nodes, several measuring 2 cm; the appendix is removed and a node is excised for culture and histology. Histology of the node shows reactive hyperplasia with epithelioid granulomas containing central microabscesses with neutrophils. On careful re-interview, the family reports that 10 days before the illness they prepared and ate large quantities of home-cooked chitterlings (pork intestines) for a holiday meal, which the boy helped to clean at the kitchen sink; two younger cousins have since had diarrhea. Culture of the lymph node on cefsulodin-irgasan-novobiocin agar incubated at 25°C grows a pleomorphic, urease-positive, oxidase-negative gram-negative coccobacillus that is motile at 25°C but not at 37°C.',
 labs:[['Temperature','38.7°C'],['WBC','16,200/µL with left shift'],['C-reactive protein','88 mg/L'],['Operative appendix','normal'],['Terminal ileum','thickened, hyperemic over 25 cm'],['Mesenteric nodes','enlarged up to 2 cm'],['Node histology','granulomas with central microabscesses'],['Culture at 25°C','urease-positive gram-negative coccobacillus'],['Motility','present at 25°C, absent at 37°C'],['Exposure','home-prepared chitterlings 10 days earlier']],
 ask:'Which organism most likely caused his illness?',
 c:[
  ['Salmonella Typhi', 'Typhoid causes prolonged fever and rose spots.'],
  ['Shigella', 'Shigella causes dysentery and does not mimic appendicitis this way.'],
  ['Entamoeba histolytica', 'Amebiasis causes bloody diarrhea and liver abscesses.'],
  ['Campylobacter jejuni', 'Campylobacter comes from poultry and grows at 42°C.'],
  ['Clostridium perfringens', 'This causes short-lived watery diarrhea after reheated meat.'],
  ['Yersinia enterocolitica', 'Correct. Yersinia enterocolitica (from pork, unpasteurized milk, contaminated water) causes enterocolitis and mesenteric adenitis that mimics appendicitis ("pseudoappendicitis"). It grows at cold temperatures (4°C enrichment), which allows spread in refrigerated foods and blood products. Iron overload increases risk. Reactive arthritis and erythema nodosum may follow.']
 ], a:5,
 k:'Yersinia enterocolitica: pork (chitterlings), milk; mesenteric adenitis/pseudoappendicitis; grows in cold; iron overload risk; reactive arthritis, erythema nodosum.'
},
{
 id:'gp80', s:'General principles', d:'Pathology',
 q:'A 34-year-old man with newly diagnosed HIV-1 infection is seen to begin antiretroviral therapy. He presented with oral candidiasis and 3 months of weight loss; his HIV RNA is 210,000 copies/mL, his CD4 count is 180/mm3 and genotypic resistance testing shows no transmitted resistance mutations. He has no renal disease, his creatinine clearance is 96 mL/min and his urine protein-creatinine ratio is normal, his hepatitis B surface antigen and core antibody are negative, and he has no osteopenia, making several nucleos(t)ide backbone options acceptable from an organ-toxicity standpoint. His physician plans a regimen containing an integrase strand transfer inhibitor plus two nucleoside reverse transcriptase inhibitors, and is considering a fixed-dose combination that contains a carbocyclic guanosine analogue because it avoids renal and bone effects. Before writing the prescription, however, the physician orders a pharmacogenomic test, explaining that for this particular nucleoside analogue a specific class I human leukocyte antigen allele is strongly associated with an immunologically mediated systemic reaction that typically begins within the first 6 weeks of therapy with fever, rash, gastrointestinal and respiratory symptoms, worsens with each dose, and can be fatal on rechallenge, and that prospective screening has nearly eliminated immunologically confirmed cases. The test returns positive for the allele in question. The physician therefore selects a different nucleos(t)ide backbone, documents the result prominently in the allergy section of the record, and counsels the patient never to receive that drug.',
 labs:[['HIV RNA','210,000 copies/mL'],['CD4 count','180/mm3 (500-1,500)'],['Genotypic resistance','No transmitted mutations'],['Creatinine clearance','96 mL/min'],['Urine protein-creatinine ratio','Normal'],['HBsAg / anti-HBc','Negative / negative'],['Bone density','Normal'],['Pharmacogenomic test','Positive for the risk allele'],['Timing of the associated reaction','Within first 6 weeks'],['Risk on rechallenge','Can be fatal']],
 ask:'Which drug was avoided, and why?',
 c:[
  ['Lamivudine, because of pancreatitis', 'Lamivudine is well tolerated.'],
  ['Efavirenz, because of psychiatric effects', 'Efavirenz is an NNRTI and not linked to HLA-B*57:01.'],
  ['Maraviroc, because of CCR5 status', 'Maraviroc requires a tropism test, not HLA typing.'],
  ['Abacavir, because carriers of HLA-B*57:01 have a high risk of a life-threatening hypersensitivity reaction', 'Correct. Abacavir hypersensitivity (fever, rash, GI and respiratory symptoms, worsening with each dose) is strongly linked to HLA-B*57:01; the drug peptide changes the peptides presented by this HLA molecule, activating CD8 T cells. Screening before use is standard; patients who react must never be rechallenged. Other HLA-drug links: HLA-B*15:02 and carbamazepine (SJS), HLA-B*58:01 and allopurinol.'],
  ['Tenofovir, because of kidney toxicity', 'Tenofovir toxicity is not linked to HLA-B*57:01.'],
  ['Zidovudine, because of bone marrow suppression', 'This is not linked to HLA.']
 ], a:3,
 k:'HLA-drug hypersensitivity: HLA-B*57:01 – abacavir (screen first); HLA-B*15:02 – carbamazepine SJS/TEN; HLA-B*58:01 – allopurinol SJS/TEN.'
},
{
 id:'gp81', s:'General principles', d:'Physiology',
 q:'A 68-year-old woman is unable to pass urine 2 days after right total hip arthroplasty performed under spinal anesthesia with intrathecal morphine, followed by patient-controlled intravenous hydromorphone and scheduled oxycodone for breakthrough pain. She reports suprapubic fullness and a constant urge to void but cannot initiate a stream, and has passed only small dribbles. She has no dysuria, fever or flank pain, and her preoperative urinary function was entirely normal with no history of incontinence, prior retention, prolapse or pelvic surgery. She takes no anticholinergics, tricyclic antidepressants, antihistamines or alpha-agonists. Temperature is 36.9 C, pulse is 84/min, respirations are 16/min, and blood pressure is 132/78 mm Hg. The lower abdomen is distended with a palpable, dull, tender suprapubic mass extending 5 cm above the pubic symphysis. Bedside bladder ultrasound shows a smooth-walled bladder with a post-void residual volume of 900 mL and no bladder stone, no diverticulum, no mass and no hydronephrosis of either kidney; pelvic examination shows no prolapse or mass, and urethral catheterization passes easily without resistance, draining 900 mL of clear urine and confirming that there is no anatomic outlet obstruction. Urinalysis and culture are negative, her creatinine is normal, and her neurologic examination shows intact perineal sensation, normal anal tone and a present bulbocavernosus reflex. After two failed voiding trials her physician prescribes an oral agent that is a choline ester resistant to hydrolysis by acetylcholinesterase and that directly stimulates the receptors mediating detrusor contraction, with instructions to take it on an empty stomach and with a note that atropine should be available.',
 labs:[['Post-void residual volume','900 mL (<50)'],['Catheterization','Passed easily, drained 900 mL'],['Bladder ultrasound','Smooth-walled, no stone or mass'],['Renal ultrasound','No hydronephrosis'],['Urinalysis','Negative'],['Urine culture','No growth'],['Creatinine','0.9 mg/dL (0.6-1.2)'],['Perineal sensation and anal tone','Intact'],['Bulbocavernosus reflex','Present'],['Anticholinergic medications','None']],
 ask:'Which drug was prescribed, and which receptor property makes it useful here?',
 c:[
  ['Bethanechol; it activates muscarinic M3 receptors on the bladder and gut but has little effect on nicotinic receptors', 'Correct. Bethanechol is a direct cholinergic agonist (a carbamate ester resistant to acetylcholinesterase) selective for muscarinic receptors. It is used for postoperative and neurogenic urinary retention and ileus. Side effects: salivation, sweating, cramps, bradycardia, bronchospasm. Contraindicated with mechanical obstruction. Pilocarpine is another direct agonist (glaucoma, dry mouth); carbachol and methacholine (asthma challenge test) are others.'],
  ['Atropine; it blocks muscarinic receptors', 'Atropine would worsen retention.'],
  ['Tamsulosin; it blocks alpha-1 receptors', 'Tamsulosin relaxes the prostate and bladder neck and helps obstruction, but it is not a cholinergic agonist.'],
  ['Neostigmine; it activates nicotinic receptors directly', 'Neostigmine inhibits acetylcholinesterase.'],
  ['Oxybutynin; it blocks M3 receptors', 'Oxybutynin treats urge incontinence and would worsen retention.'],
  ['Methacholine; it is used for urinary retention', 'Methacholine is used for bronchial challenge testing.']
 ], a:0,
 k:'Direct cholinergic agonists: bethanechol (bladder/bowel; postop retention, ileus), carbachol and pilocarpine (eye), methacholine (asthma challenge). Indirect: AChE inhibitors (neostigmine, pyridostigmine).'
},
{
 id:'gp82', s:'General principles', d:'Histology',
 q:'A membrane biology laboratory characterizes the human erythrocyte plasma membrane using a bacterial pore-forming toxin that binds a single phospholipid headgroup with high specificity. Intact fresh erythrocytes exposed to the toxin bind almost none of it and do not lyse, even at concentrations a hundredfold above those needed to lyse model vesicles containing the lipid; quantitative binding assays show fewer than 2% of maximal binding sites accessible from the outside. When the same cells are first treated to deplete intracellular ATP by incubation with 2-deoxyglucose and sodium azide, or are loaded with calcium with an ionophore, toxin binding rises to near-maximal within 30 minutes and the cells lyse. Independent labeling with a membrane-impermeant probe and with fluorescent annexin V shows that in the energy-depleted cells the target lipid has moved from the cytoplasmic to the exofacial leaflet, and phospholipid analysis of each leaflet, performed by selective hydrolysis with exogenous phospholipase, shows that in fresh cells phosphatidylserine and phosphatidylethanolamine are confined almost entirely to the inner leaflet while phosphatidylcholine and sphingomyelin predominate in the outer, an asymmetry maintained by an ATP-dependent aminophospholipid translocase. Parallel studies of senescent erythrocytes and of apoptotic lymphocytes show the same lipid appearing on the outer surface, where it is recognized by macrophage receptors leading to phagocytosis, and where it provides the catalytic surface for assembly of the prothrombinase complex on activated platelets. Fluorescence recovery after photobleaching shows rapid lateral diffusion of lipids within each leaflet but negligible spontaneous transbilayer movement, and cholesterol depletion with methyl-beta-cyclodextrin markedly increases lipid diffusion while cooling below the transition temperature decreases it.',
 labs:[['Toxin binding to fresh cells','<2% of maximal'],['Toxin binding after ATP depletion','Near-maximal'],['Inner leaflet lipids','Phosphatidylserine, phosphatidylethanolamine'],['Outer leaflet lipids','Phosphatidylcholine, sphingomyelin'],['Maintaining enzyme','ATP-dependent aminophospholipid translocase'],['Annexin V binding, apoptotic cells','Positive'],['Macrophage recognition','Phagocytosis of exposing cells'],['Platelet surface role','Prothrombinase assembly'],['Lateral diffusion','Rapid within a leaflet'],['Transbilayer flip-flop','Negligible spontaneously']],
 ask:'Which statement best describes the plasma membrane?',
 c:[
  ['Membrane proteins cannot move within the bilayer', 'Most proteins diffuse laterally (fluid mosaic).'],
  ['It is an asymmetric fluid bilayer of phospholipids, cholesterol and proteins, with phosphatidylserine normally kept on the inner leaflet', 'Correct. The plasma membrane is a phospholipid bilayer with cholesterol, glycolipids and proteins. It is asymmetric: phosphatidylserine and phosphatidylethanolamine are mostly inner, phosphatidylcholine and sphingomyelin mostly outer, maintained by flippases. Exposure of phosphatidylserine signals apoptosis ("eat me") and supports clotting on activated platelets. Cholesterol stabilizes fluidity across temperatures.'],
  ['Phosphatidylserine is normally on the outer surface of healthy cells', 'It is normally inner.'],
  ['Cholesterol is found only in the cytoplasm', 'Cholesterol is a key membrane component.'],
  ['It is a symmetric bilayer with equal lipids on both sides', 'The membrane is asymmetric.'],
  ['Flippases move phosphatidylserine to the outer leaflet in healthy cells', 'Flippases keep it on the inner leaflet; scramblases expose it.']
 ], a:1,
 k:'Plasma membrane: asymmetric fluid mosaic bilayer; phosphatidylserine inner (flippases); exposure → apoptosis signal, platelet procoagulant surface; cholesterol moderates fluidity.'
},
{
 id:'gp83', s:'General principles', d:'Pharmacology',
 q:'A 17-year-old girl with moderate inflammatory acne is prescribed doxycycline. One week later she calls because she developed a painful sunburn after a short time outdoors, and she has had heartburn and pain when swallowing since she began taking the pill at bedtime with a sip of water. She takes the doxycycline together with calcium-fortified orange juice, an iron supplement for heavy periods and an antacid for the heartburn. Her acne has not improved. Her 6-year-old brother was recently treated for Rocky Mountain spotted fever with a short course of the same drug.',
 ask:'Which statement best explains her poor response and side effects?',
 c:[
  ['Doxycycline is a prodrug that needs hepatic activation, which calcium blocks', 'Doxycycline is active as taken.'],
  ['Tetracyclines inhibit cell wall synthesis, and iron increases their renal clearance', 'Tetracyclines inhibit protein synthesis, and the problem is chelation in the gut.'],
  ['Tetracyclines are inactivated by gastric acid, so antacids should improve absorption', 'Antacids contain cations that reduce absorption.'],
  ['Tetracyclines bind the 30S subunit and block aminoacyl-tRNA at the A site; calcium, iron, magnesium and aluminum chelate the drug and reduce absorption, and the drug causes photosensitivity and pill esophagitis', 'Correct. Tetracyclines are bacteriostatic 30S inhibitors. Milk, antacids, iron and calcium chelate them in the gut, so doses should be separated. Adverse effects include phototoxicity, pill esophagitis (take upright with a full glass of water, not at bedtime), GI upset, and deposition in teeth and bone in children; a short doxycycline course is still the treatment of choice for rickettsial infection at any age. Avoid in pregnancy.'],
  ['Bacteria pump the drug out because she took it at night', 'Efflux pumps cause resistance, but bedtime dosing causes esophagitis, not resistance.'],
  ['Her brother\'s treatment was a mistake, because tetracyclines are unsafe at any dose in children', 'Doxycycline is recommended for rickettsial disease in children because the benefit outweighs a small dental risk.'],
  ['Tetracyclines bind the 50S subunit and block translocation; photosensitivity is an IgE allergy', 'That describes macrolides; phototoxicity is not IgE mediated.']
 ], a:3,
 k:'Tetracyclines: 30S, block aminoacyl-tRNA at A site; chelated by Ca, Fe, Mg, Al; photosensitivity, pill esophagitis, teeth/bone deposition, teratogen; doxycycline OK for RMSF in kids.'
},
{
 id:'gp84', s:'General principles', d:'Microbiology',
 q:'In a virology laboratory, students compare the replication strategies of three viruses using transfection experiments and inhibitor studies. Virus A has a non-segmented single-stranded RNA genome of 7.5 kilobases; when its genomic RNA is purified free of all protein, phenol-extracted and transfected into permissive cells, infectious progeny virions are produced, and ribosome profiling shows the genomic RNA is itself loaded onto polysomes within minutes of entry and translated into a polyprotein. Virus B has a non-segmented single-stranded RNA genome of 15 kilobases of the opposite polarity; purified, deproteinized genomic RNA transfected alone yields no viral protein, no replication and no progeny, and the RNA is not associated with polysomes; infectivity is restored only when the purified RNA is co-transfected with, or reconstituted together with, a protein complex purified from disrupted virions, and electron microscopy and proteomics confirm that this complex is packaged inside the mature virion in stoichiometric amounts along with the nucleoprotein. Sequence analysis shows no cellular gene encoding an enzyme capable of copying RNA from an RNA template in uninfected human cells, and no such activity is detectable in uninfected cell extracts by primer extension assay. Virus C has a 150-kilobase double-stranded DNA genome; its replication is blocked by actinomycin D and by inhibitors of host RNA polymerase II, requires nuclear entry demonstrated by enucleation experiments, and its DNA alone is infectious when transfected. Students are asked to explain the differing requirements for a virion-packaged enzyme.',
 labs:[['Virus A genome','+ssRNA, 7.5 kb'],['Virus A naked RNA transfection','Infectious'],['Virus A genomic RNA on polysomes','Yes, within minutes'],['Virus B genome','-ssRNA, 15 kb'],['Virus B naked RNA transfection','Not infectious'],['Virus B RNA on polysomes','Absent'],['Virus B infectivity restored by','Co-transfection with virion protein complex'],['Host RNA-dependent RNA polymerase','Not detectable in uninfected cells'],['Virus C genome','dsDNA, 150 kb'],['Virus C replication site','Nucleus; naked DNA infectious']],
 ask:'Which statement explains why virus B must carry its own enzyme?',
 c:[
  ['Negative-sense RNA must first be copied into positive-sense mRNA, and host cells have no RNA-dependent RNA polymerase', 'Correct. Positive-sense RNA genomes can be translated directly by ribosomes, so the naked RNA is infectious (for example, picornaviruses, flaviviruses, coronaviruses). Negative-sense viruses (orthomyxo-, paramyxo-, rhabdo-, filo-, arena-, bunyaviruses) carry an RNA-dependent RNA polymerase in the virion. Most DNA viruses replicate in the nucleus (poxviruses are the exception); most RNA viruses replicate in the cytoplasm (influenza and retroviruses are exceptions).'],
  ['Negative-sense RNA must be reverse-transcribed into DNA', 'Reverse transcription is a retrovirus feature.'],
  ['Negative-sense RNA is directly translated by ribosomes', 'Only positive-sense RNA is translated directly.'],
  ['The enzyme removes the viral capsid', 'Uncoating does not need this enzyme.'],
  ['Host cells cannot translate any viral RNA', 'Host ribosomes translate viral mRNA.'],
  ['The enzyme is needed to cut the host DNA', 'This describes integrase.']
 ], a:0,
 k:'Positive-sense RNA = mRNA (naked RNA infectious). Negative-sense RNA viruses carry RNA-dependent RNA polymerase. DNA viruses replicate in nucleus (except poxvirus); RNA in cytoplasm (except influenza, retroviruses).'
},
{
 id:'gp85', s:'General principles', d:'Pathology',
 q:'Investigators study myocyte injury in a canine model of left anterior descending coronary occlusion, sampling tissue at graded ischemic intervals with reperfusion at each time point. At 15 minutes of ischemia, electron microscopy shows myocytes with cytoplasmic swelling, dispersion of chromatin, relaxation of myofibrils, loss of glycogen granules, mild mitochondrial swelling with intact cristae, and detachment of ribosomes from rough endoplasmic reticulum; intracellular ATP has fallen to 60% of baseline and intracellular lactate has risen, but the sarcolemma remains continuous on freeze-fracture, the cells exclude trypan blue and lanthanum tracer, no enzymes are detectable in the coronary effluent, and after 30 minutes of reperfusion contractile function and ultrastructure recover completely. At 60 minutes of ischemia, electron microscopy shows frank discontinuities and blebs in the sarcolemma with lanthanum tracer entering the cytoplasm, trypan blue uptake, large amorphous flocculent electron-dense bodies within swollen mitochondria whose cristae are disrupted, myelin figures derived from damaged membranes, and nuclei showing chromatin clumping and shrinkage; ATP has fallen below 10% of baseline, intracellular calcium measured by fluorescent indicator is tenfold elevated, troponin I and creatine kinase appear in the coronary effluent, and reperfusion at this time produces no functional recovery, with the affected myocytes proceeding to coagulative necrosis over the following days. The investigators are asked to identify which of the ultrastructural changes marks the transition from reversible to irreversible injury.',
 labs:[['ATP at 15 minutes','60% of baseline'],['Sarcolemma at 15 minutes','Continuous, excludes tracer'],['Effluent enzymes at 15 minutes','None detectable'],['Recovery after reperfusion at 15 minutes','Complete'],['ATP at 60 minutes','<10% of baseline'],['Sarcolemma at 60 minutes','Discontinuities, tracer entry'],['Mitochondria at 60 minutes','Amorphous flocculent densities'],['Intracellular calcium at 60 minutes','10-fold elevated'],['Effluent troponin and creatine kinase','Present'],['Recovery after reperfusion at 60 minutes','None']],
 ask:'Which finding best marks the point at which the injury became irreversible?',
 c:[
  ['Detachment of ribosomes from the ER', 'This is reversible.'],
  ['Cellular swelling from failed Na/K-ATPase', 'Swelling is reversible.'],
  ['Damage to the plasma membrane and mitochondrial membranes, with calcium-rich densities in mitochondria', 'Correct. Reversible injury: cellular swelling, loss of microvilli, membrane blebs, ribosome detachment, mitochondrial swelling, fatty change. Irreversible injury: membrane rupture (plasma, lysosomal, mitochondrial), large amorphous mitochondrial densities (calcium), and nuclear changes (pyknosis, karyorrhexis, karyolysis). Membrane damage releases enzymes such as troponin and CK.'],
  ['Fatty change in the cytoplasm', 'This is reversible.'],
  ['Loss of glycogen', 'This is an early reversible change.'],
  ['Formation of membrane blebs', 'Blebs can be reversible.']
 ], a:2,
 k:'Irreversible injury: plasma/organelle membrane damage, mitochondrial amorphous (Ca2+) densities, nuclear pyknosis/karyorrhexis/karyolysis, enzyme leakage. Reversible: swelling, blebs, ribosome detachment, fatty change.'
},
{
 id:'gp86', s:'General principles', d:'Pharmacology',
 q:'A 56-year-old man has foul-smelling sputum and fever 1 week after he passed out drunk and vomited. CT shows a cavity with an air-fluid level in the posterior segment of the right upper lobe. He is treated with an antibiotic that binds the 50S subunit and blocks peptide transfer (translocation). Ten days later, he develops severe watery diarrhea with fever and abdominal pain.',
 labs:[['White cells','24,000/μL'],['Stool toxin PCR','Positive for C difficile'],['Creatinine','1.6 mg/dL']],
 ask:'Which antibiotic was given, and which treatment is appropriate for his diarrhea?',
 c:[
  ['Chloramphenicol; oral metronidazole alone', 'Chloramphenicol is rarely used; oral vancomycin or fidaxomicin is preferred.'],
  ['Clindamycin; oral vancomycin or fidaxomicin', 'Correct. Clindamycin (50S, blocks translocation) covers anaerobes above the diaphragm (aspiration pneumonia, lung abscess), gram-positives including some MRSA, and group A strep toxin production (necrotizing fasciitis, toxic shock). It is one of the antibiotics most linked to C difficile colitis. Treat C difficile with oral vancomycin or fidaxomicin; stop the inciting drug when possible.'],
  ['Linezolid; IV metronidazole alone', 'Linezolid blocks initiation and is not a classic C difficile trigger.'],
  ['Gentamicin; probiotics alone', 'Gentamicin does not cover anaerobes.'],
  ['Doxycycline; loperamide', 'Antimotility agents are avoided in severe C difficile infection.'],
  ['Azithromycin; IV vancomycin', 'IV vancomycin does not reach the colon.']
 ], a:1,
 k:'Clindamycin: 50S, blocks translocation; anaerobes above diaphragm (aspiration, lung abscess), some MRSA, toxin suppression in GAS. Major C difficile risk → oral vancomycin or fidaxomicin.'
},
{
 id:'gp87', s:'General principles', d:'Histology',
 q:'A histology course compares three epithelial surface specializations using electron microscopy. Sample 1 is from the small intestine: thousands of closely packed, finger-like projections about 1 µm tall form a brush border, each with a core of parallel actin filaments anchored in a terminal web. Sample 2 is from the trachea: longer projections (about 7–10 µm) contain a core of microtubules in a 9+2 arrangement with dynein side arms, attached to basal bodies. Sample 3 is from the epididymis and the inner ear hair cells: very long, nonmotile projections that are rigid and branch little. A student in the lab has chronic sinusitis, bronchiectasis and situs inversus, and his sperm are immotile.',
 ask:'Which statement about these structures is correct?',
 c:[
  ['Basal bodies have a 9+2 arrangement of doublets', 'Basal bodies have 9 triplets and no central pair.'],
  ['Microvilli contain a 9+2 microtubule core and beat to move mucus', 'Microvilli have actin cores and do not beat.'],
  ['Stereocilia are motile cilia with dynein arms', 'Stereocilia are actin-based and nonmotile.'],
  ['Motile cilia have an actin core anchored in a terminal web', 'That describes microvilli.'],
  ['Microvilli and stereocilia have actin cores and increase surface area or sense mechanical signals, while motile cilia have a 9+2 microtubule axoneme moved by dynein', 'Correct. Microvilli (actin core, villin/fimbrin cross-links, terminal web) increase absorptive surface (intestine, proximal tubule). Stereocilia are long actin-based microvilli (epididymis, ductus deferens for absorption; cochlear and vestibular hair cells for mechanotransduction). Motile cilia: 9+2 microtubule doublets, dynein arms (ATPase) cause sliding; basal bodies have 9 triplets. Primary (nonmotile) cilia are 9+0 sensors (defective in PKD and nephronophthisis). Kartagener syndrome = dynein arm defect.'],
  ['Primary cilia are motile 9+2 structures that move fluid', 'Primary cilia are 9+0 sensory organelles.']
 ], a:4,
 k:'Microvilli/stereocilia: actin cores (absorption, mechanotransduction); motile cilia: 9+2 microtubules + dynein (Kartagener); primary cilia 9+0 sensory (PKD).'
},
{
 id:'gp88', s:'General principles', d:'Behavioral science',
 q:'A 15-year-old girl comes to the office for a sports preparticipation physical examination required before the spring season. Her mother accompanies her, completes the intake forms in the waiting room and asks to be present for the visit. The patient answers questions in monosyllables, avoids eye contact and sits with her arms folded. Review of the chart shows that her grade point average has fallen from 3.8 to 2.4 this academic year, that she quit the soccer team she had played on for 6 years midway through the autumn season, and that she has missed 14 school days. Her mother volunteers that the girl \'sleeps all weekend,\' has stopped seeing her long-standing friends, has lost 4 kg and spends most evenings alone in her room; she attributes this to \'normal teenage stuff\' and a recent move to a new school district. The patient\'s growth parameters are normal, her physical examination including cardiac auscultation with and without Valsalva is normal, and there is no goiter, pallor, lymphadenopathy or organomegaly; her hemoglobin, ferritin, thyroid function and pregnancy test are normal, so an occult medical cause for the fatigue and weight loss is unlikely. There are no visible scars or marks on the forearms on the limited examination performed with her mother present. The physician has 25 minutes remaining and wants to obtain an accurate account of her mood, any thoughts of self-harm, substance use, sexual activity, bullying and safety at home, while complying with state law, which permits confidential adolescent care for these domains but requires disclosure if there is risk of serious harm to the patient or others.',
 labs:[['Grade point average','Fell from 3.8 to 2.4'],['School days missed','14 this year'],['Weight change','-4 kg'],['Hemoglobin','13.1 g/dL (12-16)'],['Ferritin','38 ng/mL (12-150)'],['TSH','1.8 microU/mL (0.4-4.0)'],['Pregnancy test','Negative'],['Cardiac examination','Normal, including with Valsalva'],['Visible self-harm marks','None seen on limited examination'],['State law','Confidential care permitted; disclosure if serious harm risk']],
 ask:'What is the most appropriate approach?',
 c:[
  ['Promise complete confidentiality for anything she says', 'Confidentiality has limits for serious harm.'],
  ['Tell her mother all her answers afterward', 'This breaks confidentiality without a safety reason.'],
  ['Ask about sexual activity first to save time', 'Starting with sensitive topics can reduce trust.'],
  ['Interview her alone, explain the limits of confidentiality, and use a structured psychosocial history covering home, education, activities, drugs, sexuality, suicide/depression and safety', 'Correct. Adolescents should be interviewed privately for part of the visit. Confidentiality is explained, with exceptions for risk of serious harm (suicide, abuse). The HEADSS (or HEEADSSS) interview covers Home, Education/Employment, Eating, Activities, Drugs, Sexuality, Suicide/depression and Safety. Starting with less sensitive topics builds trust.'],
  ['Interview her with her mother present for all questions', 'Adolescents are less likely to disclose sensitive issues with a parent present.'],
  ['Skip the psychosocial history because this is a sports physical', 'Her changes warrant screening.']
 ], a:3,
 k:'Adolescent interview: see alone, explain confidentiality limits (risk of serious harm), HEADSS (Home, Education, Activities, Drugs, Sexuality, Suicide, Safety), start with less sensitive topics.'
},
{
 id:'gp89', s:'General principles', d:'Pharmacology',
 q:'A 62-year-old man has an infected surgical wound that grows vancomycin-resistant Enterococcus faecium. He is started on an oral antibiotic that binds the 23S rRNA of the 50S subunit and prevents formation of the initiation complex. After 3 weeks, his platelet count has fallen. He also takes sertraline for depression and develops agitation, tremor, sweating and muscle jerks.',
 labs:[['Platelets','68,000/μL (was 240,000)'],['Temperature','38.4°C'],['Clonus','Present in lower limbs'],['Lactate','2.8 mmol/L']],
 ask:'Which drug did he receive, and why did the neurologic symptoms develop?',
 c:[
  ['Vancomycin; it causes red man syndrome', 'The organism is vancomycin-resistant.'],
  ['Tigecycline; it binds the 30S subunit', 'Tigecycline binds 30S.'],
  ['Daptomycin; it causes muscle damage', 'Daptomycin is a lipopeptide that causes myopathy and raises CK.'],
  ['Linezolid; it blocks dopamine receptors', 'Linezolid does not block dopamine receptors.'],
  ['Quinupristin-dalfopristin; it causes arthralgias', 'This is a streptogramin with infusion reactions.'],
  ['Linezolid; it is a weak monoamine oxidase inhibitor, which with an SSRI can cause serotonin syndrome', 'Correct. Linezolid (oxazolidinone) blocks the 50S initiation complex; it covers MRSA and VRE. Adverse effects: myelosuppression (especially thrombocytopenia, with longer use), lactic acidosis, peripheral and optic neuropathy, and serotonin syndrome with serotonergic drugs because of MAO inhibition.']
 ], a:5,
 k:'Linezolid: 50S initiation complex; MRSA/VRE. Adverse: thrombocytopenia/myelosuppression, lactic acidosis, neuropathy, serotonin syndrome with SSRIs (weak MAOI).'
},
{
 id:'gp90', s:'General principles', d:'Pathology',
 q:'Two patients have calcium deposits found in tissues. Patient 1, a 76-year-old man, has a stiff, calcified aortic valve and calcified areas in an old tuberculous lymph node; his serum calcium and phosphate are normal. Patient 2, a 58-year-old woman on dialysis with very high phosphate and calcium-phosphate product, has calcium deposits in her lungs, kidneys and the walls of blood vessels that were previously healthy.',
 labs:[['Patient 1 calcium','9.4 mg/dL'],['Patient 1 phosphate','3.6 mg/dL'],['Patient 2 calcium','10.2 mg/dL'],['Patient 2 phosphate','8.4 mg/dL']],
 ask:'Which statement best distinguishes the two patients\' calcification?',
 c:[
  ['Both have dystrophic calcification', 'Patient 2 has calcification of normal tissue from high phosphate.'],
  ['Patient 1 has dystrophic calcification in damaged tissue with normal serum calcium; patient 2 has metastatic calcification in normal tissue because of high calcium-phosphate levels', 'Correct. Dystrophic calcification forms in dead or damaged tissue (atherosclerosis, damaged valves, TB granulomas, psammoma bodies, fat necrosis) with normal serum levels. Metastatic calcification forms in normal tissues (lungs, kidneys, gastric mucosa, vessels) when calcium or phosphate is high (CKD, hyperparathyroidism, vitamin D excess, bone destruction).'],
  ['Calcification in patient 2 occurs only in necrotic tissue', 'Metastatic calcification affects normal tissue.'],
  ['Patient 1 has metastatic and patient 2 dystrophic calcification', 'This is reversed.'],
  ['Calcification in patient 1 requires hypercalcemia', 'Dystrophic calcification occurs with normal calcium.'],
  ['Both have metastatic calcification', 'Patient 1 has normal serum levels.']
 ], a:1,
 k:'Dystrophic calcification: damaged/necrotic tissue, normal serum Ca (valves, atheroma, TB, psammoma). Metastatic: normal tissue (lungs, kidneys, stomach, vessels) with ↑Ca or phosphate (CKD, hyperparathyroidism, vitamin D excess).'
},
{
 id:'hm63', s:'Heme & onc', d:'Pathology',
 q:'A 60-year-old man comes to the clinic with 8 months of intense generalized itching that begins within minutes of a hot shower or bath and lasts up to an hour, without any visible rash; he has resorted to cool showers and keeps antihistamines at the bedside, which help little. He also reports frontal headaches, episodes of dizziness and blurred vision, ringing in the ears, and a burning, throbbing pain with dusky redness and warmth of both hands and feet that is worse in warm rooms and is relieved within 20 minutes of taking aspirin or immersing the extremities in cold water. He has early satiety and has lost 3 kg. Thirteen months ago he was admitted with abdominal pain, ascites and abnormal liver tests and was found to have portal vein thrombosis extending into the superior mesenteric vein, for which he remains on apixaban; an extensive workup at that time found no cirrhosis, no malignancy and no inherited thrombophilia, and his antiphospholipid antibodies were negative. He has never smoked, has no sleep apnea, has no cardiopulmonary symptoms, does not live at altitude and has not used testosterone or erythropoietin. On examination his face, palms and conjunctivae are notably plethoric, his oxygen saturation is 98% on room air, his blood pressure is 158/92 mm Hg, the spleen is palpable 7 cm below the left costal margin, and there is no clubbing or cyanosis. There is no hepatomegaly or lymphadenopathy. His blood counts show elevations in all three lineages, his serum erythropoietin is undetectable, and a bone marrow biopsy shows a hypercellular marrow with panmyelosis and clustered pleomorphic megakaryocytes without significant reticulin fibrosis.',
 labs:[['Hemoglobin','20.4 g/dL'],['Hematocrit','61%'],['WBC','14,800/mm³'],['Platelets','624,000/mm³'],['Erythropoietin','undetectable'],['Oxygen saturation','98% on room air'],['Ferritin','14 ng/mL'],['LDH','326 U/L'],['Uric acid','9.1 mg/dL'],['Marrow','panmyelosis, clustered megakaryocytes']],
 ask:'Which mechanism best explains his high red cell mass?',
 c:[
  ['A gain-of-function JAK2 mutation causes erythropoietin-independent signaling and proliferation of marrow precursors', 'Correct. Polycythemia vera is a myeloproliferative neoplasm with JAK2 V617F (about 95%). Constant cytokine receptor signaling increases red cells (and often white cells and platelets) independent of EPO, so EPO is low. Features: aquagenic pruritus (basophil histamine release), erythromelalgia, thrombosis (including Budd-Chiari and portal vein), splenomegaly, gout. Treat with phlebotomy, aspirin and hydroxyurea; ruxolitinib inhibits JAK.'],
  ['Carbon monoxide exposure from smoking', 'He does not smoke, and EPO is low.'],
  ['EPO from a renal tumor', 'EPO is low.'],
  ['Dehydration causing relative polycythemia', 'Red cell mass and other lines are high.'],
  ['High erythropoietin from hypoxia', 'His EPO is low and oxygen saturation normal.'],
  ['BCR-ABL fusion', 'This is CML.']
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
  ['Oxaliplatin, a DNA cross-linker; causes cold-induced neuropathy', 'Oxaliplatin is a platinum drug.'],
  ['Bevacizumab, an anti-VEGF antibody; causes bleeding', 'This is a monoclonal antibody.'],
  ['5-fluorouracil, a thymidylate synthase inhibitor; DPD deficiency causes toxicity', 'DPD deficiency affects 5-FU, but this drug is a camptothecin.'],
  ['Irinotecan, a topoisomerase II inhibitor; UGT1A1 increases its activation', 'Irinotecan targets topoisomerase I, and UGT1A1 inactivates SN-38.'],
  ['Irinotecan, a topoisomerase I inhibitor; reduced UGT1A1 slows inactivation of its active metabolite SN-38, increasing diarrhea and neutropenia', 'Correct. Irinotecan and topotecan inhibit topoisomerase I (S phase). Irinotecan is converted to SN-38, which is inactivated by UGT1A1 glucuronidation; people with Gilbert-type UGT1A1 variants have more toxicity. Adverse effects: severe diarrhea (early cholinergic and late) and myelosuppression. Etoposide targets topoisomerase II.']
 ], a:5,
 k:'Irinotecan/topotecan: topoisomerase I inhibitors; irinotecan → SN-38, inactivated by UGT1A1 (variants ↑toxicity); diarrhea, myelosuppression. Etoposide = topoisomerase II.'
},
{
 id:'hm65', s:'Heme & onc', d:'Pathology',
 q:'A 55-year-old woman comes to the clinic with 5 months of near-daily frontal headaches, intermittent dizziness and visual disturbance, and a burning, throbbing pain with redness and warmth of the toes of both feet that is worse at night and in warm rooms and is relieved within half an hour by aspirin or cold water. Two weeks ago she had a 15-minute episode of painless loss of vision in the right eye described as a curtain descending, which resolved completely; carotid ultrasonography, echocardiography with bubble study and MRI of the brain were all normal. She has no history of smoking, diabetes, hypertension, splenectomy, inflammatory bowel disease, rheumatoid arthritis or recent surgery, has had no bleeding or infections, and takes no medications other than occasional aspirin. On examination her vital signs are normal, there is no pallor or plethora, no lymphadenopathy, no hepatomegaly, and the spleen is just palpable at the left costal margin. Her complete blood count shows a markedly elevated platelet count with a normal hemoglobin, hematocrit and white cell count, and the peripheral smear shows abundant platelets, many large with some giant forms, with no teardrop cells, no leukoerythroblastosis and no basophilia. Iron studies including ferritin and transferrin saturation are normal, inflammatory markers are normal, and there is no infection, recent blood loss or prior splenectomy to explain reactive thrombocytosis. Bone marrow biopsy shows normal cellularity for age with marked megakaryocytic proliferation: numerous enlarged, mature megakaryocytes with deeply hyperlobulated staghorn nuclei arranged in loose clusters, without significant granulocytic or erythroid proliferation, with grade 0 reticulin fibrosis. Fluorescence in situ hybridization and PCR for BCR-ABL1 are negative, and a CALR exon 9 insertion-deletion mutation is identified.',
 labs:[['Platelets','1,240,000/mm³'],['Hemoglobin','13.6 g/dL'],['WBC','8,100/mm³'],['Ferritin','92 ng/mL'],['C-reactive protein','2 mg/L'],['BCR-ABL1','negative'],['JAK2 V617F','negative'],['CALR exon 9','mutated'],['Marrow','large hyperlobulated megakaryocytes'],['Reticulin fibrosis','grade 0']],
 ask:'Which diagnosis is most likely?',
 c:[
  ['Primary myelofibrosis', 'Myelofibrosis has fibrosis, teardrop cells and splenomegaly.'],
  ['Chronic myeloid leukemia', 'BCR-ABL is negative.'],
  ['Essential thrombocythemia', 'Correct. Essential thrombocythemia is a myeloproliferative neoplasm with sustained high platelets from megakaryocyte proliferation, often with JAK2, CALR or MPL mutations. It causes both thrombosis and bleeding (acquired von Willebrand defect at very high platelet counts), erythromelalgia and vasomotor symptoms. Rule out reactive causes (iron deficiency, infection, inflammation, splenectomy) and CML. Treat with aspirin and hydroxyurea for high risk.'],
  ['Polycythemia vera', 'Hemoglobin is normal.'],
  ['Reactive thrombocytosis from iron deficiency', 'Iron is normal.'],
  ['Immune thrombocytopenia', 'Platelets are high, not low.']
 ], a:2,
 k:'Essential thrombocythemia: MPN, very high platelets, large hyperlobulated megakaryocytes; JAK2/CALR/MPL; thrombosis, bleeding, erythromelalgia. Exclude reactive causes and CML.'
},
{
 id:'hm66', s:'Heme & onc', d:'Biochemistry',
 q:'A 60-year-old woman with colon cancer receives a pyrimidine analog infused with folinic acid. The drug is converted to a nucleotide that forms a stable complex with an enzyme and its folate cofactor, blocking production of thymidine. After the first cycle she has severe mouth sores, diarrhea and very low white counts. Testing shows deficiency of the enzyme that normally breaks down this drug.',
 labs:[['White cells','900/μL'],['Platelets','40,000/μL'],['Dihydropyrimidine dehydrogenase activity','Very low']],
 ask:'Which enzyme does the drug inhibit, and why does folinic acid increase its effect?',
 c:[
  ['Ribonucleotide reductase; folinic acid blocks the enzyme', 'Hydroxyurea inhibits ribonucleotide reductase.'],
  ['IMP dehydrogenase; folinic acid inhibits purine synthesis', 'Mycophenolate inhibits IMP dehydrogenase.'],
  ['Dihydrofolate reductase; folinic acid rescues normal cells', 'This describes methotrexate.'],
  ['DNA polymerase; folinic acid is a chain terminator', 'Cytarabine inhibits DNA polymerase.'],
  ['Thymidylate synthase; folinic acid supplies methylene-tetrahydrofolate, which stabilizes the drug–enzyme complex', 'Correct. 5-Fluorouracil becomes 5-FdUMP, which forms a covalent ternary complex with thymidylate synthase and N5,N10-methylene-THF, stopping dTMP synthesis ("thymineless death"). Leucovorin enhances this (unlike with methotrexate, where it rescues). DPD deficiency prevents 5-FU breakdown, causing severe toxicity (mucositis, diarrhea, myelosuppression, hand-foot syndrome). Uridine triacetate is an antidote.'],
  ['Topoisomerase I; folinic acid prevents diarrhea', 'Irinotecan inhibits topoisomerase I.']
 ], a:4,
 k:'5-FU → 5-FdUMP inhibits thymidylate synthase (ternary complex with methylene-THF); leucovorin enhances 5-FU (rescues methotrexate). DPD deficiency → severe toxicity. Antidote: uridine triacetate.'
},
{
 id:'hm67', s:'Heme & onc', d:'Pathology',
 q:'A 68-year-old man comes to the hematology clinic with 8 months of progressive fatigue, a 9 kg weight loss, drenching night sweats and low-grade fevers, together with a sensation of abdominal fullness after only a few mouthfuls of food and a dragging discomfort in the left upper abdomen that is worse when he bends forward. Twice in the past 2 months he has had sharp left upper quadrant pain radiating to the left shoulder, lasting a day, with a transient pleural rub. He has no history of alcohol use, viral hepatitis, malaria, prior leukemia, radiation exposure or benzene exposure, and he takes no medications. On examination he is cachectic and pale, with a firm, nodular spleen palpable 18 cm below the left costal margin extending across the midline into the right lower quadrant and down toward the pelvic brim, a liver edge 5 cm below the right costal margin, and no lymphadenopathy. A complete blood count shows anemia with a variable white cell count and platelet count, and the peripheral blood smear shows marked anisopoikilocytosis with numerous teardrop-shaped red cells (dacryocytes), nucleated red blood cells, and circulating myelocytes and metamyelocytes, a leukoerythroblastic picture, with giant platelets and occasional megakaryocyte fragments. Attempted bone marrow aspiration at two sites yields no spicules or fluid, producing a dry tap. The core biopsy shows a hypercellular marrow in some areas and hypocellular in others, with extensive grade 3 reticulin and collagen fibrosis on trichrome staining, osteosclerosis with thickened bony trabeculae, dilated marrow sinusoids containing intraluminal hematopoiesis, and clusters of large, atypical, hyperchromatic megakaryocytes with bulbous, cloud-like nuclei. BCR-ABL1 is negative and a JAK2 V617F mutation is detected.',
 labs:[['Hemoglobin','8.2 g/dL'],['WBC','3,900/mm³ with myelocytes and metamyelocytes'],['Platelets','96,000/mm³'],['Smear','teardrop cells, nucleated RBCs'],['Marrow aspirate','dry tap'],['Reticulin fibrosis','grade 3'],['BCR-ABL1','negative'],['JAK2 V617F','positive'],['LDH','1,420 U/L'],['Spleen','18 cm below costal margin']],
 ask:'Which process best explains the teardrop cells and huge spleen?',
 c:[
  ['Infiltration of marrow by metastatic cancer', 'This can cause similar smears, but JAK2 and fibrosis with megakaryocytes fit myelofibrosis.'],
  ['Portal hypertension from cirrhosis', 'This causes congestive splenomegaly without marrow fibrosis.'],
  ['Gaucher cells in marrow and spleen', 'Gaucher cells have crumpled tissue paper cytoplasm.'],
  ['Abnormal megakaryocytes release growth factors (such as PDGF and TGF-beta) that cause marrow fibrosis, forcing blood production into the spleen and liver', 'Correct. Primary myelofibrosis is a myeloproliferative neoplasm (JAK2, CALR or MPL). Megakaryocyte-derived fibroblast growth factors cause marrow fibrosis, so blood cells are made in the spleen and liver (extramedullary hematopoiesis), causing massive splenomegaly. Red cells squeezed out of fibrotic marrow form teardrop cells (dacrocytes); the leukoerythroblastic smear shows immature cells. Ruxolitinib reduces symptoms.'],
  ['Hemolysis of red cells in the spleen from antibodies', 'Hemolysis causes spherocytes, not teardrop cells.'],
  ['Clonal B cells in the spleen', 'This describes splenic lymphoma.']
 ], a:3,
 k:'Primary myelofibrosis: JAK2/CALR/MPL; megakaryocyte growth factors → marrow fibrosis (dry tap) → extramedullary hematopoiesis, massive splenomegaly, teardrop cells, leukoerythroblastic smear.'
},
{
 id:'hm68', s:'Heme & onc', d:'Microbiology',
 q:'A 45-year-old man had a liver transplant 9 months ago and takes tacrolimus and mycophenolate. He now has fever, night sweats, weight loss and enlarged lymph nodes in his neck. Biopsy of a lymph node shows sheets of large atypical B cells that stain for a viral latent membrane protein and contain viral RNA (EBER) on in situ hybridization. Before transplant, he was seronegative for this virus, but his donor was seropositive.',
 labs:[['Plasma viral DNA (PCR)','High'],['LDH','520 U/L'],['CD20 on tumor cells','Positive']],
 ask:'Which process best explains this tumor, and what is the first step in management?',
 c:[
  ['HHV-8 infection of endothelial cells; antiviral drugs', 'HHV-8 causes Kaposi sarcoma and primary effusion lymphoma.'],
  ['Graft rejection; increase immunosuppression', 'Increasing immunosuppression would worsen PTLD.'],
  ['HTLV-1 infection of CD4 T cells; zidovudine', 'HTLV-1 causes adult T-cell leukemia.'],
  ['CMV infection of lymph nodes; ganciclovir', 'CMV does not cause B-cell lymphomas.'],
  ['Translocation t(14;18) with BCL2 overexpression; watchful waiting', 'This describes follicular lymphoma.'],
  ['EBV drives B-cell proliferation that cytotoxic T cells cannot control because of immunosuppression; reduce immunosuppression (often with rituximab)', 'Correct. Post-transplant lymphoproliferative disorder is usually driven by Epstein-Barr virus in B cells when T-cell surveillance is suppressed. Risk is highest in EBV-negative recipients of EBV-positive organs. EBV latent proteins (LMP1 mimics CD40 signaling) promote B-cell growth. First step: reduce immunosuppression; add rituximab (anti-CD20) and chemotherapy if needed.']
 ], a:5,
 k:'PTLD: EBV-driven B-cell proliferation with T-cell suppression (EBV− recipient, EBV+ donor); reduce immunosuppression, rituximab. EBV also: Burkitt, Hodgkin, nasopharyngeal carcinoma, CNS lymphoma in AIDS.'
},
{
 id:'hm69', s:'Heme & onc', d:'Histology',
 q:'A histology student is given a well-oriented hematoxylin and eosin section of a normal reactive lymph node and asked to identify its compartments before answering a clinical question. Beneath the collagenous capsule she notes a subcapsular sinus into which afferent lymphatics drain. In the outer cortex she identifies numerous rounded aggregates of densely packed small lymphocytes, several of which contain pale central zones with large cells showing open chromatin and prominent nucleoli, interspersed macrophages containing apoptotic debris, and a surrounding darker mantle; immunostaining shows these aggregates are composed predominantly of CD20-positive cells and contain a meshwork of follicular dendritic cells. Deep and between these aggregates lies a more diffuse region of small lymphocytes that stain for CD3, containing scattered interdigitating dendritic cells and distinctive postcapillary venules lined by plump cuboidal endothelium through which lymphocytes can be seen migrating. In the medulla she identifies anastomosing cords packed with plasma cells and small lymphocytes, separated by wide sinuses bridged by macrophages, draining toward the hilum and the efferent lymphatic. Her preceptor then describes two infants. The first, a 4-month-old with a conotruncal cardiac anomaly, hypocalcemic seizures, an absent thymic shadow and a 22q11.2 deletion, has recurrent candidal and viral infections; biopsy of a cervical node shows one compartment strikingly depleted. The second, an 11-month-old boy with recurrent pneumococcal and Haemophilus infections beginning at 7 months, absent serum immunoglobulins of all classes, and no circulating CD19-positive cells because of a Bruton tyrosine kinase mutation, has nodes in which a different compartment cannot be identified at all.',
 labs:[['Node compartment A','CD20+ aggregates with germinal centers'],['Node compartment B','CD3+ diffuse zone with high endothelial venules'],['Node compartment C','medullary cords with plasma cells'],['Infant 1 genetics','22q11.2 deletion'],['Infant 1 thymic shadow','absent'],['Infant 1 calcium','6.8 mg/dL'],['Infant 2 serum IgG/IgA/IgM','all absent'],['Infant 2 CD19+ cells','<1%'],['Infant 2 gene','BTK mutation'],['Infant 2 tonsils','absent on examination']],
 ask:'Which regions are affected in each child?',
 c:[
  ['Both affect the paracortex only', 'XLA affects B-cell follicles.'],
  ['The medulla is missing in both', 'The medulla is not the main area affected.'],
  ['The paracortex (T cells) is poorly developed in DiGeorge syndrome; follicles and germinal centers (B cells) are missing in X-linked agammaglobulinemia', 'Correct. Lymph node regions: follicles in the cortex hold B cells (germinal centers form after activation); the paracortex holds T cells and has high endothelial venules where lymphocytes enter; the medulla has medullary cords (plasma cells) and sinuses (macrophages). Thymic aplasia (DiGeorge) leaves the paracortex small; Bruton agammaglobulinemia lacks follicles. The paracortex enlarges in viral infections.'],
  ['High endothelial venules are located in the follicles', 'They are in the paracortex.'],
  ['Follicles are missing in DiGeorge; the paracortex is missing in XLA', 'This is reversed.'],
  ['Germinal centers contain mostly T cells', 'Germinal centers are mostly B cells with some helper T cells.']
 ], a:2,
 k:'Lymph node: follicles (B cells; germinal centers), paracortex (T cells, HEVs; underdeveloped in DiGeorge, enlarged in viral infection), medulla (plasma cell cords, macrophage sinuses). XLA lacks follicles.'
},
{
 id:'hm70', s:'Heme & onc', d:'Pathology',
 q:'An 8-year-old boy is brought to the emergency department because of a mass in the right lower abdomen that his mother first felt 2 weeks ago while drying him after a bath and that has grown noticeably larger since. He has had crampy periumbilical pain, three episodes of bilious vomiting in the past 2 days, and has not passed stool for 36 hours. He has lost 3 kg, has drenching night sweats, and has become increasingly tired. He has no travel history, no sick contacts and no prior abdominal surgery, and he was born and raised in a temperate region with no malaria exposure. On examination his temperature is 37.8°C, the abdomen is distended with high-pitched bowel sounds, and there is a firm, fixed, mildly tender mass approximately 10 cm in diameter in the right lower quadrant; there is no hepatosplenomegaly, no jaw or facial swelling and no peripheral lymphadenopathy. CT of the abdomen with contrast shows a bulky homogeneous soft tissue mass arising from the terminal ileum and ileocecal region with marked circumferential bowel wall thickening, luminal narrowing with proximal small bowel dilation, and adjacent mesenteric lymphadenopathy, with no distant organ involvement. Laparoscopic biopsy of the mass shows a diffuse, monotonous infiltrate of medium-sized lymphoid cells with round nuclei, coarse chromatin, two to five small basophilic nucleoli and a thin rim of deeply basophilic, vacuolated cytoplasm, with a brisk mitotic rate and abundant apoptotic debris; numerous pale, benign macrophages containing ingested apoptotic bodies are scattered throughout the dark cellular background, producing a \'starry sky\' appearance. Immunohistochemistry shows the cells are CD20, CD10 and BCL6 positive, BCL2 negative, with a Ki-67 proliferation index of nearly 100%, and cytogenetic analysis is performed on the biopsy specimen.',
 labs:[['Ki-67 index','~100%'],['Immunophenotype','CD20+, CD10+, BCL6+, BCL2−'],['LDH','3,120 U/L'],['Uric acid','9.4 mg/dL'],['Potassium','5.2 mEq/L'],['Phosphate','6.1 mg/dL'],['Creatinine','1.3 mg/dL'],['Bone marrow','no involvement'],['Lumbar puncture','no malignant cells'],['EBV in situ hybridization','negative']],
 ask:'Which genetic change drives this tumor?',
 c:[
  ['Translocation of MYC on chromosome 8 next to the immunoglobulin heavy chain locus on chromosome 14, causing MYC overexpression', 'Correct. Burkitt lymphoma has t(8;14) placing MYC (transcription factor driving growth) under immunoglobulin heavy-chain promoters. Endemic (African) form is linked to EBV and involves the jaw; sporadic form involves the abdomen (ileocecal). Very fast growth (starry sky, Ki-67 ~100%) leads to tumor lysis syndrome (high uric acid, potassium, phosphate; low calcium). Treat with intensive chemotherapy and tumor lysis prevention (hydration, rasburicase).'],
  ['Translocation t(9;22) with BCR-ABL', 'This is CML and some ALL.'],
  ['Translocation t(15;17) with PML-RARA', 'This is APL.'],
  ['Loss of p53 alone', 'This is not the defining change.'],
  ['Translocation t(14;18) with BCL2 overexpression', 'This is follicular lymphoma.'],
  ['Translocation t(11;14) with cyclin D1 overexpression', 'This is mantle cell lymphoma.']
 ], a:0,
 k:'Burkitt lymphoma: t(8;14) MYC; starry sky, Ki-67 ~100%; endemic (EBV, jaw) vs sporadic (abdomen); tumor lysis syndrome risk. Follicular t(14;18) BCL2; mantle t(11;14) cyclin D1.'
},
{
 id:'hm71', s:'Heme & onc', d:'Pharmacology',
 q:'A 62-year-old man with adenocarcinoma of the sigmoid colon metastatic to the liver begins first-line therapy with infusional fluorouracil, leucovorin and oxaliplatin, to which his oncologist adds an intravenous humanized monoclonal antibody given every 2 weeks. The antibody does not target the epidermal growth factor receptor and his tumor is KRAS mutated; instead it binds and neutralizes a circulating ligand that drives endothelial proliferation, migration and vascular permeability through receptors on tumor-associated endothelium, thereby pruning immature tumor vessels and normalizing the remainder. Before treatment his blood pressure was 126/78 mm Hg on no antihypertensive therapy and his urine dipstick showed no protein. Over the first 4 months of therapy his blood pressure rises progressively, requiring amlodipine and then lisinopril to reach 142/86 mm Hg, and serial urinalyses show first trace and then 2+ protein, with a spot urine protein-to-creatinine ratio of 1.4 g/g; he has no hematuria, red cell casts, rash or arthralgias. He has one episode of spontaneous epistaxis lasting 15 minutes and notes that small cuts ooze longer than before. Eight weeks after starting therapy he undergoes excision of a sebaceous cyst on his back; the wound dehisces at day 10 and takes 6 weeks to close by secondary intention. Four months later he presents to the emergency department with the abrupt onset of severe diffuse abdominal pain, and examination reveals a rigid abdomen with rebound tenderness and absent bowel sounds; upright chest radiography shows free air beneath both hemidiaphragms, and CT confirms perforation at the site of the sigmoid primary tumor.',
 labs:[['Blood pressure','142/86 mm Hg on two agents'],['Urine protein/creatinine','1.4 g/g'],['Urine red cells','none'],['Creatinine','1.1 mg/dL'],['Hemoglobin','11.4 g/dL'],['Platelets','204,000/mm³'],['INR','1.1'],['Wound','dehisced at day 10'],['Upright chest radiograph','free subdiaphragmatic air'],['KRAS','mutated']],
 ask:'Which drug is he receiving?',
 c:[
  ['Pembrolizumab, an antibody against PD-1', 'Pembrolizumab causes immune-related side effects.'],
  ['Trastuzumab, an antibody against HER2', 'Trastuzumab causes cardiomyopathy.'],
  ['Imatinib, a BCR-ABL tyrosine kinase inhibitor', 'Imatinib is a small molecule for CML and GIST.'],
  ['Cetuximab, an antibody against EGFR', 'Cetuximab causes acneiform rash and hypomagnesemia.'],
  ['Bevacizumab, an antibody against vascular endothelial growth factor A', 'Correct. Bevacizumab binds VEGF-A, blocking tumor angiogenesis. Uses: colorectal, lung, kidney and ovarian cancers, glioblastoma, and (intraocular related drugs) wet macular degeneration. Adverse effects: hypertension, proteinuria, bleeding, thrombosis, impaired wound healing and GI perforation. Hold before surgery.'],
  ['Rituximab, an antibody against CD20', 'Rituximab is used for B-cell cancers.']
 ], a:4,
 k:'Bevacizumab: anti-VEGF-A; colorectal, lung, renal, ovarian cancers, glioblastoma. Adverse: hypertension, proteinuria, bleeding, thrombosis, poor wound healing, GI perforation.'
},
{
 id:'im40', s:'Immunology', d:'Immunology',
 q:'An immunology laboratory characterizes five purified human antibody preparations with a panel of assays. Antibody 1 is a 150-kDa monomer, is the predominant isotype in adult serum, is actively transported across the placenta by the neonatal Fc receptor and is the main antibody found in a healthy 2-month-old infant, and it opsonizes bacteria for phagocytosis. Antibody 2 is a 900-kDa pentamer joined by a J chain, appears first in a primary response, is the most efficient activator of the classical complement pathway, and is the isotype responsible for naturally occurring anti-A and anti-B agglutinins. Antibody 3 is recovered as a dimer with a J chain and a secretory component from tears, saliva, colostrum and intestinal fluid, where it blocks adherence of microbes to epithelium without activating complement well. Antibody 4 is present in serum at the lowest concentration of all isotypes, binds with high affinity to Fc receptors on mast cells and basophils before encountering antigen, and mediates both immediate hypersensitivity and defense against helminths. Antibody 5 is found almost entirely on the surface of mature naive B cells alongside antibody 2 and has little known serum function.',
 labs:[['Antibody 1 serum concentration','1,000 mg/dL'],['Antibody 1 placental transfer','Present'],['Antibody 2 structure','Pentamer with J chain'],['Antibody 2 complement activation','Strongest'],['Antibody 3 location','Secretions, with secretory component'],['Antibody 3 structure','Dimer with J chain'],['Antibody 4 serum concentration','0.03 mg/dL'],['Antibody 4 receptor binding','FcεRI on mast cells'],['Antibody 5 location','Naive B-cell surface'],['Antibody 5 serum function','Minimal']],
 ask:'Which pairing is correct?',
 c:[
  ['Antibody 1 IgM, antibody 2 IgG', 'IgM does not cross the placenta.'],
  ['Antibody 3 IgE, antibody 4 IgA', 'This is reversed.'],
  ['Antibody 4 IgD', 'IgE mediates allergy.'],
  ['Antibody 1 IgG, antibody 2 IgM, antibody 3 IgA, antibody 4 IgE, antibody 5 IgD', 'Correct. IgG: most abundant in serum, crosses the placenta (FcRn), opsonizes, activates complement, neutralizes toxins; main secondary response. IgM: pentamer, first in primary response, strong complement activation, on naive B cells. IgA: dimer with J chain and secretory component in secretions, breast milk. IgE: binds FcεRI on mast cells/basophils; allergy and helminths. IgD: on naive B cells, function unclear.'],
  ['Antibody 2 IgA, antibody 3 IgM', 'IgM is the pentamer; IgA is in secretions.'],
  ['Antibody 5 IgG', 'IgD is co-expressed with IgM on naive B cells.']
 ], a:3,
 k:'Isotypes: IgG (placenta, opsonization, secondary response), IgM (pentamer, primary, complement), IgA (secretory dimer, breast milk), IgE (mast cells, allergy, worms), IgD (naive B cells).'
},
{
 id:'im41', s:'Immunology', d:'Immunology',
 q:'A 28-year-old woman who received a living-donor kidney transplant 13 months ago comes to the transplant clinic before a 3-week trip to Brazil and Peru. She takes tacrolimus, mycophenolate mofetil and prednisone 5 mg daily, and her last three tacrolimus troughs have been in target range. Her creatinine has been stable at 1.1 mg/dL and she has had no rejection episodes. Her childhood immunization record is incomplete: she has no documentation of measles-mumps-rubella or varicella, she has never had chickenpox, and she has not had an influenza vaccine this season or any pneumococcal vaccine. The travel clinic has recommended yellow fever vaccination, which is required for entry to part of her itinerary, and has offered intranasal influenza vaccine because she dislikes needles. She also asks whether her 4-year-old nephew, who is due for his second varicella dose and a rotavirus-containing schedule catch-up, poses any risk to her. She feels well; examination is unremarkable and the graft is nontender. She has brought her vaccination card and the travel clinic\'s written recommendations to the visit, and she asks whether any of the recommended vaccines could be given after she returns, or whether her husband should be vaccinated instead to protect her during the trip instead of vaccinating her directly.',
 labs:[['Creatinine','1.1 mg/dL'],['Estimated GFR','68 mL/min/1.73 m²'],['Tacrolimus trough','6.2 ng/mL (target 5–8)'],['White blood cells','5,100/mm³'],['Absolute lymphocytes','840/µL'],['Varicella IgG','Negative'],['Measles IgG','Negative'],['Hepatitis B surface antibody','Protective'],['CMV PCR','Not detected'],['Urine protein-creatinine ratio','0.08']],
 ask:'Which vaccines should she avoid, and why?',
 c:[
  ['Inactivated vaccines, because they can revert to virulence', 'Inactivated vaccines cannot replicate.'],
  ['Live attenuated vaccines (MMR, varicella, yellow fever and intranasal influenza), because the weakened organisms can multiply and cause disease when the immune system is suppressed', 'Correct. Live attenuated vaccines contain weakened replicating organisms; they give strong, long-lasting cellular and humoral immunity but can cause disease in immunosuppressed people and in pregnancy. Inactivated, subunit, toxoid, conjugate and mRNA vaccines (injected influenza, pneumococcal, hepatitis B, tetanus) are safe, though responses may be weaker. Ideally give live vaccines before transplant.'],
  ['None; live vaccines are safe with any immunosuppression', 'Live vaccines are contraindicated.'],
  ['Injected influenza vaccine, because it contains live virus', 'The injected vaccine is inactivated.'],
  ['All vaccines, because none will work', 'Non-live vaccines are recommended.'],
  ['Pneumococcal vaccine, because it is a live vaccine', 'Pneumococcal vaccines are polysaccharide or conjugate vaccines.']
 ], a:1,
 k:'Live attenuated vaccines (MMR, varicella, yellow fever, intranasal flu, oral polio, rotavirus, BCG, oral typhoid): avoid in immunosuppression and pregnancy. Inactivated/subunit/toxoid/conjugate/mRNA: safe.'
},
{
 id:'im42', s:'Immunology', d:'Pharmacology',
 q:'A 50-year-old man with a kidney transplant has developed worsening kidney function from his calcineurin inhibitor. His physician switches him to a drug that binds FKBP12 but, unlike tacrolimus, does not inhibit calcineurin; instead the complex blocks a kinase that drives cells from G1 to S phase in response to IL-2. Months later, his cholesterol and triglycerides rise, and a minor surgical wound heals slowly.',
 labs:[['Creatinine','1.4 mg/dL (improved)'],['Triglycerides','380 mg/dL'],['LDL','170 mg/dL'],['Platelets','118,000/μL'],['Urine protein','1+']],
 ask:'Which drug is he taking, and what is its target?',
 c:[
  ['Belatacept; CD80/86 costimulation', 'Belatacept blocks costimulation.'],
  ['Cyclosporine; calcineurin', 'Cyclosporine binds cyclophilin and inhibits calcineurin.'],
  ['Basiliximab; IL-2 receptor alpha (CD25)', 'Basiliximab is an antibody used for induction.'],
  ['Mycophenolate; IMP dehydrogenase', 'Mycophenolate blocks purine synthesis.'],
  ['Sirolimus; mTOR', 'Correct. Sirolimus (rapamycin) and everolimus bind FKBP12 and inhibit mTOR, blocking IL-2–driven T-cell proliferation (G1→S). They are not nephrotoxic, which makes them useful when calcineurin inhibitors harm the kidney. Adverse effects: hyperlipidemia, thrombocytopenia and anemia, poor wound healing, mouth ulcers, pneumonitis, proteinuria. Also used on drug-eluting stents and for tuberous sclerosis tumors.'],
  ['Tacrolimus; calcineurin', 'Tacrolimus binds FKBP12 but inhibits calcineurin.']
 ], a:4,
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
  ['Vaccine B contains more serotypes', 'It contains fewer serotypes.'],
  ['The carrier protein activates complement directly', 'The benefit is T-cell help, not complement activation.'],
  ['Vaccine A induces too many memory cells, causing tolerance', 'Polysaccharide vaccines produce few memory cells.']
 ], a:2,
 k:'T-independent (polysaccharide): IgM, no memory, no booster effect, poor in children <2. T-dependent (conjugate): CD4 help via MHC II/CD40L → germinal centers, class switching, affinity maturation, memory.'
},
{
 id:'im44', s:'Immunology', d:'Immunology',
 q:'A 34-year-old man comes to the emergency department 3 hours after being bitten on the right hand by a bat that he disturbed while clearing insulation from his attic. The bat flew off and could not be captured for testing. He has no prior rabies vaccination, and his last tetanus booster was 4 years ago. The wound consists of two small puncture marks at the base of the thumb without surrounding cellulitis. It is irrigated copiously with soap and water for 15 minutes and left open. He is given human rabies immune globulin 20 IU/kg, with as much as possible infiltrated into and around the wound and the remainder given intramuscularly in the contralateral gluteal region, together with the first dose of inactivated rabies vaccine in the deltoid of the opposite arm, followed by further vaccine doses on days 3, 7 and 14. He asks why he needs two different injections when neither the bat nor he has any sign of disease, why the two products must be given at separate sites, and whether the immune globulin will blunt his response to the vaccine as he has read online. He also asks how long he will be protected if he is bitten again next summer.',
 labs:[['Temperature','37.0°C'],['White blood cells','7,800/mm³'],['Wound culture','Not obtained'],['Rabies virus antibody (pre-treatment)','Not detected'],['Tetanus immunization','Up to date (4 years ago)'],['Creatinine','0.9 mg/dL'],['Bat available for testing','No'],['Immune globulin dose','20 IU/kg'],['Vaccine schedule','Days 0, 3, 7, 14'],['Neurologic examination','Normal']],
 ask:'Why are both products given?',
 c:[
  ['The vaccine works immediately, and the immune globulin gives long-term protection', 'This is reversed.'],
  ['Both products are passive immunity', 'The vaccine induces active immunity.'],
  ['The immune globulin prevents a reaction to the vaccine', 'It is given for protection, not to prevent reactions.'],
  ['The immune globulin provides immediate passive protection while the vaccine induces his own active, long-lasting immunity', 'Correct. Passive immunity (preformed antibodies: immune globulin, maternal IgG, antitoxins) acts immediately but fades within weeks and creates no memory. Active immunity (infection or vaccination) takes days to weeks but produces memory. Combined passive-active immunization is used for rabies, hepatitis B exposure in newborns, tetanus-prone wounds in unvaccinated people, and varicella in some high-risk exposures. They are given at different sites so the antibody does not neutralize the vaccine.'],
  ['The immune globulin creates memory cells', 'Passive antibodies do not create memory.'],
  ['They are given at the same site so they mix', 'They are given at different sites.']
 ], a:3,
 k:'Passive immunity: preformed antibody, immediate, short-lived, no memory. Active: vaccine/infection, slower, memory. Combined for rabies, HBV newborns, tetanus, some VZV exposures; give at different sites.'
},
{
 id:'mu51', s:'Multisystem', d:'Microbiology',
 q:'A 35-year-old nurse returns home after 6 weeks caring for patients in a treatment unit during an outbreak in a rural district of West Africa. She reports one occasion on which her face shield slipped while a patient vomited. Eight days after her last patient contact she develops fever to 39.5°C, severe prostration, frontal headache, generalized myalgia, sore throat and anorexia. On day 3 of illness she begins vomiting repeatedly and has profuse watery diarrhea, losing an estimated 6 litres a day, with crampy abdominal pain and hiccups. She is admitted to a high-level isolation unit with strict contact and droplet precautions, a designated team and controlled doffing. On day 6 she develops oozing from both intravenous cannula sites that will not stop with pressure, bleeding from the gums when she brushes, conjunctival hemorrhage and petechiae over the trunk, and passes a melenic stool. She is confused and has a temperature of 38.2°C, pulse 132/min, blood pressure 84/50 mm Hg and a capillary refill of 4 seconds, with anuria over 8 hours. Laboratory studies show marked transaminase elevation with the aspartate aminotransferase far exceeding the alanine aminotransferase, prolonged coagulation times, a falling fibrinogen with elevated D-dimer, thrombocytopenia, hypokalemia, acute kidney injury and a high anion gap acidosis. Electron microscopy of a research specimen shows long filamentous enveloped virions, some with a shepherd\'s crook appearance.',
 labs:[['Incubation period','8 days'],['Aspartate aminotransferase','1,840 U/L'],['Alanine aminotransferase','460 U/L'],['Platelet count','42,000/mm³'],['International normalized ratio','2.4'],['Fibrinogen','110 mg/dL'],['D-dimer','Markedly elevated'],['Potassium','2.8 mEq/L'],['Creatinine','3.2 mg/dL'],['Electron microscopy','Filamentous enveloped virions']],
 ask:'Which statement best describes this infection?',
 c:[
  ['An airborne virus spread like measles', 'Ebola is not airborne in typical settings.'],
  ['A mosquito-borne flavivirus', 'Yellow fever and dengue are flaviviruses spread by mosquitoes.'],
  ['A bacterium spread by ticks', 'This is a viral infection.'],
  ['A rodent-borne arenavirus spread only by urine', 'Lassa fever is spread by rodent excreta; this nurse had patient contact and a filovirus.'],
  ['A protozoan spread by mosquitoes', 'Malaria is a protozoan disease.'],
  ['A filamentous negative-sense RNA virus spread by contact with blood and body fluids, causing hemorrhagic fever with endothelial damage and DIC', 'Correct. Ebola virus (filovirus) is transmitted by direct contact with body fluids of infected people or animals (bats, primates) and contaminated objects. Incubation 2–21 days. It infects macrophages, dendritic cells and endothelium, causing cytokine storm, liver injury, DIC, bleeding and shock. Strict contact and droplet precautions. Treatments include monoclonal antibodies; an approved vaccine exists for Zaire ebolavirus.']
 ], a:5,
 k:'Ebola (filovirus, filamentous −ssRNA): contact with body fluids (bats, primates, patients); fever, GI losses, hemorrhage, liver injury, DIC; strict contact precautions; monoclonal antibodies, vaccine.'
},
{
 id:'mu52', s:'Multisystem', d:'Pathology',
 q:'A 64-year-old man presents with 2 months of painless jaundice, dark urine, pale stools, pruritus and a 7 kg weight loss. Over the past year he has also had progressive, nontender, symmetric swelling of both submandibular glands and both lacrimal glands, producing fullness of the upper eyelids and a dry mouth and eyes, and he was told 6 months ago that he had a retroperitoneal mass. Examination shows scleral icterus, firm bilateral submandibular and lacrimal enlargement, no cervical lymphadenopathy and a nontender abdomen without a palpable gallbladder. Contrast-enhanced CT shows a diffusely enlarged, sausage-shaped pancreas with loss of the normal lobular contour and a surrounding low-attenuation rim, without a discrete mass, ductal cut-off or calcification; there is irregular long-segment thickening of the intrahepatic and distal common bile ducts, and a periaortic soft tissue rind encasing the infrarenal aorta and both ureters with mild bilateral hydronephrosis. Serum IgG4 is 620 mg/dL and total IgG is elevated with a normal albumin and no monoclonal band on electrophoresis or immunofixation; CA 19-9 is mildly elevated at 68 U/mL. Endoscopic ultrasound-guided core biopsy of the pancreas shows a dense lymphoplasmacytic infiltrate with a swirling, cartwheel pattern of fibrosis, scattered eosinophils, and inflammation within and around venous walls that obliterates the lumens; there is no granuloma, no malignancy and no vasculitis of arteries. Immunostaining shows more than 50 IgG4-positive plasma cells per high-power field with an IgG4 to IgG ratio of 0.6.',
 labs:[['Total bilirubin','9.4 mg/dL'],['Alkaline phosphatase','680 U/L'],['Serum IgG4','620 mg/dL'],['CA 19-9','68 U/mL'],['Serum protein electrophoresis','No monoclonal band'],['CT pancreas','Diffuse sausage shape with rim'],['Retroperitoneum','Periaortic soft tissue rind'],['Biopsy fibrosis','Storiform'],['Biopsy veins','Obliterative phlebitis'],['IgG4+ plasma cells','>50/hpf, ratio 0.6']],
 ask:'Which statement best describes this disease and its usual treatment?',
 c:[
  ['IgG4-related disease, a fibroinflammatory condition with IgG4-positive plasma cells, storiform fibrosis and obliterative phlebitis, which usually responds to corticosteroids', 'Correct. IgG4-related disease can affect the pancreas (autoimmune pancreatitis type 1), bile ducts, salivary and lacrimal glands (formerly Mikulicz syndrome), retroperitoneum (retroperitoneal fibrosis), thyroid (Riedel thyroiditis), kidneys and aorta. Histology: lymphoplasmacytic infiltrate rich in IgG4+ plasma cells, storiform fibrosis, obliterative phlebitis. It can mimic cancer. Steroids work well; rituximab for relapse.'],
  ['Chronic alcoholic pancreatitis', 'Alcoholic pancreatitis causes calcifications and no IgG4 plasma cells.'],
  ['Primary sclerosing cholangitis with ulcerative colitis', 'PSC lacks IgG4-rich infiltrates and does not respond to steroids.'],
  ['Sjögren syndrome with lymphoma', 'Sjögren causes dry eyes and mouth with anti-Ro/La antibodies.'],
  ['Pancreatic adenocarcinoma with perineural invasion', 'Biopsy shows inflammation and fibrosis, not carcinoma.'],
  ['Sarcoidosis with noncaseating granulomas', 'Granulomas are not described.']
 ], a:0,
 k:'IgG4-related disease: autoimmune pancreatitis, sclerosing cholangitis, salivary/lacrimal swelling, retroperitoneal fibrosis, Riedel thyroiditis; IgG4+ plasma cells, storiform fibrosis, obliterative phlebitis; steroid-responsive.'
},
{
 id:'mu53', s:'Multisystem', d:'Biochemistry',
 q:'A 45-year-old woman with short bowel syndrome following three small bowel resections for complicated Crohn disease has only 70 cm of residual jejunum anastomosed to colon and has depended entirely on total parenteral nutrition delivered through a tunneled central venous catheter for 2 years, with no enteral intake for the past 14 months. She now reports 3 months of fatigue, pruritus and progressive jaundice. Examination shows scleral icterus, a liver edge palpable 4 cm below the costal margin that is firm and smooth, no ascites, no splenomegaly and no asterixis. Over the past 2 weeks she has had rigors with a temperature to 39.1°C beginning within 20 minutes of starting each infusion and settling when the infusion stops; the catheter exit site is clean without erythema or discharge. Two peripheral blood cultures and two drawn through the catheter lumens all grow budding yeast with pseudohyphae, with the catheter cultures turning positive 4 hours before the peripheral ones. Her formulation contains a soybean oil-based lipid emulsion at 1.5 g/kg/day, and her average blood glucose on the infusion has been 210 mg/dL. Abdominal ultrasonography shows a diffusely echogenic liver with coarse texture, sludge filling a thick-walled gallbladder and two gallstones, with normal duct caliber. There is also a nonocclusive thrombus around the catheter tip on venography.',
 labs:[['Total bilirubin','6.8 mg/dL'],['Direct bilirubin','4.9 mg/dL'],['Alkaline phosphatase','520 U/L'],['Gamma-glutamyl transferase','410 U/L'],['Alanine aminotransferase','96 U/L'],['International normalized ratio','1.4'],['Mean glucose on infusion','210 mg/dL'],['Catheter cultures','Budding yeast, positive 4 h earlier'],['Gallbladder','Sludge and two stones'],['Catheter tip','Nonocclusive thrombus']],
 ask:'Which set of complications fits long-term total parenteral nutrition?',
 c:[
  ['Increased gallbladder contraction', 'Lack of enteral feeding reduces CCK and gallbladder emptying.'],
  ['Catheter-related bloodstream infections (including Candida), parenteral nutrition–associated cholestatic liver disease, hyperglycemia and gallstones', 'Correct. TPN complications: line infections (staphylococci, Candida), thrombosis, hyperglycemia (dextrose load), refeeding syndrome (hypophosphatemia), electrolyte and trace element problems, cholestasis and fatty liver (from lack of enteral feeding, lipid emulsions, excess calories), and gallstones and sludge (gallbladder stasis without CCK release). Enteral nutrition is preferred when possible.'],
  ['Hypoglycemia, bowel overgrowth and kidney stones only', 'Hyperglycemia is more typical during infusion.'],
  ['Vitamin overload with bone growth', 'This is not a typical TPN complication.'],
  ['Pancreatitis from excess lipase', 'TPN does not cause excess lipase.'],
  ['Strengthened gut mucosa from rest', 'The gut mucosa atrophies without enteral feeding.']
 ], a:1,
 k:'TPN complications: line infection (staph, Candida), thrombosis, hyperglycemia, refeeding syndrome, cholestasis/steatosis, gallbladder sludge/stones (↓CCK), gut mucosal atrophy.'
},
{
 id:'mu54', s:'Multisystem', d:'Microbiology',
 q:'During the winter months in a crowded refugee camp where 14,000 people are housed in tents, water is rationed, bathing is infrequent and clothing is rarely washed or changed, a 40-year-old man develops abrupt high fever to 40.1°C, severe frontal headache, intense generalized myalgia, prostration and a dry cough. On the fifth day of illness a rash appears, beginning as pink blanching macules in the axillae and on the trunk and spreading centrifugally over the next 2 days to the arms and legs, becoming dusky, petechial and non-blanching; the palms, soles and face are entirely spared. He becomes progressively confused and stuporous, with myoclonic jerking, and has a temperature of 39.8°C, pulse 124/min, blood pressure 92/58 mm Hg and bilateral conjunctival injection. Examination of his seams and clothing reveals numerous body lice and nits, as in most residents of the camp, and several of his neighbors have had a similar illness in the past month, with four deaths. There is no eschar at any site, no tick exposure, no recent travel outside the camp and no animal contact. Laboratory studies show thrombocytopenia, mild transaminase elevation, hyponatremia and a normal white cell count, and blood cultures, a malaria smear and a dengue antigen test are negative. He is started on doxycycline, and an older resident recalls having an identical illness 30 years earlier in a wartime camp.',
 labs:[['Day of rash onset','Day 5'],['Rash distribution','Central spreading outward, palms and soles spared'],['Platelet count','84,000/mm³'],['Sodium','126 mEq/L'],['Aspartate aminotransferase','96 U/L'],['White blood cells','7,200/mm³'],['Body lice','Numerous in clothing seams'],['Eschar','Absent'],['Blood cultures and malaria smear','Negative'],['Camp attack rate','Multiple cases, 4 deaths']],
 ask:'Which statement best describes this disease?',
 c:[
  ['Meningococcemia', 'Meningococcemia causes petechiae and shock within hours.'],
  ['Louse-borne relapsing fever caused by Borrelia recurrentis', 'Relapsing fever has recurring fevers without this centrifugal rash.'],
  ['Endemic (murine) typhus, spread by fleas from rats', 'Murine typhus is milder and spread by fleas.'],
  ['Epidemic typhus, caused by an obligate intracellular rickettsia spread by body louse feces, with a rash that begins centrally and spreads outward', 'Correct. Rickettsia prowazekii causes epidemic typhus, spread by body lice (louse feces scratched into skin) in crowded, unhygienic conditions; flying squirrels are another reservoir. Rickettsiae infect endothelial cells, causing vasculitis. Rash starts on the trunk and spreads outward, sparing palms and soles (unlike Rocky Mountain spotted fever, which starts on wrists and ankles and spreads inward). Treat with doxycycline. Recrudescence (Brill-Zinsser) can occur years later.'],
  ['Measles', 'Measles rash starts on the face and has prodromal cough and Koplik spots.'],
  ['Rocky Mountain spotted fever, spread by ticks with a rash starting on the palms and soles', 'RMSF rash starts at wrists and ankles and spreads inward.']
 ], a:3,
 k:'Epidemic typhus: R prowazekii, body louse feces, crowding; rash central → peripheral, spares palms/soles; doxycycline; Brill-Zinsser recrudescence. RMSF: tick, rash peripheral → central incl. palms/soles.'
},
{
 id:'mu56', s:'Multisystem', d:'Pathology',
 q:'A 66-year-old man has fatigue, swelling of his legs and shortness of breath. He has an enlarged tongue with indentations from his teeth, purple bruising around his eyes after coughing, and numbness in his feet and both hands at night. Echocardiogram shows thick ventricular walls, a "sparkling" myocardium and poor relaxation, but the ECG shows low voltage. Abdominal fat pad biopsy stains with Congo red and shows apple-green birefringence.',
 labs:[['Urine protein','6 g/day'],['Albumin','2.4 g/dL'],['Serum free light chains','Lambda markedly high, abnormal ratio'],['Bone marrow plasma cells','12% (clonal lambda)'],['Troponin','Mildly high']],
 ask:'Which statement best explains his multisystem disease?',
 c:[
  ['Hypertrophic cardiomyopathy from a sarcomere mutation', 'HCM has high ECG voltage and no systemic deposits.'],
  ['Misfolded immunoglobulin light chains from a plasma cell clone deposit as beta-pleated sheet fibrils in many organs', 'Correct. AL (primary) amyloidosis comes from a plasma cell dyscrasia producing light chains (more often lambda). Deposits affect heart (restrictive cardiomyopathy with thick walls but low ECG voltage), kidney (nephrotic syndrome), nerves (neuropathy, carpal tunnel), tongue (macroglossia), blood vessels (periorbital purpura) and gut. Congo red shows apple-green birefringence. Treat the plasma cell clone (for example, bortezomib-based therapy).'],
  ['Serum amyloid A from chronic inflammation', 'He has no chronic inflammation and has a monoclonal light chain.'],
  ['Beta-2 microglobulin from dialysis', 'He is not on dialysis.'],
  ['Wild-type transthyretin in the heart only', 'Senile ATTR does not cause nephrotic syndrome or macroglossia.'],
  ['Iron overload from hemochromatosis', 'Iron does not stain with Congo red.']
 ], a:1,
 k:'AL amyloidosis: light chains (lambda > kappa) from plasma cell clone; heart (thick walls, low voltage), kidney (nephrotic), neuropathy, macroglossia, periorbital purpura; Congo red apple-green birefringence.'
},
{
 id:'mu55', s:'Multisystem', d:'Pharmacology',
 q:'A 58-year-old man with hypertension is brought to the emergency department 4 hours after accidentally taking an estimated 10 tablets of his extended-release verapamil 240 mg instead of one, having refilled a weekly pill organizer incorrectly. He is drowsy but opens his eyes and answers questions appropriately. Temperature is 36.5°C, heart rate 38/min, blood pressure 72/40 mm Hg, respirations 16/min and oxygen saturation 97% on room air. The lungs are clear with no crackles, the jugular venous pressure is not elevated, the extremities are warm and the capillary refill is 3 seconds; there is no murmur and no pericardial rub. The pupils are 3 mm and reactive and the skin is dry. The ECG shows sinus bradycardia at 38/min with a PR interval of 260 ms and intermittent 2:1 atrioventricular block, a QRS of 94 ms and a QTc of 430 ms, with no ST elevation. Bedside echocardiography shows a mildly reduced left ventricular ejection fraction of 45% with no regional wall motion abnormality and a non-collapsing inferior vena cava after 2 litres of crystalloid. Laboratory studies show a glucose of 268 mg/dL although he has no history of diabetes and a hemoglobin A1c of 5.4%, a lactate of 4.6 mmol/L, a potassium of 3.9 mEq/L, a calcium of 9.1 mg/dL, a creatinine of 1.3 mg/dL and an arterial pH of 7.30. Atropine 1 mg produced no change in heart rate, and he remains hypotensive after calcium gluconate and glucagon.',
 labs:[['Heart rate','38/min'],['Blood pressure','72/40 mm Hg'],['PR interval','260 ms, 2:1 block'],['QRS duration','94 ms'],['Glucose','268 mg/dL'],['Hemoglobin A1c','5.4%'],['Lactate','4.6 mmol/L'],['Arterial pH','7.30'],['Ejection fraction','45%'],['Response to atropine','None']],
 ask:'Which mechanism explains his high glucose, and which therapy targets the cause of his heart failure to pump?',
 c:[
  ['Digoxin toxicity; give digoxin immune Fab', 'Digoxin causes hyperkalemia and arrhythmias, not hyperglycemia.'],
  ['Insulin resistance from cortisol; give hydrocortisone', 'Stress hormones play a minor role.'],
  ['Increased glucagon release; give glucagon alone', 'Glucagon helps beta-blocker toxicity more; hyperglycemia here comes from reduced insulin release.'],
  ['Sodium channel blockade; give sodium bicarbonate', 'This treats tricyclic antidepressant toxicity with wide QRS.'],
  ['Beta-blocker toxicity; give atropine alone', 'Beta-blocker toxicity tends to cause low glucose; atropine is often insufficient.'],
  ['L-type calcium channel blockade in pancreatic beta cells reduces insulin release; high-dose insulin with glucose improves heart muscle use of glucose and contractility', 'Correct. Non-dihydropyridine calcium channel blockers (verapamil, diltiazem) block L-type channels in the SA and AV nodes and myocardium (bradycardia, AV block, poor contractility) and in vessels (hypotension). Blocking beta-cell calcium entry reduces insulin release, causing hyperglycemia (unlike beta-blocker toxicity, which tends to cause hypoglycemia). Treatment includes IV calcium, high-dose insulin–euglycemia therapy (the stressed heart depends on glucose), vasopressors and lipid emulsion in refractory cases.']
 ], a:5,
 k:'Non-DHP CCB toxicity (verapamil, diltiazem): bradycardia, AV block, hypotension, hyperglycemia (↓insulin release). Treat IV calcium, high-dose insulin–euglycemia, vasopressors, lipid emulsion. Beta-blocker toxicity: hypoglycemia, glucagon.'
},
{
 id:'ms56', s:'Musculoskeletal', d:'Pharmacology',
 q:'A 45-year-old woman undergoes an emergency laparotomy. For rapid sequence intubation she receives a neuromuscular blocking drug, after which visible twitching of her muscles is followed within a minute by flaccid paralysis. Later, a second blocking drug is given to maintain relaxation. During surgery, train-of-four nerve stimulation shows progressively smaller twitches (fade) with the second drug, and a small dose of neostigmine given at that time increases the twitches. At the end of surgery, a drug that encapsulates the second blocker is given, and she recovers full strength within 3 minutes.',
 ask:'Which statement correctly describes these drugs?',
 c:[
  ['Both drugs block acetylcholine release from the nerve terminal, like botulinum toxin', 'Both act on postsynaptic nicotinic receptors.'],
  ['The second drug is a depolarizing agent because it shows fade on train-of-four', 'Fade is typical of nondepolarizing block.'],
  ['The first drug is metabolized by acetylcholinesterase at the synapse, which explains its long action', 'Succinylcholine is metabolized by plasma pseudocholinesterase, and it is short acting.'],
  ['Neostigmine reverses both drugs equally at any time', 'Neostigmine worsens phase I succinylcholine block.'],
  ['The first is rocuronium, which causes fasciculations, and the second is succinylcholine, reversed by sugammadex', 'Fasciculations come from depolarizing succinylcholine, and sugammadex reverses rocuronium.'],
  ['The first is succinylcholine, a depolarizing agonist at nicotinic receptors that causes fasciculations and persistent depolarization; the second is a nondepolarizing competitive antagonist such as rocuronium, reversed by cholinesterase inhibitors or by sugammadex', 'Correct. Succinylcholine binds nicotinic ACh receptors at the end plate and keeps them depolarized (phase I block), causing fasciculations then paralysis; it is broken down by plasma pseudocholinesterase, and cholinesterase inhibitors worsen phase I block. Risks include hyperkalemia (burns, crush, denervation), malignant hyperthermia and prolonged block with pseudocholinesterase deficiency. Nondepolarizing drugs (rocuronium, vecuronium, cisatracurium) compete with ACh, show train-of-four fade, and are reversed by neostigmine (with glycopyrrolate) or by sugammadex, which binds rocuronium and vecuronium.'],
  ['Sugammadex works by inhibiting acetylcholinesterase', 'Sugammadex is a cyclodextrin that encapsulates aminosteroid blockers.']
 ], a:5,
 k:'NM blockers: succinylcholine (depolarizing, fasciculations, pseudocholinesterase; hyperkalemia, MH) vs nondepolarizing (rocuronium; competitive, TOF fade; reversed by neostigmine or sugammadex).'
},
{
 id:'ms57', s:'Musculoskeletal', d:'Pathology',
 q:'A 38-year-old man who emigrated from India 2 years ago has had worsening back pain in his mid-back for 4 months, with fever, night sweats and weight loss. He now has weakness in both legs. Examination shows a sharp angle (gibbus) in his thoracic spine. MRI shows destruction of two adjacent vertebral bodies at T10–T11 with collapse, a large paraspinal abscess, and relative sparing of the disc early on. Biopsy shows caseating granulomas.',
 labs:[['ESR','88 mm/h'],['Interferon-gamma release assay','Positive'],['HIV','Negative'],['Blood culture','Negative']],
 ask:'Which diagnosis is most likely?',
 c:[
  ['Ankylosing spondylitis', 'AS causes inflammatory back pain with fusion, not abscess.'],
  ['Pyogenic vertebral osteomyelitis from Staphylococcus aureus', 'Pyogenic infection usually progresses faster and destroys the disc early, without caseating granulomas.'],
  ['Multiple myeloma', 'Myeloma causes lytic lesions without granulomas or abscess.'],
  ['Brucellosis', 'Brucella causes noncaseating granulomas, often lumbar, after animal or dairy exposure.'],
  ['Tuberculous spondylitis (Pott disease)', 'Correct. Pott disease is TB of the spine, most often thoracic. It spreads hematogenously to the anterior vertebral body, then to adjacent vertebrae under ligaments, causing collapse, a gibbus (kyphosis), cold paraspinal (psoas) abscesses and possible cord compression. Caseating granulomas are seen. Treat with long-course anti-TB therapy, with surgery for instability or neurologic deficits.'],
  ['Metastatic cancer to the spine', 'Granulomas and the clinical course fit TB.']
 ], a:4,
 k:'Pott disease: TB spondylitis, thoracic, anterior vertebral body destruction, collapse/gibbus, cold paraspinal (psoas) abscess, cord compression; caseating granulomas.'
},
{
 id:'ms58', s:'Musculoskeletal', d:'Anatomy',
 q:'A 34-year-old woman is seen on the second postpartum day after a prolonged second stage of labor. She pushed for 3 hours in the lithotomy position with the hips maximally flexed, abducted and externally rotated in stirrups, and delivered a 4,350 g infant with a difficult extraction requiring suprapubic pressure; she had an epidural that was removed 18 hours ago and has since regained full sensation elsewhere. She now reports numbness of the inner right thigh and weakness that she describes as the leg swinging outward when she walks, with difficulty keeping her thighs together when seated and difficulty crossing her right leg over the left. Examination shows weakness of right hip adduction graded 2/5 against resistance with the hip in neutral, with the adductor mass palpably failing to contract; right hip flexion is 5/5, knee extension is 5/5 with a normal patellar reflex, ankle dorsiflexion and plantarflexion are 5/5, and hip abduction and extension are 5/5. Sensation to pinprick and light touch is reduced over a palm-sized area of the medial aspect of the right thigh from the groin to just above the knee, with normal sensation over the anterior thigh, the medial leg below the knee, the lateral thigh, the dorsum of the foot and the sole. Her gait is wide-based on the right with circumduction and she reports instability when turning. There is no back pain, no bowel or bladder disturbance and no saddle anesthesia, and straight leg raising is negative bilaterally.',
 labs:[['Second stage duration','3 hours in lithotomy'],['Infant birth weight','4,350 g'],['Right hip adduction','2/5'],['Right hip flexion','5/5'],['Right knee extension','5/5'],['Patellar reflex','Normal'],['Sensory loss','Medial thigh only'],['Medial leg below knee sensation','Normal'],['Gait','Wide-based with circumduction'],['Bowel and bladder','Normal']],
 ask:'Which nerve was most likely injured?',
 c:[
  ['Obturator nerve (L2–L4)', 'Correct. The obturator nerve runs along the pelvic side wall and through the obturator canal; it can be compressed during labor or injured in pelvic surgery. It supplies the hip adductors and sensation to the medial thigh. Femoral nerve (L2–L4) injury weakens knee extension and hip flexion with loss of the patellar reflex. Lateral femoral cutaneous nerve compression causes lateral thigh numbness only.'],
  ['Tibial nerve', 'This affects plantar flexion and sole sensation.'],
  ['Common fibular nerve', 'This causes foot drop.'],
  ['Femoral nerve', 'Knee extension and hip flexion are normal.'],
  ['Superior gluteal nerve', 'This causes a Trendelenburg gait from weak hip abductors.'],
  ['Lateral femoral cutaneous nerve', 'This is sensory to the lateral thigh.']
 ], a:0,
 k:'Obturator nerve (L2–L4): hip adduction, medial thigh sensation; injured in pelvic surgery/childbirth. Femoral: knee extension, hip flexion, anterior thigh/medial leg. Lateral femoral cutaneous: lateral thigh numbness (meralgia paresthetica).'
},
{
 id:'ms59', s:'Musculoskeletal', d:'Physiology',
 q:'An exercise physiology laboratory obtains vastus lateralis needle biopsies from two elite athletes and performs myosin ATPase histochemistry at acid and alkaline pre-incubation pH, succinate dehydrogenase and glycogen phosphorylase histochemistry, electron microscopy, capillary staining and single-fiber contractile measurements. The first athlete is a 28-year-old marathon runner with a personal best of 2 hours 14 minutes and a maximal oxygen uptake of 78 mL/kg/min. Her biopsy shows that 82% of fibers stain darkly for succinate dehydrogenase and are visibly red in the fresh specimen, contain abundant myoglobin by immunostaining, show a mitochondrial volume density of 9% on electron microscopy, are surrounded by an average of 5.8 capillaries each, contain relatively little glycogen and low glycogen phosphorylase activity, and on single-fiber testing develop tension slowly with a long time to peak tension, generate modest peak force, and sustain 85% of initial force after 5 minutes of repetitive stimulation. The second athlete is a 24-year-old 100-metre sprinter with a personal best of 10.1 seconds. His biopsy shows that 74% of fibers stain palely for succinate dehydrogenase and appear white, contain little myoglobin, show a mitochondrial volume density of 3%, are surrounded by 2.6 capillaries each, are rich in glycogen with high glycogen phosphorylase and phosphofructokinase activity, and on single-fiber testing reach peak tension rapidly, generate high peak force, and fall to 30% of initial force within 90 seconds of repetitive stimulation.',
 labs:[['Runner: oxidative fibers','82%'],['Runner: mitochondrial volume density','9%'],['Runner: capillaries per fiber','5.8'],['Runner: force after 5 minutes','85% of initial'],['Runner: maximal oxygen uptake','78 mL/kg/min'],['Sprinter: pale fibers','74%'],['Sprinter: mitochondrial volume density','3%'],['Sprinter: capillaries per fiber','2.6'],['Sprinter: force after 90 seconds','30% of initial'],['Sprinter: glycolytic enzyme activity','High']],
 ask:'Which statement best describes the marathon runner\'s predominant fibers?',
 c:[
  ['Type I fibers that rely on anaerobic glycolysis', 'Type I fibers are oxidative.'],
  ['Type II (fast-twitch) fibers that use glycolysis', 'These predominate in the sprinter.'],
  ['Type I (slow-twitch) fibers that use oxidative phosphorylation for sustained contraction', 'Correct. Type I fibers ("one slow red ox"): slow twitch, red (myoglobin), many mitochondria, oxidative, fatigue-resistant; postural and endurance muscles. Type II fibers: fast twitch, white, glycolytic, more glycogen, fatigue quickly; used for sprinting and strength. Endurance training increases oxidative capacity; resistance training causes type II hypertrophy.'],
  ['Type II fibers rich in myoglobin', 'Type II fibers have little myoglobin.'],
  ['Smooth muscle fibers', 'Skeletal muscle is being described.'],
  ['Cardiac muscle fibers', 'These are leg muscles.']
 ], a:2,
 k:'Type I: slow, red (myoglobin), mitochondria, oxidative, fatigue-resistant (endurance, posture). Type II: fast, white, glycolytic, fatigue quickly (sprint, strength).'
},
{
 id:'ms60', s:'Musculoskeletal', d:'Pathology',
 q:'A 13-year-old boy has had pain and swelling in the middle of the left thigh for 2 months, initially after football and now constant and waking him at night. He has had intermittent fevers to 38.4°C, has lost 5 kg and feels generally unwell. Examination shows a tender, firm, warm swelling over the mid-shaft of the left femur with overlying skin erythema and dilated superficial veins, limited by pain rather than by joint restriction; the hip and knee move fully. There is no lymphadenopathy and no hepatosplenomegaly. The white cell count is 13,400/mm³, the erythrocyte sedimentation rate is 78 mm/h, the C-reactive protein is 62 mg/L and the lactate dehydrogenase is 820 U/L, a picture that led two previous physicians to treat him for osteomyelitis with 3 weeks of antibiotics without improvement; blood cultures and a bone aspirate for culture have been repeatedly negative. Radiographs show a permeative, moth-eaten destructive lesion centred on the diaphysis of the femur with a wide zone of transition, accompanied by multilamellated periosteal new bone laid down in concentric layers like the skin of an onion and a Codman triangle at the proximal margin. MRI shows a large circumferential soft tissue mass extending well beyond the cortical abnormality. Open biopsy shows sheets of small, uniform, round cells with scant clear cytoplasm, round nuclei with finely stippled chromatin and inconspicuous nucleoli, few mitoses, areas of necrosis and no osteoid or cartilage; the cytoplasm is periodic acid-Schiff positive and diastase sensitive, and immunohistochemistry shows strong membranous CD99 positivity with negative leukocyte common antigen, desmin and cytokeratin.',
 labs:[['Age and sex','13-year-old boy'],['Lesion site','Femoral diaphysis'],['Periosteal reaction','Multilamellated, onion skin'],['White blood cells','13,400/mm³'],['Erythrocyte sedimentation rate','78 mm/h'],['Blood and bone cultures','Negative'],['Response to antibiotics','None'],['Histology','Sheets of small round cells'],['CD99','Strongly positive'],['Osteoid or cartilage','Absent']],
 ask:'Which tumor is most likely?',
 c:[
  ['Langerhans cell histiocytosis', 'LCH cells are CD1a+ and S-100+.'],
  ['Ewing sarcoma', 'Correct. Ewing sarcoma occurs mostly in boys aged 10–20, in the diaphysis of long bones and pelvis. It can mimic infection with fever and high ESR. Radiographs show a destructive lesion with "onion skin" periosteal reaction. Small round blue cells (CD99+) with t(11;22) EWSR1-FLI1 fusion. It is aggressive but often responds to chemotherapy.'],
  ['Osteosarcoma', 'Osteosarcoma arises in the metaphysis with a sunburst pattern and Codman triangle.'],
  ['Osteomyelitis', 'Biopsy shows tumor cells, not inflammation.'],
  ['Chondrosarcoma', 'Chondrosarcoma occurs in older adults with cartilage matrix.'],
  ['Giant cell tumor', 'Giant cell tumor is epiphyseal in young adults.']
 ], a:1,
 k:'Ewing sarcoma: boys 10–20, diaphysis/pelvis, onion-skin periosteal reaction, small round blue cells, CD99+, t(11;22) EWSR1-FLI1; may mimic osteomyelitis; chemosensitive.'
},
{
 id:'ms61', s:'Musculoskeletal', d:'Pharmacology',
 q:'A 52-year-old woman with seropositive rheumatoid arthritis has not responded to methotrexate and two TNF inhibitors. Her rheumatologist starts an intravenous monoclonal antibody that depletes B cells by binding a surface protein present on pre-B and mature B cells but not on plasma cells. Before the first infusion, hepatitis B serologies are checked. During the first infusion she develops fever, chills and low blood pressure.',
 labs:[['Hepatitis B core antibody','Positive'],['Hepatitis B surface antigen','Negative'],['Rheumatoid factor','Positive'],['Anti-CCP','Positive']],
 ask:'Which drug was given, and why is the hepatitis B result important?',
 c:[
  ['Natalizumab (anti-alpha-4 integrin); it causes PML only', 'Natalizumab blocks lymphocyte migration.'],
  ['Belimumab (anti-BAFF); it is used only for lupus', 'Belimumab inhibits B-cell survival but does not bind CD20.'],
  ['Rituximab (anti-CD20); B-cell depletion can reactivate hepatitis B, so prophylaxis or monitoring is needed', 'Correct. Rituximab binds CD20 on B cells (not stem cells or plasma cells), causing depletion by ADCC, complement and apoptosis. Uses: B-cell lymphomas, CLL, RA, ANCA vasculitis, ITP, pemphigus, MS (ocrelizumab is similar). Adverse effects: infusion reactions (cytokine release), hepatitis B reactivation, PML (JC virus), infections and hypogammaglobulinemia.'],
  ['Tocilizumab (anti-IL-6 receptor); it causes hepatitis B by direct toxicity', 'Tocilizumab blocks IL-6 and does not deplete B cells.'],
  ['Infliximab (anti-TNF); it reactivates tuberculosis only', 'She failed TNF inhibitors already, and this drug targets B cells.'],
  ['Abatacept (CTLA-4–Ig); it blocks B-cell activation', 'Abatacept blocks T-cell costimulation.']
 ], a:2,
 k:'Rituximab: anti-CD20 B-cell depletion; lymphoma, CLL, RA, ANCA vasculitis, ITP, pemphigus. Adverse: infusion reactions, HBV reactivation (screen), PML, infections, hypogammaglobulinemia.'
},
{
 id:'ms62', s:'Musculoskeletal', d:'Anatomy',
 q:'A 40-year-old man received a 3 mL intramuscular injection of a depot antibiotic into the left buttock at an urgent care center; he recalls that the injection was given high in the inner part of the buttock, close to the midline, rather than in the upper outer quadrant, and that it was immediately painful. One week later he notices that he has developed a limp. On examination, when he stands on the left leg alone and lifts the right foot from the floor, the right side of his pelvis drops below the horizontal rather than being held level; when he stands on the right leg alone, the pelvis remains level. During walking, he lurches his trunk over the left hip with each left-sided stance phase in order to keep his balance. Manual testing shows weakness of left hip abduction graded 3/5 with the hip in neutral and in slight flexion, while left hip extension against resistance, knee flexion and extension, ankle dorsiflexion and plantarflexion and toe movement are all 5/5 and symmetric. There is no wasting of the buttock contour on either side, no tenderness over the sciatic notch, and no pain on straight leg raising. Sensation to light touch and pinprick is entirely normal over the buttock, the posterior and lateral thigh, the entire leg and the foot, and the ankle and knee reflexes are brisk and symmetric. There is no bowel or bladder disturbance and no saddle anesthesia.',
 labs:[['Injection site','Upper inner quadrant of buttock'],['Interval to symptoms','1 week'],['Standing on left leg','Right side of pelvis drops'],['Standing on right leg','Pelvis level'],['Gait','Trunk lurches over left hip'],['Left hip abduction','3/5'],['Left hip extension','5/5'],['Distal strength','5/5 symmetric'],['Sensation','Normal throughout'],['Reflexes','Brisk and symmetric']],
 ask:'Which nerve was injured, and which muscles are weak?',
 c:[
  ['Left femoral nerve; quadriceps', 'This would weaken knee extension.'],
  ['Left inferior gluteal nerve; gluteus maximus', 'This causes difficulty climbing stairs and rising from a chair.'],
  ['Left obturator nerve; adductors', 'This weakens hip adduction.'],
  ['Left superior gluteal nerve; gluteus medius and minimus (hip abductors)', 'Correct. The superior gluteal nerve (L4–S1) supplies gluteus medius, minimus and tensor fasciae latae, which keep the pelvis level during single-leg stance. Injury causes a positive Trendelenburg sign: the pelvis drops on the side opposite the lesion when standing on the affected leg; patients lean toward the affected side. Injections should be given in the upper outer quadrant of the buttock to avoid gluteal nerves and the sciatic nerve.'],
  ['Right superior gluteal nerve; gluteus medius', 'The hip drops on the side opposite the lesion, so the lesion is on the left.'],
  ['Left sciatic nerve; hamstrings', 'This would cause knee flexion and foot weakness.']
 ], a:3,
 k:'Superior gluteal nerve (L4–S1): gluteus medius/minimus, TFL; injury → Trendelenburg sign (contralateral hip drops when standing on affected leg). Inferior gluteal: gluteus maximus. Injections: upper outer quadrant.'
},
{
 id:'ms63', s:'Musculoskeletal', d:'Pathology',
 q:'A 28-year-old woman has had pain around the right knee for 4 months, initially only with running but now present with walking and at night, with intermittent swelling of the joint. She has no fever, no weight loss, no night sweats and no history of trauma, malignancy or hyperparathyroidism. Examination shows a small effusion, local tenderness and a palpable fullness over the medial aspect of the distal femur just above the joint line, full but painful terminal flexion, and no instability or lymphadenopathy. Plain radiographs show an expansile, eccentric, purely lytic lesion measuring 6 cm in the epiphysis and metaphysis of the distal femur, arising in the epiphysis and extending to within 2 mm of the subchondral bone and articular surface. The lesion has a narrow zone of transition with a thinned, expanded cortex and internal bony septa producing a multiloculated soap bubble appearance, with no surrounding reactive sclerotic rim, no periosteal reaction, no matrix mineralization, no sunburst pattern and no Codman triangle. MRI confirms an epiphyseal lesion abutting the articular cartilage with fluid-fluid levels in a small portion and no soft tissue mass. Serum calcium, phosphate, parathyroid hormone, alkaline phosphatase and inflammatory markers are normal, and a chest CT shows no pulmonary lesion. Open biopsy shows a richly vascular lesion composed of numerous evenly distributed multinucleated osteoclast-like giant cells containing 40 to 60 nuclei each, set among sheets of plump oval to spindled mononuclear stromal cells whose nuclei are identical in appearance to those within the giant cells; mitoses are present in the stromal cells but there is no cytologic atypia, no osteoid production and no cartilage.',
 labs:[['Lesion site','Epiphysis of distal femur, extends to subchondral bone'],['Lesion size','6 cm'],['Zone of transition','Narrow'],['Sclerotic rim','Absent'],['Periosteal reaction','Absent'],['Radiographic appearance','Soap bubble, expansile, lytic'],['Calcium and parathyroid hormone','Normal'],['Chest CT','No pulmonary lesion'],['Histology','Osteoclast-like giant cells and oval stromal cells'],['Cytologic atypia','Absent']],
 ask:'Which statement best describes this tumor?',
 c:[
  ['Ewing sarcoma', 'Ewing sarcoma is diaphyseal with small round blue cells.'],
  ['Osteochondroma', 'Osteochondroma is a cartilage-capped bony outgrowth.'],
  ['Osteosarcoma', 'Osteosarcoma is metaphyseal with osteoid production.'],
  ['Brown tumor of hyperparathyroidism', 'PTH and calcium are normal.'],
  ['Simple bone cyst', 'Unicameral cysts occur in children in the metaphysis.'],
  ['Giant cell tumor of bone, a locally aggressive tumor of young adults in the epiphysis whose stromal cells express RANKL', 'Correct. Giant cell tumor (osteoclastoma) occurs in adults aged 20–40, in the epiphysis/metaphysis around the knee (distal femur, proximal tibia). Soap bubble lytic lesion. Neoplastic stromal cells make RANKL, recruiting osteoclast-like giant cells. Locally aggressive with frequent recurrence; treated with curettage, and denosumab (anti-RANKL) in some cases.']
 ], a:5,
 k:'Giant cell tumor of bone: age 20–40, epiphysis near knee, soap bubble lytic lesion, osteoclast-like giant cells, RANKL from stromal cells; locally aggressive; denosumab.'
},
{
 id:'ne69', s:'Neurology', d:'Pathology',
 q:'A 62-year-old woman is brought by her husband because of 3 months of rapidly worsening cognition. She was managing the family\'s accounts in September; by November she could not remember the names of her grandchildren, became lost driving to her own church, and twice left the stove burning, and in the past 3 weeks she has become unable to dress or bathe herself and does not recognize her daughter. Over the same period she has become increasingly unsteady, with a wide-based gait and several falls, and her husband has noticed sudden single jerks of her arms and head that occur spontaneously and are reliably provoked when he claps his hands or a door slams. She has also had visual complaints, describing objects as distorted in size. She has no fever, headache, weight loss, rash or recent infection; she takes no new medications, does not drink, and has never received human pituitary-derived growth hormone, a dura mater graft or a corneal transplant, and has had no neurosurgery. On examination she is inattentive and disoriented to time and place with a Montreal Cognitive Assessment score of 9 of 30, has startle-induced myoclonus of the upper limbs, mild cogwheel rigidity, hyperreflexia with extensor plantar responses, dysmetria of both arms and a markedly ataxic gait. Routine laboratory studies, including thyroid function, vitamin B12, syphilis and HIV serology, a paraneoplastic and autoimmune encephalitis antibody panel and a drug screen, are unremarkable, and cerebrospinal fluid shows 1 white cell/µL, protein 48 mg/dL and normal glucose. Electroencephalography shows periodic biphasic and triphasic sharp wave complexes at approximately 1 per second on a slow background. Diffusion-weighted MRI shows restricted diffusion in the caudate nuclei and putamina bilaterally and ribbon-like cortical restriction in the parietal and occipital cortices. Cerebrospinal fluid real-time quaking-induced conversion is positive and the 14-3-3 protein is markedly elevated.',
 labs:[['Duration','3 months, rapidly progressive'],['MoCA score','9/30'],['Myoclonus','startle-induced'],['CSF cells / protein','1/µL / 48 mg/dL'],['Autoimmune and paraneoplastic panel','negative'],['EEG','periodic sharp wave complexes ~1 Hz'],['MRI DWI','caudate and putamen restriction, cortical ribboning'],['CSF RT-QuIC','positive'],['CSF 14-3-3','markedly elevated'],['Iatrogenic exposure history','none']],
 ask:'Which process best explains her disease?',
 c:[
  ['A misfolded prion protein (PrPSc) converts normal alpha-helical prion protein into beta-pleated sheets that resist proteases and cause spongiform neuronal loss', 'Correct. Creutzfeldt-Jakob disease is a prion disease: PrPSc induces misfolding of normal PrPc. Most cases are sporadic; others are familial or acquired (contaminated instruments, grafts, variant CJD from cattle). It causes rapidly progressive dementia, myoclonus, ataxia and periodic sharp waves on EEG, with spongiform change without inflammation. Prions resist standard sterilization. Death usually within a year.'],
  ['Autoimmune encephalitis against NMDA receptors', 'This affects younger patients with psychiatric symptoms.'],
  ['Thiamine deficiency', 'Wernicke encephalopathy causes confusion, ataxia and eye movement problems.'],
  ['Accumulation of amyloid-beta plaques and tau tangles over years', 'Alzheimer disease progresses slowly.'],
  ['Viral infection of oligodendrocytes', 'This is PML.'],
  ['Alpha-synuclein accumulation', 'This is Lewy body disease.']
 ], a:0,
 k:'CJD (prion): PrPSc converts PrPc (α-helix → β-sheet); rapidly progressive dementia, startle myoclonus, ataxia; periodic sharp waves, RT-QuIC, 14-3-3; spongiform change, no inflammation; resists sterilization.'
},
{
 id:'ne70', s:'Neurology', d:'Histology',
 q:'A neuropathology teaching conference examines sections from three patients who each died at a different interval after an ischemic infarct in the left middle cerebral artery territory, with the aim of establishing the temporal sequence of microscopic changes after irreversible ischemic neuronal injury. All three had been previously healthy apart from atrial fibrillation, none received thrombolysis or thrombectomy, and none had hemorrhagic transformation, infection or a second vascular event. Brain 1 comes from a 78-year-old woman who died 18 hours after the onset of her deficit from a cardiac arrhythmia; the gross specimen shows only subtle blurring of the gray-white junction with slight pallor, and sections from the infarct core show scattered neurons with shrunken, angulated cell bodies, intensely eosinophilic cytoplasm, loss of basophilic cytoplasmic granularity and small, dark, pyknotic nuclei, set in a slightly vacuolated neuropil with early neutrophil margination in capillaries. Brain 2 comes from an 81-year-old man who died on day 5 from aspiration pneumonia; sections show the infarct core infiltrated by sheets of large cells with abundant foamy, lipid-laden cytoplasm and small eccentric nuclei, together with proliferating capillaries at the margin and a diminishing neutrophil population. Brain 3 comes from a 69-year-old man who died at 3 weeks of pulmonary embolism; sections show a developing cystic cavity in which the parenchyma has been largely removed, bordered by a rim of plump, process-bearing cells with abundant eosinophilic cytoplasm that stain strongly for glial fibrillary acidic protein, with scattered residual lipid-laden macrophages and prominent new vessels. The conference asks the residents to name the earliest microscopic change and the interval at which it first appears.',
 labs:[['Brain 1 interval','18 hours'],['Brain 1 neurons','shrunken, eosinophilic, pyknotic'],['Brain 1 Nissl substance','lost'],['Brain 1 inflammation','early neutrophil margination'],['Brain 2 interval','5 days'],['Brain 2 predominant cell','lipid-laden macrophages'],['Brain 2 vessels','proliferating at margin'],['Brain 3 interval','3 weeks'],['Brain 3 border','GFAP-positive reactive astrocytes'],['Brain 3 parenchyma','cystic cavitation']],
 ask:'What is the earliest microscopic change after irreversible ischemic neuronal injury?',
 c:[
  ['Coagulative necrosis with preserved architecture', 'Brain infarcts undergo liquefactive necrosis.'],
  ['Glial scar formation within 24 hours', 'Gliosis takes weeks.'],
  ['Neutrophil infiltration within the first hour', 'Neutrophils arrive after about a day.'],
  ['Lipid-laden macrophages at 6 hours', 'Macrophages appear after several days.'],
  ['Red neurons with eosinophilic cytoplasm, loss of Nissl substance and pyknotic nuclei, seen about 12–24 hours after the event', 'Correct. Ischemic stroke timeline: 12–48 h red neurons; 1–3 days neutrophils; 3–7 days microglia/macrophages (phagocytosis of debris); 1–2 weeks reactive gliosis and new vessels; after 2 weeks a glial scar and cystic cavity (liquefactive necrosis). The brain undergoes liquefactive, not coagulative, necrosis.'],
  ['Cystic cavity within 2 days', 'Cavitation takes weeks.']
 ], a:4,
 k:'Ischemic stroke histology: 12–48 h red neurons; 1–3 d neutrophils; 3–7 d macrophages; 1–2 wk gliosis + vessels; >2 wk glial scar/cyst. Liquefactive necrosis.'
},
{
 id:'ne71', s:'Neurology', d:'Physiology',
 q:'A 50-year-old woman presents with 3 weeks of recurrent dizziness. She describes it unambiguously as a sensation that the room spins violently around her, provoked reliably within a second or two of rolling over in bed to her right side, of lying down or sitting up from lying, and of tipping her head back to reach a high shelf. Each episode begins after a brief delay, builds to a peak within a few seconds, and settles completely within 20 to 40 seconds if she keeps still; it is always accompanied by nausea but never by vomiting, and she feels mildly unsteady and \'washed out\' for an hour or two afterward. Between provoked episodes she is entirely asymptomatic and walks normally. She specifically denies hearing loss, tinnitus, aural fullness, ear pain or discharge, and she has had no headache, photophobia, visual aura, diplopia, dysarthria, dysphagia, facial or limb numbness, weakness, incoordination or loss of consciousness. She has no history of head trauma, ear surgery, ototoxic drugs, migraine or vascular risk factors, and she takes no medications. On examination her blood pressure shows no orthostatic change, the tympanic membranes are normal, audiometry is normal with symmetric thresholds, cranial nerves are intact, and there is no spontaneous or gaze-evoked nystagmus, no skew deviation and a normal horizontal head impulse test, with normal limb coordination and tandem gait. During a right Dix-Hallpike maneuver, after a latency of about 4 seconds, she develops intense vertigo accompanied by an upbeating nystagmus with a torsional component in which the upper poles of the eyes beat toward the dependent right ear; the nystagmus crescendos, then fades over about 35 seconds, and reverses direction on sitting up. On repeating the maneuver immediately, the response is markedly diminished. The left Dix-Hallpike is negative.',
 labs:[['Episode duration','20-40 seconds'],['Latency to onset','~4 seconds'],['Nystagmus','upbeating, torsional toward dependent ear'],['Fatigability on repetition','marked'],['Reversal on sitting up','present'],['Left Dix-Hallpike','negative'],['Audiometry','normal, symmetric'],['Head impulse test','normal'],['Skew deviation','absent'],['Orthostatic vital signs','no change']],
 ask:'Which mechanism best explains her symptoms?',
 c:[
  ['A tumor of the vestibular nerve sheath', 'Vestibular schwannoma causes hearing loss and tinnitus.'],
  ['Inflammation of the vestibular nerve after a viral illness', 'Vestibular neuritis causes continuous vertigo for days.'],
  ['Low blood pressure on standing', 'Orthostatic dizziness is lightheadedness, not spinning with nystagmus.'],
  ['A cerebellar stroke', 'Central vertigo is not brief and positional with fatigable nystagmus.'],
  ['Excess endolymph in the inner ear', 'Ménière disease causes episodes lasting hours with hearing loss and tinnitus.'],
  ['Loose otoconia (calcium carbonate crystals) from the utricle have entered the posterior semicircular canal and stimulate it abnormally with head movement', 'Correct. Benign paroxysmal positional vertigo is the most common cause of vertigo. Displaced otoconia in the posterior canal cause brief vertigo with position changes. The Dix-Hallpike maneuver produces delayed, fatigable torsional upbeating nystagmus. Treat with a repositioning maneuver (Epley). The semicircular canals sense angular acceleration; the utricle and saccule (otoliths) sense linear acceleration and gravity.']
 ], a:5,
 k:'BPPV: otoconia in posterior semicircular canal; brief positional vertigo; Dix-Hallpike → delayed, fatigable torsional nystagmus; Epley maneuver. Canals = angular acceleration; utricle/saccule = linear.'
},
{
 id:'ne72', s:'Neurology', d:'Pathology',
 q:'A 74-year-old man with a 25-year history of hypertension, 18 years of type 2 diabetes and a 45-pack-year smoking history is brought by his daughter because of 3 years of cognitive decline. She describes the course precisely: he was functioning independently until an episode 3 years ago in which his left hand was weak and clumsy for 2 days, after which he could no longer manage the household accounts and needed help with bills, remaining at that level for about 9 months; he then had a brief episode of slurred speech, after which he became unable to plan meals or follow a recipe and required supervision with medications, again stabilizing for roughly a year; a third episode of transient right-sided numbness 6 months ago was followed by a further drop, and he now needs help dressing. Between episodes his function has been stable rather than gradually declining, and his daughter emphasizes that the deterioration came \'in steps, not a slope\'. He is slow to respond to questions, needs long pauses before answering, performs poorly on trail-making and clock-drawing and generates only 6 animals in a minute, while his recall of three words at 5 minutes improves substantially with category cues and his factual and autobiographical knowledge is largely intact; he scores 21 of 30 on a cognitive screen. He has become tearful and laughs inappropriately at times. On examination he has a short-stepped, magnetic gait with reduced arm swing and difficulty turning, brisk reflexes with bilateral extensor plantar responses, a right pronator drift, and urinary urgency with occasional incontinence. MRI shows multiple small infarcts in the deep white matter, thalami and basal ganglia with confluent periventricular T2 hyperintensity and several microbleeds, and no medial temporal atrophy.',
 labs:[['Course','stepwise, with plateaus between events'],['Cognitive screen','21/30'],['Verbal fluency (animals/minute)','6'],['Delayed recall','improves with cues'],['Gait','short-stepped, magnetic'],['Reflexes','brisk, bilateral extensor plantars'],['Focal signs','right pronator drift'],['Continence','urgency with occasional incontinence'],['MRI','multiple lacunar infarcts, confluent white matter disease'],['Medial temporal lobes','no atrophy']],
 ask:'Which diagnosis is most likely?',
 c:[
  ['Vascular dementia', 'Correct. Vascular dementia results from multiple infarcts or small-vessel disease (hypertension, diabetes, smoking). It often has a stepwise course with focal neurologic signs, prominent executive and processing-speed problems, gait changes and urinary symptoms. MRI shows infarcts and white matter disease. Treat by controlling vascular risk factors.'],
  ['Alzheimer disease', 'Alzheimer disease causes gradual decline with early memory loss.'],
  ['Frontotemporal dementia', 'FTD causes early behavioral change with frontal atrophy.'],
  ['Normal pressure hydrocephalus', 'NPH causes gait problems, incontinence and dementia with enlarged ventricles.'],
  ['Creutzfeldt-Jakob disease', 'CJD progresses over months with myoclonus.'],
  ['Dementia with Lewy bodies', 'This causes hallucinations, parkinsonism and fluctuations.']
 ], a:0,
 k:'Vascular dementia: vascular risk factors, stepwise decline, focal signs, executive dysfunction, slow processing, gait changes; MRI multiple infarcts/white matter disease. Control risk factors.'
},
{
 id:'ne73', s:'Neurology', d:'Anatomy',
 q:'A 26-year-old obese woman has daily headaches worse in the morning and when lying down, with brief episodes of vision going gray. She now has horizontal double vision that is worse when looking into the distance and to the left. Her left eye cannot move outward past the midline. Fundus exam shows bilateral optic disc swelling. MRI shows no mass, and lumbar puncture shows an opening pressure of 34 cm H2O with normal CSF.',
 ask:'Why is this cranial nerve especially vulnerable to raised intracranial pressure?',
 c:[
  ['The oculomotor nerve is compressed by the uncus', 'This causes a dilated pupil and down-and-out eye.'],
  ['The abducens nerve passes through the cavernous sinus lateral wall', 'CN VI runs within the sinus next to the carotid, but stretching at the petrous apex explains its vulnerability to raised ICP.'],
  ['The trochlear nerve exits the dorsal brainstem', 'CN IV causes vertical diplopia.'],
  ['The abducens nerve is supplied by the ophthalmic artery', 'This is not the reason.'],
  ['The abducens nerve has a long course along the clivus and bends sharply over the petrous apex, where it is stretched when the brainstem is pushed down', 'Correct. CN VI palsy is a "false localizing sign" of raised ICP because of its long intracranial course. It supplies the lateral rectus (abduction). Here, idiopathic intracranial hypertension (pseudotumor cerebri) in an obese young woman causes headache, transient visual obscurations, papilledema and CN VI palsy. Treat with weight loss and acetazolamide; risk is permanent vision loss.'],
  ['The optic nerve sheath compresses the abducens', 'This is not the mechanism.']
 ], a:4,
 k:'CN VI (lateral rectus): long intracranial course over petrous apex → palsy with ↑ICP (false localizing). Idiopathic intracranial hypertension: obese young women, papilledema, headache; acetazolamide.'
},
{
 id:'ne74', s:'Neurology', d:'Pharmacology',
 q:'A 68-year-old man with Parkinson disease diagnosed 2 years ago has rest tremor, rigidity and slow movements that limit his work in his garden. He was started on levodopa alone at another clinic because of a supply problem with the usual combination tablet. Over the past 3 weeks he has had severe nausea and vomiting, light-headedness when he stands and palpitations, while his motor symptoms have improved only slightly despite rising doses. He takes no other medications. Pulse is 108/min. Blood pressure is 134/80 mm Hg lying and 104/66 mm Hg standing. He has a resting tremor of the right hand, cogwheel rigidity and slow finger tapping. The physician switches him to a tablet that combines levodopa with carbidopa, and his nausea and orthostatic symptoms improve while his motor symptoms respond to a much lower levodopa dose.',
 ask:'Which mechanism best explains why adding carbidopa helped?',
 c:[
  ['Carbidopa inhibits catechol-O-methyltransferase in the periphery', 'COMT inhibitors (entacapone) also extend levodopa effect, but carbidopa is a decarboxylase inhibitor.'],
  ['Carbidopa increases levodopa transport across the gut wall', 'Dietary protein competes with levodopa absorption, but carbidopa does not increase transport.'],
  ['Carbidopa inhibits aromatic L-amino acid decarboxylase (DOPA decarboxylase) outside the brain but cannot cross the blood-brain barrier, so less levodopa becomes dopamine in the periphery and more reaches the brain', 'Correct. Levodopa crosses the blood-brain barrier on the large neutral amino acid transporter and is converted to dopamine by DOPA decarboxylase. Given alone, most is converted in the gut and blood, and peripheral dopamine stimulates the area postrema (outside the barrier) to cause nausea and vomiting, and acts on vessels and the heart to cause hypotension and arrhythmia. Carbidopa blocks peripheral decarboxylation only, allowing lower doses and fewer side effects. Long-term levodopa use leads to wearing-off and dyskinesias.'],
  ['Carbidopa blocks NMDA receptors, reducing dyskinesias', 'Amantadine has NMDA-blocking effects used for dyskinesias.'],
  ['Carbidopa inhibits monoamine oxidase B in the brain, slowing dopamine breakdown', 'That is selegiline or rasagiline.'],
  ['Carbidopa blocks muscarinic receptors, reducing tremor', 'Anticholinergics such as trihexyphenidyl reduce tremor but are not combined with levodopa for this reason.'],
  ['Carbidopa directly stimulates D2 receptors in the striatum', 'That describes dopamine agonists such as pramipexole and ropinirole.']
 ], a:2,
 k:'Levodopa/carbidopa: carbidopa inhibits peripheral DOPA decarboxylase (does not cross BBB) → ↓nausea, hypotension, arrhythmia and lower dose; long term: wearing-off, dyskinesia.'
},
{
 id:'ne75', s:'Neurology', d:'Microbiology',
 q:'A 28-year-old man who emigrated from a rural highland village in Guatemala 2 years ago is brought to the emergency department after his first seizure, witnessed by his roommate: he cried out, fell, became rigid and then had symmetric rhythmic jerking of all four limbs for about 90 seconds, bit his tongue and was incontinent of urine, followed by 20 minutes of confusion. He has never had a seizure before, has no history of head trauma, stroke, meningitis or febrile seizures, does not drink alcohol or use drugs, and takes no medications. He is otherwise entirely healthy with no weight loss, fever, night sweats, cough or headache, and he has no risk factors for HIV. He grew up in a household that kept free-roaming pigs in the yard, drew water from a shallow well, and had no indoor plumbing; he recalls that both his mother and a younger brother passed \'long white worms\' in the stool on more than one occasion and were treated by a village health worker, and that his family ate home-butchered pork. On examination he is alert and fully oriented with no fever, no meningismus, no papilledema, a normal fundus and a normal neurologic examination with no focal deficit. CT of the head without contrast shows four small punctate calcifications in the cerebral cortex of both hemispheres and one 9 mm thin-walled cystic lesion in the right parietal cortex containing a 2 mm hyperdense mural nodule, with minimal surrounding edema and no mass effect; MRI confirms the cyst with an eccentric nodule and no enhancement of the calcified lesions. Serum enzyme-linked immunotransfer blot for cysticercal antigens is positive, stool microscopy shows no ova or proglottids, and funduscopic examination finds no intraocular cysts.',
 labs:[['Seizure','first, generalized, ~90 seconds'],['Neurologic examination','normal'],['Head CT','four cortical calcifications'],['Cystic lesion','9 mm with 2 mm mural nodule'],['Surrounding edema','minimal'],['Serum immunoblot','positive for cysticercal antigens'],['Stool microscopy','no ova or proglottids'],['Funduscopy','no intraocular cysts'],['HIV serology','negative'],['Exposure history','free-roaming pigs, infected household members']],
 ask:'How did he most likely acquire this infection?',
 c:[
  ['By drinking water with copepods', 'This transmits Dracunculus.'],
  ['By walking barefoot on soil with larvae', 'This transmits hookworm and Strongyloides.'],
  ['By swallowing eggs of the pork tapeworm from fecal contamination by a human carrier', 'Correct. Neurocysticercosis is caused by Taenia solium larvae (cysticerci). Ingesting eggs (fecal–oral, from a human tapeworm carrier) leads to cysts in the brain, muscles and eyes. Eating undercooked pork with cysts causes intestinal tapeworm infection instead. It is a leading cause of acquired epilepsy worldwide. Treat with albendazole (± praziquantel) plus steroids, and antiseizure drugs.'],
  ['By eating undercooked pork containing larval cysts', 'This causes intestinal tapeworm infection, not cysticercosis.'],
  ['By the bite of a sandfly', 'This transmits leishmaniasis.'],
  ['By eating undercooked beef', 'Taenia saginata (beef) does not cause cysticercosis.']
 ], a:2,
 k:'Neurocysticercosis: ingest T solium eggs (fecal–oral from human carrier) → brain cysts (scolex, calcifications), seizures; undercooked pork → intestinal tapeworm. Albendazole + steroids.'
},
{
 id:'ne76', s:'Neurology', d:'Physiology',
 q:'A 30-year-old man strikes his elbow sharply against a door frame and, as most people do, immediately and vigorously rubs the skin over the area, which noticeably reduces the pain within seconds; the relief lasts only while he continues rubbing. He reports that the injury produced two distinct sensations in sequence: an immediate sharp, pricking, well-localized pain that let him identify exactly where he had struck, which faded within a second or two, followed about a second later by a duller, poorly localized, throbbing ache that spread over the region and lingered for several minutes. In an accompanying laboratory experiment in an anesthetized animal, single-unit recordings are made from a wide-dynamic-range neuron in lamina V of the dorsal horn whose receptive field includes the hindpaw. Noxious pinch of the paw, which activates small-diameter afferents, evokes a vigorous burst of action potentials in this neuron. When a graded electrical stimulus of an intensity sufficient to recruit only large-diameter, heavily myelinated cutaneous afferents from the same dermatome is delivered simultaneously, the response of the lamina V neuron to the noxious pinch falls by 70%, an effect abolished by local application of a glycine and GABA-A receptor antagonist to the dorsal horn, indicating that the suppression is mediated by local inhibitory interneurons rather than by changes in the primary afferents themselves. In separate recordings, selective block of the thinly myelinated fiber population by pressure abolishes the early sharp response, while selective block of the unmyelinated population by local anesthetic abolishes the delayed, longer-lasting response. Conduction velocities measured in the two populations are approximately 15 m/s and 1 m/s respectively.',
 labs:[['First pain','sharp, localized, immediate'],['Second pain','dull, aching, delayed'],['Lamina V neuron response to pinch','vigorous burst'],['Effect of large-fiber stimulation','70% suppression'],['Effect of GABA-A/glycine antagonist','suppression abolished'],['Pressure block','abolishes first pain'],['Local anesthetic block','abolishes second pain'],['Conduction velocity, population 1','~15 m/s'],['Conduction velocity, population 2','~1 m/s'],['Relief from rubbing','present only during rubbing']],
 ask:'Which statement best explains why rubbing reduces pain, and which fibers carry the two types of pain?',
 c:[
  ['C fibers carry fast pain and A-delta fibers carry slow pain', 'This is reversed.'],
  ['Rubbing blocks C fibers directly; A-beta fibers carry slow pain', 'A-beta fibers carry touch.'],
  ['Rubbing increases nerve conduction velocity of pain fibers', 'This is not the mechanism.'],
  ['Touch fibers activate inhibitory interneurons in the dorsal horn that reduce pain transmission (gate control); A-delta fibers carry fast sharp pain and C fibers carry slow dull pain', 'Correct. Gate control theory: large A-beta (touch) fibers activate inhibitory interneurons in the substantia gelatinosa that dampen nociceptive input to spinothalamic projection neurons. Thinly myelinated A-delta fibers carry fast, sharp pain and cold; unmyelinated C fibers carry slow, burning pain and warmth. Pain fibers release glutamate and substance P. Descending pathways (periaqueductal gray, raphe nuclei) also inhibit pain via endogenous opioids and serotonin.'],
  ['Rubbing releases substance P, which blocks pain', 'Substance P transmits pain.'],
  ['Rubbing activates the dorsal columns, which carry pain to the thalamus', 'Pain travels in the spinothalamic tract.']
 ], a:3,
 k:'Pain: A-delta (thinly myelinated, fast sharp pain), C fibers (unmyelinated, slow burning pain); spinothalamic tract. Gate control: A-beta touch → inhibitory interneurons. Descending inhibition: PAG, raphe (opioids, serotonin).'
},
{
 id:'ne77', s:'Neurology', d:'Pathology',
 q:'A 14-year-old boy is brought by his parents because of 3 years of progressive clumsiness. He first became unable to keep up in soccer at age 11, then began to stagger and fall, particularly in the dark or on uneven surfaces, and now falls several times a week and uses a walker for longer distances. Over the same period his speech has become slow, slurred and explosive in rhythm, and his handwriting has deteriorated. He has no episodic vertigo, no visual loss, no weakness of the arms and no bladder symptoms. There is no family history of neurologic disease, but his parents are first cousins. On examination he has an ataxic, broad-based gait with marked truncal titubation and a strongly positive Romberg sign, scanning dysarthria, and gaze-evoked nystagmus with saccadic pursuit. Both ankle and knee reflexes are absent, yet the plantar responses are extensor bilaterally and tone is mildly increased in the legs; strength is 4+ out of 5 distally. Vibration sense is absent at both ankles and reduced at the knees, joint position sense is impaired in the toes and ankles, and pinprick and temperature sensation are relatively preserved. Both feet are high-arched with hammer toes. Spinal radiographs show a 38-degree right thoracic scoliosis. Echocardiography shows concentric left ventricular hypertrophy with a septal thickness of 16 mm, normal ejection fraction and impaired diastolic relaxation, and his electrocardiogram shows widespread T wave inversion. A fasting glucose drawn at a recent visit was 148 mg/dL with a hemoglobin A1c of 7.2%. Nerve conduction studies show absent sensory responses with normal motor conduction velocities, and MRI shows thinning of the cervical cord with mild cerebellar vermian atrophy.',
 labs:[['Fasting glucose','148 mg/dL'],['Hemoglobin A1c','7.2%'],['Echocardiogram','concentric LVH, septum 16 mm'],['Reflexes','absent ankle and knee jerks'],['Plantar responses','extensor bilaterally'],['Vibration / position sense','absent at ankles, impaired in toes'],['Pinprick and temperature','relatively preserved'],['Scoliosis','38-degree thoracic curve'],['Nerve conduction','absent sensory responses, normal motor velocity'],['MRI','cervical cord thinning, vermian atrophy']],
 ask:'Which mechanism underlies his disease?',
 c:[
  ['CAG repeat expansion causing a toxic protein', 'This is a GAA repeat reducing frataxin.'],
  ['Reduced frataxin, a mitochondrial iron-handling protein, impairs mitochondrial function and causes iron buildup and oxidative damage', 'Correct. Friedreich ataxia (autosomal recessive, GAA repeat in FXN on chromosome 9) reduces frataxin, causing mitochondrial iron accumulation and oxidative damage. Degeneration of dorsal columns, spinocerebellar tracts, corticospinal tracts and dorsal root ganglia causes ataxia, areflexia with upgoing toes, and sensory loss. Other features: hypertrophic cardiomyopathy (main cause of death), diabetes, pes cavus, scoliosis.'],
  ['Vitamin E deficiency from fat malabsorption', 'Vitamin E is normal.'],
  ['Defective DNA repair with telangiectasias', 'This is ataxia-telangiectasia.'],
  ['Demyelination by antibodies', 'This is an inherited degenerative disease.'],
  ['Loss of upper motor neurons only', 'He also has sensory and cerebellar involvement.']
 ], a:1,
 k:'Friedreich ataxia: AR GAA repeat (FXN, frataxin) → mitochondrial iron overload; ataxia, areflexia + Babinski, dorsal column loss, hypertrophic cardiomyopathy (death), diabetes, pes cavus, scoliosis.'
},
{
 id:'ne78', s:'Neurology', d:'Anatomy',
 q:'A 45-year-old man comes to clinic because over the past year he has repeatedly struck his shoulders on door frames on both sides, has knocked a glass off the edge of a table he did not see, and has had two minor collisions at intersections because he did not notice cars approaching from either side until they were nearly in front of him; his driving instructor son has told him he \'does not check his mirrors\', though he insists he does. He has also noticed that he no longer needs to shave more than twice a week, that his libido has fallen almost to nothing over 18 months, and that he has gained 6 kg around the waist with reduced muscle bulk in his arms. He has had no galactorrhea, no headache of note, no diplopia, no vomiting and no seizures, and he denies polyuria or polydipsia. On examination his visual acuity is 20/20 in each eye with normal color vision, pupils are equal and briskly reactive with no relative afferent pupillary defect, and funduscopy shows mild temporal pallor of both discs without papilledema. Confrontation testing with a red target and formal automated perimetry demonstrate a dense bitemporal defect respecting the vertical meridian in both eyes, denser superiorly, with preserved nasal fields; the defect does not cross the vertical midline in either eye. Extraocular movements are full and there is no ptosis. MRI of the brain shows a 2.4 cm sellar mass with suprasellar extension elevating and compressing the central portion of the optic chiasm from below, with the cavernous sinuses uninvolved and no hydrocephalus.',
 labs:[['Visual fields','bitemporal defect, vertical meridian respected'],['Visual acuity','20/20 each eye'],['Pupils','equal, no afferent defect'],['Optic discs','mild temporal pallor'],['Testosterone','82 ng/dL'],['LH / FSH','low'],['Prolactin','mildly elevated (stalk effect)'],['IGF-1','normal'],['Cortisol (8 AM)','11 µg/dL'],['MRI','2.4 cm sellar mass with suprasellar extension']],
 ask:'Which fibers are compressed?',
 c:[
  ['The left optic tract', 'This causes a right homonymous hemianopia.'],
  ['Meyer loop in the temporal lobe', 'This causes an upper quadrant defect.'],
  ['The crossing fibers from the nasal halves of both retinas at the optic chiasm', 'Correct. Nasal retinal fibers (carrying temporal visual fields) cross at the optic chiasm. A pituitary adenoma pushing upward compresses them, causing bitemporal hemianopia. Mild prolactin elevation here reflects stalk compression (loss of dopamine inhibition), not a prolactinoma. Other field defects: optic nerve (one eye blind), optic tract (contralateral homonymous hemianopia), Meyer loop (contralateral upper quadrant), parietal radiations (lower quadrant), occipital (homonymous with macular sparing).'],
  ['The optic nerve of one eye', 'This causes complete loss in that eye.'],
  ['The temporal retinal fibers on both sides', 'Temporal fibers do not cross and carry nasal fields.'],
  ['The occipital cortex', 'This causes homonymous defects with macular sparing.']
 ], a:2,
 k:'Visual fields: optic chiasm (crossing nasal fibers) → bitemporal hemianopia (pituitary adenoma, craniopharyngioma). Optic tract → contralateral homonymous hemianopia; Meyer loop → upper quadrant; parietal → lower; occipital → macular sparing.'
},
{
 id:'ps42', s:'Psychiatry', d:'Behavioral science',
 q:'A psychiatry resident presents three adults evaluated in an outpatient clinic over 1 week. Patient 1 is a 44-year-old man who has for many years suspected without evidence that coworkers are conspiring to have him dismissed; he reads demeaning hidden meanings into benign remarks such as a greeting about the weather, keeps a written log of perceived slights going back 9 years, holds grudges indefinitely, has twice accused his wife of infidelity on no evidence, and is reluctant to confide in anyone because he fears the information will be used against him. Patient 2 is a 39-year-old woman who has lived alone by preference since her twenties, has no close friends or confidants other than a sister she sees yearly, consistently chooses solitary activities such as night-shift data entry and solitary hiking, takes little pleasure in any activity, is indifferent to both praise and criticism from others, and appears emotionally cold and detached on examination. Patient 3 is a 27-year-old man who believes he can sense his mother\'s thoughts at a distance and that his dreams predict events, dresses in mismatched layers with homemade jewelry, reports hearing his name called when no one is there and seeing shadows move at the periphery of vision, speaks in a vague metaphorical style, and remains markedly anxious in social settings even with familiar people. None of the three has sustained hallucinations, fixed delusions, disorganized speech or any period meeting criteria for a psychotic episode, and none has a mood disorder or substance use.',
 labs:[['Patient 1: core feature','Pervasive distrust and suspiciousness'],['Patient 1: duration','Many years'],['Patient 2: social relationships','Neither desired nor enjoyed'],['Patient 2: affect','Cold, detached'],['Patient 3: beliefs','Telepathy, prophetic dreams'],['Patient 3: perceptions','Illusions, hearing name called'],['Patient 3: social anxiety','Persists with familiarity'],['Sustained psychosis (all three)','Absent'],['Mood disorder (all three)','Absent'],['Substance use (all three)','None']],
 ask:'Which diagnoses fit patients 1, 2 and 3?',
 c:[
  ['Paranoid, schizoid and borderline', 'Borderline involves unstable relationships and emotions.'],
  ['Delusional disorder, schizoid and schizotypal', 'Patient 1 has no fixed delusion.'],
  ['Schizoid, paranoid and schizophrenia', 'Patient 1 is paranoid, and patient 3 has no sustained psychosis.'],
  ['Paranoid, schizoid and schizotypal personality disorders', 'Correct. Cluster A ("weird") personality disorders: paranoid (pervasive distrust and suspicion), schizoid (detachment from relationships, restricted emotion, prefers solitude), schizotypal (eccentric behavior, magical thinking, odd perceptions, social anxiety). They lack sustained psychosis. Cluster A is associated with a family history of schizophrenia.'],
  ['Paranoid, avoidant and schizotypal', 'Avoidant patients want relationships but fear rejection.'],
  ['Antisocial, schizoid and schizotypal', 'Patient 1 is distrustful, not exploitative.']
 ], a:3,
 k:'Cluster A ("weird"): paranoid (distrust), schizoid (detached, solitary, flat), schizotypal (magical thinking, odd perceptions, eccentric). No sustained psychosis; link to schizophrenia.'
},
{
 id:'ps43', s:'Psychiatry', d:'Pharmacology',
 q:'A 26-year-old woman with bipolar I disorder has had three manic episodes requiring hospitalization and two major depressive episodes over 6 years. Lithium controlled her illness well for 2 years but was discontinued 8 months ago after she developed stage 3 chronic kidney disease attributed to lithium nephropathy, with a current estimated glomerular filtration rate of 46 mL/min/1.73 m² and a nephrologist\'s recommendation to avoid it permanently. She married recently and intends to conceive within the next year; she is not using reliable contraception at present and takes no folic acid. Her psychiatrist discusses two anticonvulsants used in bipolar disorder. The first is the more effective of the two for acute mania and for mixed episodes but is strongly associated with neural tube defects, reduced childhood IQ after in utero exposure, hepatotoxicity and pancreatitis, and causes weight gain, tremor and hair thinning. The second is used principally to prevent depressive recurrences rather than mania, is well tolerated and weight neutral, but must be introduced at a low dose and increased in small increments over at least 5 weeks, with the titration halved if a particular other mood stabilizer is also given because that drug inhibits its glucuronidation and doubles its concentration. Her psychiatrist stresses that she must report any rash during titration immediately and stop the drug.',
 labs:[['Estimated glomerular filtration rate','46 mL/min/1.73 m²'],['Lithium status','Discontinued, contraindicated'],['Manic episodes','Three'],['Depressive episodes','Two'],['Pregnancy plans','Within 1 year'],['Contraception','None currently'],['Folic acid','Not taken'],['Alanine aminotransferase','28 U/L'],['Platelet count','242,000/mm³'],['Lipase','34 U/L']],
 ask:'Which drug pair is described, and which serious adverse effect requires slow dosing of the second drug?',
 c:[
  ['Lamotrigine (neural tube defects) and valproate (rash)', 'This is reversed.'],
  ['Phenytoin (gingival hyperplasia) and levetiracetam (mood changes)', 'These are not used as bipolar mood stabilizers.'],
  ['Topiramate (kidney stones) and gabapentin (sedation)', 'These are not first-line for bipolar disorder.'],
  ['Carbamazepine (aplastic anemia) and lithium (diabetes insipidus)', 'Lithium is not an anticonvulsant and is excluded here.'],
  ['Valproate (teratogenic, neural tube defects) and lamotrigine (Stevens-Johnson syndrome with rapid dose increases)', 'Correct. Valproate is effective for acute mania but causes neural tube defects and lower IQ in exposed children, hepatotoxicity, pancreatitis, weight gain and tremor; it is generally avoided in people who may become pregnant. Lamotrigine (blocks voltage-gated sodium channels) is best for bipolar depression maintenance; slow titration reduces the risk of SJS/TEN, and valproate raises lamotrigine levels.'],
  ['Valproate (agranulocytosis) and lamotrigine (weight gain)', 'These adverse effects are mismatched.']
 ], a:4,
 k:'Bipolar anticonvulsants: valproate (mania; teratogenic NTDs, hepatotoxicity, pancreatitis), lamotrigine (bipolar depression; slow titration for SJS/TEN; valproate ↑levels), carbamazepine (agranulocytosis, SIADH, HLA-B*15:02).'
},
{
 id:'ps44', s:'Psychiatry', d:'Behavioral science',
 q:'Three adults are evaluated in a personality disorders clinic. Patient 1 is a 34-year-old woman who says she longs for close friendships and has felt lonely for years, yet declines every invitation to social events and has twice turned down a promotion that would have required leading meetings, because she is certain she would be criticized and found wanting; she describes herself as socially inept and unappealing, will not enter a new activity unless certain of being liked, and is preoccupied in conversation with the possibility of being shamed. Patient 2 is a 41-year-old man who cannot decide what to order at a restaurant or which shirt to wear without telephoning his wife, needs repeated reassurance before any routine decision at work, has allowed his wife to choose his job and their home, and agreed with a supervisor he privately thought wrong because he feared losing support; after a brief separation he felt helpless and sought a new relationship within 2 weeks, saying he cannot bear to be alone. Patient 3 is a 46-year-old man preoccupied with lists, rules and schedules to the point that reports are submitted late because he rewrites them to perfection, who cannot delegate unless others follow his exact method, is rigidly scrupulous about ethics beyond cultural norms, keeps decades of worn-out items he cannot discard, and is miserly. He sees all of these traits as correct and sensible and is puzzled that his family objects.',
 labs:[['Patient 1: desire for relationships','Present'],['Patient 1: core fear','Criticism and rejection'],['Patient 2: decision making','Requires excessive advice'],['Patient 2: response to loss of relationship','Urgently seeks another'],['Patient 3: perfectionism','Interferes with completion'],['Patient 3: hoarding and miserliness','Present'],['Patient 3: insight into traits','Views them as correct'],['Obsessions or compulsions (ritual)','Absent'],['Psychosis (all three)','Absent'],['Substance use (all three)','None']],
 ask:'Which diagnoses fit patients 1, 2 and 3?',
 c:[
  ['Avoidant, dependent and obsessive-compulsive personality disorders', 'Correct. Cluster C ("worried") personality disorders: avoidant (wants relationships but fears rejection; hypersensitive, feels inadequate), dependent (needs others to make decisions, fears separation, submissive), obsessive-compulsive personality disorder (perfectionism, orderliness, rigidity; ego-syntonic, unlike OCD, which has ego-dystonic obsessions and compulsions).'],
  ['Avoidant, dependent and obsessive-compulsive disorder', 'Patient 3\'s traits are ego-syntonic and lack obsessions, fitting OCPD.'],
  ['Paranoid, dependent and obsessive-compulsive personality', 'Patient 1 fears rejection rather than distrusting others.'],
  ['Social anxiety disorder, histrionic and OCD', 'Histrionic patients seek attention.'],
  ['Schizoid, dependent and OCD', 'Schizoid patients do not want relationships, and patient 3 lacks obsessions and compulsions.'],
  ['Avoidant, borderline and obsessive-compulsive personality', 'Borderline involves unstable relationships and impulsivity.']
 ], a:0,
 k:'Cluster C ("worried"): avoidant (wants relationships, fears rejection), dependent (needs care, can\'t decide alone), OCPD (perfectionism, rigidity; ego-syntonic vs OCD ego-dystonic).'
},
{
 id:'ps45', s:'Psychiatry', d:'Behavioral science',
 q:'Two patients are evaluated in the same outpatient clinic. Patient 1 is a 40-year-old academic surgeon who telephoned the department three times to insist that he be seen only by the division chief, stating that a resident would be "a waste of my time." He describes himself as the best technical surgeon in the region, expects his cases to be scheduled ahead of others without justification, and reacts with cold fury when a nurse manager questions his documentation, later demanding that she be disciplined. He speaks at length about awards and connections, takes no interest in the examiner\'s questions about his family, and dismisses a scrub technician\'s recent bereavement as "an excuse." He has alienated three partners in 6 years and feels he is unappreciated and envied. Patient 2 is a 30-year-old woman who arrives in a low-cut sequined dress with elaborate makeup for a routine visit, greets the examiner as "darling," and strokes his sleeve while speaking. Her speech is colorful and impressionistic but devoid of detail: asked about her mother, she replies only that she is "an absolute angel, just divine." She becomes visibly deflated and tearful when the examiner turns to the computer, and reports that the barista at her coffee shop is one of her closest friends, although they have never spoken outside the shop. Neither patient has psychosis, a mood episode or substance use.',
 labs:[['Patient 1: self-view','Grandiose, unique'],['Patient 1: empathy','Absent'],['Patient 1: response to criticism','Rage'],['Patient 1: entitlement','Marked'],['Patient 2: appearance','Sexually provocative'],['Patient 2: speech','Impressionistic, lacks detail'],['Patient 2: need to be center of attention','Marked'],['Patient 2: perceived intimacy of relationships','Overestimated'],['Psychosis (both)','Absent'],['Substance use (both)','None']],
 ask:'Which diagnoses fit these patients?',
 c:[
  ['Histrionic for patient 1 and narcissistic for patient 2', 'This is reversed.'],
  ['Bipolar disorder for both', 'These are long-standing traits without mood episodes.'],
  ['Paranoid for patient 1 and dependent for patient 2', 'These do not fit.'],
  ['Antisocial for patient 1 and borderline for patient 2', 'Patient 1 does not violate others\' rights; patient 2 lacks self-harm and unstable relationships.'],
  ['Obsessive-compulsive personality for patient 1', 'OCPD centers on perfectionism and rules.'],
  ['Narcissistic personality disorder for patient 1 and histrionic personality disorder for patient 2', 'Correct. Cluster B ("wild") personality disorders include narcissistic (grandiosity, entitlement, need for admiration, lack of empathy, fragile self-esteem with rage when criticized), histrionic (excessive emotionality, attention-seeking, seductive behavior, shallow and impressionistic speech), borderline and antisocial.']
 ], a:5,
 k:'Cluster B ("wild"): antisocial, borderline, histrionic (attention-seeking, seductive, shallow), narcissistic (grandiose, entitled, lacks empathy, rage with criticism).'
},
{
 id:'ps46', s:'Psychiatry', d:'Behavioral science',
 q:'A 45-year-old construction foreman is told after an abnormal stress test and angiography that he has severe three-vessel coronary artery disease and will need bypass surgery. Over the following week his wife records a series of responses. On the evening of the diagnosis he tells her flatly that the cardiologist "must have mixed up the scans with someone else\'s" and that he feels perfectly well, and he goes to work the next morning as usual, declining to discuss the appointment. Three days later, after his supervisor criticizes him in front of the crew over a delayed pour and he says nothing, he comes home and shouts at length at his 15-year-old son about a bicycle left in the driveway, something he has never done. At the preoperative visit, when the surgeon asks him directly about his diet and smoking, he curls onto his side on the examination table, pulls up his knees, does not answer, and asks his wife to speak for him; she notes he has been asking her to cut his food. Over the same week he tells the clinic repeatedly that the nursing staff are "all absolutely wonderful, the best in the state," then on another day that they are "all useless and dangerous," with no intermediate view and no new events to explain the shift. He has no prior psychiatric history and no cognitive impairment, and his mental status examination is otherwise unremarkable.',
 labs:[['Diagnosis','Severe three-vessel coronary disease'],['Response 1','Asserts the scans were mixed up'],['Response 2','Shouts at son after supervisor criticism'],['Response 3','Curls up, wife answers for him'],['Response 4','Staff seen as all good or all bad'],['Prior psychiatric history','None'],['Cognitive examination','Normal'],['Hallucinations or delusions','None'],['Substance use','None'],['Insight into the pattern','Absent']],
 ask:'Which defense mechanisms are being shown, in order?',
 c:[
  ['Repression, displacement, regression and acting out', 'Denial involves refusing an external fact; splitting fits the last behavior.'],
  ['Denial, displacement, regression and splitting', 'Correct. Denial: refusing to accept reality. Displacement: redirecting emotion from its source to a safer target. Regression: returning to an earlier developmental behavior under stress. Splitting: seeing people as all good or all bad (common in borderline personality disorder). These are immature defenses. Mature defenses include sublimation, altruism, humor and suppression.'],
  ['Denial, projection, dissociation and idealization', 'Taking anger out on his son is displacement.'],
  ['Denial, reaction formation, regression and splitting', 'Reaction formation is acting opposite to one\'s feelings.'],
  ['Projection, sublimation, regression and splitting', 'He is not attributing his feelings to others, and yelling at his son is not sublimation.'],
  ['Rationalization, displacement, regression and splitting', 'Saying the results were mixed up denies them rather than explaining them away.']
 ], a:1,
 k:'Immature defenses: denial, displacement, regression, splitting, projection, acting out, reaction formation, dissociation. Mature: sublimation, altruism, humor, suppression.'
},
{
 id:'ps47', s:'Psychiatry', d:'Pathology',
 q:'A 32-year-old man with schizophrenia diagnosed at age 22 has been psychiatrically stable for 1 year, with no hallucinations and no hospitalization, on a second-generation antipsychotic that antagonizes dopamine D2 and serotonin 5-HT2A receptors and also has high affinity for histamine H1 and muscarinic receptors. He describes constant hunger, particularly at night, and has gained 15 kg since starting the medication, with his waist circumference increasing from 86 to 108 cm and his trouser size by three; he has also become sedated in the mornings and has stopped the evening walks he previously took. He is reluctant to change medication because his symptoms have never been better controlled and two earlier agents failed. His father has type 2 diabetes diagnosed at age 46 and his mother had a myocardial infarction at 58. He smokes 15 cigarettes daily. Blood pressure is 142/90 mm Hg and body mass index is 33 kg/m². Examination shows central adiposity and acanthosis nigricans at the posterior neck, with no striae, no proximal weakness and no moon facies. No baseline metabolic measurements were recorded when the medication was begun 13 months ago, and he has had no fasting laboratory studies since. He asks whether every antipsychotic carries this risk and what should be followed from now on.',
 labs:[['Weight change','+15 kg in 13 months'],['Body mass index','33 kg/m²'],['Waist circumference','108 cm'],['Blood pressure','142/90 mm Hg'],['Fasting glucose','121 mg/dL'],['Hemoglobin A1c','6.2%'],['Triglycerides','268 mg/dL'],['HDL cholesterol','32 mg/dL'],['Alanine aminotransferase','54 U/L'],['Baseline metabolic panel at initiation','Not obtained']],
 ask:'Which antipsychotics carry the highest risk of this adverse effect, and what is appropriate monitoring?',
 c:[
  ['Olanzapine and clozapine; no monitoring is needed if he feels well', 'Regular metabolic monitoring is needed.'],
  ['Olanzapine and clozapine; regular monitoring of weight, waist size, blood pressure, glucose and lipids', 'Correct. Atypical antipsychotics, especially olanzapine and clozapine (also quetiapine), cause weight gain, insulin resistance, diabetes and dyslipidemia (metabolic syndrome), partly through H1 and 5-HT2C blockade. Aripiprazole, ziprasidone and lurasidone carry less risk. Monitor weight, waist, BP, fasting glucose/A1c and lipids at baseline and regularly. Clozapine also needs neutrophil monitoring (agranulocytosis).'],
  ['Haloperidol and fluphenazine; monitoring of prolactin', 'High-potency typical drugs cause more extrapyramidal effects than metabolic effects.'],
  ['Risperidone only; monitoring of liver enzymes', 'Risperidone mainly raises prolactin; olanzapine and clozapine carry the most metabolic risk.'],
  ['Aripiprazole and ziprasidone; monitoring of QT only', 'These carry lower metabolic risk.'],
  ['Lithium and valproate; monitoring of drug levels', 'These are mood stabilizers.']
 ], a:1,
 k:'Atypical antipsychotic metabolic syndrome: highest with clozapine and olanzapine (also quetiapine); lower with aripiprazole, ziprasidone, lurasidone. Monitor weight, waist, BP, glucose, lipids.'
},
{
 id:'rn59', s:'Renal', d:'Physiology',
 q:'A 52-year-old man with a 20-year history of heavy alcohol use is brought in after 4 days of repeated forceful vomiting, during which he has taken nothing by mouth except water and has continued to drink spirits until 36 hours ago. He describes 10 to 15 episodes of vomiting a day with no hematemesis and no diarrhea. He is confused and intermittently drowsy, with a Glasgow Coma Scale of 13. Examination shows a cachectic man with dry mucous membranes, poor skin turgor, a pulse of 118/min, a blood pressure of 94/58 mm Hg lying with a fall to 76/44 mm Hg on sitting, a respiratory rate of 26/min with deep sighing breaths, sunken eyes, a soft non-tender abdomen with no rigidity and no asterixis; there is no fever, no jaundice, no ascites and no focal neurologic sign. He has not taken aspirin, metformin, methanol or ethylene glycol, and his osmolar gap is normal. Laboratory studies show a sodium of 136 mEq/L, a potassium of 2.9 mEq/L, a chloride of 86 mEq/L, a bicarbonate of 22 mEq/L, a urea nitrogen of 32 mg/dL, a creatinine of 1.2 mg/dL, a glucose of 68 mg/dL, a serum beta-hydroxybutyrate of 7.2 mmol/L, a lactate of 2.1 mmol/L and an ethanol level that is undetectable, with an arterial pH of 7.41 and a PaCO2 of 36 mm Hg. The calculated serum anion gap is 28 against a baseline normal of 10, and the urine chloride is under 10 mEq/L with a urine pH of 5.5.',
 labs:[['Sodium','136 mEq/L'],['Potassium','2.9 mEq/L'],['Chloride','86 mEq/L'],['Bicarbonate','22 mEq/L'],['Anion gap','28'],['Arterial pH','7.41'],['PaCO2','36 mm Hg'],['Beta-hydroxybutyrate','7.2 mmol/L'],['Ethanol level','Undetectable'],['Urine chloride','<10 mEq/L']],
 ask:'Which acid-base disorder(s) are present?',
 c:[
  ['No acid-base disorder because the pH and bicarbonate are normal', 'The high anion gap reveals an acidosis.'],
  ['A high anion gap metabolic acidosis alone', 'Bicarbonate is higher than expected for the gap.'],
  ['A metabolic alkalosis alone', 'The high gap shows an acidosis too.'],
  ['A respiratory acidosis with metabolic compensation', 'PCO2 is normal.'],
  ['A high anion gap metabolic acidosis (alcoholic ketoacidosis) together with a metabolic alkalosis (from vomiting)', 'Correct. Anion gap = 140 − (88 + 24) = 28 (high). Delta gap = 28 − 12 = 16; if the acidosis were the only process, bicarbonate would be about 24 − 16 = 8. Because bicarbonate is 24 (higher than expected), there is also a metabolic alkalosis. A normal pH and bicarbonate can hide two opposing disorders. Alcoholic ketoacidosis presents with ketosis and normal or low glucose after binge drinking and poor intake.'],
  ['A normal anion gap metabolic acidosis', 'The gap is high.']
 ], a:4,
 k:'Delta-delta: ΔAG vs ΔHCO3. If HCO3 higher than expected → added metabolic alkalosis (e.g., vomiting); lower → added normal-gap acidosis. Normal pH/HCO3 can hide mixed disorders.'
},
{
 id:'rn60', s:'Renal', d:'Pathology',
 q:'A 62-year-old woman with multiple sclerosis and a neurogenic bladder managed by intermittent self-catheterization comes to the emergency department with 10 days of dull right flank pain, low-grade fevers and malaise. She has had six culture-proven urinary tract infections in the past 2 years, several treated with short courses of oral antibiotics that she did not always complete. She reports that her urine has had a strong ammonia-like odor for weeks and that it sometimes looks cloudy with gritty sediment. She has no history of gout, inflammatory bowel disease, bariatric surgery or excessive vitamin C intake, and she drinks little water because of urinary urgency. On examination her temperature is 38.2°C, blood pressure 124/76 mm Hg, and there is moderate right costovertebral angle tenderness; the abdomen is otherwise soft. Non-contrast CT of the abdomen and pelvis shows a large branching calculus filling the right renal pelvis and extending into all three major calyces in a staghorn configuration, measuring 4.8 cm in greatest dimension, with associated caliectasis and parenchymal thinning; the stone has a measured density of about 600 Hounsfield units. The left kidney contains no stones. Urinalysis shows a pH of 8.2 with large leukocyte esterase, positive nitrites, and microscopy revealing sheets of white cells and abundant rectangular, \'coffin-lid\' shaped crystals. Urine culture grows more than 100,000 CFU/mL of a motile, indole-negative gram-negative rod that swarms in concentric waves across the blood agar plate and produces a strongly positive urease reaction.',
 labs:[['Urine pH','8.2 (ref 4.5-8.0)'],['WBC','13,400/mm³ (ref 4,500-11,000)'],['Creatinine','1.3 mg/dL (ref 0.6-1.2)'],['Serum calcium','9.4 mg/dL (ref 8.6-10.2)'],['Uric acid','4.8 mg/dL (ref 2.5-7.0)'],['Urine culture','Proteus mirabilis >100,000 CFU/mL (ref no growth)'],['Urease test','positive (ref negative)'],['Stone density','600 HU'],['Urine crystals','coffin-lid'],['24-h urine oxalate','26 mg (ref <45)']],
 ask:'Which mechanism best explains this stone?',
 c:[
  ['Defective cystine reabsorption', 'Cystine forms hexagonal crystals.'],
  ['High urinary calcium from hyperparathyroidism', 'Calcium stones are not linked to urease.'],
  ['Bacterial urease splits urea into ammonia, making urine alkaline and causing magnesium ammonium phosphate to precipitate', 'Correct. Struvite (magnesium ammonium phosphate) stones form in alkaline urine from urease-producing bacteria (Proteus, Klebsiella, Staph saprophyticus). They can grow into staghorn calculi that fill the collecting system and harbor bacteria. Coffin-lid crystals. Treat with surgical removal and eradication of infection.'],
  ['Excess oxalate absorption from fat malabsorption', 'Calcium oxalate crystals are envelope-shaped.'],
  ['Acidic urine causing uric acid to precipitate', 'Uric acid stones form in acidic urine and are radiolucent.'],
  ['Low urine citrate from distal RTA', 'This causes calcium phosphate stones.']
 ], a:2,
 k:'Struvite stones: urease bacteria (Proteus, Klebsiella) → ammonia → alkaline urine → magnesium ammonium phosphate; staghorn calculi; coffin-lid crystals; remove stone, treat infection.'
},
{
 id:'rn61', s:'Renal', d:'Anatomy',
 q:'A 29-year-old woman at 20 weeks of gestation undergoes a routine fetal anatomy ultrasound. The sonographer is unable to obtain adequate views because there is almost no amniotic fluid; the amniotic fluid index is 1.4 cm and no fluid pocket exceeds 1 cm. The fetal bladder is not visualized on repeated attempts over 90 minutes, and no renal tissue or renal artery flow is identified in either renal fossa on color Doppler, though both adrenal glands are seen lying flat in a \'lying down\' configuration. The pregnancy was otherwise uncomplicated, membranes are intact with no history of leaking fluid, and maternal blood pressure, glucose tolerance and serologies are normal; she took no ACE inhibitors or NSAIDs. Fetal karyotype from amniocentesis is 46,XX. The pregnancy continues and she delivers vaginally at 36 weeks. The infant has a flattened nose, a recessed chin, prominent epicanthal folds, low-set ears with deficient cartilage, and bilateral talipes equinovarus with contractures at the knees and elbows. She develops severe respiratory distress within minutes of birth, requires high-pressure ventilation, and develops bilateral pneumothoraces; she dies at 4 hours of age. At autopsy both kidneys and both ureters are completely absent, the bladder is a small fibrous remnant, and the lungs are markedly hypoplastic with a lung-to-body weight ratio of 0.008 and reduced radial alveolar counts. Developmental studies of the specimen show that the structure that normally arises from the caudal mesonephric duct never elongated to contact or induce the adjacent mesenchymal tissue.',
 labs:[['Amniotic fluid index','1.4 cm (ref 8-24)'],['Fetal karyotype','46,XX (ref normal)'],['Lung-to-body weight ratio','0.008 (ref >0.012)'],['Cord blood creatinine','maternal level'],['Maternal AFP','normal (ref normal)'],['Maternal glucose tolerance','normal (ref normal)'],['Maternal blood pressure','112/70 mm Hg (ref <140/90)'],['Infant arterial pH','6.98 (ref 7.35-7.45)'],['Infant PaCO₂','92 mm Hg (ref 35-45)'],['Radial alveolar count','markedly reduced (ref normal)']],
 ask:'Failure of which interaction best explains these findings?',
 c:[
  ['The urachus failed to close', 'This causes urine leakage from the umbilicus.'],
  ['The paramesonephric ducts failed to fuse', 'This affects the uterus.'],
  ['The urorectal septum failed to form', 'This causes anorectal malformations.'],
  ['The kidneys fused at the lower poles', 'Horseshoe kidney gets trapped under the inferior mesenteric artery.'],
  ['The pronephros failed to form', 'The pronephros normally regresses.'],
  ['The ureteric bud failed to induce the metanephric mesenchyme', 'Correct. The ureteric bud (from the mesonephric duct) forms the collecting ducts, calyces, renal pelvis and ureter; the metanephric mesenchyme forms nephrons (glomeruli to distal tubules). Their mutual induction is needed for kidney development. Bilateral renal agenesis causes oligohydramnios and Potter sequence: pulmonary hypoplasia, flat face, limb deformities. The ureteropelvic junction is the last part to canalize and a common site of obstruction.']
 ], a:5,
 k:'Kidney development: ureteric bud (collecting system, ureter) + metanephric mesenchyme (nephrons) induce each other. Bilateral agenesis → oligohydramnios → Potter sequence (lung hypoplasia, flat face, limb deformities).'
},
{
 id:'rn62', s:'Renal', d:'Physiology',
 q:'Three adult patients evaluated in an endocrine clinic for polyuria and polydipsia each undergo the same standardized protocol. After an overnight fast, all fluid intake is withheld and hourly body weight, plasma and urine osmolality and plasma sodium are measured; the test is stopped when two consecutive hourly urine osmolality measurements vary by less than 30 mOsm/kg, when weight falls by 5%, or when plasma sodium exceeds 150 mEq/L. Desmopressin 2 µg is then given subcutaneously and urine osmolality is measured 1 and 2 hours later. Patient 1 is a 29-year-old woman with generalized anxiety disorder who reports drinking 8 to 10 liters of water a day because she believes it \'flushes toxins\'; her baseline plasma sodium is at the lower end of normal and she urinates large volumes day and night but has never been woken by thirst. Patient 2 is a 41-year-old man who sustained a basilar skull fracture in a fall 1 month ago and has since had an abrupt onset of unrelenting thirst with a craving for ice water, passing 7 liters of dilute urine daily; his MRI shows loss of the posterior pituitary bright spot. Patient 3 is a 52-year-old woman who has taken lithium carbonate for bipolar disorder for 14 years and over the past 2 years has developed progressive polyuria of 5 liters daily that persisted when lithium was briefly held; her serum calcium and potassium are normal. None has glycosuria, hypercalcemia or hypokalemia. Their sequential results are shown.',
 ex:[{t:'table',title:'Urine osmolality (mOsm/kg)',head:['Patient','Baseline','After water deprivation','After desmopressin'],rows:[['1','90','620','650'],['2','110','150','560'],['3','120','160','180']]}],
 labs:[['Patient 1 baseline urine osm','92 mOsm/kg'],['Patient 1 after deprivation','724 mOsm/kg'],['Patient 1 after desmopressin','740 mOsm/kg'],['Patient 2 baseline urine osm','88 mOsm/kg'],['Patient 2 after deprivation','118 mOsm/kg'],['Patient 2 after desmopressin','512 mOsm/kg'],['Patient 3 baseline urine osm','104 mOsm/kg'],['Patient 3 after deprivation','142 mOsm/kg'],['Patient 3 after desmopressin','158 mOsm/kg'],['Plasma osmolality after deprivation','298-308 mOsm/kg in all three']],
 ask:'Which diagnoses fit patients 1, 2 and 3?',
 c:[
  ['Central DI, primary polydipsia and nephrogenic DI', 'Patient 1 concentrates urine with deprivation.'],
  ['Central DI for all three', 'Patients 1 and 3 do not fit.'],
  ['Primary polydipsia for all three', 'Patients 2 and 3 cannot concentrate urine.'],
  ['Primary polydipsia, central diabetes insipidus and nephrogenic diabetes insipidus', 'Correct. Primary (psychogenic) polydipsia: urine concentrates with water deprivation (ADH works), and baseline serum sodium is low-normal. Central DI (head trauma, surgery, tumors): no ADH, so urine stays dilute during deprivation but concentrates after desmopressin. Nephrogenic DI (lithium, hypercalcemia, demeclocycline, V2 receptor mutation): kidneys do not respond to either. Treat central DI with desmopressin; nephrogenic DI with thiazides, amiloride (lithium), and low-salt diet.'],
  ['Nephrogenic DI, central DI and primary polydipsia', 'Patient 1 responds normally to deprivation.'],
  ['SIADH, central DI and nephrogenic DI', 'SIADH causes concentrated urine at baseline.']
 ], a:3,
 k:'Water deprivation test: primary polydipsia (concentrates with deprivation), central DI (concentrates only after desmopressin), nephrogenic DI (no response). Nephrogenic: lithium, hypercalcemia; treat thiazides, amiloride.'
},
{
 id:'rn63', s:'Renal', d:'Pathology',
 q:'A 38-year-old man has blood in his urine and a mass in his left flank. His mother had cerebellar tumors and kidney cancer. He has had laser treatment for retinal vascular tumors. CT shows multiple solid masses in both kidneys and cysts in the pancreas. Nephrectomy specimen shows a golden-yellow tumor composed of cells with clear cytoplasm filled with lipid and glycogen.',
 labs:[['Hemoglobin','18.6 g/dL'],['Calcium','11.2 mg/dL'],['Genetic test','Germline VHL mutation (chromosome 3p)']],
 ask:'Which mechanism links the gene defect to tumor growth?',
 c:[
  ['Loss of VHL protein stabilizes hypoxia-inducible factor, which increases VEGF, PDGF, erythropoietin and other growth signals', 'Correct. Von Hippel-Lindau disease (autosomal dominant, VHL tumor suppressor on 3p) causes hemangioblastomas (retina, cerebellum), bilateral clear cell renal cell carcinomas, pheochromocytomas and pancreatic cysts. VHL normally targets HIF-1α for destruction; without it, HIF drives angiogenesis (VEGF) and EPO production (polycythemia). RCC can also make PTHrP (hypercalcemia). Clear cell RCC arises from proximal tubule cells.'],
  ['Loss of tuberin, increasing mTOR', 'This is tuberous sclerosis, which causes angiomyolipomas.'],
  ['Activation of RET tyrosine kinase', 'RET causes MEN2.'],
  ['Activation of MET', 'MET activation causes hereditary papillary RCC.'],
  ['Loss of neurofibromin', 'This causes neurofibromatosis type 1.'],
  ['Loss of WT1 in childhood', 'WT1 loss causes Wilms tumor.']
 ], a:0,
 k:'VHL (3p): loss → ↑HIF → VEGF, PDGF, EPO; hemangioblastomas (retina, cerebellum), bilateral clear cell RCC, pheochromocytoma, pancreatic cysts. RCC paraneoplastic: EPO (polycythemia), PTHrP.'
},
{
 id:'rn64', s:'Renal', d:'Physiology',
 q:'A 68-year-old woman with alcohol use disorder and poor nutritional intake is brought to the emergency department by a neighbor after 2 days of increasing confusion. She has been drinking roughly a liter of vodka daily for years and eating little; she has lost 9 kg over 6 months. On arrival she is somnolent but rousable, oriented to person only, with dry mucous membranes, temporal wasting, a soft blood pressure of 98/60 mm Hg and no focal neurologic deficits, asterixis or meningismus. Her initial serum sodium is 108 mEq/L with a serum osmolality of 230 mOsm/kg, a urine osmolality of 94 mOsm/kg and a urine sodium of 12 mEq/L; the clinical picture is judged to reflect chronic hyponatremia from poor solute intake and volume depletion. She is given 100 mL of 3% saline for a brief generalized seizure in the emergency department and then started on isotonic saline, along with thiamine and folate. Over the next 24 hours she undergoes a brisk spontaneous water diuresis as her volume is repleted and her antidiuretic hormone is suppressed, with 5 liters of dilute urine, and her sodium rises from 108 to 126 mEq/L; no desmopressin or free water is given to slow the correction. Her mental status initially improves and she is alert and conversant on hospital day 2. On hospital day 4, however, she becomes dysarthric, then mute, with difficulty swallowing and pooling of secretions, and develops flaccid then spastic weakness of all four limbs; she can communicate only by vertical eye movements and blinking. MRI of the brain shows a symmetric, non-enhancing, trident-shaped T2 hyperintense lesion in the central pons that spares the ventrolateral tracts, with restricted diffusion and no mass effect.',
 labs:[['Sodium on arrival','108 mEq/L'],['Sodium at 24 hours','126 mEq/L'],['Serum osmolality','230 mOsm/kg'],['Urine osmolality','94 mOsm/kg'],['Urine sodium','12 mEq/L'],['Potassium','3.0 mEq/L'],['Magnesium','1.3 mg/dL'],['Phosphate','1.8 mg/dL'],['Albumin','2.9 g/dL'],['MRI','central pontine T2 hyperintensity']],
 ask:'Which mechanism best explains her new deficits?',
 c:[
  ['Hyperkalemia from saline', 'Saline does not cause hyperkalemia.'],
  ['Hypoglycemic brain injury', 'This does not cause a central pontine lesion.'],
  ['Cerebral edema from correcting sodium too slowly', 'Her sodium was corrected too fast, not too slowly.'],
  ['A basilar artery embolus', 'The timing after rapid correction points to osmotic demyelination.'],
  ['Wernicke encephalopathy from thiamine deficiency', 'Wernicke causes confusion, ataxia and ophthalmoplegia.'],
  ['Rapid correction of chronic hyponatremia shrank brain cells that had adapted by losing solutes, damaging oligodendrocytes and myelin in the pons', 'Correct. In chronic hyponatremia, brain cells lose osmolytes to avoid swelling. Correcting sodium too quickly (more than about 8–10 mEq/L in 24 hours) pulls water out of cells, causing osmotic demyelination syndrome (central pontine myelinolysis): dysarthria, dysphagia, quadriparesis, "locked-in" syndrome. Risk factors: alcohol use, malnutrition, hypokalemia, liver disease. Conversely, rapid correction of hypernatremia causes cerebral edema.']
 ], a:5,
 k:'Osmotic demyelination (central pontine myelinolysis): overly rapid correction of chronic hyponatremia (limit ~8–10 mEq/L/24 h); dysarthria, dysphagia, quadriparesis, locked-in. Rapid correction of hypernatremia → cerebral edema.'
},
{
 id:'rn65', s:'Renal', d:'Pharmacology',
 q:'A 58-year-old man with end-stage kidney disease from diabetic nephropathy has been on hemodialysis three times a week for 2 years. He reports itching and aching bones. He eats a diet high in processed meats and dairy despite counseling. Six months ago he was started on calcium carbonate with meals to lower his phosphate. Since then, his serum calcium has risen and a recent radiograph of the hands shows new calcification of the digital arteries. His physician stops the calcium carbonate and starts a different drug taken with each meal. The new drug is a cross-linked polymer that is not absorbed from the gut and binds phosphate in the intestinal lumen.',
 labs:[['Calcium','10.8 mg/dL'],['Phosphate','7.2 mg/dL'],['PTH','640 pg/mL'],['Albumin','3.8 g/dL'],['Bicarbonate','20 mEq/L'],['LDL cholesterol','128 mg/dL']],
 ask:'Which additional effect is most likely with the new drug?',
 c:[
  ['Hypermagnesemia from magnesium release in the gut', 'Magnesium-based binders could raise magnesium; sevelamer contains none.'],
  ['Increased intestinal phosphate absorption via vitamin D activation', 'Calcitriol raises phosphate absorption; it is not a binder.'],
  ['Suppression of PTH by activating the calcium-sensing receptor', 'This is cinacalcet, a calcimimetic.'],
  ['Lower LDL cholesterol from binding of bile acids in the gut', 'Correct. Sevelamer is a non-absorbed, calcium-free cationic polymer that binds phosphate in the gut. It also binds bile acids, lowering LDL cholesterol. Because it adds no calcium, it is preferred when hypercalcemia or vascular calcification is a concern. Side effects: GI upset, constipation; sevelamer hydrochloride can worsen metabolic acidosis (carbonate form avoids this).'],
  ['Aluminum accumulation causing encephalopathy and bone disease', 'This is a risk with aluminum hydroxide binders, which are now rarely used long term.'],
  ['Rise in serum calcium from intestinal calcium absorption', 'This is the problem with calcium-based binders like calcium carbonate or acetate.']
 ], a:3,
 k:'Sevelamer: non-absorbed, calcium-free phosphate binder for CKD hyperphosphatemia; also binds bile acids (lowers LDL); preferred over calcium binders when hypercalcemia or vascular calcification.'
},
{
 id:'rn66', s:'Renal', d:'Histology',
 q:'A 5-year-old boy is brought to the clinic because of puffy eyes in the morning and swelling of his legs over the past week. He had an upper respiratory infection 2 weeks ago. His blood pressure is normal. Urinalysis shows 4+ protein and no red blood cells or casts. A renal biopsy is done because of an atypical course; light microscopy of the glomeruli looks normal, and immunofluorescence is negative. Electron microscopy is shown below.',
 ex:[{t:'table',title:'Electron microscopy report',head:['Structure','Finding'],rows:[['Podocyte foot processes','Diffuse effacement (fused)'],['Glomerular basement membrane','Normal thickness, no deposits'],['Mesangium','Normal'],['Endothelium','Normal']]}],
 labs:[['Albumin','1.8 g/dL'],['Total cholesterol','340 mg/dL'],['Urine protein:creatinine','6.5 g/g'],['Creatinine','0.4 mg/dL'],['C3','Normal']],
 ask:'Loss of which property of the filtration barrier best explains the protein loss?',
 c:[
  ['Mesangial function from IgA deposits', 'IgA nephropathy presents with hematuria and mesangial IgA.'],
  ['Endothelial fenestration from thrombotic microangiopathy', 'HUS damages endothelium and causes hemolysis and renal failure.'],
  ['Integrity of the GBM from subepithelial immune complex deposits', 'Membranous nephropathy shows spike and dome deposits.'],
  ['Size barrier from GBM splitting into a basket-weave pattern', 'This is Alport syndrome (type IV collagen defect), which causes hematuria.'],
  ['Negative charge barrier of the glomerular basement membrane and podocyte slit diaphragm', 'Correct. Minimal change disease: normal light microscopy, negative IF, diffuse podocyte foot process effacement on EM. Loss of the polyanionic charge barrier (heparan sulfate, podocyte glycocalyx) allows selective loss of albumin. It often follows infection or immunization and responds well to corticosteroids.'],
  ['Tubular reabsorption of filtered low-molecular-weight proteins', 'Tubular proteinuria is mild and does not cause nephrotic syndrome.'],
  ['Bowman capsule integrity from crescent formation', 'Crescents mark rapidly progressive GN with nephritic features.']
 ], a:4,
 k:'Minimal change disease: normal LM and IF, foot process effacement on EM, loss of charge barrier → selective albuminuria; children, after infection; steroid responsive.'
},
{
 id:'rn67', s:'Renal', d:'Physiology',
 q:'An 86-year-old woman with advanced dementia is brought from her nursing home because she has been more drowsy for 3 days. Staff say she has had a fever and has been drinking very little; she depends on others for fluids and cannot ask for water. Her temperature is 38.3°C, pulse is 108/min and blood pressure is 98/60 mm Hg. Her mucous membranes are dry. Her urine is dark and scant. A chest x-ray shows a right lower lobe infiltrate.',
 labs:[['Sodium','162 mEq/L'],['Potassium','4.2 mEq/L'],['Chloride','124 mEq/L'],['BUN','48 mg/dL'],['Creatinine','1.4 mg/dL'],['Glucose','118 mg/dL'],['Serum osmolality','342 mOsm/kg'],['Urine osmolality','780 mOsm/kg'],['Urine sodium','12 mEq/L']],
 ask:'Which factor best explains her hypernatremia?',
 c:[
  ['Osmotic diuresis from hyperglycemia', 'Her glucose is normal.'],
  ['Nephrogenic diabetes insipidus from ADH resistance', 'Urine would also be dilute here.'],
  ['Free water loss with impaired access to water, despite intact ADH response', 'Correct. Hypernatremia nearly always means a water deficit plus lack of access to water or impaired thirst. Older adults have blunted thirst and often depend on others. Fever and pneumonia add insensible losses. Very concentrated urine (780 mOsm/kg) shows ADH and the kidney are working, ruling out diabetes insipidus. Correct the deficit slowly (no more than about 10 mEq/L per day) to avoid cerebral edema.'],
  ['Central diabetes insipidus from lack of ADH release', 'DI would produce dilute urine despite high serum osmolality.'],
  ['Excess aldosterone causing sodium retention', 'Primary hyperaldosteronism gives mild hypernatremia, hypertension and hypokalemia.'],
  ['SIADH from pneumonia', 'SIADH causes hyponatremia.']
 ], a:2,
 k:'Hypernatremia = water deficit + no access to water/impaired thirst (elderly, infants, intubated). Concentrated urine → extrarenal losses; dilute urine → DI. Correct ≤10 mEq/L/day.'
},
{
 id:'rp68', s:'Reproductive', d:'Physiology',
 q:'A 31-year-old woman at 33 weeks of gestation has preterm premature rupture of membranes. She has type 1 diabetes with poor glucose control during pregnancy. Fetal monitoring is reassuring. The obstetric team considers whether to deliver now. Amniotic fluid collected from the vaginal pool is sent for testing, with results shown. The team gives intramuscular betamethasone and plans delivery in 48 hours if labor does not start sooner.',
 ex:[{t:'bar',title:'Amniotic fluid phospholipids',cats:['Lecithin','Sphingomyelin'],series:[{name:'Relative amount',vals:[1.4,1]}],y:{label:'Ratio to sphingomyelin',min:0,max:3}}],
 labs:[['Lecithin:sphingomyelin ratio','1.4 (mature ≥2.0)'],['Phosphatidylglycerol','Absent'],['HbA1c','8.9%']],
 ask:'Which effect of the corticosteroid best explains its benefit for the fetus?',
 c:[
  ['Stimulates type I pneumocytes to divide and replace type II cells', 'Type II cells are the progenitors; type I cells do gas exchange and do not divide.'],
  ['Induces type II pneumocytes to make more surfactant (dipalmitoylphosphatidylcholine)', 'Correct. An L/S ratio under 2.0 and absent phosphatidylglycerol suggest lung immaturity. Surfactant (mainly lecithin, dipalmitoylphosphatidylcholine) is made by type II pneumocytes from about 26 weeks and lowers alveolar surface tension. Maternal corticosteroids speed surfactant synthesis and lung maturation and lower rates of neonatal respiratory distress syndrome. Maternal diabetes delays lung maturity because fetal hyperinsulinemia suppresses surfactant production.'],
  ['Lowers fetal oxygen demand by slowing heart rate', 'This is not how antenatal steroids help.'],
  ['Closes the ductus arteriosus before birth', 'Prostaglandin inhibitors, not steroids, close the ductus.'],
  ['Increases fetal insulin, which promotes surfactant synthesis', 'Fetal insulin inhibits surfactant production.'],
  ['Raises sphingomyelin production to stabilize alveoli', 'Sphingomyelin stays roughly constant; lecithin rises with maturity.']
 ], a:1,
 k:'Fetal lung maturity: L/S ratio ≥2 and phosphatidylglycerol present. Type II pneumocytes make surfactant; antenatal corticosteroids speed it; maternal diabetes (fetal insulin) delays it.'
},
{
 id:'rp69', s:'Reproductive', d:'Microbiology',
 q:'A 23-year-old woman has painful genital sores for 4 days. Before they appeared she had tingling in the area, low fever, body aches and burning with urination. She has a new sexual partner. Exam shows multiple small, shallow, very tender ulcers on an erythematous base on the labia, with some intact grouped vesicles, and tender bilateral inguinal lymph nodes. A scraping from the base of a vesicle is stained, and a PCR test is sent.',
 labs:[['Tzanck smear','Multinucleated giant cells with intranuclear inclusions'],['RPR','Nonreactive'],['HIV antigen/antibody','Negative'],['Pregnancy test','Negative']],
 ask:'Where does this organism persist after the lesions heal?',
 c:[
  ['Latent in sacral sensory ganglion neurons', 'Correct. Genital herpes (usually HSV-2, increasingly HSV-1) causes painful grouped vesicles that ulcerate, with systemic symptoms in primary infection. Tzanck smear shows multinucleated giant cells; PCR confirms. The virus travels up sensory nerves and stays latent in the sacral (dorsal root) ganglia, reactivating to cause recurrences. Treat with acyclovir or valacyclovir, which shorten episodes but do not clear latency.'],
  ['In the urethral mucosa as an asymptomatic carrier state', 'Herpes latency is in neurons, not mucosa.'],
  ['Integrated into the genome of cervical epithelial cells', 'High-risk HPV integrates into host DNA.'],
  ['Inside B lymphocytes', 'EBV stays latent in B cells.'],
  ['In the dorsal column of the spinal cord', 'Tertiary syphilis affects the dorsal columns (tabes dorsalis).'],
  ['Latent in the trigeminal ganglion', 'This is the usual site for oral HSV-1.'],
  ['Within macrophages in regional lymph nodes', 'This describes intracellular bacteria such as Chlamydia (LGV), not HSV.']
 ], a:0,
 k:'Genital herpes: painful grouped vesicles/ulcers, tender nodes, multinucleated giant cells; latent in sacral sensory ganglia; acyclovir/valacyclovir.'
},
{
 id:'rp70', s:'Reproductive', d:'Pathology',
 q:'A 22-year-old woman finds a lump in her left breast while showering. It does not hurt, and she thinks it got slightly larger and more tender just before her last period. She takes no medications and has no family history of breast or ovarian cancer. Exam shows a 2-cm, firm, rubbery, smooth, well-circumscribed mass in the upper outer quadrant that moves freely under the fingers. There is no skin change, nipple discharge or axillary lymphadenopathy. Ultrasound shows an oval, solid, well-defined hypoechoic mass. A core biopsy is done.',
 ex:[{t:'table',title:'Core biopsy report',head:['Feature','Finding'],rows:[['Border','Well circumscribed, pushing'],['Stroma','Moderately cellular, no atypia, no leaf-like pattern'],['Epithelium','Compressed slit-like ducts lined by benign two-layer epithelium'],['Mitoses','Rare']]}],
 ask:'Which statement about this lesion is most accurate?',
 c:[
  ['It is a papillary growth within a large duct causing bloody discharge', 'This describes intraductal papilloma.'],
  ['It is fat necrosis after trauma with calcified, saponified fat', 'Fat necrosis is irregular and often follows trauma.'],
  ['It is a fluid-filled cyst from fibrocystic change', 'Ultrasound shows a solid mass, not a cyst.'],
  ['It is a malignant tumor of single-file cells with loss of E-cadherin', 'This describes invasive lobular carcinoma.'],
  ['It is a benign tumor of stroma and ducts that responds to estrogen and carries little cancer risk', 'Correct. Fibroadenoma is the most common breast tumor in women under 35: a mobile, firm, rubbery, well-circumscribed mass made of proliferating stroma compressing benign ducts. It is estrogen sensitive (grows in pregnancy and before menses, shrinks after menopause). Small, typical lesions can be observed; risk of cancer is minimal.'],
  ['It is a fibroepithelial tumor with leaf-like projections and overgrown, cellular stroma', 'This describes a phyllodes tumor, usually in older women and larger.']
 ], a:4,
 k:'Fibroadenoma: young women; mobile, rubbery, well-circumscribed; benign stroma + compressed ducts; estrogen sensitive; minimal cancer risk.'
},
{
 id:'rp71', s:'Reproductive', d:'Histology',
 q:'A 32-year-old man notices that his right testis has felt heavy and larger for 2 months. It is not painful. As an infant he had surgery to bring an undescended right testis into the scrotum. Exam shows a firm, nontender mass that does not transilluminate. Scrotal ultrasound shows a homogeneous hypoechoic intratesticular mass. He undergoes radical inguinal orchiectomy. The tumor is a uniform, cream-colored mass without hemorrhage or necrosis.',
 ex:[{t:'table',title:'Histology',head:['Feature','Finding'],rows:[['Cells','Sheets of large cells with clear cytoplasm, central nuclei, prominent nucleoli ("fried egg")'],['Septa','Fibrous septa with lymphocytes'],['Stains','PLAP and OCT3/4 positive']]}],
 labs:[['Alpha-fetoprotein','4 ng/mL (normal)'],['β-hCG','8 mIU/mL (mildly raised)'],['LDH','420 U/L (raised)']],
 ask:'Which feature of this tumor is most characteristic?',
 c:[
  ['It is highly sensitive to radiation and chemotherapy, with an excellent prognosis', 'Correct. Seminoma is the most common testicular germ cell tumor (cryptorchidism raises risk). It has large "fried egg" cells with lymphocyte-rich septa, stains for PLAP and OCT3/4, has normal AFP and sometimes mildly raised hCG (from syncytiotrophoblasts). It is very radiosensitive and chemosensitive, with an excellent prognosis.'],
  ['It is the most common testicular tumor in men over 60', 'That is testicular lymphoma.'],
  ['It produces very high AFP and forms Schiller-Duval bodies', 'This is a yolk sac tumor.'],
  ['It forms Reinke crystals and causes gynecomastia', 'This is a Leydig cell tumor, a sex cord-stromal tumor.'],
  ['It is made of syncytiotrophoblasts and cytotrophoblasts with very high hCG', 'This is choriocarcinoma, which spreads early through blood.'],
  ['It contains mature tissues from all three germ layers and is benign in adult men', 'Teratoma in adult males is often malignant.']
 ], a:0,
 k:'Seminoma: fried-egg cells, lymphocytic septa, PLAP/OCT3/4; normal AFP; radiosensitive; excellent prognosis; risk ↑ with cryptorchidism.'
},
{
 id:'rp72', s:'Reproductive', d:'Genetics',
 q:'A 16-year-old boy is seen for school difficulties. He has had learning problems since early childhood, avoids eye contact, flaps his hands when excited and has trouble with attention. Exam shows a long narrow face, a prominent jaw, large protruding ears, hyperextensible finger joints, a mitral valve click and enlarged testes (testicular volume 35 mL each). His maternal uncle has intellectual disability. His mother has had early menopause at 38.',
 ex:[{t:'pedigree',title:'Family pedigree',people:[{id:'gf',g:1,x:1,sex:'m'},{id:'gm',g:1,x:2,sex:'f'},{id:'u',g:2,x:1,sex:'m',a:true,note:'Intellectual disability'},{id:'m',g:2,x:2,sex:'f',c:true,note:'Menopause 38'},{id:'f',g:2,x:3,sex:'m'},{id:'p',g:3,x:2,sex:'m',a:true,p:true},{id:'s',g:3,x:3,sex:'f'}],couples:[{m:'gf',f:'gm',kids:['u','m']},{m:'f',f:'m',kids:['p','s']}]}],
 ask:'Which molecular mechanism best explains his condition?',
 c:[
  ['CAG repeat expansion causing a toxic polyglutamine protein', 'This is Huntington disease.'],
  ['Expansion of a CGG repeat in FMR1 causing hypermethylation and silencing of the gene', 'Correct. Fragile X syndrome (X-linked) is the most common inherited cause of intellectual disability. A CGG trinucleotide expansion (>200 repeats) in the 5′ untranslated region of FMR1 leads to methylation and loss of FMRP. Features: long face, large ears, macroorchidism after puberty, joint laxity, mitral valve prolapse, autism-like behavior. Expansion happens during maternal transmission (anticipation); premutation carriers can have primary ovarian insufficiency.'],
  ['Nondisjunction giving a 47,XXY karyotype', 'Klinefelter syndrome causes small, firm testes.'],
  ['Deletion of the paternal 15q11-13 region', 'This is Prader-Willi syndrome, with hypogonadism and small testes.'],
  ['GAA repeat expansion in the frataxin gene', 'This is Friedreich ataxia, with ataxia and cardiomyopathy.'],
  ['CTG repeat expansion in the 3′ untranslated region of DMPK', 'This is myotonic dystrophy.']
 ], a:1,
 k:'Fragile X: FMR1 CGG expansion → methylation, silencing; ID, long face, large ears, macroorchidism, MVP; maternal anticipation; premutation → early ovarian failure.'
},
{
 id:'rp73', s:'Reproductive', d:'Pathology',
 q:'A 47-year-old woman has a right breast mass that has grown quickly over 3 months. It is not painful. Exam shows a 7-cm, firm, mobile, lobulated mass that stretches the overlying skin, with dilated veins but no skin ulceration, nipple retraction or palpable axillary nodes. Mammography shows a large, smooth, lobulated mass. A core biopsy shows a fibroepithelial lesion.',
 ex:[{t:'table',title:'Excision pathology',head:['Feature','Finding'],rows:[['Architecture','Leaf-like projections of stroma lined by epithelium, with cleft-like spaces'],['Stroma','Hypercellular with mild atypia'],['Mitoses','6 per 10 high-power fields'],['Margins','Infiltrative in areas']]}],
 ask:'Which feature of this tumor is most important for management?',
 c:[
  ['It needs wide excision with clear margins because it often recurs locally and can spread through blood', 'Correct. Phyllodes tumor is a fibroepithelial tumor with overgrown, cellular stroma forming leaf-like projections. It occurs in women in their 40s–50s, grows fast and can be large. Phyllodes tumors range from benign to malignant; they often recur locally if not excised with wide margins, and malignant ones can spread hematogenously (usually not to lymph nodes, so axillary dissection is not routine).'],
  ['It spreads mainly to axillary lymph nodes, so axillary dissection is standard', 'Phyllodes tumors rarely spread to nodes.'],
  ['It is a carcinoma in situ confined to ducts with comedonecrosis', 'This describes comedo DCIS.'],
  ['It usually needs only observation because it shrinks after menopause', 'This applies to small fibroadenomas, not phyllodes tumors.'],
  ['It responds well to tamoxifen as first-line therapy', 'Stromal phyllodes tumors are not treated with endocrine therapy.'],
  ['It is caused by dermal lymphatic invasion and needs systemic chemotherapy first', 'This describes inflammatory breast cancer.']
 ], a:0,
 k:'Phyllodes tumor: older than fibroadenoma, large and fast-growing, leaf-like cellular stroma; wide excision (local recurrence); malignant forms spread by blood, not nodes.'
},
{
 id:'rp74', s:'Reproductive', d:'Physiology',
 q:'A 30-year-old woman is seen 5 days after an uncomplicated vaginal delivery of a healthy term infant. She is exclusively breastfeeding every 2–3 hours. She asks why her periods have not returned and whether she can get pregnant while nursing. She has mild cramping during feeds and some lochia that is now pinkish-brown. Her uterine fundus is firm and palpable halfway between the umbilicus and the pubic symphysis. Her breasts are full and leaking milk.',
 ex:[{t:'line',title:'Hormone levels around delivery (relative)',x:{label:'Days from delivery',min:-4,max:10,step:2},y:{label:'Relative level',min:0,max:10},series:[{name:'Progesterone',pts:[[-4,9],[-2,9],[0,8],[2,2],[4,1],[6,1],[8,1],[10,1]]},{name:'Prolactin',pts:[[-4,7],[-2,7],[0,8],[2,8],[4,8],[6,8],[8,8],[10,8]],dash:true}]}],
 ask:'Which mechanism best explains the absence of ovulation during exclusive breastfeeding?',
 c:[
  ['Sheehan syndrome from pituitary infarction', 'Sheehan syndrome would cause failure of lactation; she is producing milk.'],
  ['Oxytocin directly inhibits the ovaries from making estrogen', 'Oxytocin causes milk ejection and uterine contraction, not ovarian suppression.'],
  ['Suckling raises prolactin, which suppresses hypothalamic GnRH pulses and so LH and FSH', 'Correct. Nipple stimulation causes prolactin release (milk production) and oxytocin release (milk letdown and uterine contraction, felt as cramping). High prolactin inhibits pulsatile GnRH, lowering LH and FSH and preventing ovulation (lactational amenorrhea). Milk production starts after delivery because the placental progesterone and estrogen that blocked prolactin action fall sharply.'],
  ['High estrogen after delivery provides negative feedback on LH', 'Estrogen falls after delivery.'],
  ['Dopamine released during suckling stimulates FSH secretion', 'Suckling lowers dopamine, which allows prolactin to rise.'],
  ['Persistent placental hCG keeps the corpus luteum active', 'hCG falls quickly after delivery of the placenta.']
 ], a:2,
 k:'Postpartum: placenta out → estrogen/progesterone fall → prolactin acts → lactation. Suckling → prolactin (inhibits GnRH → no ovulation) and oxytocin (letdown, uterine involution).'
},
{
 id:'rp75', s:'Reproductive', d:'Pharmacology',
 q:'A 52-year-old postmenopausal woman had a lumpectomy for an estrogen receptor-positive breast cancer 6 months ago and is taking an oral drug to lower her risk of recurrence. She now has vaginal spotting. Transvaginal ultrasound shows a thickened endometrial stripe of 14 mm, and endometrial biopsy shows endometrial hyperplasia. Bone density testing shows her bone mineral density has been maintained. Her oncologist explains that the drug blocks estrogen receptors in breast tissue but acts like estrogen in some other tissues. A related drug used for osteoporosis does not stimulate the endometrium.',
 labs:[['hCG','Negative'],['Endometrial thickness','14 mm'],['Hemoglobin','12.8 g/dL']],
 ask:'Which statement best compares the two drugs?',
 c:[
  ['Both drugs cause bone loss by blocking estrogen in bone', 'Both act as estrogen agonists in bone.'],
  ['Raloxifene stimulates the endometrium, while tamoxifen blocks it', 'The reverse is true.'],
  ['Tamoxifen lowers the risk of venous thromboembolism, unlike raloxifene', 'Both raise clot risk.'],
  ['Both drugs work only in estrogen receptor-negative tumors', 'SERMs work in ER-positive tumors.'],
  ['Both drugs block aromatase and lower estrogen synthesis', 'Aromatase inhibitors (anastrozole, letrozole) lower estrogen production and cause bone loss.'],
  ['Tamoxifen is an estrogen agonist in the uterus, while raloxifene is an antagonist there; both raise the risk of venous clots', 'Correct. Tamoxifen and raloxifene are SERMs: both are estrogen antagonists in breast and agonists in bone (preserving bone density). Tamoxifen is a partial agonist in the endometrium, causing hyperplasia and raising endometrial cancer risk. Raloxifene is an endometrial antagonist and is used for osteoporosis and breast cancer prevention. Both increase the risk of venous thromboembolism and hot flashes.']
 ], a:5,
 k:'SERMs: breast antagonists, bone agonists. Tamoxifen = uterine agonist (hyperplasia, endometrial cancer); raloxifene = uterine antagonist. Both ↑ VTE and hot flashes.'
},
{
 id:'rp76', s:'Reproductive', d:'Pathology',
 q:'A 55-year-old woman presents for her routine screening mammogram. She is entirely asymptomatic, with no breast pain, palpable lump, nipple discharge, nipple retraction or skin change, and her clinical breast examination performed the same week was normal in both breasts and axillae. She reached menarche at 12 and menopause at 52, had her first child at 26, breastfed both children, and has never used hormone therapy. There is no family history of breast or ovarian cancer and she has had no prior breast biopsy; her mammogram 2 years ago was reported as negative. The current digital mammogram demonstrates, in the left upper outer quadrant, a 2-cm segmental cluster of fine, pleomorphic, linear and branching microcalcifications following the expected course of a duct system, with no associated mass, architectural distortion, skin thickening or axillary adenopathy; magnification views confirm the calcifications are casting and irregular in size and shape rather than round, smooth or rim-like. The right breast is unremarkable. Stereotactic vacuum-assisted core biopsy of the calcified area is performed with specimen radiography confirming retrieval of calcifications. Histologic sections show ducts expanded and filled by a solid proliferation of high-grade pleomorphic epithelial cells with central zones of necrosis and dystrophic calcification; myoepithelial cells highlighted by p63 remain present at the periphery of every involved duct, and the basement membrane is intact with no stromal invasion.',
 ex:[{t:'table',title:'Biopsy report',head:['Feature','Finding'],rows:[['Location','Malignant cells filling and distending ducts'],['Center of ducts','Necrotic debris with calcification'],['Nuclei','High grade, pleomorphic'],['Basement membrane','Intact; no stromal invasion'],['Myoepithelial layer','Present around involved ducts']]}],
 labs:[['Hemoglobin','13.4 g/dL (12.0-15.5)'],['Leukocytes','6,100/mm3 (4,500-11,000)'],['Platelets','254,000/mm3 (150,000-400,000)'],['Calcium','9.4 mg/dL (8.5-10.2)'],['Alkaline phosphatase','70 U/L (36-120)'],['AST','20 U/L (10-40)'],['Estrogen receptor','85% positive'],['Progesterone receptor','40% positive'],['HER2','Equivocal (2+), FISH not amplified'],['p63 immunostain','Positive at duct periphery']],
 ask:'Which statement best describes this lesion?',
 c:[
  ['Paget disease with malignant cells in the nipple epidermis', 'Paget disease of the nipple is often linked to DCIS but shows nipple changes.'],
  ['Fat necrosis with calcified saponified fat after trauma', 'This is benign and follows trauma.'],
  ['A lobular lesion of small, uniform cells that lose E-cadherin', 'This is lobular carcinoma in situ.'],
  ['An invasive cancer already spread to lymph nodes', 'An intact basement membrane rules out invasion.'],
  ['A malignant proliferation confined within ducts by an intact basement membrane, a precursor of invasive cancer', 'Correct. Ductal carcinoma in situ (DCIS) fills ducts but does not cross the basement membrane, so it cannot metastasize. The comedo subtype has high-grade cells with central necrosis that calcifies, appearing as linear, branching microcalcifications on mammography. It is a precursor of invasive ductal carcinoma and is treated with excision, often plus radiation.'],
  ['A benign lesion with no link to cancer', 'DCIS is malignant and a precursor of invasive cancer.']
 ], a:4,
 k:'DCIS: malignant cells in ducts, intact basement membrane; comedo type = central necrosis → linear branching microcalcifications; precursor to invasive ductal carcinoma.'
},
{
 id:'rs62', s:'Respiratory', d:'Physiology',
 q:'A 72-year-old man with ischemic cardiomyopathy and an ejection fraction of 20% is admitted for worsening heart failure. His wife says that for months he has had a strange pattern of breathing at night: he breathes faster and deeper for about a minute, then shallower, then stops breathing for 20–30 seconds before starting again. She has also noticed it in the afternoons while he naps. He has not had a stroke. He takes no opioids or sedatives. Temperature is 36.8°C, pulse is 96/min and blood pressure is 102/68 mm Hg. Jugular venous pressure is elevated, and there are crackles at both lung bases and pitting edema. Overnight monitoring shows cycles of crescendo-decrescendo breathing every 60–70 seconds, with central apneas lasting about 25 seconds and no chest or abdominal effort during the apneas.',
 labs:[['Arterial PaCO2 (awake)','33 mm Hg'],['Arterial PaO2 (awake)','78 mm Hg'],['BNP','1,450 pg/mL'],['Serum bicarbonate','22 mEq/L']],
 ask:'Which mechanism best explains his breathing pattern?',
 c:[
  ['Damage to the pneumotaxic center in the upper pons', 'Pontine lesions cause apneustic breathing with prolonged inspiratory holds.'],
  ['Respiratory muscle fatigue from diaphragm weakness', 'Muscle weakness causes shallow breathing and hypercapnia, not periodic central apneas.'],
  ['Opioid suppression of the medullary respiratory center', 'He takes no opioids, and opioid-induced breathing is slow and irregular (ataxic) rather than crescendo-decrescendo.'],
  ['Slow circulation from low cardiac output delays the arrival of blood-gas changes at the chemoreceptors, and increased chemoreceptor sensitivity makes the feedback loop overshoot, driving PaCO2 below the apneic threshold', 'Correct. Cheyne-Stokes respiration is periodic breathing with crescendo-decrescendo cycles and central apneas. In heart failure, prolonged lung-to-chemoreceptor circulation time and high chemosensitivity (plus chronic hyperventilation from pulmonary congestion, giving a low PaCO2 near the apneic threshold) make the control system unstable. Overbreathing lowers PaCO2 below the threshold, causing apnea; CO2 then builds up and breathing resumes. It also occurs with stroke and at high altitude. Optimizing heart failure treatment improves it.'],
  ['Chronic CO2 retention blunting central chemoreceptors', 'His PaCO2 is low, not high.'],
  ['Compensatory deep, regular breathing for metabolic acidosis', 'Kussmaul breathing is regular and deep; his bicarbonate is near normal.'],
  ['Collapse of the upper airway during sleep despite continued respiratory effort', 'Obstructive apnea shows chest and abdominal effort during apneas.']
 ], a:3,
 k:'Cheyne-Stokes (central periodic) breathing: HF (long circulation time, ↑chemosensitivity, low PaCO2 near apneic threshold), stroke, altitude; crescendo-decrescendo with central apneas.'
},
{
 id:'rs63', s:'Respiratory', d:'Microbiology',
 q:'A 24-year-old man with asthma diagnosed in childhood has had 6 months of worsening wheeze, chest tightness and nocturnal cough despite escalation to high-dose inhaled corticosteroid with a long-acting beta-2 agonist and verified good adherence and technique, and he has required three courses of oral prednisolone in that period, each producing temporary improvement. He coughs up firm, rubbery brown-black mucus plugs several centimetres long, sometimes in the shape of the airway, and reports low-grade fevers and 4 kg of weight loss. He has no cystic fibrosis, with two normal sweat chloride measurements and negative extended genotyping, no bronchiectasis in childhood, no recurrent sinopulmonary infection outside the asthma, and a normal immunoglobulin profile apart from the findings below. Examination shows scattered expiratory wheeze with coarse crackles in both upper zones and no clubbing. Chest radiography shows fleeting upper zone infiltrates that have changed position between films, and high-resolution CT shows central, predominantly upper lobe varicose and cystic bronchiectasis with normal tapering of the peripheral airways, together with high-attenuation mucus impaction filling several segmental bronchi. Laboratory studies show a peripheral blood eosinophil count of 1,840/mm³, a total serum IgE of 2,400 IU/mL, a positive Aspergillus fumigatus-specific IgE and IgG, an immediate wheal-and-flare response on skin prick testing to Aspergillus antigen, and precipitating antibodies to the same organism. Sputum culture grows a mould, and lactophenol cotton blue and silver stains of the sputum show slender, uniform, septate hyphae branching dichotomously at approximately 45 degrees; there is no tissue invasion and no cavity or fungus ball on imaging.',
 labs:[['Blood eosinophil count','1,840/mm³'],['Total serum IgE','2,400 IU/mL'],['Aspergillus-specific IgE','Positive'],['Aspergillus precipitins','Positive'],['Skin prick test','Immediate wheal and flare'],['High-resolution CT','Central upper lobe bronchiectasis'],['Mucus plugs','Brown, high attenuation'],['Sweat chloride ×2','Normal'],['Hyphae','Septate, 45° branching'],['Tissue invasion','Absent']],
 ask:'Which immune response drives this condition?',
 c:[
  ['Mold with broad, nonseptate hyphae invading the sinuses', 'This describes Mucor in diabetic ketoacidosis.'],
  ['Tissue invasion by hyphae into blood vessels in a neutropenic host', 'This is invasive aspergillosis, seen in immunosuppressed patients.'],
  ['Type IV hypersensitivity to inhaled bird proteins', 'This is hypersensitivity pneumonitis.'],
  ['A hypersensitivity reaction to fungal colonization of the airways (type I and type III)', 'Correct. Allergic bronchopulmonary aspergillosis (ABPA) occurs in asthma and cystic fibrosis. Aspergillus colonizes the airway and triggers IgE (type I) and IgG immune complex (type III) responses, causing eosinophilia, very high IgE, mucus plugging and central bronchiectasis. Treat with systemic corticosteroids, often plus itraconazole. Aspergilloma is different: a fungus ball in an old cavity (e.g., from TB) that can cause hemoptysis.'],
  ['A fungus ball growing in a pre-existing lung cavity', 'This is an aspergilloma, which causes hemoptysis.'],
  ['Granuloma formation with caseating necrosis', 'This is more typical of tuberculosis or endemic fungi.']
 ], a:3,
 k:'ABPA: asthma/CF + Aspergillus (septate, 45° branching) → type I/III hypersensitivity; eosinophils, high IgE, central bronchiectasis; steroids ± itraconazole. Aspergilloma = fungus ball in cavity.'
},
{
 id:'rs64', s:'Respiratory', d:'Anatomy',
 q:'A newborn girl, born to a mother whose pregnancy was complicated by excess amniotic fluid, has excessive drooling and frothy secretions in the first hours of life. With her first feed she chokes, coughs and turns blue. A nasogastric tube cannot be passed; a chest x-ray shows the tube coiled in the upper chest. Air is seen in the stomach and bowel.',
 ex:[{t:'table',title:'Imaging',head:['Finding','Result'],rows:[['NG tube','Coiled in a blind upper esophageal pouch'],['Stomach and bowel gas','Present'],['Heart','Small ventricular septal defect on echo'],['Spine','One hemivertebra']]}],
 ask:'Which anatomical arrangement best explains these findings?',
 c:[
  ['Esophageal atresia with a fistula between the distal esophagus and the trachea', 'Correct. The most common type of tracheoesophageal fistula (about 85%) has a blind upper esophageal pouch and a distal esophagus connected to the trachea. Air enters the stomach through the fistula, so the abdomen has gas. Fetuses cannot swallow amniotic fluid, causing polyhydramnios. It arises from abnormal separation of the foregut by the tracheoesophageal septum and is often part of VACTERL.'],
  ['A fistula from the proximal pouch to the trachea with no distal fistula', 'This rare type also leaves the stomach airless.'],
  ['An H-type fistula with an intact esophagus', 'H-type fistulas let tubes pass and often present later with recurrent pneumonia.'],
  ['Hypertrophic pyloric stenosis', 'This causes nonbilious vomiting at 2–6 weeks.'],
  ['Esophageal atresia without any fistula', 'With no fistula, there would be no gas in the stomach or bowel.'],
  ['Congenital diaphragmatic hernia with bowel in the chest', 'This causes respiratory distress with bowel loops in the chest.']
 ], a:0,
 k:'TE fistula: most common = proximal blind pouch + distal TEF; drooling, choking with feeds, NG coils, gas in stomach, polyhydramnios; VACTERL.'
},
{
 id:'rs65', s:'Respiratory', d:'Physiology',
 q:'In a physiology lab, a healthy 22-year-old volunteer breathes normally through a spirometer and then performs maximal breathing maneuvers. At the end of a normal relaxed exhalation, with all respiratory muscles at rest, the lung volume is measured by helium dilution. At this point the lungs tend to collapse inward and the chest wall tends to spring outward, with equal force. The airway pressure is zero (atmospheric) and intrapleural pressure is about −5 cm H2O.',
 labs:[['Tidal volume','500 mL'],['Expiratory reserve volume','1,200 mL'],['Residual volume','1,200 mL'],['Inspiratory reserve volume','3,000 mL']],
 ask:'What is the volume of air in the lungs at the point described?',
 c:[
  ['1,700 mL', 'This adds tidal volume to ERV.'],
  ['2,400 mL', 'Correct. Functional residual capacity (FRC) = expiratory reserve volume + residual volume = 1,200 + 1,200 = 2,400 mL. FRC is the resting volume where the inward elastic recoil of the lung equals the outward recoil of the chest wall. Residual volume cannot be measured by simple spirometry; it needs helium dilution, nitrogen washout or body plethysmography. FRC rises in emphysema (lost lung recoil) and falls in fibrosis.'],
  ['4,700 mL', 'This is vital capacity (IRV + TV + ERV).'],
  ['5,900 mL', 'This is total lung capacity.'],
  ['3,500 mL', 'This is inspiratory capacity (TV + IRV).'],
  ['1,200 mL', 'This is residual volume alone.']
 ], a:1,
 k:'FRC = ERV + RV; resting point where lung recoil inward = chest wall recoil outward; needs helium dilution/plethysmography; ↑ emphysema, ↓ fibrosis.'
},
{
 id:'rs66', s:'Respiratory', d:'Pathology',
 q:'A 66-year-old man who has smoked 2 packs a day for 45 years has had a cough, blood-streaked sputum and 8 kg of weight loss over 3 months. Over the past week he has become confused, constipated and very thirsty, and he urinates often. Chest x-ray shows a central hilar mass near the right main bronchus with a cavity. A bone scan shows no metastases.',
 ex:[{t:'table',title:'Bronchoscopic biopsy',head:['Feature','Finding'],rows:[['Cells','Sheets of polygonal cells'],['Keratin','Keratin pearls'],['Cell junctions','Prominent intercellular bridges'],['Stains','p40 and p63 positive']]}],
 labs:[['Calcium','14.2 mg/dL'],['Phosphate','2.1 mg/dL'],['PTH','6 pg/mL (low)'],['1,25-dihydroxyvitamin D','Low-normal'],['Albumin','3.6 g/dL'],['Creatinine','1.5 mg/dL']],
 ask:'Which mechanism best explains his hypercalcemia?',
 c:[
  ['Ectopic ADH secretion', 'SIADH (small cell carcinoma) causes hyponatremia.'],
  ['Primary hyperparathyroidism from a parathyroid adenoma', 'PTH would be high, not suppressed.'],
  ['Tumor secretion of PTH-related peptide, which activates PTH receptors in bone and kidney', 'Correct. Squamous cell carcinoma of the lung is central, strongly linked to smoking, can cavitate, and shows keratin pearls and intercellular bridges. It can secrete PTHrP, which mimics PTH: it raises bone resorption and renal calcium reabsorption and lowers phosphate, while suppressing native PTH (humoral hypercalcemia of malignancy). Treat with IV fluids, then bisphosphonates or calcitonin.'],
  ['Tumor production of 1,25-dihydroxyvitamin D', 'This happens with lymphomas and granulomatous disease; his calcitriol is not high.'],
  ['Ectopic ACTH production', 'This is seen with small cell carcinoma and causes Cushing syndrome.'],
  ['Widespread osteolytic bone metastases', 'His bone scan shows no metastases.']
 ], a:2,
 k:'Squamous cell lung cancer: central, smokers, cavitation, keratin pearls, intercellular bridges; PTHrP → hypercalcemia with low PTH and low phosphate.'
},
{
 id:'rs67', s:'Respiratory', d:'Microbiology',
 q:'A 17-year-old girl with cystic fibrosis has had more cough, more sputum and a decline in lung function over 2 weeks. She has had many hospitalizations for lung infections; as a child, her sputum cultures grew Staphylococcus aureus. Her sputum is now thick and green. Culture grows an oxidase-positive, non-lactose-fermenting gram-negative rod that forms mucoid colonies with a blue-green pigment and a grape-like odor.',
 labs:[['FEV1','52% predicted (baseline 64%)'],['WBC','13,200/mm³'],['Sweat chloride','104 mmol/L (diagnosed in infancy)']],
 ask:'Which feature of this organism best explains why it is so hard to clear from her lungs?',
 c:[
  ['A polysaccharide capsule that blocks complement and is targeted by a vaccine', 'There is no Pseudomonas vaccine; this describes encapsulated organisms like pneumococcus.'],
  ['Protein A that binds the Fc portion of IgG', 'This is a Staphylococcus aureus virulence factor.'],
  ['Lack of a cell wall, making beta-lactams ineffective', 'This describes Mycoplasma.'],
  ['Production of an alginate biofilm that shields bacteria from antibiotics and phagocytes', 'Correct. Pseudomonas aeruginosa is the main chronic pathogen in adolescents and adults with cystic fibrosis. Mucoid strains make an alginate polysaccharide biofilm that blocks antibiotics and immune cells, so the infection becomes chronic. It is an oxidase-positive, non-lactose-fermenting aerobic rod with pyocyanin (blue-green) pigment and a grape-like smell. Treat with antipseudomonal drugs (e.g., piperacillin-tazobactam, cefepime, aminoglycosides, inhaled tobramycin).'],
  ['Growth inside alveolar macrophages by blocking phagolysosome fusion', 'This describes Legionella or Mycobacterium tuberculosis.'],
  ['Mycolic acids in the cell wall that resist decolorization', 'This describes mycobacteria.']
 ], a:3,
 k:'Cystic fibrosis: S. aureus in childhood, Pseudomonas later; mucoid alginate biofilm → chronic infection; oxidase+, non-lactose fermenter, blue-green pigment, grape odor.'
},
{
 id:'rs68', s:'Respiratory', d:'Physiology',
 q:'In a pulmonary physiology study, researchers measure the work of breathing in two subjects at different breathing patterns while keeping minute ventilation the same. Subject A has severe COPD with airway obstruction. Subject B has pulmonary fibrosis with stiff lungs. The graph shows total work of breathing as respiratory rate changes. Clinicians note that patients with COPD breathe slowly and deeply, while patients with fibrosis breathe rapidly and shallowly.',
 ex:[{t:'line',title:'Total work of breathing at fixed minute ventilation',x:{label:'Respiratory rate (breaths/min)',min:5,max:40,step:5},y:{label:'Work of breathing (relative)',min:0,max:10},series:[{name:'Subject A (COPD)',pts:[[5,4],[10,3],[15,3.5],[20,4.6],[25,6],[30,7.4],[35,8.8],[40,9.8]]},{name:'Subject B (fibrosis)',pts:[[5,9.6],[10,7.2],[15,5.6],[20,4.6],[25,3.9],[30,3.5],[35,3.6],[40,4]],dash:true}]}],
 ask:'Why does Subject A have the lowest work of breathing at a slow respiratory rate?',
 c:[
  ['Fast breaths cause dynamic hyperinflation, which lowers work', 'Dynamic hyperinflation raises work of breathing.'],
  ['Slow breaths reduce elastic work because his lungs are stiff', 'Emphysematous lungs are more compliant, not stiff.'],
  ['Slow breaths raise surfactant production, lowering surface tension', 'Surfactant production does not change with breath rate.'],
  ['Deep breaths lower dead space ventilation, reducing the need for airflow', 'Dead space changes affect efficiency, but the curve reflects mechanical work.'],
  ['Slow breathing raises lung compliance by recruiting alveoli', 'Compliance is not the main problem in COPD.'],
  ['Slow, deep breaths lower airflow velocity and reduce resistive work through narrowed airways', 'Correct. Work of breathing has two parts: elastic work (stretching lungs and chest wall, larger with big tidal volumes) and resistive work (moving air through airways, larger with fast flow). In obstructive disease airway resistance is high, so patients breathe slowly and deeply to cut resistive work. In restrictive disease compliance is low, so patients breathe fast and shallow to cut elastic work.']
 ], a:5,
 k:'Work of breathing = elastic + resistive. Obstructive → slow, deep breaths (less resistive work); restrictive → fast, shallow breaths (less elastic work).'
},
{
 id:'rs69', s:'Respiratory', d:'Pathology',
 q:'A 61-year-old man who has smoked for 40 years has had pain in his right shoulder and down the inner side of his right arm into the fourth and fifth fingers for 4 months. Recently his right hand has become weak and clumsy. His wife noticed his right eyelid droops. Exam shows right ptosis, a small right pupil that does not dilate well in dim light, and absent sweating on the right side of the face. There is wasting of the small muscles of the right hand.',
 ex:[{t:'table',title:'Chest CT report',head:['Finding','Result'],rows:[['Right lung apex','4-cm mass at the superior sulcus'],['Ribs','Destruction of the posterior first and second ribs'],['Nearby structures','Mass abuts the lower brachial plexus']]}],
 ask:'Involvement of which structure best explains his eye and facial findings?',
 c:[
  ['The facial nerve', 'Facial nerve injury causes facial muscle weakness, not miosis or anhidrosis.'],
  ['The phrenic nerve', 'This would paralyze the hemidiaphragm.'],
  ['The superior vena cava', 'SVC syndrome causes facial swelling and dilated neck veins.'],
  ['The recurrent laryngeal nerve', 'This would cause hoarseness.'],
  ['The cervical sympathetic chain and stellate ganglion', 'Correct. A Pancoast (superior sulcus) tumor at the lung apex can invade the sympathetic chain, interrupting the sympathetic pathway to the face and eye. This causes Horner syndrome: ptosis (Müller muscle), miosis and anhidrosis. Invasion of the lower brachial plexus (C8–T1) causes shoulder and ulnar-side arm pain and hand weakness. These tumors are often non-small cell carcinomas.'],
  ['The oculomotor nerve', 'CN III palsy causes ptosis with a dilated pupil and a down-and-out eye.']
 ], a:4,
 k:'Pancoast tumor: lung apex; invades sympathetic chain → Horner (ptosis, miosis, anhidrosis) and lower brachial plexus (C8–T1) → ulnar-side pain, hand weakness.'
},
{
 id:'sk39', s:'Skin', d:'Histology',
 q:'A 76-year-old man with chronic lymphocytic leukemia has a painless, rapidly growing, firm, red-violet nodule on his sun-exposed forehead that appeared 6 weeks ago and is now 2 cm. He worked outdoors as a farmer for 50 years. There are no other skin lesions, but a firm node is felt in front of his ear. Biopsy shows sheets of small, round, blue cells in the dermis with scant cytoplasm, finely granular "salt and pepper" chromatin, many mitoses and apoptotic bodies. Immunostaining is positive for cytokeratin 20 in a perinuclear dot pattern and for synaptophysin and chromogranin; TTF-1 is negative. Tumor cells contain integrated viral DNA.',
 ask:'What is the diagnosis?',
 c:[
  ['Amelanotic melanoma', 'S-100, SOX10, HMB-45 positive.'],
  ['Merkel cell carcinoma, a neuroendocrine skin cancer linked to UV damage, immunosuppression and Merkel cell polyomavirus', 'Correct. Merkel cell carcinoma: aggressive primary neuroendocrine carcinoma of the skin in older, fair-skinned or immunosuppressed patients (CLL, transplant, HIV). Painless, rapidly growing red-violet nodule on sun-exposed skin (AEIOU: Asymptomatic, Expanding rapidly, Immunosuppressed, Older than 50, UV-exposed). Small blue cells, CK20 perinuclear dot (TTF-1 negative distinguishes it from metastatic small cell lung cancer). Merkel cell polyomavirus integration drives most cases. Treat with excision, radiation, and immune checkpoint inhibitors for advanced disease.'],
  ['Cutaneous B-cell lymphoma', 'Lymphoid markers, not cytokeratin or chromogranin.'],
  ['Metastatic small cell lung carcinoma', 'TTF-1 would usually be positive and CK20 negative.'],
  ['Keratoacanthoma', 'Crateriform squamous lesion with keratin plug.'],
  ['Basal cell carcinoma', 'Palisading basaloid nests with retraction, CK20 negative.']
 ], a:1,
 k:'Merkel cell carcinoma: older/immunosuppressed, UV, polyomavirus; small blue cells, CK20 perinuclear dot, neuroendocrine markers, TTF-1 negative.'
},
{
 id:'sk40', s:'Skin', d:'Pathology',
 q:'A 28-year-old woman who smokes and has obesity has had recurring painful lumps in both armpits and her groin for 5 years. They drain foul-smelling pus and heal with rope-like scars. She has been treated several times for "boils" with short antibiotic courses, but they keep coming back. Exam shows tender nodules, draining sinus tracts and double-ended comedones in both axillae and the inguinal folds. Cultures of the drainage grow mixed skin flora.',
 labs:[['WBC','9,800/mm³'],['HbA1c','5.6%'],['BMI','36 kg/m²']],
 ask:'Which process is the primary event in this condition?',
 c:[
  ['Granulomatous inflammation of the bowel spreading to the skin', 'Crohn disease can cause perianal fistulas, but not this pattern.'],
  ['Primary bacterial infection of sweat glands by Staphylococcus aureus', 'Infection is secondary; the main problem is follicular occlusion.'],
  ['Occlusion of hair follicles leading to rupture and chronic inflammation in apocrine gland-bearing skin', 'Correct. Hidradenitis suppurativa is a chronic inflammatory disease of hair follicles in skin folds with apocrine glands (axillae, groin, buttocks, under the breasts). Follicular plugging and rupture cause inflammation, abscesses, sinus tracts and scarring. Risk factors: smoking, obesity, female sex. It is not primarily infectious. Management: weight loss, smoking cessation, long-term tetracyclines, TNF-α inhibitors (adalimumab), surgery.'],
  ['Autoimmune attack on the dermal-epidermal junction', 'This describes bullous pemphigoid.'],
  ['Malignant transformation of eccrine glands', 'This is not a tumor.'],
  ['Fungal infection of the skin folds', 'Intertrigo from Candida causes red, moist plaques with satellite lesions.']
 ], a:2,
 k:'Hidradenitis suppurativa: follicular occlusion in apocrine areas (axillae, groin); nodules, sinus tracts, scars; smoking, obesity; tetracyclines, adalimumab, surgery.'
},
{
 id:'sk41', s:'Skin', d:'Microbiology',
 q:'A 54-year-old man with obesity and a hemoglobin A1c of 9.6% has had slowly spreading patches in both groin folds for 8 months and between the fourth and fifth toes of both feet for longer. They itch only mildly and have never blistered or oozed. Examination shows sharply demarcated, slightly scaly, reddish-brown patches with a fine wrinkled surface filling both inguinal creases and extending symmetrically onto the medial thighs and into the scrotal skin, without central clearing, without an advancing scaly border and without satellite pustules; the interdigital spaces show macerated white scale with underlying erythema. He has used clotrimazole cream for 6 weeks and then an over-the-counter antifungal powder with no improvement, and a short course of a combination antifungal-corticosteroid cream briefly reduced the redness but the patches returned. A potassium hydroxide preparation from the groin and the toe web shows no hyphae, spores or pseudohyphae on two occasions. Examination of the involved areas in a darkened room under a Wood lamp shows a striking bright coral-red fluorescence of the patches in both groins and in the toe webs, while the surrounding skin shows no fluorescence. Gram stain of scrapings shows fine, branching, gram-positive filamentous rods and coccoid forms within the stratum corneum.',
 labs:[['Hemoglobin A1c','9.6%'],['Patch borders','Sharply demarcated, no central clearing'],['KOH preparation','Negative ×2'],['Wood lamp','Coral-red fluorescence'],['Gram stain','Fine gram-positive filaments and cocci'],['Satellite pustules','Absent'],['Response to topical antifungal','None'],['Interdigital spaces','Macerated with erythema'],['Scrotal involvement','Present'],['Pruritus','Mild']],
 ask:'Which organism is responsible, and what is the cause of the coral-red fluorescence?',
 c:[
  ['Malassezia furfur, which fluoresces yellow-green', 'Tinea versicolor on the trunk, spaghetti and meatballs on KOH.'],
  ['Trichophyton rubrum, which fluoresces coral-red', 'Dermatophytes show hyphae on KOH; T. rubrum does not fluoresce.'],
  ['Candida albicans, which forms satellite lesions', 'KOH would show yeast and pseudohyphae.'],
  ['Pseudomonas aeruginosa, which fluoresces green from pyoverdine', 'Green fluorescence, gram-negative.'],
  ['Streptococcus pyogenes causing intertrigo', 'Bright red, painful; no coral fluorescence.'],
  ['Corynebacterium minutissimum, which produces porphyrins that fluoresce coral-red', 'Correct. Erythrasma: superficial infection of intertriginous skin (groin, axillae, toe webs) by Corynebacterium minutissimum, more common with diabetes, obesity, heat and humidity. KOH negative (unlike tinea). Wood lamp: coral-red from coproporphyrin III. Treat with topical erythromycin or clindamycin (or oral macrolide). Other Wood lamp findings: Microsporum tinea capitis (blue-green), tinea versicolor (yellow-green), Pseudomonas (green), vitiligo (bright white).']
 ], a:5,
 k:'Erythrasma: Corynebacterium minutissimum in skin folds (diabetes, obesity); KOH negative; coral-red Wood lamp (porphyrins); topical erythromycin/clindamycin.'
},
{
 id:'sk42', s:'Skin', d:'Pathology',
 q:'A 34-year-old man has had spreading white patches on his hands, around his mouth and around his eyes for a year. The patches are not itchy or scaly and have sharp borders. Hairs within some patches have turned white. Under a Wood lamp, the patches glow bright chalk-white. He has hypothyroidism treated with levothyroxine. A skin biopsy is done at the edge of a patch.',
 labs:[['TSH','2.4 mU/L (on treatment)'],['Anti-TPO antibodies','Positive'],['Vitamin B12','Low-normal']],
 ask:'The biopsy would most likely show which finding?',
 c:[
  ['Normal number of melanocytes with reduced melanin production from tyrosinase deficiency', 'This describes albinism, which is present from birth and diffuse.'],
  ['Granulomas with nerve involvement', 'This suggests tuberculoid leprosy with numb hypopigmented patches.'],
  ['Hyphae and yeast in the stratum corneum', 'Tinea versicolor (Malassezia) causes scaly hypopigmented patches.'],
  ['Absence of melanocytes in the involved epidermis', 'Correct. Vitiligo is an autoimmune loss of melanocytes (CD8+ T-cell mediated), causing sharply bordered depigmented patches, often around orifices and on the hands. It is linked to other autoimmune diseases (thyroid disease, pernicious anemia, type 1 diabetes). Treatments include topical steroids, calcineurin inhibitors, JAK inhibitors and phototherapy.'],
  ['Increased melanin in basal keratinocytes', 'This describes melasma or lentigines (hyperpigmentation).'],
  ['Hypopigmentation with normal melanocytes after inflammation', 'This is post-inflammatory hypopigmentation.']
 ], a:3,
 k:'Vitiligo: autoimmune destruction of melanocytes → sharply bordered depigmentation; linked to autoimmune thyroid disease, pernicious anemia. Albinism: normal melanocytes, no melanin.'
},
{
 id:'sk43', s:'Skin', d:'Pharmacology',
 q:'A 31-year-old man has gradual thinning of hair at his temples and crown over 6 years. His father and maternal grandfather became bald in their 40s. He is otherwise healthy and takes no medications. Exam shows a receding frontotemporal hairline and thinning at the vertex, with miniaturized hairs and no scarring or scaling. He wants to start an oral drug and a topical drug. The oral drug blocks conversion of testosterone to a more potent androgen in the scalp and prostate.',
 labs:[['TSH','1.9 mU/L'],['Ferritin','110 ng/mL'],['PSA','0.8 ng/mL']],
 ask:'Which statement about the two drugs is most accurate?',
 c:[
  ['The oral drug blocks androgen receptors and raises PSA', 'Flutamide blocks androgen receptors; finasteride lowers PSA.'],
  ['The topical drug is a 5α-reductase inhibitor', 'Minoxidil is a potassium channel opener, not a 5α-reductase inhibitor.'],
  ['The oral drug is a GnRH agonist that lowers testosterone', 'GnRH agonists (leuprolide) are used for prostate cancer.'],
  ['The topical drug works by blocking calcium channels in vascular smooth muscle', 'This describes calcium channel blockers.'],
  ['The oral drug inhibits 5α-reductase and lowers PSA; the topical drug is a vasodilator that opens potassium channels', 'Correct. Androgenetic alopecia is driven by dihydrotestosterone (DHT) acting on scalp follicles. Finasteride inhibits 5α-reductase type 2, lowering DHT; it also shrinks the prostate (BPH) and lowers PSA by about half. Side effects: sexual dysfunction, gynecomastia; teratogenic to male fetuses, so pregnant women should not handle crushed tablets. Minoxidil is a K+ channel opener and arteriolar vasodilator; topically it prolongs the growth phase of hair.'],
  ['The oral drug is safe for pregnant partners to handle when tablets are crushed', 'Finasteride can feminize a male fetus.']
 ], a:4,
 k:'Androgenetic alopecia: DHT. Finasteride inhibits 5α-reductase (↓DHT, ↓PSA ~50%, teratogenic); minoxidil is a K+ channel opener/vasodilator that prolongs anagen.'
}
);

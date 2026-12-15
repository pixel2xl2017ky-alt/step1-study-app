// Question bank, batch 10. Same format as questions-original.js; see tools/topic_map.tsv for the topic of each id.
// Written for this app (MIT License). Not yet reviewed by a physician.
window.ORIGINAL_QUESTIONS=window.ORIGINAL_QUESTIONS||[];
window.ORIGINAL_QUESTIONS.push(
{
 id:'bc80', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 58-year-old woman underwent Roux-en-Y gastric bypass 9 years ago, losing 54 kg, and has attended no nutritional follow-up for 6 years. For the past 6 months she has had numbness and a tight band-like sensation in both feet that has ascended to the knees, difficulty walking in the dark, and three falls; her gait has become stiff and scissoring. For the past 3 years she has taken 150 mg of elemental zinc daily, purchased over the counter for "immune support," in addition to an incomplete multivitamin that contains no copper. Examination shows symmetric loss of vibration sense to the knees and of joint position sense at the toes and ankles, a markedly positive Romberg sign, spasticity in both legs with sustained ankle clonus, brisk knee reflexes, absent ankle reflexes, bilateral extensor plantar responses and a spastic-ataxic gait; strength is 4+/5 proximally with normal upper limb power. MRI of the cervical and thoracic spine shows symmetric T2 hyperintensity confined to the dorsal columns from C3 to T4 without enhancement. She received monthly intramuscular cyanocobalamin for 4 months after an earlier evaluation, and her vitamin B12 is now 640 pg/mL with a normal methylmalonic acid of 0.18 µmol/L and a normal homocysteine, so the myelopathy cannot be attributed to B12 deficiency; folate, vitamin E, thyroid studies, HIV, syphilis serology and a paraneoplastic panel are negative, and no monoclonal protein is detected.',
 labs:[['Vitamin B12','640 pg/mL'],['Methylmalonic acid','0.18 µmol/L'],['Serum copper','22 µg/dL'],['Ceruloplasmin','7 mg/dL'],['Serum zinc','182 µg/dL'],['Hemoglobin','9.4 g/dL'],['Mean corpuscular volume','104 fL'],['Absolute neutrophil count','920/mm³'],['Vitamin E','Normal'],['Spinal MRI','Dorsal column T2 hyperintensity C3–T4']],
 ask:'Which mechanism best explains her deficiency?',
 c:[
  ['ATP7A mutation blocks copper absorption', 'Menkes disease is congenital in boys.'],
  ['Copper is lost through the kidneys because of ATP7B mutation', 'ATP7B defects (Wilson disease) cause copper overload.'],
  ['Iron overload displaces copper from ceruloplasmin', 'Not the mechanism.'],
  ['Zinc blocks intrinsic factor', 'Not the mechanism.'],
  ['Zinc induces intestinal metallothionein, which traps copper in enterocytes, on top of reduced absorption after bypass', 'Correct. Copper deficiency (after bariatric surgery or with excess zinc) causes a myelopathy resembling B12 deficiency (dorsal columns), anemia and neutropenia. Copper is a cofactor for cytochrome c oxidase, superoxide dismutase, lysyl oxidase (collagen cross-linking), dopamine β-hydroxylase and ceruloplasmin (ferroxidase). Zinc upregulates metallothionein, which binds copper and is lost when cells slough.'],
  ['Folate deficiency causes low ceruloplasmin', 'Not related.']
 ], a:4,
 k:'Copper deficiency (bariatric surgery, excess zinc via metallothionein): myelopathy like B12, anemia, neutropenia; cofactor for lysyl oxidase, cytochrome c oxidase.'
},
{
 id:'bc81', s:'Biochem & genetics', d:'Genetics',
 q:'A healthy 35-year-old woman of Ashkenazi Jewish descent is referred for genetic counseling because of her family history. Her mother was diagnosed with high-grade serous ovarian cancer at age 52 and died of it at 55; a maternal aunt had triple-negative breast cancer at 41; a maternal great-aunt had bilateral breast cancer, the first at 44; and a maternal uncle had prostate cancer at 58. No affected relative was ever tested. She herself has no breast symptoms, has had normal screening mammography and examination, has had two full-term pregnancies with breastfeeding, and uses no hormonal therapy; her own breast and pelvic examinations today are normal. After pretest counseling covering the implications for screening, risk-reducing surgery, cascade testing of relatives and the legal protections and gaps around genetic information, she consents to multigene panel testing, which identifies a pathogenic frameshift variant in BRCA1 producing a premature stop codon, with no variants of uncertain significance in the other genes on the panel. Her cells are therefore heterozygous: one allele is non-functional in every cell of her body and the other is intact. She asks what the normal gene actually does in a breast or ovarian cell, why she is not born with cancer if every cell already carries the variant, why her risk is concentrated in two organs when the gene is expressed throughout the body, and why a particular class of drug is effective against tumors that arise in people with this variant.',
 labs:[['Variant','BRCA1 pathogenic frameshift'],['Zygosity','Heterozygous (germline)'],['Variants of uncertain significance','None'],['Mother','Ovarian cancer at 52'],['Maternal aunt','Triple-negative breast cancer at 41'],['Maternal great-aunt','Bilateral breast cancer from 44'],['Maternal uncle','Prostate cancer at 58'],['Patient breast examination','Normal'],['Screening mammography','Normal'],['Ancestry','Ashkenazi Jewish']],
 ask:'Which statement about BRCA1 is most accurate?',
 c:[
  ['It repairs pyrimidine dimers', 'That is nucleotide excision repair.'],
  ['It repairs base mismatches', 'That is mismatch repair (Lynch).'],
  ['Inheritance is autosomal recessive', 'Cancer risk is inherited in a dominant pattern.'],
  ['It is a tumor suppressor that repairs double-strand DNA breaks by homologous recombination; a second hit in breast or ovarian cells allows cancer', 'Correct. BRCA1 (chr 17) and BRCA2 (chr 13) are tumor suppressors needed for homologous recombination repair. Carriers inherit one defective allele (autosomal dominant inheritance of risk); cancer needs loss of the second (two-hit). Risks: breast (~60–70% lifetime for BRCA1), ovarian (~40%), and for BRCA2 also male breast, prostate and pancreatic cancer. PARP inhibitors exploit the repair defect (synthetic lethality). Options: enhanced screening (MRI), risk-reducing salpingo-oophorectomy and mastectomy.'],
  ['It encodes a cell cycle cyclin', 'Not correct.'],
  ['It is an oncogene activated by amplification', 'BRCA genes are tumor suppressors.']
 ], a:3,
 k:'BRCA1/2: tumor suppressors, homologous recombination repair; AD risk, two-hit; breast/ovarian (BRCA2: male breast, prostate, pancreas); PARP inhibitors.'
},
{
 id:'bc82', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 40-year-old woman has received total parenteral nutrition at home for 6 years following resection of almost all of her small bowel for mesenteric ischemia. Her compounded formulation has provided calories, amino acids, lipid, electrolytes, zinc, copper and chromium, but the trace element additive used by her compounding pharmacy was reformulated 2 years ago and, it emerges, has since omitted one element. She presents with 4 months of fatigue, proximal muscle pain and weakness that makes rising from a chair difficult, and 3 weeks of exertional dyspnea and orthopnea with ankle swelling. Examination shows a displaced apex beat, a third heart sound, bibasilar crackles, elevated jugular venous pressure, symmetric proximal weakness of 4−/5 with tenderness of the thigh muscles, and complete whitening of the nail beds of all fingers and toes with transverse ridging. Echocardiography shows a dilated left ventricle with an end-diastolic dimension of 62 mm and an ejection fraction of 30%, global hypokinesis without regional variation, and no valvular lesion; coronary angiography shows entirely normal epicardial arteries and cardiac MRI shows no late gadolinium enhancement to suggest infarction or myocarditis. Creatine kinase is 1,120 U/L with an elevated aldolase; thyroid studies show a thyroid-stimulating hormone of 6.8 mU/L with a normal free T4 but a low total T3 and a raised reverse T3. Viral serologies, an autoimmune myositis panel, carnitine, thiamine, zinc, copper, iron studies and vitamin D are all normal.',
 labs:[['Ejection fraction','30%'],['Left ventricular end-diastolic dimension','62 mm'],['Coronary angiography','Normal'],['Cardiac MRI','No late enhancement'],['Creatine kinase','1,120 U/L'],['Thyroid-stimulating hormone','6.8 mU/L'],['Free T4','Normal'],['Total T3','Low'],['Reverse T3','Elevated'],['Nails','Diffuse leukonychia']],
 ask:'Which trace element deficiency best explains these findings, and which enzyme depends on it?',
 c:[
  ['Iodine; thyroid peroxidase', 'This would not cause cardiomyopathy.'],
  ['Copper; lysyl oxidase', 'Copper deficiency causes myelopathy and anemia.'],
  ['Manganese; arginase', 'Not typical.'],
  ['Chromium; insulin signaling', 'Chromium deficiency causes glucose intolerance.'],
  ['Zinc; carbonic anhydrase', 'Zinc deficiency causes dermatitis, alopecia and poor wound healing.'],
  ['Selenium; glutathione peroxidase', 'Correct. Selenium is part of selenocysteine in glutathione peroxidase (antioxidant) and deiodinases (T4 → T3 conversion). Deficiency, seen with long-term parenteral nutrition, malabsorption or selenium-poor soil (Keshan disease), causes cardiomyopathy, myopathy and white nails. Excess selenium causes hair and nail loss and a garlic breath odor.']
 ], a:5,
 k:'Selenium: glutathione peroxidase, deiodinases; deficiency (TPN, Keshan) → cardiomyopathy, myopathy, white nails.'
},
{
 id:'bc83', s:'Biochem & genetics', d:'Pharmacology',
 q:'A 5-year-old girl, weight 19 kg, undergoes adenotonsillectomy for obstructive sleep apnea documented by polysomnography with an apnea-hypopnea index of 14 and nadir oxygen saturation of 82%. She is discharged the same day with weight-based codeine phosphate every 6 hours as needed for pain, as well as scheduled acetaminophen; she receives no other sedating medication and no benzodiazepine. On the second postoperative evening, after four doses of codeine, her parents find her difficult to rouse in bed. On arrival of paramedics she has a respiratory rate of 6/min with shallow breathing, oxygen saturation of 78% on room air, pinpoint pupils of 1 mm bilaterally, and responds only to painful stimulus; she is afebrile with a normal capillary glucose and no neck stiffness. She improves immediately after intranasal and then intravenous naloxone, with return of a normal respiratory rate and alertness within 3 minutes, and requires a naloxone infusion for 8 hours. A CT of the head is normal and there is no bleeding at the surgical site. A blood sample drawn before naloxone shows a morphine concentration far above that expected for the dose administered, with a high morphine-to-codeine ratio. Pharmacogenomic testing performed later shows three functional copies of a hepatic cytochrome P450 gene as a result of gene duplication. Her mother, who has the same duplication genotype, became profoundly sedated after codeine prescribed following a cesarean delivery.',
 labs:[['Respiratory rate at presentation','6/min'],['Oxygen saturation','78% on room air'],['Pupils','1 mm bilaterally'],['Response to naloxone','Immediate'],['Serum morphine','Far above expected for dose'],['Morphine-to-codeine ratio','High'],['Genotype','Three functional gene copies'],['Family history','Mother similarly affected'],['CT of the head','Normal'],['Surgical site bleeding','None']],
 ask:'Which mechanism explains her reaction?',
 c:[
  ['Low TPMT activity', 'TPMT affects thiopurines.'],
  ['Deficient plasma cholinesterase prolongs codeine', 'Pseudocholinesterase affects succinylcholine.'],
  ['Ultrarapid CYP2D6 activity converts codeine to morphine faster than usual', 'Correct. Codeine is a prodrug converted to morphine by CYP2D6. Gene duplications cause ultrarapid metabolism with morphine toxicity (respiratory depression, death in children and breastfed infants), while poor metabolizers get little pain relief. Codeine and tramadol are contraindicated in children under 12 and after tonsillectomy in those under 18. Pharmacogenomic variants also affect tamoxifen (CYP2D6), clopidogrel (CYP2C19), warfarin (CYP2C9, VKORC1) and thiopurines (TPMT).'],
  ['Poor CYP2D6 activity causes codeine accumulation', 'Codeine itself is weak; toxicity comes from excess morphine.'],
  ['Slow N-acetylation raises codeine levels', 'Acetylation affects isoniazid, hydralazine and procainamide.'],
  ['G6PD deficiency causing hemolysis', 'Not related to opioid toxicity.']
 ], a:2,
 k:'CYP2D6 ultrarapid metabolizers → codeine → excess morphine → respiratory depression; avoid codeine/tramadol in children.'
},
{
 id:'bc84', s:'Biochem & genetics', d:'Biochemistry',
 q:'An exercise physiology laboratory studies fuel handling in two groups of athletes. In the first protocol, a trained sprinter runs 400 metres at maximal effort in 48 seconds; arterial blood lactate rises from 1.0 to 14 mmol/L by 3 minutes after the run and falls progressively over 60 minutes of seated recovery, while arterial glucose remains between 86 and 94 mg/dL throughout and never falls. During recovery, uniformly carbon-13-labelled lactate is infused intravenously; label appears in circulating glucose within 4 minutes, and mass isotopomer analysis shows the pattern expected of a three-carbon precursor entering gluconeogenesis, with hepatic venous sampling showing net lactate uptake and net glucose output by the liver. In the second protocol, marathon runners are sampled during a 3-hour run: arterial alanine rises by 60% over the first 90 minutes while muscle glutamine and branched-chain amino acids fall, and infused carbon-13 alanine likewise appears rapidly as circulating glucose. In the same runners, urinary urea nitrogen excretion rises during and after the run, and hepatic venous ammonia is low while hepatic urea output rises. Liver biopsies taken from consenting volunteers during recovery show high phosphoenolpyruvate carboxykinase and fructose 1,6-bisphosphatase activity and depleted glycogen. Erythrocytes, which lack mitochondria, release lactate throughout both protocols regardless of oxygen availability.',
 labs:[['Peak arterial lactate (sprint)','14 mmol/L'],['Arterial glucose during sprint protocol','86–94 mg/dL'],['Labelled lactate to glucose','Within 4 minutes'],['Hepatic lactate balance','Net uptake'],['Hepatic glucose balance','Net output'],['Arterial alanine (endurance)','+60%'],['Muscle branched-chain amino acids','Fall'],['Urinary urea nitrogen','Rises'],['Hepatic urea output','Rises'],['Erythrocyte lactate release','Continuous']],
 ask:'Which statement best explains how lactate and alanine are handled?',
 c:[
  ['Lactate is excreted mainly in urine', 'Most is metabolized by liver, heart and muscle.'],
  ['Muscle lactate (Cori cycle) and alanine (glucose-alanine cycle) travel to the liver, which converts them to glucose; the alanine cycle also carries amino nitrogen to the liver for urea synthesis', 'Correct. Cori cycle: glycolysis in muscle and RBCs → lactate → liver (lactate → pyruvate → gluconeogenesis) → glucose back to muscle; it costs the liver ATP (net 4 ATP). Glucose-alanine cycle: muscle transaminates pyruvate with amino groups from protein breakdown → alanine → liver (ALT) → pyruvate for gluconeogenesis and NH₄⁺ for the urea cycle. Muscle cannot release glucose from its own glycogen (no glucose-6-phosphatase).'],
  ['Red blood cells oxidize lactate in mitochondria', 'RBCs lack mitochondria and produce lactate.'],
  ['Alanine is converted to glucose in muscle', 'This happens in the liver.'],
  ['The Cori cycle generates net ATP for the liver', 'It consumes hepatic ATP.'],
  ['Muscle converts lactate directly into glucose for release into the blood', 'Muscle lacks glucose-6-phosphatase.']
 ], a:1,
 k:'Cori cycle: muscle/RBC lactate → liver gluconeogenesis (costs ATP); glucose-alanine cycle: muscle alanine → liver glucose + nitrogen for urea.'
},
{
 id:'bc85', s:'Biochem & genetics', d:'Genetics',
 q:'A newborn boy is evaluated in the nursery for hypotonia, a single transverse palmar crease, upslanting palpebral fissures with epicanthal folds, a flat nasal bridge, a protruding tongue, brachycephaly, a wide sandal gap between the first and second toes, and a harsh systolic murmur; echocardiography shows a complete atrioventricular septal defect. His mother is 41 years old and his father 43, and this is her fourth pregnancy; she declined prenatal screening. Karyotype on peripheral blood shows 47,XY,+21 in all 50 cells examined, with no mosaicism, and no translocation: the extra chromosome 21 is free-standing, excluding a Robertsonian rearrangement, and both parents have normal karyotypes. To determine the parental origin and the meiotic stage of the error, short tandem repeat polymorphism analysis is performed on DNA from the infant and both parents using a panel of 14 markers spanning chromosome 21. The infant has three distinct alleles at several markers, with two of them of maternal origin and one of paternal origin, establishing that the supernumerary chromosome came from the mother. At the four pericentromeric markers closest to the centromere, where recombination is least likely to have occurred, the two maternal alleles in the infant are different from each other, so the infant has inherited both of his mother\'s distinct chromosome 21 homologs rather than two copies of the same one.',
 labs:[['Karyotype','47,XY,+21'],['Mosaicism','None in 50 cells'],['Translocation','Absent'],['Parental karyotypes','Normal'],['Parental origin of extra chromosome','Maternal'],['Pericentromeric markers','Two different maternal alleles'],['Maternal age','41 years'],['Cardiac lesion','Complete atrioventricular septal defect'],['Prenatal screening','Declined'],['Markers analyzed','14 across chromosome 21']],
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
  ['The inhibition is overcome by high substrate', 'Noncompetitive inhibition is not overcome.'],
  ['Vmax increases', 'Inhibitors do not increase Vmax.'],
  ['Km increases and Vmax stays the same', 'That is competitive inhibition.'],
  ['Vmax decreases and Km stays the same; the lines cross on the x-axis', 'Correct. Noncompetitive inhibitors bind an allosteric site and reduce the amount of active enzyme, lowering Vmax (higher y-intercept, 1/Vmax) without changing Km (same x-intercept, −1/Km). Raising substrate does not overcome them. Competitive inhibitors raise Km with no change in Vmax (lines cross on the y-axis). Uncompetitive inhibitors bind only ES and lower both (parallel lines).'],
  ['Both Km and Vmax decrease (parallel lines)', 'That is uncompetitive inhibition.'],
  ['Km decreases and Vmax stays the same', 'Not a standard pattern.']
 ], a:3,
 k:'Noncompetitive inhibition: ↓ Vmax, Km unchanged, lines cross on x-axis; competitive: ↑ Km, same Vmax, cross on y-axis.'
},
{
 id:'bs79', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A 580-bed teaching hospital identifies that its catheter-associated urinary tract infection rate on general medical floors is 3.4 per 1,000 catheter-days, above the national benchmark. A multidisciplinary improvement team sets an explicit aim of reducing the rate by half within 9 months. They hypothesize that catheters remain in place after the indication has lapsed and design a nurse-driven daily checklist in which the bedside nurse reviews the indication each morning and removes the catheter without a physician order if no approved indication is met. They first test the checklist on a single 24-bed unit for 2 weeks, collecting catheter-days, infection rate, the proportion of catheter-days with a documented indication as a process measure, and the rate of re-catheterization within 48 hours as a balancing measure. Over the 2 weeks they find that daytime adherence is 88% but night-shift adherence is 31%, because the paper checklist is kept in a folder at the day charge nurse\'s desk. They revise the checklist into an electronic task that appears on every shift handover list, retest it on the same unit for a further 2 weeks and find adherence of 84% on nights, then run a third short test adding a weekly feedback chart before spreading the change to the remaining six medical units and finally to the whole hospital with monthly run-chart monitoring.',
 labs:[['Baseline infection rate','3.4 per 1,000 catheter-days'],['Aim','50% reduction in 9 months'],['First test duration','2 weeks, one unit'],['Daytime adherence, cycle 1','88%'],['Night adherence, cycle 1','31%'],['Night adherence, cycle 2','84%'],['Process measure','Documented indication per catheter-day'],['Balancing measure','Re-catheterization within 48 hours'],['Number of sequential tests','Three'],['Monitoring after spread','Monthly run charts']],
 ask:'Which quality improvement method does this best describe?',
 c:[
  ['Root cause analysis', 'RCA investigates why an adverse event happened.'],
  ['Randomized controlled trial', 'There is no randomization.'],
  ['Plan-Do-Study-Act (PDSA) cycles', 'Correct. PDSA cycles test small changes rapidly: Plan the change and predicted result, Do it on a small scale, Study the data, Act by adopting, adapting or abandoning it, then repeat. QI uses process measures (checklist adherence), outcome measures (infection rate) and balancing measures (unintended effects, e.g., urinary retention).'],
  ['Case-control study', 'Not an observational comparison.'],
  ['Failure mode and effects analysis', 'FMEA looks ahead to identify risks before a process is used.'],
  ['Six Sigma alone', 'Six Sigma reduces variation using DMAIC, not rapid small cycles.']
 ], a:2,
 k:'PDSA: Plan, Do, Study, Act; small rapid tests of change; measure process, outcome and balancing measures.'
},
{
 id:'bs80', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A 70-year-old woman admitted with hyperglycemia receives 100 units of regular insulin intravenously instead of the intended 10 units. The sequence is reconstructed: an attending physician gave a verbal order of "ten units" during a busy round; the resident entering the order into the electronic record typed 10 and then, intending to specify the route, pressed a key that appended a zero in a free-text dose field that accepted any number without a hard maximum; the order displayed as 100 units with no high-dose warning because the dose-range check for insulin had been disabled 2 years earlier after complaints about alert volume; the pharmacist on duty was covering two sites and verified the order without contacting the ordering team; the bedside nurse drew up the dose from a 100-unit-per-millilitre vial stored in the floor stock and administered it without the two-nurse independent double check that unit policy requires for insulin, because the only other nurse on the unit was in an isolation room. The patient developed a generalized seizure 40 minutes later with a capillary glucose of 22 mg/dL, received intravenous dextrose and an infusion, and recovered without neurologic deficit after 18 hours. The hospital convenes a multidisciplinary team including pharmacy, nursing, hospital medicine, informatics and a patient representative, reviews the event retrospectively with a cause-and-effect diagram and sequential questioning, and no disciplinary action is taken against any individual.',
 labs:[['Intended dose','10 units'],['Dose given','100 units'],['Order entry','Free-text, no hard maximum'],['Dose-range alert','Previously disabled'],['Pharmacist verification','Without contacting team'],['Two-nurse double check','Not performed'],['Capillary glucose at seizure','22 mg/dL'],['Outcome','Full recovery in 18 hours'],['Review method','Retrospective, multidisciplinary'],['Disciplinary action','None']],
 ask:'What is the main goal of this review?',
 c:[
  ['Calculate statistical power for a trial', 'Not related.'],
  ['Identify system and process factors that allowed the error, rather than blaming individuals, and design changes to prevent recurrence', 'Correct. Root cause analysis is a retrospective, systems-focused review of a sentinel or serious event (interviews, timeline, cause-and-effect "fishbone" diagram, "5 whys"). Findings lead to stronger fixes such as forcing functions, independent double checks for high-alert drugs (insulin, anticoagulants) and standardizing verbal orders with read-back.'],
  ['Hide the event from the patient', 'Errors must be disclosed.'],
  ['Prospectively predict failure points in a new process', 'That is FMEA.'],
  ['Report the event to the police', 'Not appropriate.'],
  ['Find and punish the nurse who gave the drug', 'A blame-free systems approach is used.']
 ], a:1,
 k:'Root cause analysis: retrospective, systems focus, fishbone/5 whys; leads to forcing functions, double checks, read-back.'
},
{
 id:'bs81', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A 72-year-old woman with a documented history of anaphylaxis to penicillin is admitted overnight through the emergency department with aspiration pneumonia and reduced consciousness after a seizure. She receives intravenous ampicillin-sulbactam and within 20 minutes develops urticaria, hypotension and bronchospasm requiring epinephrine and intensive care admission; she survives. A root cause analysis is convened and reconstructs the sequence. The allergy had been recorded in handwriting on a paper form during an outpatient visit 3 years earlier and scanned into the chart as an image, but was never entered into the structured allergy field of the electronic health record, so no machine-readable allergy existed. The computerized order entry system nonetheless raised a low-severity alert derived from a free-text note; the covering pharmacist overrode it with a single click, a response the analysis found was given to 96% of the 340 alerts that fire on an average shift, most of which are irrelevant. The admitting nurse completed the admission form but left the allergy question blank, having been told the patient was obtunded, and did not telephone the family, who were in the waiting room and knew the history. The patient herself was sedated and postictal and could not be asked. No single person made a decision they knew to be wrong, and the analysis concludes that several independent protective layers each had a gap and that on this occasion the gaps aligned.',
 labs:[['Documented allergy','Penicillin anaphylaxis'],['Allergy in structured field','Absent'],['Allergy in scanned paper note','Present'],['Alerts per pharmacist shift','340'],['Proportion of alerts overridden','96%'],['Nursing allergy question','Left blank'],['Family contacted','No'],['Patient able to report','No (postictal)'],['Individual deliberate violation','None'],['Outcome','Anaphylaxis, survived']],
 ask:'Which concept best describes how this error occurred?',
 c:[
  ['Hawthorne effect', 'This is behavior change when observed.'],
  ['Anchoring bias', 'Anchoring is fixation on an initial diagnosis.'],
  ['Hindsight bias', 'Hindsight bias is judging decisions after the fact.'],
  ['Normalization of deviance only', 'This contributes but does not describe the multilayer failure.'],
  ['The Swiss cheese model, in which holes in several defensive layers line up to allow harm', 'Correct. Reason\'s Swiss cheese model shows that adverse events usually result when latent conditions (system weaknesses such as alert fatigue, poor documentation) and active failures (frontline errors) align across multiple layers of defense. Fixes target the layers, such as reducing low-value alerts and verifying allergies at each step.'],
  ['A near miss', 'The patient received the drug, so it was not a near miss.']
 ], a:4,
 k:'Swiss cheese model: latent conditions + active failures align across defenses; fixes target system layers (alert fatigue, documentation).'
},
{
 id:'bs82', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Before introducing a new model of smart infusion pump for chemotherapy across a 220-bed cancer center, a patient safety team convenes representatives from oncology, pharmacy, nursing, biomedical engineering, informatics and a patient advisor. Working prospectively, before a single patient is connected to the device, they construct a detailed process map of every step from the moment a regimen is selected to the moment the infusion ends: regimen selection and dose calculation by body surface area, order entry and verification, pharmacy compounding and labeling, delivery to the unit, bar-code verification at the bedside, pump programming including selection of the drug from the on-board library, line connection, rate change at the end of the loading phase, and documentation. For each of the 38 discrete steps they enumerate every way in which that step could go wrong, from a transposed decimal in the dose to selection of the wrong entry in the drug library to a soft limit that can be overridden without a reason. For each identified failure mode they assign numerical scores for how often it would be expected to occur, how severe the consequence to the patient would be if it did, and how likely the failure would be to be caught before reaching the patient, and multiply the three scores to produce a ranking. The two highest-ranked failure modes are redesigned with a hard dose limit and a required second-nurse verification, and the process is then rescored before go-live.',
 labs:[['Timing of analysis','Before first patient use'],['Process steps mapped','38'],['Team composition','Multidisciplinary, with patient advisor'],['Scores assigned','Severity, occurrence, detectability'],['Risk ranking','Product of the three scores'],['Highest-ranked failures','Dose entry and library selection'],['Mitigations','Hard dose limit, second verification'],['Rescoring after redesign','Performed'],['Patients harmed','None'],['Direction of analysis','Prospective']],
 ask:'Which quality improvement method is this team using?',
 c:[
  ['Failure mode and effects analysis (FMEA), a prospective method to identify and fix potential failures before harm occurs', 'Correct. FMEA is proactive: it maps a process, lists failure modes, scores severity, occurrence and detectability (risk priority number) and prioritizes fixes before an error happens. Root cause analysis is retrospective (after an adverse event) to find system causes. PDSA cycles test small changes; Pareto charts rank causes by frequency; run charts track change over time.'],
  ['Pareto analysis', 'Ranks existing causes by frequency.'],
  ['Root cause analysis', 'Retrospective, after an event.'],
  ['Run chart analysis', 'Tracks performance over time.'],
  ['Case-control study', 'An observational research design.'],
  ['Plan-Do-Study-Act cycle', 'Iterative testing of small changes, not failure scoring.']
 ], a:0,
 k:'FMEA: prospective, list failure modes, score severity/occurrence/detectability, fix before harm; RCA is retrospective; PDSA tests changes.'
},
{
 id:'bs83', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A hospital plots the weekly rate of central-line bloodstream infections. A center line shows the mean, with upper and lower limits set at 3 standard deviations. After a new insertion bundle starts in week 20, eight consecutive weekly points fall below the center line, though none are outside the limits.',
 ex:[{t:'line',title:'Central-line infections per 1,000 line-days',x:{label:'Week',min:0,max:30,step:5},y:{label:'Rate',min:0,max:4},series:[{name:'Weekly rate',dots:true,pts:[[1,2.1],[3,1.6],[5,2.4],[7,1.9],[9,2.2],[11,1.7],[13,2.5],[15,2],[17,1.8],[19,2.3],[21,1.4],[22,1.2],[23,1.5],[24,1.1],[25,1.3],[26,1],[27,1.2],[28,0.9]]},{name:'Center line',dash:true,pts:[[0,2],[30,2]]},{name:'Upper limit',dash:true,pts:[[0,3.4],[30,3.4]]},{name:'Lower limit',dash:true,pts:[[0,0.6],[30,0.6]]}]}],
 ask:'How should this pattern be interpreted?',
 c:[
  ['It is common-cause variation because no points are outside the limits', 'A run of 8 points on one side signals a shift.'],
  ['Control limits are the target values', 'Limits reflect process variation, not targets.'],
  ['The data must be analyzed with a t-test instead', 'Control charts are suited for time-series QI data.'],
  ['The process is out of control because points are near the lower limit', 'Points are within limits; the run is the signal.'],
  ['The chart proves causation', 'It suggests change; other factors should be considered.'],
  ['It indicates special-cause variation, suggesting a real improvement after the bundle', 'Correct. Statistical process control charts separate common-cause (random) variation from special-cause variation. Rules for special cause include a point outside control limits or a run of about 8 consecutive points on one side of the center line (a shift). Run charts plot data over time with a median line and use similar run rules.']
 ], a:5,
 k:'Control chart: special-cause variation = point beyond limits or run of ~8 on one side; common-cause = random within limits.'
},
{
 id:'bs84', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A public health student compares population pyramids from two countries. Country X has a wide base that narrows steadily toward the top. Country Y has a narrow base, a bulge in middle age groups, and relatively wide upper bars.',
 ex:[{t:'bar',title:'Percent of population by age group',cats:['0–14','15–29','30–44','45–59','60–74','75+'],series:[{name:'Country X',vals:[40,27,17,10,5,1]},{name:'Country Y',vals:[14,16,20,22,18,10]}],y:{label:'% of population',min:0,max:45}}],
 ask:'Which conclusion is best supported?',
 c:[
  ['Country Y will grow fastest', 'Low fertility suggests slow growth or decline.'],
  ['Country Y has the higher birth rate', 'Its narrow base indicates low births.'],
  ['Country X has a longer life expectancy', 'Few older people suggest lower life expectancy.'],
  ['Both have stable populations with equal age structure', 'They differ.'],
  ['Country X has an aging population', 'Its population is young.'],
  ['Country X has high birth and death rates, while Country Y has low fertility and an aging population with more chronic disease burden', 'Correct. An expansive pyramid (wide base) reflects high fertility and mortality, typical of low-income countries with many children and a high dependency ratio of young people. A constrictive pyramid (narrow base, older population) reflects low fertility and long life expectancy, with growing needs for chronic disease and elder care.']
 ], a:5,
 k:'Population pyramids: expansive (wide base) = high fertility/mortality; constrictive (narrow base) = low fertility, aging, chronic disease.'
},
{
 id:'bs85', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A national health ministry with a fixed supplementary budget must choose between two programs that cost the same amount to deliver over 5 years. Program A distributes oral rehydration salts, zinc and point-of-use water chlorination in districts with high childhood diarrheal mortality, and modeling predicts it will prevent approximately 4,000 deaths in children under 5 years of age, each of whom would otherwise have died at a mean age of 2 years against a reference life expectancy at that age of 86 years. Program B provides a combination of physiotherapy, joint injection and access to total joint replacement for adults with advanced knee and hip osteoarthritis, and modeling predicts that it will not prevent any deaths but will move approximately 60,000 adults, for a mean of 9 years each, from a health state with a published disability weight of 0.22 to one with a weight of 0.05. The ministry\'s analysts are asked to express the health benefit of each program in a single common unit that adds the years of life lost from premature death to the years lived with disability, weighted by severity, so that a program preventing death and a program reducing morbidity can be ranked against each other on the same scale, and they are asked to discount future health at 3% and to use age weighting of zero.',
 labs:[['Program A: deaths prevented','About 4,000'],['Program A: mean age at death averted','2 years'],['Reference life expectancy at age 2','86 years'],['Program B: deaths prevented','0'],['Program B: people affected','About 60,000'],['Program B: years per person','9'],['Disability weight before','0.22'],['Disability weight after','0.05'],['Discount rate','3% per year'],['Age weighting','None']],
 ask:'Which measure combines these two components into one number of healthy life lost?',
 c:[
  ['Case fatality rate', 'Measures disease severity.'],
  ['Disability-adjusted life years (DALYs)', 'Correct. DALYs = years of life lost (premature death) + years lived with disability (weighted by severity); one DALY is one lost year of healthy life, used for global burden of disease. QALYs measure years of life gained adjusted for quality (1 = perfect health) and are used in cost-effectiveness analysis ($ per QALY). Life expectancy is the average expected years of life.'],
  ['Number needed to treat', 'Not a burden measure.'],
  ['Incidence rate', 'Does not combine death and disability.'],
  ['Quality-adjusted life years gained', 'QALYs measure benefit gained, weighted by quality.'],
  ['Crude mortality rate', 'This does not include disability.']
 ], a:1,
 k:'DALY = YLL + YLD (burden lost); QALY = years × quality weight (benefit gained; cost per QALY).'
},
{
 id:'cv132', s:'Cardiovascular', d:'Pathology',
 q:'A 29-year-old man is brought to the emergency department because of sudden severe chest pain that began 30 minutes ago while he was lifting weights. He describes it as a tearing sensation that started behind the sternum and migrated between his shoulder blades, maximal at onset, accompanied by sweating and a feeling of impending doom. He is 198 cm tall with an arm span exceeding his height, long slender fingers and toes, a positive thumb and wrist sign, pectus excavatum, scoliosis, high-arched palate with dental crowding, and flat feet. He had bilateral superotemporal lens dislocation diagnosed at age 12 and wears thick corrective lenses. His father died suddenly at 41 of an unspecified cardiac event and was also unusually tall. Temperature is 36.8 C, pulse is 112/min, respirations are 24/min, and blood pressure is 168/90 mm Hg in the right arm and 128/74 mm Hg in the left. There is a high-pitched early diastolic decrescendo murmur at the left sternal border with a wide pulse pressure and bounding carotid pulses; the right radial pulse is stronger than the left, and both femoral pulses are palpable. There is no jugular venous distension, pulsus paradoxus or muffling of heart sounds. ECG shows sinus tachycardia with left ventricular hypertrophy and no ST elevation. CT angiography of the chest shows an intimal dissection flap arising 2 cm above the aortic valve in a dilated aortic root measuring 56 mm, extending into the arch and proximally toward the right coronary ostium, with a small pericardial effusion. He is taken emergently for root replacement but dies intraoperatively from rupture, and the resected aortic wall is submitted for histologic study.',
 labs:[['Aortic root diameter','56 mm (<40)'],['Dissection origin','2 cm above aortic valve'],['Interarm systolic difference','40 mm Hg'],['Aortic regurgitation','Moderate, new'],['Pericardial effusion','Small'],['Troponin I','0.08 ng/mL (<0.04)'],['D-dimer','6,200 ng/mL (<500)'],['Hemoglobin','13.6 g/dL (13.5-17.5)'],['Homocysteine','8 micromol/L (5-15)'],['Lens dislocation','Bilateral, superotemporal']],
 ask:'Which histologic finding is expected in the aortic media?',
 c:[
  ['Hyaline arteriolosclerosis', 'Seen in small arterioles with hypertension or diabetes.'],
  ['Fibrinoid necrosis', 'Seen in malignant hypertension and vasculitis.'],
  ['Granulomatous inflammation with giant cells', 'That is giant cell or Takayasu arteritis.'],
  ['Endarteritis obliterans of the vasa vasorum', 'That is syphilitic aortitis.'],
  ['Fragmented elastic fibers with pools of mucoid ground substance (cystic medial degeneration)', 'Correct. In Marfan syndrome (FBN1, fibrillin-1), defective microfibrils weaken elastic fibers and increase TGF-β signaling, causing cystic medial degeneration: elastic fragmentation, smooth muscle loss and mucoid pools. This leads to aortic root dilation and type A dissection. β-blockers or ARBs (losartan) slow dilation; elective root repair is done when diameter reaches set thresholds.'],
  ['Atherosclerotic plaque with calcification', 'Atherosclerosis causes abdominal aneurysms in older adults.']
 ], a:4,
 k:'Marfan: FBN1, ↑ TGF-β, cystic medial degeneration → aortic root dilation and dissection; β-blocker/losartan.'
},
{
 id:'cv133', s:'Cardiovascular', d:'Physiology',
 q:'A physiology class reviews the fetal circulation using measurements obtained from a late-gestation fetal lamb preparation with indwelling catheters and flow probes, and then applies the findings to a human newborn. In the lamb, oxygen saturations are recorded at ten sites: the umbilical vein carries the most oxygenated blood in the fetus at about 80% saturation, the ductus venosus 78%, the inferior vena cava below the hepatic veins 70%, the right atrium 67%, the left atrium 65%, the left ventricle and ascending aorta 62%, the superior vena cava 40%, the right ventricle 52%, the main pulmonary artery 52% and the descending aorta 58%. Flow probes show that roughly half the umbilical venous return bypasses the hepatic sinusoids through a wide low-resistance channel to reach the inferior vena cava directly, that the crista dividens at the lower margin of the septum secundum preferentially streams this well-oxygenated inferior caval blood across an interatrial communication into the left atrium, and that superior caval blood is instead directed across the tricuspid valve. Only 8% of combined ventricular output enters the pulmonary vascular bed because pulmonary vascular resistance is high; the remainder of right ventricular output crosses a muscular channel between the pulmonary trunk and the descending aorta. The instructor then describes a term newborn who becomes progressively cyanotic at 2 days of age as this muscular channel begins to constrict, and whose saturations improve when a prostaglandin infusion is started to keep it patent, and asks the class to trace the route that delivers the best-oxygenated blood to the coronary arteries and brain.',
 labs:[['Umbilical vein saturation','80%'],['Ductus venosus saturation','78%'],['Inferior vena cava saturation','70%'],['Left atrial saturation','65%'],['Ascending aorta saturation','62%'],['Superior vena cava saturation','40%'],['Main pulmonary artery saturation','52%'],['Descending aorta saturation','58%'],['Pulmonary blood flow','8% of combined ventricular output'],['Umbilical venous flow bypassing liver','About 50%']],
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
 q:'A 52-year-old man comes to the clinic because of 8 months of palpitations, progressive exertional dyspnea and bilateral leg swelling. He emigrated 22 years ago from a rural region of Bolivia, where he grew up in an adobe house with mud-and-thatch walls in which he recalls insects emerging from wall crevices at night and biting his face while he slept. He has had two episodes of near-syncope while climbing stairs. For the past 2 years he has also had difficulty swallowing solid food, regurgitation of undigested food several hours after meals, and constipation requiring laxatives, with a 7-kg weight loss. He does not drink alcohol, has never used injection drugs, and has no family history of cardiomyopathy or sudden death. Temperature is 36.8 C, pulse is 84/min with frequent irregular beats, respirations are 18/min, and blood pressure is 106/68 mm Hg. Jugular venous pressure is 11 cm of water, the apical impulse is diffuse and displaced laterally, there is an S3 gallop and a grade 2/6 apical holosystolic murmur, and there are bibasilar crackles with 2+ pitting edema. ECG shows sinus rhythm with complete right bundle branch block, left anterior fascicular block and frequent multiform premature ventricular complexes with couplets. Echocardiography shows a dilated left ventricle with an ejection fraction of 34%, inferolateral and apical akinesis, and a discrete apical aneurysm with a narrow neck and no thrombus. Coronary angiography shows no obstructive disease. Barium swallow shows a dilated esophagus with a smoothly tapered bird-beak narrowing at the gastroesophageal junction and retained food debris. Serologic testing by two independent assays is positive.',
 labs:[['Left ventricular ejection fraction','34% (>=55)'],['Apical aneurysm','Present, no thrombus'],['ECG','RBBB + left anterior fascicular block, frequent PVCs'],['Coronary angiography','No obstructive disease'],['Serology (two assays)','Positive'],['B-type natriuretic peptide','680 pg/mL (<100)'],['Troponin I','0.04 ng/mL (<0.04)'],['Barium swallow','Dilated esophagus, bird-beak narrowing'],['Hemoglobin','13.2 g/dL (13.5-17.5)'],['Creatinine','1.2 mg/dL (0.6-1.2)']],
 ask:'How was this infection most likely acquired?',
 c:[
  ['Bite of a tsetse fly', 'That transmits African sleeping sickness (T. brucei).'],
  ['Bite of an Anopheles mosquito', 'That transmits malaria.'],
  ['Feces of a reduviid ("kissing") bug rubbed into a bite wound or mucosa', 'Correct. Chagas disease is caused by Trypanosoma cruzi, transmitted by triatomine bugs that live in cracks of poor-quality housing; transfusion and congenital routes also occur. Acute disease may show a unilateral eyelid swelling (Romaña sign). Chronic disease causes dilated cardiomyopathy with apical aneurysm and conduction disease, megaesophagus and megacolon (destroyed myenteric neurons). Benznidazole or nifurtimox treats it.'],
  ['Inhalation of bird droppings', 'That causes psittacosis or histoplasmosis.'],
  ['Bite of a sandfly', 'That transmits leishmaniasis.'],
  ['Ingestion of contaminated water', 'Not the usual route.']
 ], a:2,
 k:'Chagas (T. cruzi, triatomine bug feces): dilated cardiomyopathy with apical aneurysm, RBBB, megaesophagus/megacolon; benznidazole/nifurtimox.'
},
{
 id:'cv135', s:'Cardiovascular', d:'Biochemistry',
 q:'A 6-year-old boy has recurrent episodes of severe abdominal pain. He has crops of yellow papules on his buttocks and elbows, and his liver and spleen are enlarged. Funduscopy shows creamy white retinal vessels. A blood sample left in the refrigerator overnight forms a creamy layer on top over clear plasma. Lipase was elevated during the last pain episode.',
 labs:[['Triglycerides','4,800 mg/dL'],['Total cholesterol','320 mg/dL'],['LDL','Normal'],['Post-heparin lipase activity','Absent']],
 ask:'What is the main risk this child faces, and what treatment is central?',
 c:[
  ['Tendon xanthomas; PCSK9 inhibitors', 'That is familial hypercholesterolemia.'],
  ['Hemolysis; splenectomy', 'Not the main issue.'],
  ['Corneal opacities; LCAT replacement', 'That is LCAT deficiency.'],
  ['Acute pancreatitis; a very low-fat diet', 'Correct. Familial chylomicronemia (type I) is caused by lipoprotein lipase or ApoC-II deficiency (autosomal recessive). Chylomicrons cannot be cleared, causing very high triglycerides, a creamy plasma layer, eruptive xanthomas, lipemia retinalis, hepatosplenomegaly and recurrent pancreatitis. Atherosclerosis risk is not markedly increased. Treatment: diet very low in long-chain fat (medium-chain triglycerides can be used).'],
  ['Neuropathy; vitamin E', 'That is abetalipoproteinemia.'],
  ['Premature coronary disease; statins', 'Coronary risk is not the main problem, and statins do little for chylomicrons.']
 ], a:3,
 k:'Type I hyperchylomicronemia: LPL or ApoC-II deficiency; TG >1,000, creamy layer, eruptive xanthomas, pancreatitis; very low-fat diet.'
},
{
 id:'cv136', s:'Cardiovascular', d:'Anatomy',
 q:'A 45-year-old woman who immigrated from Southeast Asia at age 20 comes to the clinic because of 2 months of difficulty swallowing solid food, which now lodges in her mid chest and requires water to clear, and 3 weeks of a hoarse voice. She has rheumatic mitral stenosis diagnosed 8 years ago after an episode of hemoptysis, and she recalls prolonged fever with migratory joint pain and involuntary movements as a child. She has progressive dyspnea on exertion and has had two episodes of palpitations. She has no odynophagia, no weight loss beyond 2 kg, no heartburn and no history of caustic ingestion, radiation or smoking. Temperature is 36.8 C, pulse is 88/min and irregularly irregular, respirations are 18/min, and blood pressure is 108/70 mm Hg. There is a loud first heart sound, an opening snap shortly after the second heart sound and a low-pitched mid-diastolic rumble at the apex heard best in the left lateral decubitus position, with a palpable diastolic thrill. There are fine bibasilar crackles. Flexible laryngoscopy shows left vocal cord paresis with normal mucosa and no mass. Chest radiograph shows straightening of the left heart border, elevation of the left mainstem bronchus with a widened carinal angle, and a double density projected behind the right heart border. Barium swallow shows a smooth, broad extrinsic indentation of the mid-esophagus with normal mucosa and no stricture. Transthoracic echocardiography shows a thickened doming mitral valve with a planimetered area of 1.0 cm2, a mean gradient of 12 mm Hg, and a markedly enlarged left atrium measuring 62 mm with spontaneous echo contrast.',
 labs:[['Mitral valve area','1.0 cm2 (4-6)'],['Mean transmitral gradient','12 mm Hg (<5)'],['Left atrial diameter','62 mm (<40)'],['Rhythm','Atrial fibrillation'],['Estimated pulmonary artery systolic pressure','52 mm Hg (<35)'],['Left ventricular ejection fraction','60% (>=55)'],['Barium swallow','Smooth extrinsic mid-esophageal indentation'],['Laryngoscopy','Left vocal cord paresis, no mass'],['Hemoglobin','11.8 g/dL (12-16)'],['INR','1.1 (0.9-1.1)']],
 ask:'Why does left atrial enlargement compress the esophagus?',
 c:[
  ['The aortic arch compresses the esophagus at the diaphragm', 'Not the mechanism here.'],
  ['The right ventricle lies behind the esophagus', 'The RV is the most anterior chamber.'],
  ['Pulmonary arteries compress the esophagus', 'Not typical.'],
  ['The left atrium is the most posterior heart chamber and lies directly in front of the esophagus', 'Correct. The left atrium forms most of the base (posterior surface) of the heart and is separated from the esophagus only by the pericardium (oblique sinus). Enlargement (mitral stenosis, regurgitation) can cause dysphagia and compress the left recurrent laryngeal nerve (Ortner syndrome). This anatomy also allows transesophageal echocardiography to view the LA and its appendage clearly.'],
  ['The right atrium is posterior and compresses the esophagus', 'The right atrium forms the right border.'],
  ['The left ventricle forms the posterior surface', 'The LV forms the apex and left border.']
 ], a:3,
 k:'Left atrium = most posterior chamber, next to esophagus; LA enlargement → dysphagia, hoarseness (Ortner); TEE views LA well.'
},
{
 id:'cv137', s:'Cardiovascular', d:'Pathology',
 q:'A 61-year-old man comes to the clinic because of 8 months of episodes of facial flushing and watery diarrhea, and 2 months of increasing leg swelling and shortness of breath on exertion. The flushing comes on suddenly, lasts several minutes and is sometimes triggered by drinking wine. He has lost 5 kg. Two years ago a small tumor was removed from his terminal ileum, but he did not return for follow-up. Pulse is 92/min and blood pressure is 118/72 mm Hg. The jugular venous pressure is elevated with large v waves, and the liver is enlarged and pulsatile. A holosystolic murmur at the left lower sternal border increases with inspiration. There is pitting edema to the knees. Wheezes are heard in both lungs. CT of the abdomen shows multiple masses in the liver. Echocardiography shows thickened, retracted and immobile tricuspid and pulmonic valve leaflets with severe tricuspid regurgitation; the mitral and aortic valves are normal.',
 labs:[['24-hour urine 5-hydroxyindoleacetic acid (5-HIAA)','Markedly elevated'],['Serum chromogranin A','Elevated'],['Albumin','3.1 g/dL'],['Hemoglobin','12.8 g/dL']],
 ask:'Which mechanism best explains why his valve disease affects only the right side of the heart?',
 c:[
  ['Right-sided valves are thinner and more easily infected by gut bacteria from the tumor', 'Carcinoid valve lesions are sterile fibrous plaques, not infection.'],
  ['The primary ileal tumor releases bradykinin that is cleared by the liver before reaching the heart', 'Hepatic clearance explains why symptoms need liver metastases; it does not explain right-only valve disease.'],
  ['Low oxygen tension in venous blood promotes myxomatous degeneration of right-sided valves', 'Myxomatous degeneration (as in mitral valve prolapse) is not related to venous oxygen tension.'],
  ['Amyloid from the tumor infiltrates the right ventricle and valve rings', 'Amyloid causes restrictive cardiomyopathy, not thickened, retracted valve leaflets.'],
  ['Serotonin released from liver metastases reaches the right heart directly, and the lung breaks it down before it reaches the left heart', 'Correct. Carcinoid syndrome appears once a midgut neuroendocrine tumor metastasizes to the liver, because the liver can no longer inactivate the hormones before they reach the systemic circulation. Hepatic vein blood carries serotonin straight to the right heart, where it stimulates fibroblasts to lay down plaque-like fibrous tissue on the tricuspid and pulmonic valves (tricuspid regurgitation, pulmonic stenosis). Monoamine oxidase in the lung inactivates serotonin, so left-sided valves are usually spared unless there is a right-to-left shunt or a lung primary.'],
  ['Immune complexes against tumor antigens deposit selectively on right-sided valves', 'The lesion is serotonin-driven fibrosis, not immune complex deposition.'],
  ['Pulmonary hypertension from bronchospasm causes secondary right heart valve damage', 'Bronchospasm causes wheezing but does not produce this valve fibrosis.']
 ], a:4,
 k:'Carcinoid heart disease: liver mets → serotonin reaches right heart → fibrous plaques on tricuspid/pulmonic valves (TR, PS); lung MAO spares left side; 5-HIAA, octreotide.'
},
{
 id:'cv138', s:'Cardiovascular', d:'Pathology',
 q:'A 44-year-old Black woman comes to the emergency department after an episode of syncope. Over the past 3 months she has had recurrent lightheadedness lasting seconds, usually when rising or walking upstairs, and 2 days ago she lost consciousness without warning while standing in line, awakening within 30 seconds with no confusion, tongue biting or incontinence. She has had mild exertional dyspnea but no chest pain, orthopnea or edema. Five years ago a chest radiograph obtained for a cough showed bilateral hilar adenopathy; a lymph node biopsy at that time was reported as showing noncaseating granulomas, cultures and stains for mycobacteria and fungi were negative, and she received no treatment because her symptoms resolved. She takes no medications, does not drink alcohol and has no family history of sudden death or cardiomyopathy. Temperature is 36.9 C, pulse is 42/min and regular, respirations are 16/min, and blood pressure is 118/72 mm Hg. Jugular venous pressure is 7 cm of water with intermittent cannon a waves. Cardiac examination shows a variable-intensity first heart sound and no murmur or gallop; lungs are clear and there is no edema, rash, uveitis or parotid enlargement. ECG shows complete atrioventricular dissociation with an atrial rate of 88/min and a narrow-complex junctional escape rhythm at 42/min. Echocardiography shows a thinned, mildly hypokinetic basal interventricular septum with an ejection fraction of 48%. Cardiac magnetic resonance imaging shows patchy mid-myocardial and subepicardial late gadolinium enhancement in the basal septum and lateral wall in a non-coronary distribution, and fluorodeoxyglucose positron emission tomography after a prolonged high-fat, low-carbohydrate preparation shows focal intense myocardial uptake co-localizing with the areas of enhancement.',
 labs:[['Atrial rate','88/min'],['Ventricular escape rate','42/min'],['Left ventricular ejection fraction','48% (>=55)'],['Cardiac MRI','Patchy basal septal late gadolinium enhancement'],['FDG-PET','Focal myocardial uptake'],['Serum angiotensin-converting enzyme','78 U/L (8-52)'],['Calcium','10.6 mg/dL (8.5-10.2)'],['Troponin I','0.05 ng/mL (<0.04)'],['Lyme serology','Negative'],['TSH','1.8 microU/mL (0.4-4.0)']],
 ask:'Which histologic finding is expected in an endomyocardial biopsy?',
 c:[
  ['Eosinophilic infiltrates with necrosis', 'That is eosinophilic myocarditis.'],
  ['Myocyte disarray', 'That is hypertrophic cardiomyopathy.'],
  ['Noncaseating granulomas with epithelioid macrophages and giant cells', 'Correct. Cardiac sarcoidosis affects the conduction system (basal septum) and causes heart block, ventricular arrhythmias, sudden death and heart failure. Biopsy shows noncaseating granulomas (patchy, so sensitivity is low). Treatment: corticosteroids, pacemaker or ICD.'],
  ['Aschoff bodies with Anitschkow cells', 'That is rheumatic carditis.'],
  ['Amyloid deposits with apple-green birefringence', 'That is cardiac amyloidosis.'],
  ['Caseating granulomas with acid-fast bacilli', 'That is tuberculosis.']
 ], a:2,
 k:'Cardiac sarcoidosis: basal septum granulomas → heart block, VT, sudden death; noncaseating granulomas; steroids, pacing/ICD.'
},
{
 id:'cv139', s:'Cardiovascular', d:'Pathology',
 q:'A 71-year-old man comes to the clinic because of painful discoloration of several toes and rising creatinine. Two weeks ago he underwent coronary angiography with stenting through a right femoral arterial approach for stable angina; the procedure required multiple catheter exchanges across a heavily calcified, irregular abdominal aorta. He was discharged on aspirin, clopidogrel, atorvastatin and metoprolol, and he received no new medications other than these. Ten days after the procedure he noticed that the second and fourth toes of the left foot and the great toe of the right foot had become dusky purple and exquisitely tender, and that a lacy, net-like violaceous rash had appeared over both thighs and the lower abdomen. He has had no fever, no calf pain and no claudication, and he reports that the affected toes remain warm. Temperature is 37.0 C, pulse is 72/min, respirations are 16/min, and blood pressure is 138/78 mm Hg. Dorsalis pedis and posterior tibial pulses are palpable bilaterally and ankle-brachial indices are 1.0 on the right and 0.98 on the left. The affected toes are violaceous with intact capillary refill at their bases and no ulceration; livedo reticularis is present over both thighs. Funduscopic examination shows a bright refractile yellow plaque at a retinal arteriolar bifurcation in the right eye. Urinalysis shows no red cell casts and only trace protein, and creatinine has risen from 1.1 to 2.2 mg/dL over 2 weeks. Skin biopsy of a livedo margin shows needle-shaped, biconvex empty clefts within the lumens of small dermal arterioles with surrounding intimal fibrosis and a perivascular eosinophilic infiltrate.',
 labs:[['Creatinine','2.2 mg/dL (0.6-1.2), baseline 1.1'],['Eosinophils','11% (1-6)'],['Absolute eosinophil count','880/mm3 (<500)'],['C3','62 mg/dL (80-180)'],['C4','9 mg/dL (16-47)'],['Erythrocyte sedimentation rate','68 mm/h (0-15)'],['Urinalysis','Trace protein, no casts'],['ANCA','Negative'],['Ankle-brachial index','1.0 right, 0.98 left'],['Blood cultures','No growth']],
 ask:'What is the most likely diagnosis?',
 c:[
  ['Contrast-associated nephropathy', 'This does not cause blue toes or livedo.'],
  ['Polyarteritis nodosa', 'PAN is a vasculitis without cholesterol clefts.'],
  ['Thrombotic thrombocytopenic purpura', 'No hemolysis or thrombocytopenia.'],
  ['Femoral artery thrombosis', 'Pedal pulses are palpable.'],
  ['Cholesterol crystal embolization from disrupted aortic plaques', 'Correct. Cholesterol embolization syndrome follows catheterization, vascular surgery or anticoagulation in patients with atherosclerosis. Crystals lodge in small arteries (skin: blue toes, livedo reticularis; kidney: AKI; gut; retina: Hollenhorst plaques), dissolving during tissue processing to leave biconvex clefts. Eosinophilia, eosinophiluria and low complement are common. Treatment is supportive with statins.'],
  ['Warfarin skin necrosis', 'He was not started on warfarin, and that causes necrosis of fatty areas.']
 ], a:4,
 k:'Cholesterol embolization: after angiography/vascular surgery; blue toes with pulses, livedo, AKI, eosinophilia, ↓ complement, cholesterol clefts.'
},
{
 id:'cv140', s:'Cardiovascular', d:'Physiology',
 q:'A 30-year-old man is brought to the trauma bay 25 minutes after sustaining a gunshot wound to the right thigh. Bystanders applied direct pressure, and the prehospital crew estimates that he lost approximately 1.5 L of blood at the scene; a tourniquet is now in place and the wound is no longer actively bleeding. He has no medical problems, takes no medications, and has no known bleeding disorder. On arrival he is awake, anxious and complaining of thirst. Temperature is 36.5 C, pulse is 126/min, respirations are 26/min, and blood pressure is 90/60 mm Hg, down from a documented baseline of 124/78 mm Hg at a clinic visit last month. His skin is cool and pale with a capillary refill time of 3 seconds, and his jugular veins are flat. Urine output over the first 30 minutes is 12 mL of concentrated urine. Breath sounds are equal, the abdomen is soft, and focused ultrasound shows no free fluid and a small, vigorously contracting left ventricle with a collapsible inferior vena cava. The femoral fracture is splinted and a crossmatch is sent, but the blood bank requires 40 minutes to release matched units, so the team observes his physiology for the next hour before transfusion while giving only a small volume of crystalloid. During this interval his heart rate remains elevated, his urine sodium falls to 9 mEq/L, his urine osmolality rises above 700 mOsm/kg, and serial measurements show rising plasma renin activity, aldosterone and antidiuretic hormone concentrations as his blood pressure gradually recovers toward 104/68 mm Hg.',
 labs:[['Hemoglobin (initial)','13.8 g/dL (13.5-17.5)'],['Hemoglobin (1 hour)','10.2 g/dL'],['Plasma renin activity','14.8 ng/mL/h (0.5-4.0)'],['Aldosterone','62 ng/dL (4-31)'],['Antidiuretic hormone','18 pg/mL (1-5)'],['Urine sodium','9 mEq/L'],['Urine osmolality','712 mOsm/kg (300-900)'],['Lactate','3.4 mmol/L (0.5-2.2)'],['Base deficit','-6 mEq/L (-2 to +2)'],['Creatinine','1.1 mg/dL (0.6-1.2)']],
 ask:'Which sequence best describes the renin-angiotensin response?',
 c:[
  ['Low renal perfusion and β1 stimulation release renin; angiotensin II constricts efferent arterioles and arterioles and stimulates aldosterone and ADH', 'Correct. Renin release from juxtaglomerular cells is triggered by low afferent arteriolar pressure, low NaCl at the macula densa and sympathetic β1 stimulation. Renin converts angiotensinogen to angiotensin I; ACE (lungs) makes angiotensin II, which acts via AT1 to constrict vessels (efferent > afferent, preserving GFR), increase proximal Na+ reabsorption, release aldosterone and ADH, and stimulate thirst.'],
  ['ACE inactivates angiotensin II', 'ACE converts angiotensin I to II.'],
  ['ANP increases to raise blood pressure', 'ANP falls with low volume.'],
  ['High NaCl at the macula densa stimulates renin', 'Low NaCl stimulates renin.'],
  ['Angiotensin II dilates efferent arterioles', 'It constricts efferent arterioles.'],
  ['Aldosterone increases potassium reabsorption', 'Aldosterone increases K+ secretion.']
 ], a:0,
 k:'Hypovolemia → renin (↓ perfusion, ↓ macula densa NaCl, β1) → AT II (vasoconstriction, efferent > afferent, aldosterone, ADH, thirst).'
},
{
 id:'cv141', s:'Cardiovascular', d:'Pathology',
 q:'A 50-year-old man comes to the clinic because of 6 months of progressive exertional dyspnea and bilateral leg swelling. He has type 2 diabetes diagnosed 4 years ago that required insulin within a year, and he has had loss of libido and erectile dysfunction with small, soft testes on examination. His wife says his skin has gradually taken on a bronze-gray cast over several years, most noticeable on sun-exposed areas, and he has had aching in the second and third metacarpophalangeal joints of both hands. He drinks two beers a week, has never used injection drugs, and has had no blood transfusions. His father died of liver disease at 58 and a sister has diabetes. Temperature is 36.8 C, pulse is 96/min, respirations are 18/min, and blood pressure is 104/68 mm Hg. The skin is diffusely hyperpigmented. Jugular venous pressure is 10 cm of water, the apical impulse is displaced laterally, there is an S3 gallop and a soft holosystolic murmur at the apex, and there are bibasilar crackles with 2+ pitting edema to the knees. The liver edge is firm and palpable 3 cm below the costal margin. Echocardiography shows biventricular dilation with a left ventricular ejection fraction of 30%, global hypokinesis and restrictive diastolic filling. Cardiac magnetic resonance imaging shows markedly reduced myocardial T2* signal at 8 ms, consistent with heavy myocardial iron deposition, with no late gadolinium enhancement in a coronary distribution. Coronary angiography shows no obstructive disease. Liver biopsy shows grade 3 hepatocellular iron with early bridging fibrosis, and genetic testing shows homozygous C282Y HFE mutations.',
 labs:[['Transferrin saturation','88% (20-50)'],['Ferritin','3,400 ng/mL (20-250)'],['Serum iron','248 mcg/dL (60-170)'],['Myocardial T2*','8 ms (>20)'],['Left ventricular ejection fraction','30% (>=55)'],['ALT','78 U/L (10-40)'],['Hemoglobin A1c','9.2% (<5.7)'],['Testosterone','142 ng/dL (300-1,000)'],['LH','2.1 mIU/mL (1.7-8.6)'],['HFE genotype','C282Y homozygous']],
 ask:'Which treatment can improve his cardiac function?',
 c:[
  ['Increase dietary vitamin C', 'Vitamin C increases iron absorption.'],
  ['Iron supplements', 'He is iron overloaded.'],
  ['Heart transplant only, because damage is irreversible', 'Iron cardiomyopathy can improve with iron removal.'],
  ['Penicillamine', 'This chelates copper.'],
  ['Corticosteroids', 'Not indicated.'],
  ['Serial phlebotomy to remove excess iron', 'Correct. Hereditary hemochromatosis (HFE C282Y) causes iron deposition in myocytes, leading initially to diastolic dysfunction (restrictive) and later dilated cardiomyopathy and arrhythmias. Low T2* on MRI indicates myocardial iron. Phlebotomy (or chelation with deferoxamine/deferasirox when anemia prevents phlebotomy) can reverse cardiac dysfunction if started early.']
 ], a:5,
 k:'Hemochromatosis cardiomyopathy: restrictive then dilated, low T2* on MRI; reversible with phlebotomy/chelation.'
},
{
 id:'cv142', s:'Cardiovascular', d:'Pharmacology',
 q:'A 62-year-old man of East Asian descent is admitted with crushing substernal chest pain and ST elevation in the anterior leads. He undergoes urgent coronary angiography, which shows a 95% thrombotic occlusion of the proximal left anterior descending artery, and a drug-eluting stent is placed with an excellent angiographic result. He is discharged on aspirin 81 mg daily, clopidogrel 75 mg daily, atorvastatin, metoprolol and lisinopril, and he reports taking every dose without interruption and has the pharmacy refill records to confirm it. He does not smoke and has no history of bleeding. Four months later he returns with identical chest pain and recurrent anterior ST elevation. Repeat angiography shows acute thrombotic occlusion within the previously placed stent with no edge dissection, no stent fracture, no malapposition on intravascular ultrasound and good stent expansion. He takes no proton pump inhibitor and no drugs known to induce or inhibit platelet function. Platelet function testing performed after the acute event shows high on-treatment platelet reactivity with persistent ADP-induced aggregation despite documented adherence, whereas arachidonic acid-induced aggregation is appropriately suppressed by aspirin. Pharmacogenomic testing is sent and shows that he carries two copies of a loss-of-function allele of a hepatic cytochrome P450 enzyme, making him a poor metabolizer; the same allele is present in roughly a third of people of East Asian ancestry. His cardiologist reviews how the current antiplatelet agent is handled by the liver and selects a different agent that does not depend on that enzyme for activity.',
 labs:[['Platelet count','232,000/mm3 (150,000-450,000)'],['ADP-induced aggregation on therapy','High residual reactivity'],['Arachidonic acid-induced aggregation','Suppressed'],['Troponin I peak','14.8 ng/mL (<0.04)'],['Creatinine','0.9 mg/dL (0.6-1.2)'],['LDL cholesterol','62 mg/dL (<100)'],['Hemoglobin A1c','5.8% (<5.7)'],['CYP2C19 genotype','*2/*2 (poor metabolizer)'],['INR','1.0 (0.9-1.1)'],['Left ventricular ejection fraction','42% (>=55)']],
 ask:'Which explanation and alternative are most appropriate?',
 c:[
  ['Switch to warfarin alone', 'Not appropriate for stent thrombosis prevention.'],
  ['He cannot convert the clopidogrel prodrug to its active form via CYP2C19; switch to ticagrelor or prasugrel', 'Correct. Clopidogrel is a prodrug activated by CYP2C19; poor metabolizers (common in East Asian populations) have less P2Y12 inhibition and more stent thrombosis. Prasugrel (also a prodrug, but less CYP2C19-dependent) or ticagrelor (direct, reversible P2Y12 antagonist) are alternatives. Omeprazole inhibits CYP2C19 and can reduce clopidogrel effect.'],
  ['He metabolizes clopidogrel too quickly to toxic levels', 'Poor metabolizers make too little active drug.'],
  ['He has aspirin resistance from COX-2 overexpression', 'The genetic finding points to clopidogrel.'],
  ['Clopidogrel acts on GPIIb/IIIa', 'Clopidogrel blocks the P2Y12 ADP receptor.'],
  ['Add omeprazole to increase clopidogrel effect', 'Omeprazole reduces activation.']
 ], a:1,
 k:'Clopidogrel: prodrug activated by CYP2C19; poor metabolizers → stent thrombosis; use ticagrelor/prasugrel; omeprazole interacts.'
},
{
 id:'cv143', s:'Cardiovascular', d:'Physiology',
 q:'A 58-year-old man collapses suddenly in the food court of a shopping mall. Witnesses report that for about an hour beforehand he had been rubbing his chest, sweating and saying he felt heavy pressure behind his breastbone and nausea, and that he had refused to let his wife call for help. He slumped from his chair without warning and had a few seconds of generalized stiffening followed by stillness. A bystander trained in basic life support finds him unresponsive with no pulse and agonal gasping and begins chest compressions within 30 seconds while another retrieves the mall\'s automated external defibrillator. The device is applied 3 minutes after collapse; it analyzes the rhythm, displays a chaotic, irregular waveform of continuously varying amplitude and morphology with no discernible P waves, QRS complexes or T waves, and advises a shock. A single 200-J biphasic shock is delivered, after which compressions are resumed and a carotid pulse is detected at 2 minutes with an organized rhythm at 96/min. He regains consciousness in the ambulance. He smokes a pack daily and has untreated hyperlipidemia. On arrival his blood pressure is 102/64 mm Hg and his ECG shows 4 mm of ST elevation in leads V2 through V5 with reciprocal depression inferiorly. He is taken directly to the catheterization laboratory, where angiography shows thrombotic occlusion of the proximal left anterior descending artery, which is stented.',
 ex:[{t:'ecg',title:'AED rhythm strip',rhythm:'vfib'}],
 labs:[['Initial AED rhythm','Ventricular fibrillation'],['Time to first shock','3 minutes'],['Troponin I on arrival','0.6 ng/mL (<0.04)'],['Troponin I peak','92 ng/mL'],['Potassium','4.0 mEq/L (3.5-5.0)'],['Magnesium','2.0 mg/dL (1.7-2.2)'],['Arterial pH','7.22 (7.35-7.45)'],['Lactate','6.2 mmol/L (0.5-2.2)'],['ST elevation','4 mm, leads V2-V5'],['Left ventricular ejection fraction','38% (>=55)']],
 ask:'Which mechanism best explains this early arrhythmia?',
 c:[
  ['Papillary muscle rupture', 'This causes acute mitral regurgitation days later.'],
  ['Ischemia causes heterogeneous depolarization and conduction slowing, allowing reentry and ventricular fibrillation', 'Correct. Most sudden cardiac deaths result from ventricular fibrillation, usually from coronary artery disease, often in the first hour of an acute MI. Ischemic myocytes lose K+ (raising extracellular K+), partially depolarize and conduct slowly and unevenly, creating multiple reentrant wavelets. Early defibrillation is the key determinant of survival; ICDs prevent sudden death in high-risk patients.'],
  ['Complete heart block from AV nodal ischemia', 'The rhythm is VF, not a slow escape rhythm.'],
  ['Sinus node dysfunction', 'Not the cause of VF.'],
  ['Pericarditis', 'Pericarditis does not cause VF arrest.'],
  ['Cardiac tamponade from free wall rupture', 'Rupture occurs days later with pulseless electrical activity.']
 ], a:1,
 k:'Sudden cardiac death: VF from ischemia (first hour of MI), reentry from heterogeneous depolarization; early defibrillation, ICD.'
},
{
 id:'en102', s:'Endocrine', d:'Pathology',
 q:'A 64-year-old man who has smoked two packs of cigarettes daily for 40 years comes to the emergency department because of 2 weeks of worsening confusion, constipation, polyuria and nocturia. His wife reports that he has become increasingly lethargic over the past 3 days, has eaten little and has been drinking large volumes of water. He has lost 11 kg over 4 months and has had a chronic cough with occasional blood-streaked sputum. He takes no calcium supplements, no vitamin D, no thiazide diuretic and no lithium. Temperature is 36.8 C, pulse is 104/min, respirations are 16/min, and blood pressure is 108/62 mm Hg supine with an orthostatic fall to 88/54 mm Hg. He is drowsy and oriented to person and place only, with dry mucous membranes, poor skin turgor and hypoactive bowel sounds; there is no lymphadenopathy, no bone tenderness over the spine or pelvis and no hepatomegaly. Chest CT shows a 5.5-cm centrally located right upper lobe mass with central cavitation and thick irregular walls, with mediastinal lymphadenopathy and no pleural effusion. Bronchoscopic biopsy shows keratinizing squamous cell carcinoma with intercellular bridges and keratin pearls. A technetium-99m bone scan shows no abnormal uptake, and skeletal survey shows no lytic lesions. Laboratory studies show marked hypercalcemia with a suppressed intact parathyroid hormone, a low-normal 1,25-dihydroxyvitamin D, a suppressed 25-hydroxyvitamin D-independent profile, and an elevated parathyroid hormone-related peptide; serum and urine protein electrophoresis show no monoclonal protein and his serum phosphate is low.',
 labs:[['Calcium','14.6 mg/dL (8.5-10.2)'],['Ionized calcium','1.92 mmol/L (1.1-1.4)'],['Albumin','3.6 g/dL (3.5-5.0)'],['Intact parathyroid hormone','6 pg/mL (15-65)'],['Parathyroid hormone-related peptide','9.8 pmol/L (<2.0)'],['Phosphate','2.1 mg/dL (2.5-4.5)'],['1,25-dihydroxyvitamin D','22 pg/mL (18-72)'],['Creatinine','1.9 mg/dL (0.6-1.2)'],['Alkaline phosphatase','112 U/L (36-120)'],['Serum protein electrophoresis','No monoclonal protein']],
 ask:'What is the mechanism of his hypercalcemia, and what is the best first treatment?',
 c:[
  ['Familial hypocalciuric hypercalcemia; observation', 'PTH would be normal or high.'],
  ['Primary hyperparathyroidism; parathyroidectomy', 'PTH is suppressed.'],
  ['Milk-alkali syndrome; stop calcium', 'Not consistent.'],
  ['Calcitriol made by lymphoma cells; glucocorticoids', 'Calcitriol is not high.'],
  ['Osteolytic metastases; radiation', 'No bone metastases.'],
  ['Tumor PTH-related peptide acts on PTH receptors in bone and kidney; give IV normal saline, then a bisphosphonate or calcitonin', 'Correct. Humoral hypercalcemia of malignancy (most common mechanism) occurs with squamous cell cancers (lung, head and neck), renal and breast cancers. PTHrP raises bone resorption and renal calcium reabsorption, suppressing PTH. Other mechanisms: osteolytic metastases (myeloma, breast), calcitriol production (lymphomas) and rarely ectopic PTH. Treatment: aggressive saline, calcitonin (rapid, short), zoledronic acid or denosumab.']
 ], a:5,
 k:'Hypercalcemia of malignancy: PTHrP (squamous cell), low PTH; osteolysis (myeloma), calcitriol (lymphoma); saline, calcitonin, bisphosphonate.'
},
{
 id:'en103', s:'Endocrine', d:'Pharmacology',
 q:'A 48-year-old woman with type 2 diabetes of 7 years\' duration comes to the emergency department 2 days after an elective laparoscopic cholecystectomy because of nausea, four episodes of vomiting, diffuse abdominal discomfort and rapid breathing. Her diabetes is managed with metformin 1,000 mg twice daily and empagliflozin 25 mg daily; her usual hemoglobin A1c is 7.1%. Both agents were continued through the perioperative period, including the day of surgery, and she was not instructed to hold the empagliflozin beforehand. Since the operation she has eaten almost nothing because of nausea, has taken only sips of water and has continued both medications. She takes no insulin and has no history of ketoacidosis, pancreatitis or alcohol use. Temperature is 36.8 C, pulse is 112/min, respirations are 30/min and deep, and blood pressure is 104/62 mm Hg with an orthostatic fall. She is alert but uncomfortable, with dry mucous membranes, a fruity odor to the breath and mild diffuse abdominal tenderness without peritoneal signs; her surgical port sites are clean. Laboratory studies show a glucose of only 186 mg/dL, which initially leads the covering team to dismiss ketoacidosis, but her arterial pH is 7.14 with a bicarbonate of 9 mEq/L, an anion gap of 24 mEq/L, a serum beta-hydroxybutyrate of 7.8 mmol/L and 4+ urine ketones, with a urine glucose of 4+ despite the near-normal serum value. Her lactate is 2.0 mmol/L, lipase is normal, salicylate and ethanol are undetectable, and CT of the abdomen shows no abscess, leak or bowel obstruction.',
 labs:[['Glucose','186 mg/dL (70-100)'],['Arterial pH','7.14 (7.35-7.45)'],['Bicarbonate','9 mEq/L (22-28)'],['Anion gap','24 mEq/L (8-12)'],['Beta-hydroxybutyrate','7.8 mmol/L (<0.6)'],['Urine ketones','4+'],['Urine glucose','4+'],['Lactate','2.0 mmol/L (0.5-2.2)'],['Lipase','32 U/L (14-60)'],['Salicylate and ethanol','Undetectable']],
 ask:'Which mechanism best explains why her glucose is only mildly high?',
 c:[
  ['SGLT2 inhibition causes continued urinary glucose loss while low insulin and high glucagon drive ketogenesis', 'Correct. SGLT2 inhibitors (-gliflozins) block proximal tubule glucose reabsorption. In stress, fasting or insulin reduction, they cause euglycemic DKA: glucose is near normal because it is lost in urine, but low insulin/glucagon ratio promotes lipolysis and ketone production; SGLT2 inhibitors also raise glucagon. Hold them 3 days before surgery. Other effects: genital mycotic infections, UTIs, volume depletion; benefits in heart failure and CKD.'],
  ['Alcoholic ketoacidosis', 'No alcohol use.'],
  ['Renal tubular acidosis from empagliflozin', 'The anion gap is high from ketones.'],
  ['Hyperosmolar hyperglycemic state', 'HHS has very high glucose without significant ketosis.'],
  ['Starvation ketosis', 'Starvation ketosis does not cause severe acidosis.'],
  ['Metformin-associated lactic acidosis', 'Lactate is normal.']
 ], a:0,
 k:'SGLT2 inhibitors: euglycemic DKA (fasting/surgery), genital infections, UTI, volume loss; hold 3 days before surgery.'
},
{
 id:'en104', s:'Endocrine', d:'Behavioral science',
 q:'A 34-year-old woman comes to a new primary care clinic for an initial visit. She has a body mass index of 41 kg/m2, a hemoglobin A1c of 6.1% consistent with prediabetes, and a blood pressure of 148/92 mm Hg confirmed on repeat measurement with a large cuff. She tells you, haltingly and with evident distress, that she has avoided medical care for 3 years. At her last clinic a physician attributed her knee pain, her fatigue and an episode of heavy menstrual bleeding to her weight without examining her, told her in front of two medical assistants with the door open that she was \'eating herself into an early grave,\' weighed her in a hallway where other patients could see the readout, and offered no plan other than a photocopied low-calorie diet sheet. She says she left in tears and has since cancelled three appointments, including one for a breast lump that later proved benign. She describes a long history of dieting cycles beginning at age 12, says she has been told she lacks willpower by several clinicians and by family members, and adds that she feels ashamed sitting in the waiting room. She states plainly that she wants help with her blood pressure and her risk of diabetes and that she is willing to discuss her weight but is afraid of being lectured. She has no symptoms of depression meeting criteria for a disorder, no binge eating with loss of control, no purging and no suicidal ideation, and she sleeps 7 hours a night without snoring or witnessed apneas.',
 labs:[['Body mass index','41 kg/m2 (18.5-25)'],['Blood pressure','148/92 mm Hg (<120/80)'],['Hemoglobin A1c','6.1% (<5.7; 5.7-6.4 prediabetes)'],['Fasting glucose','112 mg/dL (70-100)'],['LDL cholesterol','138 mg/dL (<130)'],['Triglycerides','186 mg/dL (<150)'],['ALT','42 U/L (10-40)'],['TSH','2.2 microU/mL (0.4-4.0)'],['PHQ-9 score','6 (mild, no criteria met)'],['Missed appointments in 3 years','3']],
 ask:'What is the most appropriate approach?',
 c:[
  ['Use the term "morbidly obese" in her chart summary', 'Person-first, nonjudgmental language is preferred.'],
  ['Refer her directly to surgery without discussion', 'Shared decision-making is needed.'],
  ['Acknowledge her experience, ask permission before discussing weight, use person-first language and set shared goals', 'Correct. Weight stigma is common in health care and leads to avoidance, poorer outcomes and less trust. Good practice: ask permission to discuss weight, use neutral person-first language ("person with obesity"), focus on health goals rather than blame, use appropriately sized equipment, and offer evidence-based treatment (lifestyle, GLP-1 receptor agonists, bariatric surgery when indicated).'],
  ['Explain that her health problems are entirely due to her weight', 'This repeats the stigma.'],
  ['Weigh her in the hallway', 'Weigh privately.'],
  ['Avoid discussing weight to prevent discomfort', 'Obesity is a treatable disease and should be discussed with consent.']
 ], a:2,
 k:'Weight stigma harms care; ask permission, person-first language, shared goals, offer evidence-based obesity treatment.'
},
{
 id:'en105', s:'Endocrine', d:'Pharmacology',
 q:'A 72-year-old woman comes to the clinic for management of severe osteoporosis. She sustained a T8 compression fracture 2 years ago after a minor fall and a second, L1 fracture 4 months ago while lifting a grocery bag; both were confirmed on radiographs and have left her with chronic thoracolumbar pain, a 6-cm height loss and a thoracic kyphosis. She has taken alendronate 70 mg weekly for 4 years with documented adherence by pharmacy records and correct dosing technique, along with calcium 1,200 mg and vitamin D 2,000 units daily, and she walks 30 minutes most days. Despite this her repeat dual-energy x-ray absorptiometry shows a lumbar spine T-score of -3.6, down from -3.2 three years ago, with a femoral neck T-score of -3.0. Secondary causes have been excluded: her serum calcium, phosphate, 25-hydroxyvitamin D, parathyroid hormone, thyroid-stimulating hormone, serum protein electrophoresis, tissue transglutaminase antibody, 24-hour urine calcium and cortisol are all normal, and she takes no glucocorticoids, aromatase inhibitors or proton pump inhibitors. She has no history of Paget disease of bone, skeletal radiation therapy, unexplained alkaline phosphatase elevation, hypercalcemia, bone malignancy or hyperparathyroidism, and her renal function is normal. Because her fracture risk remains very high and antiresorptive therapy has failed, her physician recommends switching to a daily subcutaneous injection of a recombinant peptide corresponding to the first 34 amino acids of parathyroid hormone, explaining that when the hormone is delivered in brief daily pulses rather than continuously it stimulates osteoblastic bone formation more than osteoclastic resorption, raising bone mineral density and reducing vertebral fracture risk.',
 labs:[['Lumbar spine T-score','-3.6 (>= -1.0 normal)'],['Femoral neck T-score','-3.0'],['Calcium','9.4 mg/dL (8.5-10.2)'],['Phosphate','3.4 mg/dL (2.5-4.5)'],['25-hydroxyvitamin D','38 ng/mL (30-100)'],['Parathyroid hormone','42 pg/mL (15-65)'],['Alkaline phosphatase','78 U/L (36-120)'],['TSH','1.8 microU/mL (0.4-4.0)'],['24-hour urine calcium','148 mg (100-300)'],['Creatinine','0.8 mg/dL (0.6-1.2)']],
 ask:'Which drug is this, and which adverse effect or limit applies?',
 c:[
  ['Continuous PTH infusion; increased bone formation', 'Continuous PTH causes resorption.'],
  ['Raloxifene, a SERM; increases DVT risk', 'Raloxifene is antiresorptive.'],
  ['Calcitonin; cancer risk', 'Calcitonin is weak and not anabolic.'],
  ['Denosumab, a RANKL antibody; rebound fractures when stopped', 'Denosumab is antiresorptive.'],
  ['Teriparatide, a PTH analog; can cause transient hypercalcemia and is usually limited to about 2 years', 'Correct. Intermittent PTH (teriparatide) or PTHrP analog (abaloparatide) stimulates osteoblasts more than osteoclasts (anabolic), increasing bone mass; continuous PTH causes resorption. Side effects: transient hypercalcemia, orthostasis. Osteosarcoma was seen in rats, so it is avoided in Paget disease, prior radiation and open epiphyses. Romosozumab (anti-sclerostin) is another anabolic option.'],
  ['Zoledronic acid; osteonecrosis of the jaw', 'This is an IV bisphosphonate (antiresorptive).']
 ], a:4,
 k:'Teriparatide (intermittent PTH analog): anabolic, ~2-year limit; transient hypercalcemia; avoid with osteosarcoma risk (Paget, radiation).'
},
{
 id:'en106', s:'Endocrine', d:'Pharmacology',
 q:'A 19-year-old college student with type 1 diabetes uses a basal-bolus regimen. Fasting glucose is controlled, but glucose rises to 260 mg/dL 2 hours after meals. She injects her mealtime insulin as she finishes eating. Her physician reviews insulin types.',
 ex:[{t:'line',title:'Insulin action profiles (schematic)',x:{label:'Hours after injection',min:0,max:24,step:4},y:{label:'Relative effect',min:0,max:10},series:[{name:'Rapid (lispro)',pts:[[0,0],[0.5,5],[1.5,9],[3,4],[5,0.5],[6,0]]},{name:'Regular',pts:[[0,0],[1,3],[3,7],[6,3],[8,0.5],[10,0]]},{name:'NPH',pts:[[0,0],[2,2],[6,6],[10,4],[16,1],[18,0]]},{name:'Glargine',dash:true,pts:[[0,0],[2,3],[4,3.5],[24,3.5]]}]}],
 ask:'Which change best improves her post-meal glucose?',
 c:[
  ['Stop basal insulin', 'Basal insulin is required in type 1 diabetes.'],
  ['Add a sulfonylurea', 'Sulfonylureas need functioning β cells.'],
  ['Switch the mealtime insulin to glargine', 'Glargine is basal with no peak.'],
  ['Give rapid-acting insulin 0–15 minutes before eating', 'Correct. Rapid-acting analogs (lispro, aspart, glulisine) have amino acid changes that reduce hexamer formation, so they act in ~15 minutes, peak at 1–2 hours and last 3–5 hours; giving them before meals matches the meal glucose rise. Regular insulin starts in 30–60 minutes. NPH is intermediate with a peak. Long-acting glargine and detemir give flat basal coverage; degludec lasts >40 hours.'],
  ['Increase NPH at night', 'This does not address postmeal peaks.'],
  ['Inject regular insulin after meals', 'Regular insulin is slower.']
 ], a:3,
 k:'Insulin: rapid (lispro/aspart/glulisine) 15 min onset, give before meals; regular 30–60 min; NPH intermediate; glargine/detemir/degludec basal.'
},
{
 id:'en107', s:'Endocrine', d:'Pathology',
 q:'A 40-year-old woman comes to the clinic because of progressive darkening of her skin, worsening headaches and difficulty seeing cars approaching from the side while driving. Nine years ago she was diagnosed with Cushing disease and underwent transsphenoidal resection of a 4-mm corticotroph adenoma, but her hypercortisolism persisted and a second exploration failed to achieve remission; 3 years ago she underwent bilateral adrenalectomy for definitive control. Since then she has taken hydrocortisone 20 mg in the morning and 10 mg in the afternoon and fludrocortisone 0.1 mg daily, and she carries an emergency injection kit. Her weight, blood pressure and glucose normalized after the adrenalectomy and the proximal myopathy and striae resolved. Over the past year, however, her family has remarked that she looks deeply tanned despite no sun exposure, and she has noticed that her palmar creases, gums, the inner surface of her lips, old scars and her nipples have become strikingly dark. She has had frontal headaches worse on waking and has twice bumped into door frames. Temperature is 36.8 C, pulse is 72/min, respirations are 14/min, and blood pressure is 118/76 mm Hg with no orthostatic fall. There is generalized hyperpigmentation that is most marked in the buccal mucosa, palmar creases, knuckles and surgical scars. Confrontation testing shows a bitemporal visual field defect worse superiorly, confirmed on formal perimetry, and extraocular movements are intact. Her plasma ACTH, drawn before the morning hydrocortisone dose, is 2,800 pg/mL, up from 540 pg/mL a year after the adrenalectomy. Magnetic resonance imaging shows a 2.5-cm sellar mass with suprasellar extension compressing the optic chiasm and invading the left cavernous sinus, where no residual adenoma had been seen 3 years ago.',
 labs:[['Plasma ACTH (current)','2,800 pg/mL (10-60)'],['Plasma ACTH (1 year post-adrenalectomy)','540 pg/mL'],['Pituitary mass size','2.5 cm with suprasellar extension'],['Visual fields','Bitemporal defect, worse superiorly'],['Sodium','138 mEq/L (135-145)'],['Potassium','4.2 mEq/L (3.5-5.0)'],['TSH','1.4 microU/mL (0.4-4.0)'],['Free T4','1.0 ng/dL (0.8-1.8)'],['Prolactin','18 ng/mL (<25)'],['IGF-1','Normal for age']],
 ask:'What is the most likely explanation?',
 c:[
  ['Prolactinoma', 'Prolactinomas do not cause hyperpigmentation.'],
  ['Primary adrenal insufficiency from autoimmunity', 'Her adrenals were removed, and this does not explain the mass.'],
  ['Sheehan syndrome', 'That is pituitary infarction after delivery.'],
  ['Ectopic ACTH from small cell carcinoma', 'The source is a pituitary mass.'],
  ['Loss of cortisol negative feedback allowed the corticotroph adenoma to grow and secrete large amounts of ACTH and POMC-derived MSH', 'Correct. Nelson syndrome (corticotroph tumor progression) occurs after bilateral adrenalectomy for Cushing disease. Without cortisol feedback, the residual ACTH adenoma enlarges, causing hyperpigmentation (ACTH and MSH from POMC), mass effects (bitemporal hemianopia, headache) and very high ACTH. Treatment: pituitary surgery or radiation; prophylactic pituitary radiation can reduce risk.'],
  ['Excess hydrocortisone dosing', 'Excess glucocorticoids would suppress ACTH.']
 ], a:4,
 k:'Nelson syndrome: after bilateral adrenalectomy for Cushing disease, ACTH adenoma grows → hyperpigmentation, mass effects, very high ACTH.'
},
{
 id:'en108', s:'Endocrine', d:'Histology',
 q:'A histology student examines serial sections of human pancreas with immunofluorescence to map the endocrine component and relate its architecture to function. Hematoxylin and eosin sections show pale, rounded clusters of 1,000 to 2,000 cells scattered among darker exocrine acini, occupying roughly 2% of the organ\'s volume and more numerous in the tail. Triple immunostaining of a single islet shows one population concentrated in the central core, a second arranged as a mantle one to three cells thick at the periphery, and a third represented by sparse cells distributed at the interface between the two. Electron microscopy shows that the core cells contain secretory granules with a dense crystalline rhomboid core separated from the limiting membrane by a wide electron-lucent halo, while the mantle cells contain uniformly dense round granules without a halo. Vascular casts injected with resin show that each islet receives one or more arterioles that penetrate to the center and that blood then flows outward through fenestrated capillaries from the core to the mantle before leaving by venules, so that cells in the mantle are exposed to high concentrations of the core cell product. In isolated islet perifusion experiments, raising the glucose concentration from 3 to 16 mmol/L increases release of the core hormone and suppresses release of the mantle hormone; adding an antagonist of the sparse third population\'s product markedly increases release of both of the other two, while adding that product directly suppresses both.',
 labs:[['Islet volume fraction','2% of pancreatic mass'],['Cells per islet','1,000-2,000'],['Core cell granules','Crystalline rhomboid core with lucent halo'],['Mantle cell granules','Uniformly dense, round'],['Blood flow direction','Core to mantle'],['Capillary type','Fenestrated'],['Core hormone at 16 mmol/L glucose','Increased'],['Mantle hormone at 16 mmol/L glucose','Suppressed'],['Third hormone added','Suppresses both others'],['Third hormone antagonist','Increases both others']],
 ask:'Which statement about islet cells is most accurate?',
 c:[
  ['α cells are central and produce insulin', 'α cells make glucagon and are peripheral.'],
  ['β cells produce somatostatin', 'β cells make insulin and amylin.'],
  ['Islets are derived from neural crest', 'Islets come from endoderm.'],
  ['β cells (insulin) are central, α cells (glucagon) are peripheral and δ cells make somatostatin', 'Correct. β cells are most numerous and central; α cells are peripheral; δ cells (somatostatin) are scattered and inhibit insulin and glucagon. Blood flows from the center to the periphery, so insulin reaches α cells and suppresses glucagon. PP cells make pancreatic polypeptide. Islets come from endoderm (pancreatic buds). In type 1 diabetes, β cells are selectively destroyed.'],
  ['δ cells produce glucagon', 'δ cells make somatostatin.'],
  ['Blood flows from periphery to center', 'Flow is from β-cell core outward.']
 ], a:3,
 k:'Islets: β (insulin, central), α (glucagon, peripheral), δ (somatostatin, paracrine inhibition); core-to-mantle blood flow.'
},
{
 id:'en109', s:'Endocrine', d:'Pathology',
 q:'A 42-year-old woman comes to the clinic because of 4 months of palpitations, a 7-kg unintentional weight loss despite a good appetite, heat intolerance, loose stools and a fine tremor. She has no neck pain, no recent viral illness, no recent iodinated contrast or amiodarone exposure, and she denies taking any weight-loss preparation, thyroid extract or over-the-counter supplement; her husband confirms this and no thyroid preparation is in the house. Temperature is 37.1 C, pulse is 112/min and regular, respirations are 16/min, and blood pressure is 142/62 mm Hg. She has warm moist skin, a fine postural tremor, brisk reflexes with a quick relaxation phase and mild proximal weakness. The thyroid gland is not palpable as enlarged, is non-tender, and has no nodule or bruit, and there is no proptosis, lid retraction, diplopia, periorbital edema or pretibial myxedema. Thyroid studies show a suppressed thyroid-stimulating hormone with elevated free thyroxine and triiodothyronine. Thyroid ultrasonography shows a normal-sized gland with normal echotexture and normal or reduced vascularity on Doppler. A 24-hour radioactive iodine uptake measured over the neck is 1.8%, far below the normal range, and thyrotropin receptor antibodies are negative. Her serum thyroglobulin is elevated at 86 ng/mL, which argues strongly against surreptitious ingestion of exogenous thyroid hormone, and her erythrocyte sedimentation rate is normal, arguing against subacute granulomatous thyroiditis. On pelvic examination a firm, mobile, non-tender left adnexal mass is palpable, and transvaginal ultrasonography shows an 8-cm complex left ovarian lesion with solid components, calcification and fat attenuation. Whole-body radioiodine scintigraphy shows almost no activity in the neck but intense focal tracer concentration in the pelvis corresponding to the adnexal lesion.',
 labs:[['TSH','<0.01 microU/mL (0.4-4.0)'],['Free T4','3.4 ng/dL (0.8-1.8)'],['Total T3','246 ng/dL (80-200)'],['24-hour radioiodine uptake (neck)','1.8% (10-30)'],['Thyroglobulin','86 ng/mL (1.4-29)'],['Thyrotropin receptor antibody','Negative'],['Erythrocyte sedimentation rate','12 mm/h (0-15)'],['Thyroid ultrasound','Normal size and vascularity'],['Pelvic ultrasound','8-cm complex left adnexal mass'],['Whole-body scintigraphy','Intense pelvic uptake']],
 ask:'What is the most likely cause?',
 c:[
  ['Choriocarcinoma with hCG excess', 'This causes high hCG and diffuse thyroid uptake.'],
  ['TSH-secreting pituitary adenoma', 'TSH would be normal or high.'],
  ['Factitious thyrotoxicosis', 'Thyroglobulin would be low.'],
  ['Subacute thyroiditis', 'Thyroiditis would cause a tender gland and no pelvic uptake.'],
  ['Graves disease', 'Graves causes diffusely high neck uptake.'],
  ['Struma ovarii, a teratoma containing functioning thyroid tissue', 'Correct. Struma ovarii is a monodermal mature teratoma made mostly of thyroid tissue; it rarely causes hyperthyroidism. Low neck uptake with high thyroglobulin points to an ectopic source rather than thyroiditis or factitious use (which has low thyroglobulin). Treatment is surgical removal.']
 ], a:5,
 k:'Low neck uptake thyrotoxicosis: thyroiditis, factitious (low thyroglobulin), struma ovarii (pelvic uptake), iodine load.'
},
{
 id:'en110', s:'Endocrine', d:'Biochemistry',
 q:'A 52-year-old woman is evaluated for new hypertension and muscle weakness. Over the past 3 months she has been eating several bags of imported black licorice candy every day to help her quit smoking. She takes no prescription medications. Blood pressure is 172/102 mm Hg. She has mild proximal weakness and no edema. An ECG shows prominent U waves. She stops the licorice, and 4 weeks later her potassium and blood pressure are returning toward normal.',
 labs:[['Serum sodium','144 mEq/L'],['Serum potassium','2.6 mEq/L'],['Serum bicarbonate','33 mEq/L'],['Plasma renin activity','<0.2 ng/mL/h (suppressed)'],['Plasma aldosterone','2 ng/dL (low)'],['24-hour urine potassium','62 mEq (inappropriately high)'],['Urine free cortisol to free cortisone ratio','Elevated'],['Morning serum cortisol','Normal']],
 ask:'Which mechanism best explains her mineralocorticoid excess pattern?',
 c:[
  ['Licorice inhibits 21-hydroxylase, raising deoxycorticosterone', '21-hydroxylase deficiency lowers deoxycorticosterone and causes salt wasting.'],
  ['Licorice causes potassium loss in stool through an osmotic effect', 'Urine potassium is inappropriately high, showing renal loss.'],
  ['Licorice activates epithelial sodium channels directly, independent of any receptor', 'Constitutive ENaC activity is Liddle syndrome; here the urine cortisol/cortisone ratio points to 11β-HSD2 inhibition.'],
  ['Glycyrrhetinic acid inhibits 11β-hydroxysteroid dehydrogenase type 2, so cortisol is not converted to cortisone in the collecting duct and activates mineralocorticoid receptors', 'Correct. Mineralocorticoid receptors bind cortisol and aldosterone equally well, and cortisol circulates at far higher levels. In the distal nephron, 11β-HSD2 protects the receptor by converting cortisol to inactive cortisone. Licorice (glycyrrhetinic acid) or an inherited 11β-HSD2 defect lets cortisol act as a mineralocorticoid: hypertension, hypokalemia, metabolic alkalosis, with low renin and low aldosterone. Spironolactone or stopping licorice corrects it.'],
  ['Licorice stimulates aldosterone synthase in the zona glomerulosa', 'Aldosterone is low.'],
  ['Licorice increases ACTH, raising cortisol production', 'Cortisol production is normal; the problem is local cortisol inactivation in the kidney.'],
  ['Licorice stimulates renin release, increasing angiotensin II', 'Renin is suppressed.']
 ], a:3,
 k:'Apparent mineralocorticoid excess: licorice (glycyrrhetinic acid) or HSD11B2 defect → cortisol activates MR → HTN, ↓K, alkalosis, ↓renin, ↓aldosterone; ↑urine cortisol/cortisone.'
},
{
 id:'en111', s:'Endocrine', d:'Biochemistry',
 q:'A 23-year-old man with type 1 diabetes is admitted with diabetic ketoacidosis after missing 2 days of insulin during a viral illness. A medical student following the case is asked to explain discordant ketone measurements. On admission the patient has Kussmaul respirations, a fruity odor to the breath, dry mucous membranes and a glucose of 560 mg/dL, with an arterial pH of 7.08, a bicarbonate of 7 mEq/L and an anion gap of 28 mEq/L; his lactate is 3.8 mmol/L and his tissue perfusion is poor, with a capillary refill time of 4 seconds. The bedside urine dipstick nitroprusside reaction for ketones is reported as only 1+, which the covering intern initially takes as evidence against significant ketosis, whereas a direct enzymatic assay of serum beta-hydroxybutyrate drawn at the same moment returns 9.2 mmol/L, far above the diagnostic threshold, and the calculated beta-hydroxybutyrate to acetoacetate ratio is approximately 10 to 1. He is treated with intravenous saline, an insulin infusion and potassium replacement. Over the following 10 hours his mental status, perfusion and acidosis all improve steadily: his pH rises to 7.34, his bicarbonate to 20 mEq/L, his anion gap closes to 13 mEq/L, and his lactate normalizes. Paradoxically, repeat urine nitroprusside testing during this period becomes progressively more strongly positive, reaching 3+ at the 10-hour mark even as the measured serum beta-hydroxybutyrate falls to 1.4 mmol/L, and the student is asked to reconcile the rising dipstick result with the patient\'s unmistakable clinical and biochemical improvement.',
 labs:[['Glucose (admission)','560 mg/dL (70-100)'],['Arterial pH (admission)','7.08 (7.35-7.45)'],['Bicarbonate (admission)','7 mEq/L (22-28)'],['Anion gap (admission)','28 mEq/L (8-12)'],['Serum beta-hydroxybutyrate (admission)','9.2 mmol/L (<0.6)'],['Urine nitroprusside (admission)','1+'],['Lactate (admission)','3.8 mmol/L (0.5-2.2)'],['Arterial pH (10 hours)','7.34'],['Serum beta-hydroxybutyrate (10 hours)','1.4 mmol/L'],['Urine nitroprusside (10 hours)','3+']],
 ask:'Which explanation is correct?',
 c:[
  ['Ketones are made in muscle mitochondria', 'Ketogenesis occurs in the liver.'],
  ['Nitroprusside detects acetoacetate, not β-hydroxybutyrate; as NADH falls with treatment, β-hydroxybutyrate is converted back to acetoacetate', 'Correct. In hepatic mitochondria, fatty acid β-oxidation produces acetyl-CoA → HMG-CoA → acetoacetate, which is reduced to β-hydroxybutyrate when NADH is high (DKA, alcohol). Nitroprusside reacts with acetoacetate (and acetone) only. Measuring serum β-hydroxybutyrate is more accurate. The liver cannot use ketones because it lacks succinyl-CoA:3-ketoacid CoA transferase (thiophorase).'],
  ['Acetone is the main ketone in DKA', 'β-hydroxybutyrate is the main ketone.'],
  ['The patient is getting worse', 'The rising test reflects conversion, not worsening.'],
  ['Nitroprusside detects only β-hydroxybutyrate', 'It detects acetoacetate.'],
  ['β-hydroxybutyrate is converted into glucose by the liver', 'Ketones are not gluconeogenic.']
 ], a:1,
 k:'Ketogenesis: liver mitochondria (HMG-CoA synthase); high NADH favors β-OHB; nitroprusside detects acetoacetate only; liver lacks thiophorase.'
},
{
 id:'et107', s:'Ethics & communication', d:'Ethics',
 q:'A 58-year-old woman establishes care with a new internist and, within the first 5 minutes of the visit, says she has come specifically to talk about how she was treated by her previous physician, who practices in the same group two floors down. She describes presenting 8 months ago with episodes of substernal chest pressure on exertion, being told that she was \'an anxious woman going through the change\', and says the physician interrupted her twice, sighed audibly, and told her that \'women your age worry too much\'. She says she left in tears, did not return, and has since been afraid that something serious is being missed. She asks the new internist directly, twice, to confirm that the previous physician is incompetent, says she wants that written in her chart, and mentions that her daughter has urged her to report him to the state medical board. Reviewing the record, the new internist finds that at that visit the previous physician documented a focused cardiac history and examination, calculated a pretest probability, ordered an exercise treadmill stress test which the patient completed 10 days later and which was normal to 11 METS with no ischemic changes, ordered a lipid panel and started atorvastatin, and documented a plan for follow-up that the patient did not attend. The note contains no pejorative language. The patient\'s current symptoms are unchanged episodes of chest pressure on hills, and she is also frustrated that no one has explained the stress test result to her, saying she was told only \'it was fine\' in a voicemail. The group has a formal patient relations process and a physician well-being and peer review committee.',
 labs:[['Prior stress test','normal to 11 METS, no ischemia'],['Prior workup documented','history, exam, lipids, statin started'],['Follow-up visit','scheduled, not attended'],['Pejorative language in record','none'],['Current symptoms','exertional chest pressure, unchanged'],['Patient\'s request','written statement of incompetence'],['Patient\'s understanding of test','told only \'it was fine\''],['Daughter\'s advice','report to medical board'],['Group resources','patient relations, peer review'],['Evidence of impairment or danger','none']],
 ask:'What is the most appropriate response?',
 c:[
  ['Agree that the colleague is incompetent', 'Judging without facts is unprofessional.'],
  ['Report the colleague to the state medical board immediately', 'There is no evidence of misconduct requiring board report.'],
  ['Listen and acknowledge her feelings, address her current concerns, avoid judging the colleague without full facts, and explain how she can give feedback to the practice', 'Correct. When a patient complains about a colleague, the physician should listen empathetically, avoid criticizing or defending the colleague without full information, focus on the patient\'s care, and direct the complaint to the proper channel (practice manager, patient relations). If there is evidence of impairment or dangerous practice, the physician has a duty to report it.'],
  ['Defend the colleague and say she misunderstood', 'This dismisses her experience.'],
  ['Transfer her to another practice', 'Not needed.'],
  ['Refuse to discuss it', 'Her concerns should be heard.']
 ], a:2,
 k:'Complaints about colleagues: listen, acknowledge, don\'t judge without facts, focus on care, direct to proper channel; report true impairment or danger.'
},
{
 id:'et108', s:'Ethics & communication', d:'Ethics',
 q:'A 45-year-old uninsured man who works as a self-employed landscaper comes to the emergency department with 2 hours of chest tightness that occurred while loading mulch. Serial electrocardiograms and two high-sensitivity troponin measurements are normal, a HEART score places him at low risk, and acute coronary syndrome is ruled out; a stress test is arranged for the following week. During the evaluation, however, his blood pressure is repeatedly 168/102 mm Hg and 164/98 mm Hg, his random glucose is 268 mg/dL, and a hemoglobin A1c drawn in the department returns at 9.6%, establishing new diagnoses of hypertension and type 2 diabetes mellitus. He has not seen a physician in 11 years, has no primary care clinician, and has no prescription coverage. He tells the emergency physician that he earns roughly $38,000 a year, supports two children, pays $700 a month in rent, and that the bill for tonight\'s visit already frightens him; he has heard that insulin costs hundreds of dollars a month and that blood pressure pills must be taken forever. He asks whether, given that his heart attack was ruled out and he feels fine now, he should simply skip the medications and the follow-up and come back only if he has chest pain again. He is motivated, literate, has reliable transportation and a working phone, and lives 10 minutes from a federally qualified health center that offers sliding-scale visits; the hospital has a financial counselor on site during business hours and the state has open enrollment for subsidized coverage beginning in 6 weeks.',
 labs:[['Troponin (x2)','normal'],['Electrocardiogram','no ischemic changes'],['HEART score','low risk'],['Blood pressure','168/102 mm Hg'],['Random glucose','268 mg/dL'],['Hemoglobin A1c','9.6%'],['Insurance','none'],['Annual income','~$38,000, two dependents'],['Nearest FQHC','10 minutes, sliding scale'],['Open enrollment','begins in 6 weeks']],
 ask:'What is the most appropriate response?',
 c:[
  ['Discuss low-cost generic options, connect him with a social worker for charity care, community health centers and insurance eligibility', 'Correct. Physicians should address cost barriers directly: choose inexpensive generics ($4 lists), refer to financial counselors and social work, community health centers (sliding-scale fees), and help with Medicaid or marketplace enrollment. EMTALA requires emergency screening and stabilization regardless of ability to pay.'],
  ['Refuse follow-up because of nonpayment', 'Not ethical.'],
  ['Give him free samples indefinitely', 'Samples are not a sustainable plan.'],
  ['Tell him treatment is unnecessary', 'Treatment is necessary.'],
  ['Admit him to the hospital for free medications', 'Not appropriate use of admission.'],
  ['Prescribe the newest brand-name drugs', 'Cost would prevent adherence.']
 ], a:0,
 k:'Uninsured patients: address costs (generics, social work, community health centers, insurance enrollment); EMTALA covers emergency care.'
},
{
 id:'et109', s:'Ethics & communication', d:'Ethics',
 q:'A 30-year-old woman brings her 4-year-old son to a community health center on a Saturday morning because he has had a fever to 39.2°C for 2 days and has been pulling at his right ear and crying at night. The boy was born in the United States and is eligible for state health insurance, though he is not currently enrolled. At the registration desk the mother becomes visibly uneasy when asked for a home address and a government-issued identification number; she gives a partial address, says she would rather not provide more, and asks the registrar in a low voice whether the information will be shared with immigration authorities. Once in the examination room she tells the clinician through a professional interpreter that she entered the country without authorization 6 years ago, that she is the sole caregiver for the boy and an 18-month-old daughter, and that a neighbor told her that clinics report undocumented parents and that children have been separated from their families after hospital visits. She says she delayed bringing him in for 2 days for this reason and has not filled an antibiotic prescription given at an urgent care center a year ago for the same reason. On examination the boy is alert but uncomfortable, with a temperature of 39.0°C, a bulging, erythematous, immobile right tympanic membrane, no mastoid tenderness, no meningismus and no rash; he needs an oral antibiotic, antipyretics, and a follow-up visit in 2 to 3 days, along with enrollment in coverage and a primary care home.',
 labs:[['Temperature','39.0°C'],['Right tympanic membrane','bulging, erythematous, immobile'],['Mastoid tenderness','absent'],['Meningismus','absent'],['Hydration','adequate, taking fluids'],['Child\'s citizenship','US-born'],['Insurance enrollment','eligible, not enrolled'],['Interpreter','professional, in person'],['Delay in care','2 days, fear of reporting'],['Follow-up needed','2-3 days']],
 ask:'What is the most appropriate response?',
 c:[
  ['Reassure her that the visit is about her son\'s health, that clinicians do not report immigration status, and provide full care', 'Correct. Physicians have a duty to care for patients regardless of immigration status and should not act as immigration agents. Fear of reporting keeps families from care. Medical information is protected; emergency care is required under EMTALA, and many states fund care for children regardless of status.'],
  ['Ask about her immigration status for the chart', 'Not relevant to care.'],
  ['Report her to immigration authorities', 'Not part of the physician\'s role.'],
  ['Treat only if she pays in cash first', 'Not appropriate.'],
  ['Refer her to the emergency department because the clinic cannot see her', 'There is no reason to refuse.'],
  ['Refuse care until she provides an address', 'Care should not be withheld.']
 ], a:0,
 k:'Undocumented patients: provide care, reassure confidentiality, physicians do not enforce immigration law.'
},
{
 id:'et110', s:'Ethics & communication', d:'Ethics',
 q:'A 46-year-old warehouse worker is seen by a physician under contract with his employer for a fitness-for-duty evaluation after a back injury. During the visit the patient mentions that he drinks heavily on weekends and that he has been taking a friend’s oxycodone for pain. His examination shows a healed lumbar strain and he can meet the lifting requirements of his job. The employer’s human resources director calls the physician the next day and asks for "everything you found, including anything about substance use," noting that the company paid for the evaluation.',
 ask:'Which is the most appropriate response by the physician?',
 c:[
  ['Tell the employer he cannot work until he completes an addiction program', 'Imposing a restriction unrelated to his assessed functional capacity exceeds the evaluation’s scope.'],
  ['Send the complete evaluation, including the substance use history, because the employer paid for it', 'Payment does not entitle an employer to the clinical detail of an evaluation.'],
  ['Refuse to send any report because of physician-patient confidentiality', 'The worker agreed to an evaluation whose fitness-for-duty conclusion goes to the employer; withholding that defeats its purpose.'],
  ['Send the full report after removing the patient’s name', 'Removing a name from a single worker’s report does not make it unidentifiable to the employer who requested it.'],
  ['Ask the worker to decide what the employer is told about his function', 'The functional conclusion is the physician’s judgment, not a negotiated disclosure.'],
  ['Report only whether the worker can safely perform the job’s essential functions and any needed restrictions, and address the substance use with the worker directly', 'In an employer-requested evaluation the physician should tell the worker at the outset that the report goes to the employer and is limited to fitness for duty. The employer receives the functional conclusion and restrictions, not the full clinical detail. Hazardous substance use should be discussed with the worker and referred for treatment, with safety-sensitive implications handled through defined channels.']
 ], a:5,
 k:'An employer-requested evaluation yields only fitness-for-duty conclusions and restrictions; clinical details stay confidential and concerns such as substance use are addressed with the worker.'
},
{
 id:'et111', s:'Ethics & communication', d:'Ethics',
 q:'A 49-year-old man with adenocarcinoma of the pancreatic body metastatic to the liver has progressed through first-line FOLFIRINOX and second-line gemcitabine with nab-paclitaxel, with his most recent imaging 2 weeks ago showing new and enlarging hepatic lesions and a rising CA 19-9. His performance status has declined to ECOG 2, his bilirubin is 2.8 mg/dL, his albumin is 2.9 g/dL, and he has lost 11 kg. He arrives at clinic with printed pages from a patient advocacy forum describing an investigational small-molecule inhibitor currently in a phase II trial at an academic center 200 miles away, and reports that a participant posted that his tumor markers halved. He asks his oncologist to obtain the drug for him, saying he will do anything, travel anywhere and pay whatever is needed. The oncologist reviews the protocol and confirms that the trial excludes patients with liver metastases and requires a bilirubin below 1.5 mg/dL and an ECOG status of 0 or 1, so he is ineligible on three counts; the published phase I data in 24 patients showed two partial responses and significant hepatotoxicity. A screening search identifies one open phase I basket trial 40 miles away for which he may qualify and one trial of a cytotoxic agent at his own center. The manufacturer of the investigational drug operates a single-patient expanded access program requiring sponsor agreement, institutional review board approval and regulatory authorization. He has had no discussion of hospice, has a full code status, and says he is not ready to \'stop fighting\'.',
 labs:[['ECOG performance status','2'],['Total bilirubin','2.8 mg/dL'],['Albumin','2.9 g/dL'],['CA 19-9','rising'],['Lines of therapy','two, both progressed'],['Trial eligibility','excluded on 3 criteria'],['Phase I data','2 partial responses in 24 patients'],['Alternative trials','one at 40 miles, one on site'],['Expanded access','available via sponsor request'],['Code status','full; hospice not discussed']],
 ask:'What is the most appropriate response?',
 c:[
  ['Tell him there are no options and stop discussing it', 'Other pathways and goals should be discussed.'],
  ['Enroll him in the trial despite ineligibility', 'Eligibility criteria protect patients and data integrity.'],
  ['Obtain the drug from an overseas website', 'Unregulated sources are unsafe.'],
  ['Discuss the limits of the evidence, look for other trials he qualifies for, and explore expanded-access (compassionate use) if available, while discussing palliative care goals', 'Correct. Physicians should help patients access appropriate trials and explain that phase II drugs have uncertain benefit and risk. Expanded access programs (and Right to Try laws) can provide investigational drugs outside trials for serious conditions when no alternatives exist, with sponsor agreement. Discussions should include goals of care and palliative care.'],
  ['Promise that the drug will work', 'Benefit is uncertain.'],
  ['Change his records so he qualifies', 'Falsifying data is unethical.']
 ], a:3,
 k:'Investigational drug requests: explain uncertainty, seek eligible trials or expanded access, discuss goals and palliative care; never falsify eligibility.'
},
{
 id:'et112', s:'Ethics & communication', d:'Ethics',
 q:'A 38-year-old woman with major depressive disorder has been under the care of the same psychiatrist for 6 years. Her illness began after the birth of her second child and has been severe, with two hospitalizations for suicidal ideation. She has completed adequate trials, each at a maximal tolerated dose for at least 8 weeks, of sertraline, venlafaxine, bupropion and mirtazapine, as well as augmentation with aripiprazole and with lithium, and she completed 16 sessions of cognitive behavioral therapy and later a course of interpersonal therapy. She declined electroconvulsive therapy after reading about memory effects and has no access to a transcranial magnetic stimulation clinic within driving distance. Her current depressive episode has lasted 11 months; she has stopped working as a paralegal, sleeps 11 hours a day, has withdrawn from her children\'s activities, and scores in the severe range on a depression inventory, though she denies active suicidal intent and has no psychotic features. At today\'s visit her psychiatrist raises the possibility of prescribing a medication that carries approval from the regulatory agency for a different indication entirely, and for which the evidence in treatment-resistant depression consists of several small randomized trials and open-label series showing benefit, with a side-effect profile that includes dissociation, transient blood pressure elevation and a potential for misuse. The medication is not approved for depression, is not listed in her insurer\'s formulary for this use, and the manufacturer\'s representative has never discussed this indication with the practice. She asks whether what he is proposing is permitted, whether she is being experimented on, and what he must tell her.',
 labs:[['Current episode duration','11 months'],['PHQ-9 score','22 (severe)'],['Adequate antidepressant trials','4'],['Augmentation trials','aripiprazole, lithium'],['Psychotherapy','CBT 16 sessions, IPT course'],['ECT','declined by patient'],['Suicidal intent','denied'],['Psychotic features','absent'],['Proposed drug approval status','approved for another indication'],['Evidence for proposed use','small randomized trials']],
 ask:'Which statement about off-label prescribing is most accurate?',
 c:[
  ['It is allowed only in children', 'It is used in all age groups.'],
  ['It requires IRB approval', 'Routine off-label prescribing is not research.'],
  ['It is legal and common when supported by evidence; the physician should explain that the use is off-label, the evidence and the risks', 'Correct. FDA approval covers labeled indications, but physicians may prescribe for other uses when supported by evidence and sound judgment (e.g., gabapentin for neuropathic pain, many pediatric uses). Informed consent should include the off-label status, expected benefit, uncertainty and side effects. Manufacturers may not promote off-label uses.'],
  ['Disclosure of off-label status is not needed', 'Patients should be informed.'],
  ['Manufacturers can freely advertise off-label uses', 'Manufacturer promotion is restricted.'],
  ['It is illegal for physicians', 'Physicians may prescribe off-label.']
 ], a:2,
 k:'Off-label prescribing: legal with evidence; disclose off-label status, evidence and risks; manufacturers cannot promote it.'
},
{
 id:'et113', s:'Ethics & communication', d:'Ethics',
 q:'A 66-year-old man with heart failure with reduced ejection fraction lives on a farm 90 minutes from the nearest cardiology clinic and has a scheduled 3-month follow-up by video visit. He was hospitalized 4 months ago with volume overload, was discharged on sacubitril-valsartan, carvedilol, spironolactone and empagliflozin, and has since been weighing himself daily and recording his weights in a notebook. Before the visit begins, the cardiologist reviews her institution\'s requirements for this type of encounter: confirming the patient\'s identity and his physical location at the time of the visit, confirming that she is licensed in the state where he is physically located, documenting that he consents to receive care this way after being told what the format can and cannot accomplish, and using a platform that meets privacy and security standards rather than a consumer video application. The patient joins from his kitchen using a tablet his daughter set up. He asks two questions at the outset: whether his wife may sit beside him during the visit, since she manages his medication box and knows his weights better than he does, and whether the conversation is private, because he is not sure whether the company that makes the video application can hear what he says or whether anyone else in the clinic can see the call. He also mentions that his ankles have been puffier for a week and his weight has risen 4 pounds, and asks whether the physician can \'check his heart\' over the camera.',
 labs:[['Ejection fraction','32%'],['Weight change','+4 lb over 1 week'],['Daily weights','recorded in notebook'],['Current medications','4-drug guideline therapy'],['Distance to clinic','90 minutes'],['Patient location','home, in state'],['Platform','institution-approved, secure'],['Consent for telehealth','not yet obtained'],['Person requested present','wife, caregiver'],['Last hospitalization','4 months ago']],
 ask:'Which practice is most appropriate?',
 c:[
  ['Record the visit without telling him', 'Recording needs consent.'],
  ['Confirm identity and location, obtain consent for telehealth, use a secure platform, ask whom he wants present, and explain limits such as the inability to do a full exam', 'Correct. Telemedicine follows the same standards of care, confidentiality and consent as in-person visits. Physicians should verify identity and location (licensing and emergency planning), use HIPAA-compliant platforms, document consent, respect the patient\'s choices about who is present and arrange in-person care when needed.'],
  ['Skip consent because it is a follow-up', 'Consent should be documented as required.'],
  ['Assume the standard of care is lower for telehealth', 'The same standard applies.'],
  ['Refuse to let his wife join', 'The patient may choose to include her.'],
  ['Use any public social media video app', 'Use a secure platform.']
 ], a:1,
 k:'Telemedicine: same standard of care; verify identity/location, consent, secure platform, patient chooses who is present.'
},
{
 id:'et114', s:'Ethics & communication', d:'Behavioral science',
 q:'An 86-year-old retired engineer is seen in the urology clinic to be told the results of a cystoscopy and biopsy performed for 3 months of painless gross hematuria, which show a high-grade urothelial carcinoma invading the lamina propria. He lives alone in his own apartment, manages his own finances and medications, drives short distances in daylight, and his cognition was formally assessed 4 months ago with a Montreal Cognitive Assessment score of 27 out of 30. He has severe bilateral sensorineural hearing loss and normally wears hearing aids, but he left them at home today because one battery died and he did not want to miss the appointment; he reads newspapers and books daily without difficulty and writes legible notes. The appointment is at 4:15 PM in a small room facing a busy corridor, with the door propped open, an overhead paging system audible, and the physician seated at a computer with his back partly turned while typing. His 58-year-old daughter accompanies him. Each time the physician asks the patient a question, the daughter answers first, saying \'he won\'t remember\' or \'I handle all that\', and twice she states that he would never want surgery. The patient watches the physician\'s face, nods repeatedly, and says \'yes, yes\' when asked whether he understands, but when asked a few minutes later what the biopsy showed, he says he thinks they found an infection and that he is here to get antibiotics. He has not been offered written material, and no amplification device has been requested, although the clinic keeps a pocket amplifier at the nursing station.',
 labs:[['Age','86 years'],['MoCA score (4 months ago)','27/30'],['Hearing aids','left at home'],['Reading ability','intact, reads daily'],['Room conditions','door open, corridor noise, 4:15 PM'],['Physician position','partly turned, typing'],['Daughter\'s behavior','answers on his behalf'],['Patient\'s teach-back','believes he has an infection'],['Pocket amplifier','available at nursing station'],['Decision-making capacity','no evidence of impairment']],
 ask:'What is the most appropriate way to communicate with him?',
 c:[
  ['Assume his nodding means he understands', 'Nodding does not confirm understanding.'],
  ['Speak only to the daughter', 'The patient should be addressed directly.'],
  ['Shout so he can hear', 'Shouting distorts speech.'],
  ['Postpone telling him about the diagnosis indefinitely', 'He has a right to the information.'],
  ['Face him in a quiet, well-lit room, speak slowly in a low pitch, use a pocket amplifier or written notes, and check understanding with teach-back while addressing him directly', 'Correct. For hearing loss: reduce background noise, face the patient so he can lip-read, speak clearly and slowly at a lower pitch (do not shout), use assistive devices or written communication, and confirm understanding with teach-back. Speak to the patient, not the family member, unless he chooses otherwise.'],
  ['Use complex medical terms to be precise', 'Plain language is preferred.']
 ], a:4,
 k:'Hearing loss: face patient, quiet room, slow low-pitched speech, amplifier/written notes, teach-back; address the patient directly.'
},
{
 id:'et115', s:'Ethics & communication', d:'Ethics',
 q:'An orthopedic surgeon in a five-physician private practice is a 20% owner of an outpatient imaging center located in the same building, from which she receives quarterly distributions proportional to the center\'s profits; MRI scans performed there generate substantially more revenue per study than the practice\'s professional fees for an office visit. She announces at a partners\' meeting a new policy for her own panel: every patient presenting with knee pain will be scheduled for an MRI at the center before any other intervention, including patients whose history and weight-bearing radiographs already demonstrate typical tricompartmental osteoarthritis with joint space narrowing, osteophytes and subchondral sclerosis, and for whom guidelines recommend an initial trial of physical therapy, weight management and analgesia, with advanced imaging reserved for mechanical symptoms, suspected ligamentous or meniscal injury requiring surgery, or failure of conservative management. She notes that MRI \'reassures patients\' and \'documents the pathology\'. A partner remarks approvingly that the policy will increase the center\'s volume and the practice\'s income by an estimated $300,000 a year, adding that patients \'won\'t mind, they like getting scans\', and that other groups in the region do the same. The practice\'s patients are not told of the ownership interest, the referral slips list only the center\'s name, and two other independent imaging facilities within 10 minutes accept the same insurers at lower patient cost-sharing. Several of her patients have high-deductible plans under which an MRI would cost them $900 out of pocket, and federal self-referral and anti-kickback statutes apply to the arrangement.',
 labs:[['Ownership stake','20% of imaging center'],['Compensation','profit-proportional distributions'],['Proposed policy','MRI for all knee pain before therapy'],['Guideline recommendation','conservative care first for osteoarthritis'],['Projected additional revenue','~$300,000/year'],['Disclosure to patients','none'],['Alternative facilities','two within 10 minutes, lower cost-sharing'],['Patient out-of-pocket cost','up to $900 per MRI'],['Applicable law','federal self-referral and anti-kickback statutes'],['Radiographic findings in typical patients','diagnostic of osteoarthritis']],
 ask:'Which statement best describes the ethical problem and the appropriate response?',
 c:[
  ['Patients do not need to know about her ownership', 'Disclosure is expected.'],
  ['There is no conflict because MRI is safe', 'Unneeded tests have costs and harms (incidental findings).'],
  ['It is a financial conflict of interest (self-referral) that can lead to overuse; she should order imaging only when indicated, disclose her ownership, offer other facilities, and follow self-referral laws', 'Correct. Self-referral to facilities in which the physician has a financial interest raises costs and the risk of unnecessary testing. U.S. law (Stark law, Anti-Kickback Statute) restricts self-referral for many services. Ethical practice: put patients first, order tests based on evidence, disclose financial interests and give patients a choice of facility.'],
  ['She should order more MRIs to improve diagnosis for everyone', 'Imaging should be evidence-based.'],
  ['It is acceptable as long as insurance pays', 'Payment source does not remove the conflict.'],
  ['She must sell her share before seeing any patient', 'Disclosure and appropriate use are the key steps; laws vary.']
 ], a:2,
 k:'Self-referral conflict of interest: order only indicated tests, disclose ownership, offer alternatives, follow Stark/Anti-Kickback rules.'
},
{
 id:'et116', s:'Ethics & communication', d:'Ethics',
 q:'A third-year medical student is in the second week of her surgery clerkship on an inpatient service. At 7:30 PM a second-year resident, hurrying to finish before a case, hands her a consent form and asks her to obtain written informed consent from a 58-year-old man with cellulitis and difficult peripheral access for placement of a right internal jugular central venous catheter, which the resident plans to perform later that evening under ultrasound guidance. The resident adds, \'And just introduce yourself as Doctor, it makes the patients more comfortable and saves a whole conversation about who\'s who.\' The student has read about the procedure and watched two central lines placed but has never placed one, has not been trained in the specific risks and alternatives, and is not credentialed to perform or supervise it. The patient is alert, fully oriented, speaks English fluently, has no cognitive impairment, and is not in distress or sedated. When the student enters the room with the form, he puts down his phone, looks at her short white coat and asks, \'Are you the one doing this? Have you done many of these?\' He then asks what could go wrong, whether there is any other way to give him the antibiotics, and whether he can wait until morning to decide. The attending surgeon is in the building and reachable by pager; the resident is scrubbing in and has asked not to be interrupted unless it is urgent.',
 labs:[['Student year','third year, week 2 of clerkship'],['Procedure','right internal jugular central line'],['Student\'s experience','observed two, performed none'],['Credentialing','not credentialed for procedure'],['Patient orientation','alert, fully oriented'],['Sedation','none'],['Language','fluent English'],['Attending availability','in building, reachable by pager'],['Resident\'s instruction','introduce self as \'Doctor\''],['Patient\'s questions','risks, alternatives, timing']],
 ask:'What is the most appropriate response by the student?',
 c:[
  ['Have the patient sign without explanation', 'Consent requires understanding.'],
  ['Introduce herself as "Doctor" as instructed', 'Misrepresentation is dishonest.'],
  ['Refuse to talk to the patient', 'She can participate honestly.'],
  ['Obtain consent alone without answering questions', 'Consent requires answering questions.'],
  ['Introduce herself as a medical student, be honest about her experience, and involve the supervising physician for the consent discussion', 'Correct. Students must identify themselves accurately; patients have the right to know who is caring for them and to refuse student involvement. Informed consent for procedures should be obtained by someone able to answer questions about the procedure, usually the person performing it. Honesty supports trust.'],
  ['Say she has done many procedures', 'Lying is unethical.']
 ], a:4,
 k:'Students: identify themselves accurately, be honest about experience; consent by someone able to explain the procedure.'
},
{
 id:'gi119', s:'Gastrointestinal', d:'Histology',
 q:'A histology student examines a hematoxylin and eosin-stained longitudinal section of human ileum at high power, concentrating on the bases of the crypts of Lieberkühn below the level of the mitotic transit-amplifying zone. There she identifies a distinctive population of broad-based, pyramidal cells wedged between columnar absorptive cells and interspersed with slender crypt base columnar stem cells; each has a basally located nucleus, prominent basophilic cytoplasm rich in rough endoplasmic reticulum, a well-developed supranuclear Golgi apparatus, and most strikingly an apical cytoplasm packed with large, refractile, intensely eosinophilic secretory granules oriented toward the crypt lumen. She notes that these cells are numerous in this section, are present but far fewer in a comparison section of duodenum, and are essentially absent in a section of normal colon; in a fourth section taken from a patient with long-standing ulcerative colitis they appear in the left colon as a metaplastic change. Electron micrographs provided with the slide set show the granules to be electron-dense and membrane-bound, and immunohistochemistry stains them for lysozyme and for small cationic cysteine-rich peptides. The accompanying reading assignment is a paper reporting that loss-of-function polymorphisms in a cytosolic bacterial peptidoglycan sensor and in a core autophagy gene produce abnormal granule morphology and impaired secretion by these cells, reduced killing of invading enteric bacteria, and an increased risk of a transmural, skip-lesion inflammatory bowel disease that characteristically involves the terminal ileum.',
 labs:[['Cell shape','pyramidal, broad-based at crypt base'],['Granules','large, apical, intensely eosinophilic'],['Granule ultrastructure','electron-dense, membrane-bound'],['Immunostaining','lysozyme and cationic peptides'],['Abundance in ileum','high'],['Abundance in duodenum','low'],['Abundance in normal colon','absent'],['Finding in chronic colitis','metaplastic appearance in left colon'],['Implicated genes','NOD2, ATG16L1'],['Associated disease','transmural ileal inflammatory bowel disease']],
 ask:'What do these cells secrete?',
 c:[
  ['IgA', 'Plasma cells make IgA; epithelium transports it.'],
  ['Bicarbonate-rich mucus', 'Brunner glands secrete this in the duodenum.'],
  ['Mucin', 'Goblet cells secrete mucus.'],
  ['Defensins, lysozyme and other antimicrobial peptides', 'Correct. Paneth cells at crypt bases secrete α-defensins, lysozyme and phospholipase A2 to control gut bacteria, and support intestinal stem cells. Defects (NOD2, ATG16L1) are linked to ileal Crohn disease. Goblet cells make mucus; enteroendocrine cells make hormones (CCK, secretin, GIP); M cells sample antigen over Peyer patches.'],
  ['Intrinsic factor', 'Gastric parietal cells make it.'],
  ['Secretin', 'S cells make secretin.']
 ], a:3,
 k:'Paneth cells: crypt bases, eosinophilic granules, defensins and lysozyme; NOD2/ATG16L1 defects in Crohn disease.'
},
{
 id:'gi120', s:'Gastrointestinal', d:'Pathology',
 q:'A 52-year-old woman presents with 2 years of relentless generalized itching that is worst at night and in the palms and soles, severe enough that she scratches until she bleeds and sleeps only 4 hours; antihistamines have not helped. She also describes profound fatigue unrelated to activity, a persistently dry, gritty sensation in both eyes requiring hourly artificial tears, and a dry mouth that makes her carry water and sip while eating. She has had no abdominal pain, fever, rigors, jaundice, pale stools, dark urine or weight loss, and no prior biliary surgery or pancreatitis. She takes no medications other than the antihistamines, drinks no alcohol, has no risk factors for viral hepatitis and no family history of liver disease, though her sister has hypothyroidism and her mother has rheumatoid arthritis. On examination she is anicteric but has diffuse hyperpigmentation of the skin, most marked in sun-exposed areas and around excoriations, together with multiple linear excoriations over the back and shins, soft yellow plaques on both upper eyelids and xanthomas over the extensor tendons of the hands, and a firm liver edge palpable 4 cm below the right costal margin; the spleen is just palpable, there is no ascites, no asterixis, no spider angiomata and no Kayser-Fleischer ring on slit-lamp examination. Abdominal ultrasonography shows a normal-caliber common bile duct of 4 mm with no intrahepatic duct dilation, no stones and no mass, and magnetic resonance cholangiopancreatography shows a normal biliary tree with no beading or strictures. Liver biopsy shows a dense portal lymphoplasmacytic infiltrate with florid duct lesions destroying small and medium interlobular bile ducts, non-caseating epithelioid granulomas adjacent to damaged ducts, ductopenia in several portal tracts and stage 2 fibrosis, with no steatosis, no iron and no alpha-1 antitrypsin globules.',
 labs:[['Alkaline phosphatase','620 U/L'],['Gamma-glutamyl transferase','480 U/L'],['Total bilirubin','1.4 mg/dL'],['ALT / AST','68 / 54 U/L'],['Total cholesterol','310 mg/dL'],['IgM','elevated'],['Antimitochondrial antibody','positive (1:320)'],['Antinuclear antibody','positive, speckled'],['MRCP','normal biliary tree'],['Biopsy','florid duct lesions with granulomas, ductopenia']],
 ask:'What is the first-line treatment, and what complication should be screened for?',
 c:[
  ['Corticosteroids; colorectal cancer', 'Steroids treat autoimmune hepatitis; colon cancer screening is linked to PSC with UC.'],
  ['Ursodeoxycholic acid; osteoporosis and fat-soluble vitamin deficiency', 'Correct. Primary biliary cholangitis is an autoimmune destruction of small intrahepatic bile ducts in middle-aged women (AMA against pyruvate dehydrogenase E2), with pruritus, fatigue, hypercholesterolemia and xanthomas, and associations with Sjögren and Hashimoto. Ursodiol slows progression; obeticholic acid is second-line. Cholestasis reduces vitamin D/A/E/K absorption, and osteoporosis is common.'],
  ['ERCP stenting; cholangiocarcinoma', 'Large ducts are normal; that fits PSC.'],
  ['Antivirals; HCC', 'Not viral.'],
  ['Cholecystectomy; gallbladder cancer', 'Not indicated.'],
  ['Phlebotomy; hepatocellular carcinoma', 'That treats hemochromatosis.']
 ], a:1,
 k:'PBC: middle-aged women, AMA+, small intrahepatic duct destruction with granulomas, pruritus, ↑ cholesterol; ursodiol; screen bone density, ADEK.'
},
{
 id:'gi121', s:'Gastrointestinal', d:'Biochemistry',
 q:'A 7-month-old boy is evaluated for poor weight gain, frequent bulky stools and swelling of his legs and face. He was born at term and fed formula based on hydrolyzed protein for the first 4 months, during which he grew well; since he was switched to standard cow-milk formula and solid foods, his growth has slowed. He has no vomiting, cough or recurrent infections. Weight is below the 3rd percentile. There is pitting edema of the legs and puffy eyelids. Sweat chloride is normal. Duodenal fluid collected during endoscopy shows almost no trypsin, chymotrypsin or carboxypeptidase activity, and pancreatic lipase and amylase are low-normal. When a small amount of a brush-border enzyme purified from normal intestine is added to his duodenal fluid in the laboratory, trypsin, chymotrypsin and carboxypeptidase activities all rise to normal. Duodenal mucosal biopsy shows normal villi.',
 labs:[['Serum albumin','1.9 g/dL'],['Hemoglobin','9.4 g/dL'],['Serum cholesterol','Normal'],['Urine protein','Negative'],['Fecal elastase','Normal'],['Anti-tissue transglutaminase IgA','Negative']],
 ask:'Which enzyme is most likely deficient?',
 c:[
  ['Enteropeptidase (enterokinase), the duodenal brush-border enzyme that converts trypsinogen to trypsin', 'Correct. Pancreatic proteases are secreted as inactive zymogens. Duodenal enteropeptidase cleaves trypsinogen to trypsin, which then activates more trypsinogen, chymotrypsinogen, proelastase and procarboxypeptidases (and colipase). Congenital enteropeptidase deficiency causes protein malabsorption, hypoproteinemia with edema, anemia and failure to thrive, which improves with protein hydrolysate formula and pancreatic enzyme supplements. Adding enteropeptidase to his fluid restored all activity, and pancreatic acinar function (fecal elastase, lipase) is otherwise preserved.'],
  ['Lactase on the brush border', 'Lactase deficiency causes osmotic diarrhea and gas, not hypoalbuminemia.'],
  ['CFTR chloride channel activity in pancreatic ducts', 'Cystic fibrosis lowers all pancreatic enzymes (including lipase and fecal elastase) and the sweat chloride is normal.'],
  ['Pancreatic lipase', 'Lipase is low-normal, and lipase deficiency would cause steatorrhea, not low albumin from protein loss.'],
  ['Tissue transglutaminase in the mucosa', 'Celiac serology is negative and the villi are normal.'],
  ['Trypsinogen, because of a mutation in the PRSS1 gene', 'Gain-of-function PRSS1 variants cause hereditary pancreatitis; adding enteropeptidase would not restore activity if trypsinogen were absent.'],
  ['α1-Antitrypsin in the intestinal lumen', 'α1-Antitrypsin is a protease inhibitor; its absence would not block protease activation.']
 ], a:0,
 k:'Zymogen activation: duodenal enteropeptidase → trypsinogen → trypsin, which activates other proenzymes. Deficiency → protein malabsorption, edema, FTT; protects pancreas from autodigestion.'
},
{
 id:'gi122', s:'Gastrointestinal', d:'Immunology',
 q:'A 60-year-old woman with a 12-year history of vitiligo affecting the hands and periorbital skin and Hashimoto thyroiditis on levothyroxine presents with 8 months of progressive fatigue, breathlessness on exertion, and a burning, tingling sensation in both feet that has spread to the mid-calf, with new unsteadiness walking in the dark. She has no abdominal pain, no dyspepsia, no weight loss, no melena, no diarrhea and no history of gastric surgery, and she takes no metformin or proton pump inhibitor. Her diet includes meat and dairy and she takes no supplements. On examination she is pale with mild scleral icterus, has a smooth, depapillated beefy-red tongue, patches of depigmented skin on both hands, reduced vibration sense at both ankles, impaired joint position sense in the great toes, absent ankle jerks with brisk knee jerks and bilateral extensor plantar responses, and a positive Romberg sign. Her hemoglobin is 9.2 g/dL with a mean corpuscular volume of 118 fL, the peripheral smear shows oval macrocytes and hypersegmented neutrophils, her vitamin B12 is 94 pg/mL, methylmalonic acid and homocysteine are elevated, and folate is normal; lactate dehydrogenase and indirect bilirubin are raised with a low haptoglobin, and the reticulocyte count is inappropriately low. Anti-intrinsic factor and anti-parietal cell antibodies are both positive. Her fasting serum gastrin is 1,180 pg/mL with a gastric pH of 7.1 on aspiration, and chromogranin A is elevated. Upper endoscopy shows a markedly thinned, pale gastric body and fundic mucosa with flattening and loss of rugal folds and visible submucosal vessels, while the antrum appears entirely normal; biopsies show near-complete loss of oxyntic glands and parietal cells with intestinal metaplasia, pseudopyloric metaplasia, a lymphoplasmacytic infiltrate and linear and micronodular enterochromaffin-like cell hyperplasia, with no Helicobacter organisms identified.',
 labs:[['Hemoglobin / MCV','9.2 g/dL / 118 fL'],['Vitamin B12','94 pg/mL'],['Methylmalonic acid / homocysteine','both elevated'],['Folate','normal'],['Anti-intrinsic factor antibody','positive'],['Anti-parietal cell antibody','positive'],['Fasting gastrin','1,180 pg/mL'],['Gastric aspirate pH','7.1'],['Endoscopy','atrophic body and fundus, normal antrum'],['Biopsy','parietal cell loss, ECL hyperplasia, no H. pylori']],
 ask:'Which statement best explains the high gastrin?',
 c:[
  ['Loss of acid from parietal cell destruction removes somatostatin-mediated feedback on antral G cells', 'Correct. Autoimmune metaplastic atrophic gastritis (type A) targets parietal cells in the body/fundus (antibodies to H+/K+-ATPase and intrinsic factor), causing achlorhydria, pernicious anemia and hypergastrinemia. Gastrin stimulates ECL cells, raising the risk of gastric carcinoid tumors; risk of gastric adenocarcinoma also rises. H. pylori gastritis affects the antrum first.'],
  ['Kidney failure reducing gastrin clearance', 'Not the main cause here.'],
  ['PPI use', 'No PPI use described; the cause is autoimmune.'],
  ['H. pylori infection of the antrum', 'The antrum is spared here.'],
  ['Antibodies stimulating G cells', 'Not the mechanism.'],
  ['A gastrinoma in the pancreas', 'Gastrinoma causes high acid and ulcers.']
 ], a:0,
 k:'Autoimmune gastritis: anti-parietal cell/IF, body/fundus atrophy, achlorhydria → ↑ gastrin, pernicious anemia, ECL hyperplasia/carcinoid.'
},
{
 id:'gi123', s:'Gastrointestinal', d:'Pathology',
 q:'Two patients undergo cholecystectomy within a week of each other, and the retrieved stones are examined together in the pathology laboratory. Patient 1 is a 42-year-old woman who weighed 142 kg before a Roux-en-Y gastric bypass performed 11 months ago and has since lost 48 kg, averaging more than 1.5 kg a week for the first 6 months; she was not given ursodeoxycholic acid prophylaxis. She has four children, used a combined oral contraceptive for 12 years, and has a family history of gallstones in her mother and both sisters. Over the past 3 months she has had repeated episodes of severe right upper quadrant pain radiating to the right scapula beginning 30 to 60 minutes after fatty meals and lasting 2 to 4 hours, with nausea; ultrasound showed three mobile stones with posterior acoustic shadowing and no wall thickening or pericholecystic fluid, and her liver enzymes and bilirubin were normal. Her stones are 1.5 to 2.2 cm, pale yellow, faceted, with a cut surface showing radiating crystalline structure, and they were radiolucent on preoperative plain radiography. Patient 2 is a 28-year-old man with homozygous sickle cell disease who has required transfusion for recurrent vaso-occlusive crises and has a baseline hemoglobin of 8.1 g/dL, a reticulocyte count of 9%, an unconjugated bilirubin of 3.2 mg/dL, an undetectable haptoglobin and a lactate dehydrogenase of 540 U/L. He presented with 2 days of right upper quadrant pain, fever and a positive Murphy sign. His gallbladder contained dozens of small, irregular, jet-black, glassy stones measuring 2 to 5 mm that were clearly visible on preoperative plain radiography, and which on chemical analysis consist largely of calcium bilirubinate polymers with little cholesterol.',
 labs:[['Patient 1 weight loss','48 kg in 11 months'],['Patient 1 stones','1.5-2.2 cm, pale yellow, radiolucent'],['Patient 1 liver enzymes','normal'],['Patient 1 ursodeoxycholic acid prophylaxis','not given'],['Patient 2 hemoglobin','8.1 g/dL'],['Patient 2 reticulocytes','9%'],['Patient 2 unconjugated bilirubin','3.2 mg/dL'],['Patient 2 haptoglobin','undetectable'],['Patient 2 LDH','540 U/L'],['Patient 2 stones','2-5 mm, black, radiopaque, calcium bilirubinate']],
 ask:'Which statement best explains the difference in stone types?',
 c:[
  ['Patient 1 has brown stones from infection', 'Her stones are cholesterol.'],
  ['Patient 2 has stones from high bile acids', 'Hemolysis is the cause.'],
  ['Cholesterol stones are usually radiopaque', 'Most cholesterol stones are radiolucent.'],
  ['Fibrates protect against cholesterol stones', 'Fibrates increase cholesterol stone risk.'],
  ['Both patients have cholesterol stones', 'Patient 2 has pigment stones.'],
  ['Patient 1 has cholesterol supersaturation of bile; patient 2 has excess unconjugated bilirubin from chronic hemolysis forming calcium bilirubinate', 'Correct. Cholesterol stones (most common) form when bile has excess cholesterol relative to bile acids and lecithin, or with gallbladder stasis: female, obesity, pregnancy, estrogen, rapid weight loss, fibrates, Native American ancestry. Black pigment stones come from hemolysis or cirrhosis; brown pigment stones form in infected bile ducts (bacterial β-glucuronidase, parasites).']
 ], a:5,
 k:'Cholesterol stones: obesity, female, estrogen, rapid weight loss, fibrates; radiolucent. Black pigment: hemolysis/cirrhosis; brown: biliary infection.'
},
{
 id:'gi124', s:'Gastrointestinal', d:'Physiology',
 q:'A physiologist studies salivary secretion in healthy adult volunteers using cannulation of Stensen duct to collect pure parotid saliva under standardized conditions. At rest, with no stimulation, the flow rate is 0.05 mL/min per gland and the collected saliva has a sodium concentration of 8 mEq/L, chloride 12 mEq/L, potassium 32 mEq/L and bicarbonate 10 mEq/L, with a measured osmolality of 85 mOsm/kg against a plasma osmolality of 290 mOsm/kg. When secretion is stimulated by chewing a tasteless paraffin block, the flow rate rises twenty-fold to 1.0 mL/min per gland and the composition shifts: sodium rises to 55 mEq/L and chloride to 50 mEq/L, potassium falls to 18 mEq/L, bicarbonate rises to 40 mEq/L, and the osmolality rises to 180 mOsm/kg, approaching but never reaching that of plasma; at no flow rate, however high, does the saliva become isotonic or hypertonic. Micropuncture of the acinar lumen in an animal preparation shows the primary secretion there to be essentially isotonic with plasma and similar in sodium and chloride, regardless of flow rate, indicating that the final composition is generated downstream. Perfusing the duct system with ouabain or with an epithelial sodium channel blocker abolishes the modification of the primary fluid. A separate volunteer is given an oral antimuscarinic agent for overactive bladder and reports a dry mouth; his stimulated parotid flow rate falls to 0.08 mL/min per gland. The investigators note that the ductal epithelium has very few aquaporin water channels compared with the acini, and they ask the students to explain why the final saliva is hypotonic at every flow rate and why it approaches plasma tonicity as flow increases.',
 labs:[['Resting flow rate','0.05 mL/min per gland'],['Resting saliva sodium','8 mEq/L'],['Resting saliva potassium','32 mEq/L'],['Resting saliva osmolality','85 mOsm/kg'],['Stimulated flow rate','1.0 mL/min per gland'],['Stimulated saliva sodium','55 mEq/L'],['Stimulated saliva potassium','18 mEq/L'],['Stimulated saliva osmolality','180 mOsm/kg'],['Acinar primary secretion','isotonic with plasma'],['Ductal water permeability','very low (few aquaporins)']],
 ask:'Which explanation best accounts for the hypotonic saliva?',
 c:[
  ['Sympathetic stimulation is the main driver of watery saliva', 'Parasympathetic is the main driver.'],
  ['Aldosterone increases salivary sodium', 'Aldosterone increases Na+ reabsorption, lowering salivary sodium.'],
  ['Ducts secrete water', 'Ducts are water-impermeable.'],
  ['Ductal cells reabsorb Na+ and Cl− more than water because the ducts are relatively impermeable to water', 'Correct. Acinar cells make an isotonic plasma-like fluid; ductal cells reabsorb Na+ and Cl− and secrete K+ and HCO3−, and because ducts are water-impermeable, saliva becomes hypotonic. At high flow, there is less time for modification, so saliva is closer to plasma. Salivary secretion is driven mainly by parasympathetic (M3) stimulation; anticholinergics cause dry mouth. Saliva contains α-amylase, lingual lipase and IgA.'],
  ['Saliva is hypertonic at high flow', 'It remains hypotonic.'],
  ['Acinar cells secrete hypotonic fluid directly', 'Acinar fluid is isotonic.']
 ], a:3,
 k:'Saliva: isotonic acinar fluid, ducts reabsorb Na/Cl and secrete K/HCO3 (water-impermeable) → hypotonic; high flow → closer to plasma; parasympathetic M3.'
},
{
 id:'gi125', s:'Gastrointestinal', d:'Anatomy',
 q:'Two patients are seen in a colorectal clinic on the same afternoon. Patient 1 is a 46-year-old man with a 3-month history of painless, bright red blood that drips into the toilet bowl after defecation and streaks the toilet paper, with no blood mixed within the stool and no change in bowel habit or weight; he reports a sensation of incomplete evacuation and occasional mucus discharge and pruritus. He strains at stool, sits on the toilet reading for 20 minutes at a time, and eats little fiber. On examination the perianal skin is normal and no lesion is visible externally at rest; anoscopy shows three soft, bluish, bulging vascular cushions covered by pink, glistening, non-keratinized mucosa in the left lateral, right anterior and right posterior positions, located proximal to the pectinate line, which prolapse with Valsalva and reduce spontaneously. Gentle palpation and even grasping of these cushions with forceps produces no pain whatsoever, only a vague sensation of fullness. Patient 2 is a 34-year-old woman who, 2 days ago, while straining to lift a heavy box, felt a sudden tearing sensation at the anus followed by the appearance of a lump that has been constantly and severely painful since, rated 9 out of 10, worse on sitting and defecation, and has kept her awake. On examination there is a tense, tender, bluish-purple 1.5 cm nodule at the anal verge covered by squamous, keratinized skin continuous with the perianal skin, distal to the pectinate line; the lightest touch with a cotton swab provokes severe pain, and she withdraws, so examination is completed after local anesthetic infiltration, which abolishes the tenderness.',
 labs:[['Patient 1 bleeding','painless, bright red, after defecation'],['Patient 1 lesion location','proximal to pectinate line'],['Patient 1 covering','pink non-keratinized mucosa'],['Patient 1 response to grasping','no pain'],['Patient 1 prolapse','with Valsalva, reduces spontaneously'],['Patient 2 onset','sudden, during straining'],['Patient 2 pain','severe, 9/10, constant'],['Patient 2 lesion location','distal to pectinate line, anal verge'],['Patient 2 covering','keratinized squamous skin'],['Patient 2 response to local anesthetic','tenderness abolished']],
 ask:'Which statement about the anatomy of these lesions is most accurate?',
 c:[
  ['Both lesions are above the pectinate line', 'External hemorrhoids are below it.'],
  ['External hemorrhoids drain to the portal system', 'They drain to the systemic circulation.'],
  ['Patient 1\'s lesions arise above the pectinate line with visceral innervation; patient 2\'s arise below it with somatic (pudendal) innervation', 'Correct. Internal hemorrhoids (above the pectinate line) are covered by columnar mucosa with visceral innervation, so they are painless and bleed; they drain to the superior rectal vein (portal system). External hemorrhoids (below) are covered by squamous epithelium with somatic innervation (inferior rectal branch of pudendal nerve), so thrombosis is painful; they drain to the inferior rectal vein (caval system). Above the line: adenocarcinoma, internal iliac nodes; below: squamous cell carcinoma, superficial inguinal nodes.'],
  ['Internal hemorrhoids are covered by squamous epithelium', 'They are covered by columnar epithelium.'],
  ['Patient 1\'s lesions drain to superficial inguinal nodes', 'Above the line drains to internal iliac nodes.'],
  ['Patient 2\'s lesions are painless', 'External thrombosed hemorrhoids are very painful.']
 ], a:2,
 k:'Pectinate line: above = internal hemorrhoids (painless, columnar, portal drainage, internal iliac nodes); below = external (painful, pudendal, superficial inguinal).'
},
{
 id:'gi126', s:'Gastrointestinal', d:'Pathology',
 q:'A 44-year-old woman with a body mass index of 33 kg/m² and three prior pregnancies presents with 18 hours of constant right upper quadrant pain that began 2 hours after a fried chicken dinner. She has had several previous episodes of similar pain over the past year, each lasting 2 to 4 hours and resolving spontaneously, but this episode has not abated, has steadily intensified, radiates to the tip of the right scapula, and is accompanied by anorexia, persistent nausea and three episodes of non-bilious vomiting. She has had no change in the color of her urine or stools, no pruritus and no prior jaundice. On examination her temperature is 38.6°C, heart rate 104/min and blood pressure 126/78 mm Hg. She lies still and is reluctant to move. There is marked tenderness with voluntary guarding in the right upper quadrant, and when the examiner\'s fingers are held beneath the right costal margin and she is asked to take a deep breath, she halts inspiration abruptly with a gasp of pain; the same maneuver on the left produces no discomfort. There is no jaundice, no palpable mass, no rebound tenderness elsewhere and no ascites. Her white cell count is 15,400/µL with 88% neutrophils and a C-reactive protein of 96 mg/L, while her total and direct bilirubin, alkaline phosphatase, gamma-glutamyl transferase, aminotransferases, lipase and amylase are all within normal limits. Right upper quadrant ultrasonography shows multiple mobile echogenic stones with posterior acoustic shadowing in the gallbladder including one 1.8 cm stone impacted in the gallbladder neck that does not move with repositioning, a gallbladder wall thickness of 6 mm, a rim of pericholecystic fluid, and reproduction of maximal tenderness when the transducer is pressed over the gallbladder; the common bile duct measures 4 mm and the intrahepatic ducts are not dilated.',
 labs:[['Temperature','38.6°C'],['WBC','15,400/µL with 88% neutrophils'],['C-reactive protein','96 mg/L'],['Total and direct bilirubin','normal'],['Alkaline phosphatase / GGT','normal'],['Aminotransferases','normal'],['Lipase / amylase','normal'],['Gallbladder wall thickness','6 mm'],['Impacted stone','1.8 cm at gallbladder neck'],['Common bile duct','4 mm, not dilated']],
 ask:'What is the main initiating mechanism of this condition?',
 c:[
  ['A stone in the common bile duct with jaundice', 'That is choledocholithiasis/cholangitis; bilirubin is normal here.'],
  ['Sphincter of Oddi dysfunction', 'Not the cause.'],
  ['Viral infection of the gallbladder', 'Not typical.'],
  ['Gallstone ileus from a fistula', 'That causes small bowel obstruction.'],
  ['Pancreatic duct obstruction', 'That causes pancreatitis.'],
  ['A stone obstructs the cystic duct, causing gallbladder distension, inflammation and possible secondary infection', 'Correct. Acute calculous cholecystitis follows cystic duct obstruction: distension, chemical inflammation (lysolecithin) and ischemia, with secondary bacterial infection (E. coli, Klebsiella, Enterococcus). Bilirubin is usually normal because the common bile duct is open. HIDA scan shows non-filling of the gallbladder. Treatment: antibiotics and early cholecystectomy. Acalculous cholecystitis occurs in critically ill patients.']
 ], a:5,
 k:'Acute cholecystitis: cystic duct obstruction, RUQ pain, fever, Murphy sign, normal bilirubin; ultrasound/HIDA; cholecystectomy.'
},
{
 id:'gi127', s:'Gastrointestinal', d:'Microbiology',
 q:'A public health department investigates an outbreak at a community banquet attended by 140 people. Thirty attendees develop crampy, colicky mid-abdominal pain followed by profuse watery, non-bloody diarrhea, with onset clustering tightly between 10 and 12 hours after the meal; a dose-response relationship is found with the amount of beef stew consumed, and none of the 18 attendees who ate no stew became ill. Vomiting occurred in only 2 of the 30 cases, none had fever above 37.6°C, none had tenesmus or bloody stools, and all recovered fully within 24 hours without antibiotics or hospitalization. Interviews with the kitchen establish that a 40-liter pot of beef stew was cooked to a rolling boil on the day before the banquet, left on the counter to cool slowly overnight at ambient temperature, and then reheated the next day to a temperature measured by the cook as \'warm to the touch\' before being held in a steam tray at an unmonitored temperature for 4 hours during the service. Other dishes, including a rice salad, a poultry dish and a cream cake, were prepared fresh the same morning and were consumed by both ill and well attendees without association with illness. Stool specimens from six ill attendees and a sample of the remaining stew are cultured under strict anaerobic conditions. The stew yields more than 10⁶ colony-forming units per gram of a large, boxcar-shaped, non-motile, spore-forming gram-positive rod that produces a double zone of hemolysis on blood agar and is lecithinase-positive on egg yolk agar; the same organism is recovered in high counts from the stool of five of the six ill attendees, and an immunoassay of stool detects a heat-labile polypeptide enterotoxin.',
 labs:[['Attack rate','30 of 140 attendees'],['Incubation period','10-12 hours'],['Vomiting','2 of 30 cases'],['Fever','none above 37.6°C'],['Duration of illness','<24 hours'],['Implicated food','beef stew (dose-response)'],['Stew handling','cooled slowly overnight, reheated gently'],['Stew culture','>10⁶ CFU/g anaerobic spore-forming rod'],['Colony characteristics','double zone hemolysis, lecithinase positive'],['Stool immunoassay','enterotoxin detected']],
 ask:'Which statement about this illness is most accurate?',
 c:[
  ['A preformed heat-stable toxin causes vomiting within 2 hours', 'That fits S. aureus or emetic B. cereus.'],
  ['Spores survive cooking, germinate as food cools slowly, and the organism releases an enterotoxin in the gut during sporulation', 'Correct. Clostridium perfringens food poisoning comes from meat dishes kept warm; spores survive cooking and bacteria multiply. Once ingested, they sporulate in the gut and release an enterotoxin that disrupts tight junctions, causing watery diarrhea 8–16 hours later. The same organism causes gas gangrene through α-toxin (lecithinase). Type C causes necrotizing enteritis (pigbel).'],
  ['The organism invades the mucosa causing bloody diarrhea', 'Not with C. perfringens food poisoning.'],
  ['It is caused by a neurotoxin that blocks acetylcholine release', 'That is botulism.'],
  ['It is caused by a virus', 'Cultures show bacteria.'],
  ['The illness requires antibiotics', 'It is self-limited.']
 ], a:1,
 k:'C. perfringens food poisoning: reheated meat/stew, watery diarrhea 8–16 h, enterotoxin released during sporulation; self-limited.'
},
{
 id:'gi128', s:'Gastrointestinal', d:'Pharmacology',
 q:'A 58-year-old woman with type 1 diabetes mellitus of 34 years\' duration, complicated by proliferative retinopathy treated with panretinal photocoagulation, stage 3 chronic kidney disease and a painful distal symmetric polyneuropathy, presents with 8 months of progressively severe upper gastrointestinal symptoms. She feels uncomfortably full after a few mouthfuls, has persistent nausea most of the day, and vomits two or three times a week, typically 4 to 6 hours after a meal, bringing up recognizable undigested food such as pieces of chicken and salad eaten that afternoon; the vomitus is never bilious or bloody and vomiting relieves the fullness. She has lost 8 kg, and her glycemic control has become erratic with unpredictable postprandial hypoglycemia followed by late hyperglycemia. She has no dysphagia, no heartburn, no abdominal pain, no melena, and no constipation or diarrhea, and she takes no opioids, anticholinergics or GLP-1 receptor agonists. Upper endoscopy shows retained food in the stomach after an overnight fast but no ulcer, mass or pyloric stenosis, and abdominal CT with contrast shows no obstructing lesion. A 4-hour solid-phase gastric emptying scintigraphy study shows 82% retention at 2 hours and 60% retention at 4 hours, confirming markedly delayed emptying; her hemoglobin A1c is 9.1% and thyroid studies are normal. She is started on an oral agent before meals that blocks dopamine D2 receptors in the enteric nervous system and the area postrema, thereby removing dopaminergic inhibition of acetylcholine release from myenteric neurons, and that also acts as a 5-HT4 agonist to enhance antral contractility. Her nausea and vomiting improve markedly. Three months later, she develops involuntary repetitive lip smacking, puckering and writhing tongue movements that she cannot suppress and is unaware of until her daughter points them out.',
 labs:[['Gastric retention at 2 hours','82%'],['Gastric retention at 4 hours','60%'],['Hemoglobin A1c','9.1%'],['Weight change','−8 kg'],['Upper endoscopy','retained food, no obstruction'],['Abdominal CT','no obstructing lesion'],['Thyroid studies','normal'],['Opioids / anticholinergics','none'],['Response to therapy','nausea and vomiting improved'],['New finding at 3 months','orolingual dyskinesia']],
 ask:'Which drug is she taking?',
 c:[
  ['Metoclopramide', 'Correct. Metoclopramide is a D2 antagonist (and 5-HT4 agonist) that increases gastric emptying and is used for diabetic gastroparesis and nausea. Because it crosses the blood-brain barrier, it causes extrapyramidal effects (dystonia, parkinsonism) and tardive dyskinesia (boxed warning; avoid >12 weeks). It is contraindicated in bowel obstruction and Parkinson disease. Domperidone does not cross the BBB as much.'],
  ['Ondansetron', 'This is a 5-HT3 antagonist without prokinetic action.'],
  ['Erythromycin', 'This is a motilin agonist without dopamine effects.'],
  ['Loperamide', 'This slows motility.'],
  ['Bethanechol', 'This is a muscarinic agonist used for urinary retention.'],
  ['Octreotide', 'This is a somatostatin analog.']
 ], a:0,
 k:'Metoclopramide: D2 antagonist/5-HT4 agonist prokinetic; gastroparesis; EPS, tardive dyskinesia; avoid in obstruction and Parkinson.'
},
{
 id:'gi129', s:'Gastrointestinal', d:'Histology',
 q:'A hepatopathologist studies liver tissue obtained at transplantation from a 54-year-old man with chronic hepatitis C genotype 1 and established cirrhosis, comparing it with normal donor liver, using light microscopy, transmission electron microscopy and immunohistochemistry, in order to identify the cell responsible for the deposition of excess matrix. In normal liver, electron micrographs demonstrate a narrow perisinusoidal space, roughly 0.5 µm wide, lying between the basolateral surface of the hepatocyte plate, with its abundant microvilli, and the fenestrated sinusoidal endothelium, which has no continuous basement membrane. Within this space, in addition to scattered collagen fibrils, the pathologist identifies a stellate, process-bearing cell whose perinuclear cytoplasm is distended by multiple large, membrane-bound lipid droplets that are autofluorescent at 328 nm and stain for retinyl esters, and whose long dendritic processes wrap around the sinusoid; these cells are desmin-positive and negative for CD68, cytokeratin and factor VIII-related antigen. In the cirrhotic liver, these same cells have lost their lipid droplets entirely, have enlarged, have acquired abundant rough endoplasmic reticulum and prominent stress fibers, and now express alpha-smooth muscle actin strongly; they are found aligned along fibrous septa and are co-localized with newly deposited type I collagen by double immunostaining, while the perisinusoidal space is widened and filled with a continuous basement membrane-like matrix with loss of endothelial fenestrae. In culture, these cells acquire the same phenotype when exposed to transforming growth factor beta and platelet-derived growth factor released by injured hepatocytes and Kupffer cells.',
 labs:[['Perisinusoidal space width (normal)','~0.5 µm'],['Sinusoidal endothelium (normal)','fenestrated, no basement membrane'],['Cell lipid droplets','retinyl ester-rich, autofluorescent'],['Immunophenotype (quiescent)','desmin+, CD68−, cytokeratin−'],['Immunophenotype (activated)','alpha-smooth muscle actin+'],['Collagen co-localization','type I collagen along septa'],['Perisinusoidal space (cirrhotic)','widened, basement membrane-like matrix'],['Endothelial fenestrae (cirrhotic)','lost'],['Activating cytokines','TGF-beta, PDGF'],['Cell shape','stellate with dendritic processes']],
 ask:'Which cells drive the fibrosis, and in which space do they reside?',
 c:[
  ['Kupffer cells in the bile canaliculi', 'Kupffer cells are sinusoidal macrophages.'],
  ['Cholangiocytes in the portal tracts', 'These line bile ducts.'],
  ['Pit cells (NK cells) in the sinusoids', 'Not fibrogenic.'],
  ['Endothelial cells in the space of Mall', 'Not the fibrogenic cell.'],
  ['Hepatic stellate (Ito) cells in the space of Disse', 'Correct. Stellate cells store vitamin A in the space of Disse. With chronic injury, signals such as TGF-β from Kupffer cells activate them into myofibroblasts that produce collagen, leading to fibrosis and cirrhosis. Sinusoidal endothelium is fenestrated with no basement membrane; Kupffer cells are resident macrophages in sinusoids.'],
  ['Hepatocytes in the central vein', 'Hepatocytes form plates.']
 ], a:4,
 k:'Hepatic stellate (Ito) cells: vitamin A storage in space of Disse; activated by TGF-β → myofibroblasts → fibrosis.'
},
{
 id:'gp126', s:'General principles', d:'Biochemistry',
 q:'A research group investigates the assembly and degradation of a fibrous extracellular matrix protein and correlates its findings with a human disease. In the laboratory arm, mice are engineered to lack a secreted copper-dependent amine oxidase that normally oxidatively deaminates specific lysine residues in a 72-kDa secreted precursor rich in glycine, proline, valine and alanine, a step that allows four modified side chains from adjacent molecules to condense into the tetrafunctional cross-links that give the mature polymer its ability to stretch and recoil. The knockout mice die perinatally with tortuous, dilated, aneurysmal ascending aortas that rupture under normal arterial pressure, and electron microscopy shows amorphous, fragmented matrix material in the aortic media with absent lamellar organization; their lungs show enlarged, simplified distal airspaces with absent secondary septation, and their skin is lax. Quantitative amino acid analysis shows the mature cross-link content reduced to less than 5% of wild type while the precursor is secreted normally, and the phenotype is reproduced in wild-type mice fed a copper-deficient diet supplemented with a lathyrogen. In the clinical arm, a 45-year-old man who has never smoked presents at age 45 with 2 years of exertional dyspnea; pulmonary function testing shows an FEV1 of 48% predicted with an FEV1/FVC ratio of 0.52, a markedly increased residual volume and a diffusing capacity of 44% predicted, and CT shows panlobular emphysema most severe in the lower lobes rather than the apices. He also has transaminase elevation with ultrasound showing a coarse echotexture, and liver biopsy shows periodic acid-Schiff-positive, diastase-resistant globules within periportal hepatocytes.',
 labs:[['Mature cross-link content (knockout)','<5% of wild type'],['Precursor secretion (knockout)','Normal'],['Knockout aorta','Dilated, aneurysmal, ruptures'],['Knockout lung','Enlarged airspaces, absent septation'],['Lathyrogen-fed wild type','Phenocopies knockout'],['Patient FEV1','48% predicted'],['Patient FEV1/FVC','0.52 (>0.7 normal)'],['Patient diffusing capacity','44% predicted'],['Patient CT','Panlobular basal emphysema'],['Patient liver biopsy','PAS-positive, diastase-resistant globules']],
 ask:'Which statement best links these findings?',
 c:[
  ['Fibrillin breaks down elastin', 'Fibrillin is a scaffold.'],
  ['Lysyl oxidase is zinc-dependent', 'It requires copper.'],
  ['Elastin is heavily glycosylated', 'Elastin is not glycosylated.'],
  ['Elastin, cross-linked by lysyl oxidase (copper-dependent), is broken down by elastase, which α1-antitrypsin normally inhibits', 'Correct. Elastin is a hydrophobic protein, nonglycosylated, rich in proline, glycine and lysine, cross-linked by lysyl oxidase via desmosine. It is supported by fibrillin microfibrils (defective in Marfan). Neutrophil elastase is normally inhibited by α1-antitrypsin; deficiency (PiZZ) causes panacinar basal emphysema and liver disease from misfolded protein retained in hepatocytes.'],
  ['Collagen is degraded by α1-antitrypsin', 'α1-AT is a protease inhibitor.'],
  ['Elastin requires vitamin C for hydroxylation', 'Hydroxylation is important for collagen; elastin has little hydroxylysine.']
 ], a:3,
 k:'Elastin: Gly/Pro/Lys, desmosine cross-links (lysyl oxidase, Cu), fibrillin scaffold; elastase inhibited by α1-AT (deficiency → panacinar emphysema, liver disease).'
},
{
 id:'gp127', s:'General principles', d:'Pharmacology',
 q:'Two patients are treated for helminth infections in the same clinic and the pharmacology of their drugs is compared. Patient 1 is a 30-year-old man who grew up in the Nile delta in Egypt and swam and fished in irrigation canals throughout childhood. He presents with 6 months of intermittent bloody diarrhea, right upper quadrant discomfort and abdominal distension; examination shows hepatosplenomegaly without stigmata of hepatocellular failure, and ultrasound shows periportal fibrosis in a characteristic pipestem pattern with portal vein dilation and collaterals but preserved hepatocellular function. Stool microscopy shows ova with a prominent lateral spine, and rectal snip biopsy shows granulomas around eggs. Patient 2 is a 7-year-old girl brought by her mother because of 3 weeks of intense perianal itching that is worst between midnight and 4 AM, waking her from sleep and leaving her irritable and inattentive at school; two of her classmates and her younger brother have the same symptoms. Examination shows perianal excoriation without fissure or discharge, and a cellophane tape preparation applied to the perianal skin in the early morning before bathing shows numerous asymmetric, flattened, ovoid eggs with a thick shell. Stool examination for ova and parasites is negative, as is typical for this infection. Patient 1 receives a single-day oral regimen of a drug that acts on the parasite tegument, and patient 2 receives a single oral dose of a different drug repeated after 2 weeks, with household contacts treated simultaneously and bedding laundered.',
 labs:[['Patient 1 stool ova','Lateral spine present'],['Patient 1 ultrasound','Periportal pipestem fibrosis'],['Patient 1 eosinophils','14% (1-6)'],['Patient 1 albumin','3.9 g/dL (3.5-5.0)'],['Patient 1 platelet count','96,000/mm3 (150,000-450,000)'],['Patient 2 tape preparation','Flattened ovoid thick-shelled eggs'],['Patient 2 stool ova and parasites','Negative'],['Patient 2 eosinophils','4% (1-6)'],['Patient 2 hemoglobin','12.4 g/dL (11.5-15.5)'],['Household contacts affected','2 (brother and classmate)']],
 ask:'Which statement about these drugs is most accurate?',
 c:[
  ['Praziquantel blocks microtubules', 'That is benzimidazoles.'],
  ['Mebendazole is safe in the first trimester of pregnancy', 'It is generally avoided in early pregnancy.'],
  ['Both act on glutamate-gated chloride channels', 'That is ivermectin.'],
  ['Mebendazole is used for schistosomiasis', 'Praziquantel treats schistosomes.'],
  ['Praziquantel is first-line for pinworm', 'Benzimidazoles or pyrantel are used for pinworm.'],
  ['Praziquantel increases calcium permeability causing worm paralysis; mebendazole blocks worm microtubule assembly', 'Correct. Praziquantel raises Ca2+ permeability in trematodes and cestodes (schistosomes, flukes, tapeworms, cysticercosis), causing contraction and paralysis. Benzimidazoles (mebendazole, albendazole) bind β-tubulin and inhibit microtubule polymerization, used for most nematodes (pinworm, Ascaris, hookworm, Trichinella) and some cestodes (neurocysticercosis, echinococcus). Ivermectin opens glutamate-gated Cl− channels (Strongyloides, Onchocerca). Pyrantel pamoate is a depolarizing neuromuscular blocker.']
 ], a:5,
 k:'Praziquantel (↑ Ca2+ permeability): flukes and tapeworms; mebendazole/albendazole (β-tubulin): nematodes; ivermectin (Cl− channels): Strongyloides, Onchocerca.'
},
{
 id:'gp128', s:'General principles', d:'Microbiology',
 q:'A clinical microbiology laboratory works up two gram-positive coccal isolates on the same shift. The first comes from two of two blood culture sets drawn from a 58-year-old man with fever, a new holosystolic murmur and splinter hemorrhages 3 weeks after an arthroscopic knee procedure. Gram stain shows gram-positive cocci in grape-like clusters. A colony emulsified in 3% hydrogen peroxide on a glass slide produces immediate, vigorous bubbling. A drop of the organism added to a tube of rabbit plasma with EDTA produces a visible fibrin clot that does not resuspend on tilting after 4 hours at 35 C, and a slide test for clumping factor is also positive; the isolate is mannitol fermenting on mannitol salt agar, producing yellow colonies, and is DNase positive. The second isolate comes from a clean-catch urine specimen submitted by a sexually active 21-year-old woman with 2 days of dysuria, urinary urgency and suprapubic discomfort; her urine culture grows 60,000 colony-forming units/mL of a single organism and her urinalysis shows pyuria with nitrite negative and alkaline pH. Gram stain again shows gram-positive cocci in clusters, and the catalase test is again strongly positive with brisk bubbling, but both the tube and slide coagulase tests remain negative at 24 hours. Placed on a Mueller-Hinton plate with a 5-microgram novobiocin disk, this second isolate grows up to the edge of the disk with a zone of inhibition of only 8 mm, and it is urease positive.',
 labs:[['Isolate 1 Gram stain','Gram-positive cocci in clusters'],['Isolate 1 catalase','Positive, vigorous'],['Isolate 1 tube coagulase','Positive at 4 hours'],['Isolate 1 mannitol fermentation','Positive (yellow on MSA)'],['Isolate 1 DNase','Positive'],['Isolate 2 catalase','Positive'],['Isolate 2 coagulase','Negative at 24 hours'],['Isolate 2 novobiocin zone','8 mm (resistant, <16)'],['Isolate 2 urease','Positive'],['Isolate 2 urine colony count','60,000 CFU/mL']],
 ask:'Which organisms are these?',
 c:[
  ['S. epidermidis and S. aureus', 'S. epidermidis is coagulase negative and novobiocin sensitive.'],
  ['Streptococcus agalactiae and S. saprophyticus', 'The first is catalase negative.'],
  ['Staphylococcus aureus and Staphylococcus saprophyticus', 'Correct. Catalase (bubbles with H2O2) separates staphylococci (positive) from streptococci and enterococci (negative). Coagulase identifies S. aureus. Coagulase-negative staphylococci: S. epidermidis (novobiocin sensitive; biofilms on catheters and prosthetics) and S. saprophyticus (novobiocin resistant; UTI in young women). Catalase-positive organisms are important in chronic granulomatous disease.'],
  ['S. aureus and S. epidermidis', 'The urine isolate is novobiocin resistant.'],
  ['Streptococcus pyogenes and Enterococcus', 'Streptococci and enterococci are catalase negative.'],
  ['Micrococcus and S. aureus', 'Not consistent.']
 ], a:2,
 k:'Catalase+ = staph; coagulase+ = S. aureus; CoNS: S. epidermidis (novobiocin S, devices) vs S. saprophyticus (novobiocin R, UTI).'
},
{
 id:'gp129', s:'General principles', d:'Biochemistry',
 q:'A laboratory studies replicative capacity in cultured primary human dermal fibroblasts obtained from a healthy newborn. Cells are serially passaged in standard medium and population doublings are counted. The cultures proliferate steadily for approximately 50 population doublings, then cease dividing permanently despite abundant nutrients, growth factors and space; the arrested cells enlarge and flatten, remain metabolically active for months, show no evidence of apoptosis, and stain positively for senescence-associated beta-galactosidase at pH 6 with persistent DNA damage foci at chromosome ends. Southern blotting of terminal restriction fragments shows that the hexameric repeat tracts at chromosome ends shorten by 50 to 100 base pairs with every division, falling from 11 kilobases at the first passage to 5 kilobases at arrest. Introducing the catalytic subunit of a ribonucleoprotein enzyme by retroviral transduction restores the repeat tracts and allows the cells to divide for more than 300 further doublings without transformation, while a catalytically inactive mutant does not. Biochemical characterization shows the enzyme carries its own integral RNA molecule containing a short template complementary to the repeat, and extends the 3\' single-stranded overhang of the G-rich strand by reverse transcription of that template, translocating and repeating the process. Surveying 120 human tumor lines and matched normal tissues, the group finds enzyme activity in more than 85% of tumors and in germ cells and activated lymphocytes, but not in most somatic tissues, and notes that germline mutations in its RNA component cause a syndrome of marrow failure, nail dystrophy and pulmonary fibrosis.',
 labs:[['Population doublings before arrest','~50'],['Repeat tract length at first passage','11 kilobases'],['Repeat tract length at arrest','5 kilobases'],['Attrition per division','50-100 base pairs'],['Senescence-associated beta-galactosidase','Positive'],['Apoptosis at arrest','Absent'],['Doublings after transduction','More than 300'],['Catalytically inactive mutant','No extension of life span'],['Enzyme activity in tumor lines','>85%'],['Enzyme activity in most somatic tissues','Absent']],
 ask:'Which statement about this enzyme is most accurate?',
 c:[
  ['Telomerase is a DNA-dependent RNA polymerase', 'It uses RNA to make DNA.'],
  ['Telomerase works on the 5\' end', 'It extends the 3\' end.'],
  ['Telomeres lengthen with each division', 'They shorten.'],
  ['Senescent cells undergo apoptosis immediately', 'Senescent cells remain alive but do not divide.'],
  ['Telomerase is a reverse transcriptase with an RNA template that extends the 3\' ends of chromosomes', 'Correct. DNA polymerase cannot fully replicate the lagging-strand chromosome end, so telomeres shorten each division until cells undergo replicative senescence (the Hayflick limit), mediated by p53 and p16/Rb. Telomerase (an RNA-dependent DNA polymerase) maintains telomeres in germ cells, stem cells and most cancers, allowing limitless replication, a hallmark of cancer. Short telomeres are linked to aging and dyskeratosis congenita.'],
  ['Telomerase is active in most adult somatic cells', 'Most somatic cells have little activity.']
 ], a:4,
 k:'Telomerase: RNA-template reverse transcriptase adding TTAGGG to 3\' ends; senescence (Hayflick limit) without it; active in stem, germ and cancer cells.'
},
{
 id:'gp130', s:'General principles', d:'Pathology',
 q:'A pathologist reviews two uterine smooth muscle tumors removed from different patients and is asked to identify the single feature that establishes malignancy. Tumor A, from a 42-year-old woman with menorrhagia, is a well-circumscribed, firm, 4-cm intramural nodule with a whorled white cut surface that shells out cleanly from the surrounding myometrium along a compressed pseudocapsule. Microscopically it consists of uniform spindle cells with cigar-shaped nuclei arranged in intersecting fascicles, with 1 mitotic figure per 10 high-power fields, no atypia, no coagulative tumor cell necrosis, and a sharp pushing border at which normal myometrium is compressed but not disrupted. Tumor B, from a 61-year-old woman with rapid uterine enlargement and postmenopausal bleeding, is a soft, fleshy, 12-cm mass with a variegated yellow-tan cut surface showing areas of hemorrhage and geographic necrosis, and no discernible capsule. Microscopically it shows marked nuclear pleomorphism with hyperchromasia, prominent nucleoli and multinucleate tumor giant cells, 15 mitotic figures per 10 high-power fields including atypical tripolar forms, and zones of coagulative tumor cell necrosis with abrupt transition from viable cells. At the periphery, irregular tongues and nests of tumor cells are seen dissecting between and destroying individual myometrial smooth muscle bundles, extending into and filling the lumens of myometrial veins, and penetrating the uterine serosa; separately, a 2-cm nodule of histologically identical tissue is present in the right lung on imaging. The pathologist notes that each of pleomorphism, mitotic rate and necrosis is suggestive but can be mimicked by benign variants or by prior hormonal treatment.',
 labs:[['Tumor A size','4 cm'],['Tumor A mitoses','1 per 10 high-power fields'],['Tumor A border','Pushing, compressed pseudocapsule'],['Tumor A necrosis','Absent'],['Tumor B size','12 cm'],['Tumor B mitoses','15 per 10 high-power fields, atypical forms'],['Tumor B necrosis','Coagulative tumor cell necrosis'],['Tumor B border','Irregular, destroys myometrial bundles'],['Tumor B vascular involvement','Tumor filling myometrial veins'],['Distant findings','2-cm histologically identical lung nodule']],
 ask:'Which feature most reliably establishes that tumor B is malignant?',
 c:[
  ['Location in the uterus', 'Location does not establish behavior.'],
  ['Invasion into surrounding tissue (and metastasis)', 'Correct. Malignancy is defined by invasion and metastasis. Supportive features include anaplasia (pleomorphism, high N:C ratio, hyperchromasia), frequent and abnormal mitoses, necrosis and rapid growth. Benign tumors are well differentiated, encapsulated, slow growing and do not invade (leiomyoma vs leiomyosarcoma).'],
  ['Large size alone', 'Benign tumors can be large.'],
  ['Estrogen responsiveness', 'Both may respond to estrogen.'],
  ['Spindle-shaped cells', 'Both have spindle cells.'],
  ['Presence of a capsule', 'Capsules suggest benign tumors.']
 ], a:1,
 k:'Malignancy = invasion and metastasis; supported by anaplasia, mitoses, necrosis; benign = well differentiated, encapsulated, no invasion.'
},
{
 id:'gp131', s:'General principles', d:'Pharmacology',
 q:'A 25-year-old traveler attends a pre-travel clinic before a 6-week stay in a rural area of sub-Saharan Africa where Plasmodium falciparum is endemic and where surveillance data show more than 80% of isolates carry mutations conferring resistance to a 4-aminoquinoline drug, so an alternative chemoprophylactic agent is selected for her. In the next room, a 34-year-old man who returned 3 weeks ago from the highlands of Papua New Guinea is being treated for Plasmodium vivax malaria acquired in a region where that species remains fully susceptible to the same 4-aminoquinoline; he presented with tertian fevers, rigors and splenomegaly, his blood smear showed enlarged infected erythrocytes with Schuffner dots and amoeboid trophozoites, and he has completed a 3-day course that has cleared his parasitemia and resolved his fever. The clinic physician reviews the pharmacology with a trainee, noting that the drug concentrates several hundred-fold within the acidic digestive vacuole of the intraerythrocytic parasite, where hemoglobin is catabolized and the released ferriprotoporphyrin IX, which is toxic to the parasite, is normally detoxified by biocrystallization. She also explains why this agent, despite clearing his blood-stage infection, cannot prevent the relapses that arise from dormant hepatic forms, so that a second drug must be added after testing for glucose-6-phosphate dehydrogenase deficiency, and she reviews the transporter-mediated mechanism by which resistance arises in falciparum and the retinal toxicity seen with prolonged high-dose use in rheumatologic disease.',
 labs:[['Patient 2 species','P. vivax, chloroquine-sensitive region'],['Patient 2 smear','Schuffner dots, amoeboid trophozoites'],['Patient 2 parasitemia after 3 days','Cleared'],['Patient 2 G6PD activity','Pending before second agent'],['Destination resistance prevalence','>80% of P. falciparum isolates'],['Drug accumulation in digestive vacuole','Several hundred-fold'],['Parasite hemoglobin catabolism product','Ferriprotoporphyrin IX'],['Normal parasite detoxification','Biocrystallization to hemozoin'],['Resistance mechanism in P. falciparum','Transporter-mediated efflux'],['Long-term high-dose toxicity','Retinopathy']],
 ask:'Which statement about chloroquine is most accurate?',
 c:[
  ['It blocks heme polymerization into hemozoin in the parasite food vacuole; resistance comes from a membrane pump (PfCRT) that removes the drug', 'Correct. Chloroquine accumulates in the acidic food vacuole and prevents detoxification of heme from digested hemoglobin, killing blood-stage parasites. Resistance involves PfCRT mutations. It does not kill liver hypnozoites (primaquine needed for vivax/ovale). Side effects: retinopathy with long-term use, pruritus, G6PD hemolysis (less than primaquine). Resistant falciparum is treated with artemisinin combinations or atovaquone-proguanil.'],
  ['It forms free radicals with heme iron', 'That is artemisinins.'],
  ['It inhibits dihydrofolate reductase', 'That is pyrimethamine and proguanil.'],
  ['It kills liver hypnozoites', 'Primaquine does that.'],
  ['It blocks mitochondrial electron transport', 'That is atovaquone.'],
  ['Resistance comes from altered β-tubulin', 'That is benzimidazole resistance in worms.']
 ], a:0,
 k:'Chloroquine: blocks heme polymerization (hemozoin); resistance via PfCRT efflux; no liver-stage activity; retinopathy.'
},
{
 id:'gp132', s:'General principles', d:'Pharmacology',
 q:'An oncology pharmacist reviews three patients whose problems all involve drugs acting on the same cytoskeletal polymer. The first is a 9-year-old boy with B-cell acute lymphoblastic leukemia receiving induction therapy that includes weekly intravenous vincristine; after the fourth dose he develops bilateral foot drop with inability to dorsiflex either ankle, absent ankle reflexes, stocking-distribution sensory loss and jaw pain, together with severe constipation requiring disimpaction and a 3-day ileus, while his blood counts recover normally and his absolute neutrophil count remains above 1,500/mm3. The second is a 54-year-old woman with node-positive breast cancer receiving paclitaxel every 3 weeks; after the third cycle she has symmetric burning dysesthesia and loss of vibration sense in the fingertips and toes with absent ankle reflexes, and her nadir absolute neutrophil count is 320/mm3 with a platelet count of 88,000/mm3, so growth factor support is added. The third is a 62-year-old man with acute podagra of the left first metatarsophalangeal joint who is given colchicine 1.2 mg followed by 0.6 mg an hour later; his joint pain improves markedly within 24 hours but he develops profuse watery diarrhea and crampy abdominal pain, and he mentions he also takes clarithromycin. The pharmacist notes that in each case the drug binds tubulin, yet two of the agents prevent assembly of the polymer while the third binds along the assembled polymer and prevents its disassembly, and that the clinical toxicities follow from which cells depend most on dynamic turnover.',
 labs:[['Patient 1 absolute neutrophil count','1,620/mm3 (1,800-7,000)'],['Patient 1 ankle reflexes','Absent bilaterally'],['Patient 1 bowel function','Ileus, required disimpaction'],['Patient 2 nadir neutrophil count','320/mm3'],['Patient 2 platelet nadir','88,000/mm3 (150,000-450,000)'],['Patient 2 vibration sense','Absent at toes and fingertips'],['Patient 3 joint response','Marked improvement at 24 hours'],['Patient 3 adverse effect','Profuse watery diarrhea'],['Patient 3 concurrent drug','Clarithromycin (CYP3A4 and P-gp inhibitor)'],['Patient 3 creatinine','1.1 mg/dL (0.6-1.2)']],
 ask:'Which statement about these drugs is most accurate?',
 c:[
  ['All three act in S phase', 'Microtubule drugs act in M phase.'],
  ['Colchicine inhibits xanthine oxidase', 'That is allopurinol.'],
  ['Vincristine\'s main toxicity is myelosuppression', 'Vincristine is mainly neurotoxic.'],
  ['Vincristine stabilizes microtubules', 'Vincristine prevents assembly.'],
  ['Vincristine blocks microtubule polymerization; paclitaxel stabilizes microtubules preventing breakdown; colchicine blocks tubulin polymerization in neutrophils', 'Correct. Vinca alkaloids (vincristine, vinblastine) bind β-tubulin and inhibit assembly, causing M-phase arrest; vincristine causes neurotoxicity (neuropathy, constipation/ileus), vinblastine more myelosuppression. Taxanes stabilize polymerized microtubules (neuropathy, myelosuppression, hypersensitivity). Colchicine prevents neutrophil migration and inflammasome activation; GI upset is common. Griseofulvin and mebendazole also act on microtubules.'],
  ['Paclitaxel blocks microtubule polymerization', 'Taxanes stabilize microtubules.']
 ], a:4,
 k:'Microtubule drugs: vincristine/vinblastine (↓ polymerization; neurotoxic/myelosuppressive), taxanes (stabilize), colchicine, griseofulvin, mebendazole.'
},
{
 id:'gp133', s:'General principles', d:'Microbiology',
 q:'A microbiology technician processes three respiratory specimens and plates each on 5% sheep blood agar, incubating them at 35 C in 5% carbon dioxide for 24 hours, then examines the plates over a light box. Isolate 1, from a throat swab taken from a 9-year-old with fever, tonsillar exudate and tender anterior cervical nodes, grows small translucent colonies each surrounded by a wide, sharply demarcated, completely clear zone in which the agar is transparent and no intact erythrocytes remain. Isolate 2, from the sputum of a 68-year-old with lobar consolidation and rust-colored sputum, grows small mucoid colonies with central umbilication surrounded by a zone of green-brown discoloration in which the hemoglobin has been partially oxidized to biliverdin and intact but altered erythrocytes remain. Isolate 3, from a surveillance culture, grows colonies with no change in the surrounding agar. All three are gram-positive cocci on Gram stain: isolates 1 and 3 appear in chains and isolate 2 appears in lancet-shaped pairs. Supplementary testing shows isolate 1 to be catalase negative, bacitracin susceptible and positive for pyrrolidonyl arylamidase; isolate 2 to be catalase negative, inhibited by a 5-microgram optochin disk with a 19-mm zone, and completely dissolved within 15 minutes of adding 10% sodium deoxycholate; and isolate 3 to be catalase negative, bile-esculin positive and able to grow in 6.5% sodium chloride. The technician is asked to classify each isolate\'s hemolytic pattern and to identify isolate 2.',
 labs:[['Isolate 1 zone on blood agar','Wide, completely clear'],['Isolate 1 bacitracin','Susceptible'],['Isolate 1 PYR','Positive'],['Isolate 2 zone on blood agar','Green-brown discoloration'],['Isolate 2 Gram stain','Lancet-shaped diplococci'],['Isolate 2 optochin','Susceptible, 19-mm zone'],['Isolate 2 bile solubility','Dissolves in 15 minutes'],['Isolate 3 zone on blood agar','No change'],['Isolate 3 bile-esculin','Positive'],['Isolate 3 growth in 6.5% NaCl','Positive']],
 ask:'Which statement about these isolates is most accurate?',
 c:[
  ['Isolate 1 shows α-hemolysis', 'A clear zone is β-hemolysis.'],
  ['Isolate 3 is Streptococcus pyogenes', 'S. pyogenes is β-hemolytic.'],
  ['Optochin sensitivity identifies Enterococcus', 'It identifies S. pneumoniae.'],
  ['Isolate 2 is a viridans streptococcus', 'Viridans are optochin resistant and bile insoluble.'],
  ['Green hemolysis means complete red-cell lysis', 'Green reflects partial lysis.'],
  ['Isolate 1 shows β-hemolysis (complete lysis), isolate 2 is Streptococcus pneumoniae (α-hemolysis, partial oxidation of hemoglobin), and isolate 3 is γ-hemolytic', 'Correct. α-hemolysis (green, partial): S. pneumoniae (optochin sensitive, bile soluble) and viridans streptococci (optochin resistant, bile insoluble). β-hemolysis (clear): S. aureus, S. pyogenes (bacitracin sensitive), S. agalactiae (bacitracin resistant, CAMP+), Listeria. γ (none): Enterococcus (grows in bile and 6.5% NaCl) and S. gallolyticus.']
 ], a:5,
 k:'Hemolysis: α (green; S. pneumoniae optochin S/bile soluble vs viridans), β (clear; S. aureus, GAS bacitracin S, GBS bacitracin R), γ (Enterococcus).'
},
{
 id:'gp134', s:'General principles', d:'Physiology',
 q:'A 74-year-old man with dementia is found outdoors on a winter morning. He is drowsy and shivering has stopped. Core temperature is 29°C. Heart rate is 38/min and BP 84/50 mm Hg. ECG shows sinus bradycardia, prolonged intervals and a positive deflection at the junction of the QRS complex and ST segment. Potassium is 4.2 mEq/L.',
 ask:'Which statement about his condition is most accurate?',
 c:[
  ['He can be pronounced dead before rewarming', 'Resuscitation continues until rewarmed.'],
  ['Atropine reliably corrects hypothermic bradycardia', 'Bradycardia responds to rewarming.'],
  ['Moderate-to-severe hypothermia slows cardiac conduction, produces Osborn (J) waves and raises the risk of ventricular fibrillation with rough handling', 'Correct. Hypothermia: mild 32–35°C (shivering, tachycardia), moderate 28–32°C (shivering stops, confusion, bradycardia, Osborn waves), severe <28°C (coma, VF/asystole). Cold shifts the oxyhemoglobin curve left. Treatment: gentle handling, passive and active rewarming (warm IV fluids, forced air, extracorporeal for severe). Resuscitation continues until the patient is rewarmed ("not dead until warm and dead").'],
  ['Osborn waves indicate hyperkalemia', 'They indicate hypothermia.'],
  ['Hypothermia shifts the oxygen-hemoglobin curve to the right', 'Cold shifts it left.'],
  ['Shivering increases as temperature falls below 30°C', 'Shivering stops in moderate hypothermia.']
 ], a:2,
 k:'Hypothermia: moderate 28–32°C (no shivering, bradycardia, Osborn J waves), VF risk; left O2 curve shift; rewarm, gentle handling.'
},
{
 id:'gp135', s:'General principles', d:'Pathology',
 q:'A 32-year-old electrician is brought to the emergency department after contacting an energized 7,200-volt distribution line with his right hand while working from a bucket truck; he was thrown back against the bucket rail and was briefly unconscious for about 30 seconds. On arrival 40 minutes later he is alert and complaining chiefly of pain in the right arm. Temperature is 36.8 C, pulse is 104/min, respirations are 20/min, and blood pressure is 126/76 mm Hg. Examination shows a deceptively small, dry, charred 2-cm full-thickness wound over the right thenar eminence and a 3-cm punched-out wound on the plantar surface of the left foot, with only 1.5% total body surface area of visible cutaneous burn; his hair is singed over the right forearm. Over the next 18 hours, despite the small surface wounds, his right forearm becomes progressively tense, woody-hard and exquisitely painful, with pain on passive finger extension far out of proportion to the visible injury, decreased two-point discrimination over the median nerve distribution and a weakening radial pulse; needle manometry of the volar compartment reads 48 mm Hg with a diastolic-to-compartment pressure difference of 28 mm Hg. His urine turns dark reddish-brown while remaining clear on centrifugation of the sediment, and dipstick is strongly positive for blood with no erythrocytes on microscopy. Laboratory studies show a creatine kinase of 48,000 U/L with a myoglobinuric picture, a rising creatinine, hyperkalemia, hypocalcemia, hyperphosphatemia and a metabolic acidosis; telemetry shows frequent premature ventricular complexes and one 6-beat run of nonsustained ventricular tachycardia, and his ECG shows a prolonged QTc.',
 labs:[['Creatine kinase','48,000 U/L (30-200)'],['Urine dipstick blood','3+ with no erythrocytes on microscopy'],['Visible burn area','1.5% total body surface area'],['Volar compartment pressure','48 mm Hg (<30)'],['Delta pressure (diastolic minus compartment)','28 mm Hg (<30 = concerning)'],['Creatinine','2.2 mg/dL (0.6-1.2)'],['Potassium','6.1 mEq/L (3.5-5.0)'],['Calcium','7.2 mg/dL (8.5-10.2)'],['Phosphate','6.8 mg/dL (2.5-4.5)'],['Telemetry','Frequent PVCs, one 6-beat NSVT run']],
 ask:'Which statement about this injury is most accurate?',
 c:[
  ['Small skin wounds can hide extensive deep muscle damage, leading to rhabdomyolysis, compartment syndrome and arrhythmias', 'Correct. Electrical current follows low-resistance tissues (nerves, vessels, muscle), heating them and causing deep necrosis out of proportion to skin burns. Complications: arrhythmias (VF with AC current, asystole with high voltage/lightning), rhabdomyolysis with myoglobinuric AKI, compartment syndrome needing fasciotomy, cataracts and neuropathy. Treat with aggressive IV fluids and cardiac monitoring.'],
  ['Skin burn size predicts total tissue injury', 'Skin burns underestimate injury.'],
  ['Dark urine is from bilirubin', 'It is from myoglobin.'],
  ['Arrhythmias do not occur after electrical injury', 'Arrhythmias are a major risk.'],
  ['Rhabdomyolysis is treated with fluid restriction', 'Aggressive fluids are needed.'],
  ['Bone has the lowest resistance to current', 'Bone has high resistance.']
 ], a:0,
 k:'Electrical injury: deep muscle necrosis beyond skin burns, rhabdomyolysis/AKI, compartment syndrome, arrhythmias; fluids, monitoring, fasciotomy.'
},
{
 id:'gp136', s:'General principles', d:'Pathology',
 q:'A pathologist examines two vessel clots at autopsy. Clot 1, from the femoral vein, is attached to the vessel wall and shows alternating pale layers of platelets and fibrin with darker layers of red cells. Clot 2, removed from a heart chamber after death, is gelatinous, not attached, and has a "chicken fat" upper layer over a dark red lower layer.',
 ask:'Which statement best distinguishes these clots?',
 c:[
  ['Both clots are emboli', 'Clot 1 is attached at its origin.'],
  ['Clot 2 shows lines of Zahn', 'It shows gravity layering.'],
  ['Clot 2 formed in flowing blood', 'Its gravity layering indicates postmortem.'],
  ['Clot 1 is an antemortem thrombus with lines of Zahn; clot 2 is a postmortem clot', 'Correct. Lines of Zahn (alternating platelets/fibrin and RBCs) form in flowing blood and indicate a thrombus formed during life, attached to the wall. Postmortem clots are rubbery, unattached and show layering by gravity ("chicken fat" plasma over "currant jelly" red cells). Thrombi can embolize; an embolus is any intravascular mass carried to a distant site (thrombus, fat, air, amniotic fluid, cholesterol, tumor).'],
  ['Clot 1 is a fat embolus', 'Fat emboli contain fat droplets.'],
  ['Lines of Zahn form after death', 'They form in life.']
 ], a:3,
 k:'Thrombus in life: attached, lines of Zahn; postmortem clot: unattached, chicken fat/currant jelly; embolus = mass carried distantly.'
},
{
 id:'gp137', s:'General principles', d:'Pathology',
 q:'A 40-year-old industrial radiographer receives a high whole-body dose of gamma radiation when he enters a shielded enclosure while an iridium-192 source is unintentionally exposed, remaining there for approximately 8 minutes; biodosimetry by dicentric chromosome assay later estimates a whole-body dose of 5.5 Gy delivered essentially instantaneously. Within 90 minutes of the exposure he develops nausea and vomits four times, with mild headache and a transient temperature of 38.0 C, and he then enters an asymptomatic interval lasting about 8 days during which he feels well. Serial complete blood counts are obtained from the time of exposure. His absolute lymphocyte count falls precipitously from 2,100/mm3 at baseline to 900/mm3 at 12 hours, 450/mm3 at 24 hours and 180/mm3 at 48 hours, a decline used by the medical team to estimate his dose before the cytogenetic result returns. His neutrophil count shows an initial transient rise, then falls progressively to 240/mm3 by day 16, and his platelet count falls to 14,000/mm3 by day 18, at which point he develops gingival bleeding, petechiae, a fever of 39.2 C and bacteremia with an enteric gram-negative organism. From day 10 he also develops profuse watery diarrhea with crampy abdominal pain and endoscopic evidence of denuded intestinal mucosa with loss of crypt epithelium, and over days 14 to 21 he loses scalp, axillary and body hair. His reticulocyte count falls early, but his hemoglobin declines only gradually; his skin shows no early erythema and his neurologic examination remains normal throughout, with no ataxia or seizures.',
 labs:[['Estimated whole-body dose','5.5 Gy (dicentric assay)'],['Time to vomiting','90 minutes'],['Lymphocytes at baseline','2,100/mm3 (1,000-4,000)'],['Lymphocytes at 48 hours','180/mm3'],['Neutrophil nadir','240/mm3 on day 16'],['Platelet nadir','14,000/mm3 on day 18'],['Reticulocytes','Fell early'],['Hemoglobin','Declined gradually'],['Gastrointestinal onset','Day 10, denuded mucosa'],['Neurologic examination','Normal throughout']],
 ask:'Which statement best explains the order of these effects?',
 c:[
  ['Hair loss happens first', 'Hair loss comes later.'],
  ['Tissues with the most rapidly dividing cells, such as lymphocytes, marrow and gut epithelium, are damaged first because radiation damages DNA mainly through free radicals and double-strand breaks', 'Correct. Ionizing radiation causes DNA double-strand breaks directly and via hydroxyl radicals from water. Rapidly dividing cells are most sensitive. Acute radiation syndrome: prodrome (nausea, vomiting), then hematopoietic (lymphocytes fall first; absolute lymphocyte count predicts dose), gastrointestinal and, at highest doses, neurovascular syndromes. Late effects: cancers (leukemia, thyroid), fibrosis, cataracts.'],
  ['Red cells fall first because they are short-lived', 'RBCs live 120 days; lymphocytes fall first.'],
  ['Radiation mainly causes single-base mismatches', 'Double-strand breaks and free radicals are the main damage.'],
  ['Neurons are most sensitive to radiation', 'Neurons are relatively resistant except at very high doses.'],
  ['Radiation damage is greatest in nondividing cells', 'Dividing cells are most sensitive.']
 ], a:1,
 k:'Acute radiation syndrome: free radicals and DSBs; dividing cells most sensitive; lymphocytes fall first (dose marker), then marrow, GI, neurovascular.'
},
{
 id:'hm99', s:'Heme & onc', d:'Pathology',
 q:'An oncologist uses four patients on the service to teach residents the proper role of serum tumor markers. The first is a 65-year-old man with 3 weeks of painless jaundice, pale stools, dark urine and a 7 kg weight loss, whose CT shows a 3.5 cm hypodense mass in the pancreatic head with upstream biliary and pancreatic duct dilation and encasement of the superior mesenteric vein; his CA 19-9 is 1,840 U/mL, and the resident notes that he is Lewis antigen positive. The second is a 58-year-old woman with 2 months of abdominal distention and early satiety, a fixed pelvic mass on examination, omental caking and 3 liters of ascites on CT, and a CA-125 of 1,120 U/mL; the resident asks why CA-125 is not used to screen asymptomatic women, having read that it rises in endometriosis, fibroids, cirrhosis, pregnancy and pelvic inflammatory disease. The third is a 40-year-old man with hepatitis C cirrhosis under surveillance whose ultrasound shows a 4 cm arterially enhancing lesion with washout in the right lobe and whose alpha-fetoprotein is 680 ng/mL. The fourth is a 70-year-old man who underwent right hemicolectomy 14 months ago for a node-positive adenocarcinoma of the ascending colon, completed adjuvant chemotherapy, and has been followed with serial measurements of a marker that was 12 ng/mL before surgery, fell to 1.8 ng/mL afterward, and has now risen on two consecutive draws to 9.4 ng/mL while he remains asymptomatic with a normal examination. The oncologist asks which marker-and-use pairing is correct.',
 labs:[['Case 1 CA 19-9','1,840 U/mL'],['Case 1 total bilirubin','9.2 mg/dL'],['Case 2 CA-125','1,120 U/mL'],['Case 2 ascites','3 L'],['Case 3 alpha-fetoprotein','680 ng/mL'],['Case 3 imaging','4 cm lesion, arterial enhancement with washout'],['Case 4 CEA pre-op','12 ng/mL'],['Case 4 CEA post-op nadir','1.8 ng/mL'],['Case 4 CEA now','9.4 ng/mL'],['Case 4 examination','normal, asymptomatic']],
 ask:'Which pairing of tumor marker and its best use is most accurate?',
 c:[
  ['CEA is used mainly to monitor colorectal cancer for recurrence after resection, not to screen', 'Correct. Tumor markers are mostly used for monitoring response and recurrence, not screening or diagnosis, because they lack sensitivity and specificity. CEA: colorectal (also pancreas, lung, breast). CA 19-9: pancreatic adenocarcinoma. CA-125: epithelial ovarian cancer (also raised in endometriosis, PID). AFP: HCC, yolk sac tumors. PSA: prostate (screening is a shared decision).'],
  ['CA 19-9 is specific for hepatocellular carcinoma', 'CA 19-9 is used for pancreatic cancer; AFP for HCC.'],
  ['AFP is the main marker for colorectal cancer', 'CEA is used for colorectal cancer.'],
  ['Tumor markers can replace biopsy for diagnosis', 'Biopsy is required.'],
  ['CA-125 is a reliable screening test for ovarian cancer in all women', 'CA-125 is not recommended for screening average-risk women.'],
  ['CEA is used to diagnose pancreatic cancer', 'CA 19-9 is more often used, and markers do not diagnose.']
 ], a:0,
 k:'Tumor markers monitor rather than screen: CEA (colorectal), CA 19-9 (pancreas), CA-125 (ovary), AFP (HCC, yolk sac), PSA (prostate).'
},
{
 id:'hm100', s:'Heme & onc', d:'Pathology',
 q:'A 27-year-old man of West African descent is evaluated for an enlarged spleen found during a sports physical. He has had mild fatigue for years and two episodes of gallstone pain. He has had no painful crises, strokes or acute chest syndrome. His brother has the same blood condition. The spleen tip is palpable 3 cm below the left costal margin. The peripheral smear shows many target cells, some red cells containing dense, rod-shaped hexagonal crystals, and occasional spherocyte-like cells. Hemoglobin electrophoresis shows that nearly all of his hemoglobin migrates in a band different from both HbA and HbS, with no HbA present and normal HbF.',
 labs:[['Hemoglobin','11.2 g/dL'],['Mean corpuscular volume','74 fL'],['Mean corpuscular hemoglobin concentration','37.8 g/dL (high)'],['Reticulocyte count','4%'],['Indirect bilirubin','2.1 mg/dL'],['Ferritin','Normal']],
 ask:'Which change in the β-globin chain causes his condition?',
 c:[
  ['Valine replaces glutamate at position 6, making a hydrophobic patch that polymerizes when deoxygenated', 'That is HbS; HbSS causes crises, and electrophoresis would show HbS.'],
  ['A splice-site mutation reducing β-globin synthesis', 'β-thalassemia raises HbA2 and HbF and does not produce a new abnormal band.'],
  ['A frameshift in the γ-globin gene preventing fetal hemoglobin production', 'HbF is normal, and γ-globin defects do not cause adult hemolysis.'],
  ['Increased oxygen affinity from a mutation at the 2,3-BPG binding site', 'High-affinity hemoglobins cause erythrocytosis, not hemolysis with crystals.'],
  ['Deletion of three of four α-globin genes, forming β4 tetramers', 'HbH disease forms Heinz-like inclusions on supravital stain, not hexagonal crystals, and HbA is still present.'],
  ['Lysine replaces glutamate at position 6, making a positively charged hemoglobin that crystallizes and dehydrates red cells', 'Correct. This is homozygous hemoglobin C disease (HbCC). The Glu6Lys substitution changes charge, so HbC moves more slowly toward the anode than HbA or HbS on electrophoresis. HbC promotes potassium and water loss from red cells (high MCHC, microcytosis), forms intracellular crystals and causes target cells and mild extravascular hemolysis with splenomegaly and pigment gallstones. It does not cause sickling crises unless combined with HbS (HbSC disease, which causes retinopathy, avascular necrosis and splenic infarcts).'],
  ['A mutation in ankyrin or spectrin causing membrane loss', 'Hereditary spherocytosis has normal hemoglobin electrophoresis.']
 ], a:5,
 k:'HbC: β Glu6Lys; target cells, hexagonal crystals, ↑MCHC, mild hemolysis, splenomegaly; no crises unless HbSC (retinopathy, AVN, splenic infarcts).'
},
{
 id:'hm101', s:'Heme & onc', d:'Genetics',
 q:'A cancer biology laboratory characterizes two genes recurrently altered in a panel of human colorectal and pancreatic tumor cell lines, and a graduate student presents the data at lab meeting. Gene X encodes a small membrane-associated guanine nucleotide-binding protein. In every tumor line that carries an alteration of gene X, sequencing shows a single missense substitution at codon 12 or 13 affecting only one of the two alleles, with the second allele intact and wild type. The mutant protein has markedly impaired intrinsic GTPase activity and is insensitive to GTPase-activating proteins, so it remains in the GTP-bound conformation and continues to activate the downstream RAF-MEK-ERK cascade even when cells are deprived of growth factor and the upstream receptor tyrosine kinase is pharmacologically blocked. Transfecting the mutant allele into untransformed fibroblasts that retain two normal copies is sufficient to produce anchorage-independent growth in soft agar. Gene Y encodes a sequence-specific DNA-binding transcription factor localized to the nucleus. Tumors bearing gene Y alterations invariably show a point mutation in the DNA-binding domain of one allele together with loss of the remaining allele through deletion of the surrounding chromosomal region, and heterozygous cells behave normally in culture. The normal gene Y product accumulates after ionizing radiation and transactivates a cyclin-dependent kinase inhibitor that blocks progression from G1 to S phase, allowing DNA repair, and also induces pro-apoptotic genes when damage is irreparable; cells lacking both alleles continue through S phase despite double-strand breaks. The student is asked which named human genes best exemplify genes X and Y.',
 labs:[['Gene X alteration','single missense, codon 12/13'],['Gene X allele status','one mutant, one wild type'],['Gene X protein','GTPase-deficient, constitutively GTP-bound'],['Gene X transfection assay','transforms wild-type fibroblasts'],['Gene Y alteration','point mutation + loss of second allele'],['Gene Y heterozygotes','phenotypically normal'],['Gene Y protein','nuclear transcription factor'],['Gene Y induction','rises after ionizing radiation'],['Gene Y target','CDK inhibitor, G1/S arrest'],['Gene Y null cells','no G1 arrest after DNA damage']],
 ask:'Which pair of examples best matches genes X and Y?',
 c:[
  ['X: VHL; Y: RET', 'VHL is a suppressor and RET an oncogene.'],
  ['X: TP53; Y: KRAS', 'Reversed.'],
  ['X: BRCA1; Y: HER2', 'Reversed.'],
  ['X: RB1; Y: MYC', 'RB1 is a suppressor and MYC an oncogene.'],
  ['X: KRAS (oncogene, gain of function); Y: TP53 (tumor suppressor, loss of function)', 'Correct. Oncogenes need only one mutant allele (dominant gain of function): KRAS (GTPase locked on), BCR-ABL, HER2 amplification, MYC. Tumor suppressors follow the two-hit hypothesis (recessive at the cell level): TP53 (G1/S arrest via p21, apoptosis), RB1, APC, BRCA1/2, VHL, NF1. Li-Fraumeni syndrome is germline TP53.'],
  ['X: APC; Y: BCR-ABL', 'APC is a suppressor and BCR-ABL an oncogene.']
 ], a:4,
 k:'Oncogenes: one hit, gain of function (KRAS, MYC, HER2, BCR-ABL, RET); tumor suppressors: two hits (TP53, RB1, APC, BRCA, VHL, NF1).'
},
{
 id:'hm102', s:'Heme & onc', d:'Pharmacology',
 q:'A 54-year-old woman is admitted after falling on an icy sidewalk and sustaining a displaced right femoral neck fracture; orthopedic surgery plans hemiarthroplasty the following morning. Her history is notable for coronary artery bypass grafting 14 months ago, during which she received unfractionated heparin intraoperatively and subcutaneously afterward. On postoperative day 6 of that admission her platelet count fell from 232,000 to 64,000/mm³, she developed a dusky, cool left great toe, and a serotonin release assay was strongly positive; all heparin was stopped, she was treated with argatroban, and her counts recovered within 10 days. She was told never to receive heparin again and carries a card to that effect. She has hypertension and mild chronic kidney disease, takes amlodipine and atorvastatin, and has no history of gastrointestinal bleeding, intracranial hemorrhage or liver disease. On examination she is comfortable with the right leg shortened and externally rotated; distal pulses are intact, and there is no rash, purpura or skin necrosis at prior injection sites. Her platelet count today is normal, her coagulation studies are normal, and her measured creatinine clearance is 70 mL/min. Because immobility and hip surgery place her at high risk for venous thromboembolism, the team must choose postoperative prophylaxis that avoids any heparin preparation. They select a once-daily subcutaneous synthetic pentasaccharide whose sequence is modeled on the minimal binding region of heparin, noting that it is cleared unchanged by the kidney and that protamine sulfate will not reverse it.',
 labs:[['Platelets','268,000/mm³'],['Hemoglobin','12.4 g/dL'],['PT/INR','12.6 s / 1.0'],['aPTT','30 s'],['Creatinine clearance','70 mL/min'],['Creatinine','1.1 mg/dL'],['Prior nadir platelets','64,000/mm³'],['Serotonin release assay (2025)','positive'],['Anti-PF4 antibody','previously positive'],['Fibrinogen','340 mg/dL']],
 ask:'How does this drug work?',
 c:[
  ['It inhibits both thrombin and Xa equally via antithrombin', 'That is unfractionated heparin.'],
  ['It blocks platelet P2Y12 receptors', 'That is clopidogrel.'],
  ['It binds antithrombin and selectively increases inhibition of factor Xa without significant thrombin inhibition', 'Correct. Fondaparinux is a synthetic pentasaccharide (the antithrombin-binding sequence) too short to bridge antithrombin to thrombin, so it acts on Xa only. It does not cross-react with HIT antibodies and is used for VTE prophylaxis and treatment. It is renally cleared (avoid in severe CKD) and is not reversed by protamine.'],
  ['It inhibits vitamin K epoxide reductase', 'That is warfarin.'],
  ['It activates plasminogen', 'That is alteplase.'],
  ['It directly inhibits thrombin without antithrombin', 'That is argatroban, bivalirudin or dabigatran.']
 ], a:2,
 k:'Fondaparinux: pentasaccharide, antithrombin-mediated Xa inhibition only; safe in HIT; renally cleared; not reversed by protamine.'
},
{
 id:'hm103', s:'Heme & onc', d:'Pathology',
 q:'A multidisciplinary tumor board reviews three patients on the same afternoon, and a pathology resident is asked to compare their patterns of spread. The first is a 58-year-old woman with a 4 cm encapsulated thyroid nodule resected 2 years ago and reported as follicular carcinoma with capsular and vascular invasion; she now presents with a painful lytic lesion of the right humerus that fractured with minimal trauma and three peripheral pulmonary nodules, while a careful neck dissection at the time of surgery found no involved cervical lymph nodes. The second is a 41-year-old man whose 1.8 cm thyroid tumor showed ground-glass nuclei with grooves and intranuclear pseudoinclusions and psammoma bodies; at surgery six of fourteen central and lateral cervical lymph nodes contained metastatic tumor, and staging imaging of the chest, bones and liver is negative. The third is a 66-year-old woman with high-grade serous carcinoma of the ovary who presented with abdominal distention and 4 liters of ascites; at laparotomy the surgeon found innumerable 1-5 mm nodules studding the omentum, diaphragmatic peritoneum, serosa of the small bowel and pouch of Douglas, with normal-appearing retroperitoneal nodes and no parenchymal liver or lung lesions. The resident is also reminded of a fourth case from last month, a 22-year-old man with a renal mass whose first manifestation was multiple cannonball pulmonary metastases without nodal disease. The board asks the resident to state the general rule that governs which route a malignancy takes and to name the recognized exceptions to it.',
 labs:[['Case 1 histology','follicular carcinoma, vascular invasion'],['Case 1 sites','bone, lung; nodes negative'],['Case 2 histology','papillary carcinoma, psammoma bodies'],['Case 2 sites','6/14 cervical nodes positive'],['Case 3 histology','high-grade serous carcinoma'],['Case 3 sites','peritoneal surfaces, omentum'],['Case 3 ascites','4 L'],['Case 4','renal mass, cannonball lung nodules'],['Case 1 thyroglobulin','elevated'],['Case 3 CA-125','1,240 U/mL']],
 ask:'Which statement about routes of metastasis is most accurate?',
 c:[
  ['Ovarian serous carcinoma spreads mainly to bone', 'It seeds the peritoneum.'],
  ['Metastasis occurs only after the primary tumor is removed', 'Not true.'],
  ['All carcinomas spread only by lymphatics', 'Several spread by blood.'],
  ['Sarcomas usually spread via lymphatics', 'Sarcomas usually spread hematogenously.'],
  ['Papillary thyroid carcinoma spreads mainly by blood', 'It spreads mainly to lymph nodes.'],
  ['Carcinomas usually spread by lymphatics and sarcomas by blood, with exceptions such as follicular thyroid, renal cell, hepatocellular and choriocarcinoma spreading by blood', 'Correct. Most carcinomas spread first to lymph nodes; sarcomas spread hematogenously. Carcinomas that favor hematogenous spread include follicular thyroid, renal cell (renal vein), hepatocellular (hepatic veins) and choriocarcinoma. Seeding of body cavities is typical of ovarian cancer (peritoneum, omental cake) and mesothelioma.']
 ], a:5,
 k:'Metastasis: carcinomas → lymphatic (except follicular thyroid, RCC, HCC, choriocarcinoma → blood); sarcomas → blood; ovarian → peritoneal seeding.'
},
{
 id:'hm104', s:'Heme & onc', d:'Pathology',
 q:'An occupational and environmental health physician presents three patients at a morbidity conference and asks the residents to connect each exposure with the malignancy it caused. The first is a 55-year-old man who worked for 28 years in a polyvinyl chloride polymerization plant in the 1970s and 1980s, cleaning the interior of reactor vessels with minimal respiratory protection, who now presents with right upper quadrant pain, anemia and hypotension; CT shows a 9 cm heterogeneous, hypervascular hepatic mass with areas of hemorrhage and a subcapsular hematoma, and core biopsy shows anastomosing vascular channels lined by atypical, plump, hyperchromatic endothelial cells that stain for CD31 and ERG; he has no cirrhosis and his hepatitis serologies are negative. The second is a 50-year-old farmer from a humid region of sub-Saharan Africa where groundnuts and maize are stored in open sheds and visible mold is common, who has chronic hepatitis B infection and now has a 6 cm arterially enhancing hepatic mass with portal vein invasion and an alpha-fetoprotein of 2,400 ng/mL; sequencing of the tumor shows a characteristic AGG to AGT transversion at codon 249 of TP53, producing an arginine-to-serine substitution. The third is a 68-year-old man who spent 25 years in a factory producing benzidine-based azo dyes, with painless gross hematuria and a papillary bladder mass whose biopsy shows invasive high-grade urothelial carcinoma. The physician also reminds the group of a shipyard pipefitter with a pleural rind and a brewery worker with benzene exposure who developed acute myeloid leukemia.',
 labs:[['Case 1 biopsy','CD31+/ERG+ atypical endothelial cells'],['Case 1 hepatitis serologies','negative'],['Case 1 exposure','vinyl chloride, 28 years'],['Case 2 alpha-fetoprotein','2,400 ng/mL'],['Case 2 TP53','codon 249 AGG→AGT'],['Case 2 hepatitis B surface antigen','positive'],['Case 3 biopsy','high-grade urothelial carcinoma'],['Case 3 exposure','benzidine azo dyes, 25 years'],['Additional case','asbestos, pleural rind'],['Additional case','benzene, acute myeloid leukemia']],
 ask:'Which pairing of carcinogen and cancer is correct?',
 c:[
  ['Benzene → bladder cancer', 'Benzene causes leukemia.'],
  ['Vinyl chloride → bladder cancer', 'Vinyl chloride causes angiosarcoma.'],
  ['Aniline dyes → mesothelioma', 'Asbestos causes mesothelioma.'],
  ['Vinyl chloride → hepatic angiosarcoma; aflatoxin → hepatocellular carcinoma (TP53 codon 249); aromatic amines → urothelial carcinoma', 'Correct. Aflatoxin B1 from Aspergillus flavus is activated by CYP450 and causes G→T transversion at TP53 codon 249. Vinyl chloride (and arsenic, Thorotrast) cause angiosarcoma of the liver. Aromatic amines (aniline dyes, β-naphthylamine), smoking and cyclophosphamide cause bladder cancer. Asbestos → mesothelioma and bronchogenic carcinoma; benzene → AML.'],
  ['Aflatoxin → angiosarcoma', 'Aflatoxin causes HCC.'],
  ['Arsenic → glioblastoma', 'Arsenic causes skin, lung and liver angiosarcoma.']
 ], a:3,
 k:'Carcinogens: aflatoxin → HCC (TP53 249); vinyl chloride/arsenic → hepatic angiosarcoma; aromatic amines → bladder; asbestos → mesothelioma; benzene → AML.'
},
{
 id:'hm105', s:'Heme & onc', d:'Biochemistry',
 q:'A 62-year-old woman who has followed a strict vegan diet for 22 years comes to the clinic with 8 months of progressive fatigue, breathlessness on climbing stairs, a sore burning tongue and difficulty tasting food. Over the past 3 months she has also developed numbness and a pins-and-needles sensation in both feet that has crept up to the ankles, and she has begun to feel unsteady walking in the dark or on uneven ground, twice catching herself on a wall. She takes no prescription medications but, having read online that \'B vitamins help nerves\', she has been taking 5 mg of folic acid daily for the past 6 months along with a multivitamin that she later discovered contains no cyanocobalamin. She has no history of gastric surgery, pernicious anemia, ileal resection, inflammatory bowel disease, pancreatic insufficiency, nitrous oxide use or heavy alcohol intake. On examination she is pale with a smooth, beefy-red depapillated tongue and angular cheilitis. Neurologic examination shows symmetric loss of vibration sense at both great toes and medial malleoli, impaired joint position sense in the toes, a positive Romberg sign, brisk patellar reflexes with absent ankle jerks and bilateral extensor plantar responses; strength is preserved. Her complete blood count shows a macrocytic anemia and the peripheral smear shows oval macrocytes and neutrophils with five and six nuclear lobes. Serum folate is normal and red cell folate is high. Serum vitamin B12 is borderline low, and both serum homocysteine and serum methylmalonic acid are substantially elevated. Anti-intrinsic factor and anti-parietal cell antibodies are negative, and MRI of the cervical spine shows T2 hyperintensity in the dorsal columns.',
 labs:[['Hemoglobin','9.6 g/dL'],['MCV','116 fL'],['Smear','oval macrocytes, hypersegmented neutrophils'],['Serum folate','14 ng/mL'],['Red cell folate','high'],['Vitamin B12','168 pg/mL'],['Homocysteine','38 µmol/L'],['Methylmalonic acid','1.2 µmol/L'],['Anti-intrinsic factor antibody','negative'],['MRI cervical spine','dorsal column T2 hyperintensity']],
 ask:'Why can high-dose folate correct her anemia but not her neurologic disease?',
 c:[
  ['Vegans are at risk of folate deficiency, not B12', 'Vegans are at risk of B12 deficiency.'],
  ['Folate can bypass the B12-dependent block in DNA synthesis, but it does not restore methylmalonyl-CoA mutase or myelin maintenance', 'Correct. B12 is a cofactor for methionine synthase (homocysteine → methionine, regenerating THF from N5-methyl-THF) and methylmalonyl-CoA mutase. In B12 deficiency, folate is trapped as N5-methyl-THF; extra folate supplies THF for thymidine synthesis, fixing the anemia, but MMA and myelin damage (subacute combined degeneration) persist and can worsen. Folate deficiency raises homocysteine but not MMA.'],
  ['Folate treats both anemia and neuropathy', 'It does not treat B12-related neuropathy.'],
  ['Folate directly converts methylmalonyl-CoA to succinyl-CoA', 'This requires B12.'],
  ['B12 and folate deficiency both raise methylmalonic acid', 'Only B12 deficiency raises MMA.'],
  ['Her anemia is due to iron deficiency', 'Macrocytosis and hypersegmentation point to B12.']
 ], a:1,
 k:'B12: methionine synthase + methylmalonyl-CoA mutase; folate trap; folate fixes anemia but not neuropathy; ↑ MMA only in B12 deficiency.'
},
{
 id:'hm106', s:'Heme & onc', d:'Physiology',
 q:'A 30-year-old woman comes to the clinic with 4 months of fatigue, exertional dyspnea on climbing two flights of stairs, and palpitations. She has had heavy menstrual periods since menarche, lasting 7 days and requiring a change of a super tampon every 2 hours on the heaviest days, with passage of clots. She has three young children and her diet is low in red meat. She denies melena, hematochezia, hematemesis, dark urine, jaundice, recent travel, new medications or a family history of anemia or gallstones, and she has had no prior transfusions. On examination her heart rate is 98/min, blood pressure 110/70 mm Hg, the conjunctivae and palmar creases are pale, there is a soft systolic ejection murmur at the left sternal border, and the spleen is not palpable; there is no jaundice, no lymphadenopathy, no petechiae and no koilonychia, though she describes a craving for ice. Her complete blood count shows a hemoglobin of 8 g/dL and a hematocrit of 24% against a laboratory normal hematocrit of 45%, with a white cell count and platelet count that are normal. The automated reticulocyte count is reported as 4% of red cells. Her physician notes that in anemia the percentage reticulocyte count is inflated because it is expressed as a fraction of a reduced red cell mass, and that in marked anemia marrow stress releases reticulocytes early so that they circulate longer than the usual one day; he therefore corrects the reticulocyte percentage for the patient\'s hematocrit and then divides by the appropriate maturation time factor to obtain a reticulocyte production index, as shown in the accompanying table, before deciding whether her marrow is responding appropriately to the degree of anemia.',
 ex:[{t:'table',title:'Reticulocyte calculation',head:['Step','Value'],rows:[['Reticulocyte count','4%'],['Hct / normal Hct','24/45'],['Corrected reticulocyte count','≈2.1%'],['Maturation time at Hct 24%','2 days'],['Reticulocyte production index','≈1.1']]}],
 labs:[['Hemoglobin','8.0 g/dL'],['Hematocrit','24% (normal 45%)'],['Reticulocyte count','4%'],['Maturation time factor at Hct 24%','2.0'],['WBC','6,400/mm³'],['Platelets','412,000/mm³'],['MCV','71 fL'],['RDW','18.4%'],['Ferritin','6 ng/mL'],['Indirect bilirubin','0.4 mg/dL']],
 ask:'How should the result be interpreted?',
 c:[
  ['Reticulocytes are not useful in anemia', 'They help separate causes.'],
  ['RPI greater than 1 indicates appropriate response', 'The threshold is about 2–3.'],
  ['The RPI shows hemolysis', 'Hemolysis would give a high RPI.'],
  ['The marrow response is inadequate (RPI <2), pointing to underproduction such as iron deficiency or marrow failure', 'Correct. Reticulocyte count is inflated in anemia (fewer RBCs) and by early release of reticulocytes that circulate longer. Corrected count = retic % × Hct/45; RPI = corrected count / maturation time (1 day at Hct 45, ~2 at 25). RPI >2–3 means appropriate response (hemolysis, blood loss); <2 means hypoproliferative anemia.'],
  ['The corrected count should be multiplied by maturation time', 'It is divided.'],
  ['The marrow response is excellent because the raw count is 4%', 'Correction lowers it.']
 ], a:3,
 k:'RPI = (retic% × Hct/45)/maturation time; >2–3 adequate (hemolysis, bleeding); <2 hypoproliferative.'
},
{
 id:'hm107', s:'Heme & onc', d:'Microbiology',
 q:'A medical virology lecture on tumor viruses is built around four patients whose specimens are shown to the class. The first is a 38-year-old man with untreated HIV infection and a CD4 count of 60/mm³ who has multiple violaceous, nodular plaques on both shins and the hard palate; biopsy shows spindle cells forming slit-like vascular channels with extravasated erythrocytes and hemosiderin, and immunostaining for a latency-associated nuclear antigen is positive. The second is an 8-year-old boy from rural Nigeria with a rapidly enlarging mass of the right mandible that has loosened several teeth over 4 weeks; biopsy shows sheets of intermediate-sized lymphoid cells with a starry-sky pattern, a Ki-67 of nearly 100%, and fluorescence in situ hybridization demonstrating a t(8;14) translocation juxtaposing MYC with the immunoglobulin heavy chain locus, and in situ hybridization for a small nuclear RNA of a gammaherpesvirus is strongly positive. The third is a 54-year-old woman from Kyushu, Japan, with a calcium of 13.6 mg/dL, lytic bone lesions, generalized lymphadenopathy and infiltrated erythematous skin plaques; her peripheral smear shows lymphocytes with markedly lobulated \'flower\' nuclei that are CD4 positive and CD25 positive, and serology for a retrovirus is positive. The fourth is a 31-year-old woman whose cervical cytology shows high-grade squamous intraepithelial lesion with koilocytes, and whose reflex nucleic acid testing identifies a high-risk genotype whose E6 and E7 proteins degrade p53 and bind the retinoblastoma protein respectively. The lecturer asks the class to match each virus to the malignancy it causes.',
 labs:[['Case 1 CD4 count','60/mm³'],['Case 1 immunostain','LANA positive'],['Case 2 karyotype','t(8;14) MYC-IgH'],['Case 2 in situ hybridization','EBER positive'],['Case 3 calcium','13.6 mg/dL'],['Case 3 immunophenotype','CD4+ CD25+ flower cells'],['Case 3 serology','retrovirus antibody positive'],['Case 4 cytology','high-grade SIL with koilocytes'],['Case 4 genotype','high-risk, E6/E7 positive'],['Case 2 Ki-67','~100%']],
 ask:'Which pairing of virus and cancer is correct?',
 c:[
  ['HTLV-1 → cervical carcinoma', 'Cervical carcinoma is HPV.'],
  ['HHV-8 → Kaposi sarcoma; EBV → Burkitt lymphoma; HTLV-1 → adult T-cell leukemia/lymphoma; HPV 16/18 → cervical carcinoma', 'Correct. HPV E6 degrades p53 and E7 inactivates Rb. EBV also causes nasopharyngeal carcinoma, Hodgkin and CNS lymphoma in AIDS. HTLV-1 Tax activates growth genes. HBV and HCV cause HCC. Merkel cell polyomavirus causes Merkel cell carcinoma.'],
  ['HHV-8 → adult T-cell leukemia', 'ATL is HTLV-1.'],
  ['HCV → nasopharyngeal carcinoma', 'Nasopharyngeal carcinoma is EBV.'],
  ['EBV → Kaposi sarcoma', 'Kaposi is HHV-8.'],
  ['HPV → Burkitt lymphoma', 'Burkitt is EBV.']
 ], a:1,
 k:'Oncogenic viruses: HPV (cervix; E6–p53, E7–Rb), EBV (Burkitt, NPC, Hodgkin), HHV-8 (Kaposi), HTLV-1 (ATL), HBV/HCV (HCC), Merkel polyomavirus.'
},
{
 id:'im61', s:'Immunology', d:'Immunology',
 q:'A 17-year-old girl is referred after a fourth severe herpesvirus infection. At age 4 she had varicella complicated by pneumonia requiring intensive care; at 9 and 13 she had extensive, slowly healing herpes simplex lesions spreading from the lips across the cheek that needed weeks of intravenous acyclovir; and last month she was admitted with cytomegalovirus hepatitis. She has had ordinary childhood bacterial infections, no thrush, no mycobacterial disease and no autoimmune problems. Growth and development are normal and she has no dysmorphic features. Her parents are unrelated and a maternal uncle died of disseminated varicella at age 20. Examination shows healed scarring at the left nasolabial fold and mild hepatomegaly. HIV testing is negative. Total lymphocyte count, CD3, CD4 and CD8 subsets, T-cell proliferation to mitogens, immunoglobulin levels and vaccine antibody titers are all normal, as is the neutrophil oxidative burst. Extended flow cytometry shows absent CD56bright and CD16-positive CD3-negative lymphocytes, and a functional cytotoxicity assay shows that her peripheral blood cells cannot kill the MHC class I–negative K562 target line, although her CD8-positive T cells kill peptide-pulsed targets normally. A researcher explains that the missing population recognizes cells that have lost class I expression, a strategy that complements the way cytotoxic T cells work.',
 labs:[['White blood cells','6,200/mm³'],['Absolute lymphocytes','2,100/µL'],['CD3+ T cells','82% (normal)'],['CD19+ B cells','12% (normal)'],['CD3−CD56+ NK cells','0.2% (normal 7–20%)'],['IgG','1,140 mg/dL'],['IgA','170 mg/dL'],['K562 killing assay','2% specific lysis (normal >25%)'],['CMV PCR','18,000 IU/mL'],['HIV antigen/antibody','Negative']],
 ask:'Which statement about the missing cells is most accurate?',
 c:[
  ['They are innate lymphocytes that kill cells lacking MHC I, using perforin and granzymes, and are activated by IL-12, IL-15 and IFN-α/β', 'Correct. Natural killer cells (CD16, CD56) recognize "missing self" (loss of MHC I via inhibitory receptors such as KIRs) and stress ligands; CD16 (Fc receptor) mediates antibody-dependent cellular cytotoxicity. They kill by perforin/granzyme and Fas ligand, without prior sensitization. NK deficiency causes severe herpesvirus infections.'],
  ['They kill only bacteria', 'They kill virus-infected and tumor cells.'],
  ['They are B cells that make IgG', 'NK cells do not make antibodies.'],
  ['They mature in the thymus', 'NK cells develop in bone marrow.'],
  ['They need antigen presentation on MHC I to kill', 'That describes CD8 T cells.'],
  ['They require prior sensitization', 'NK cells act without priming.']
 ], a:0,
 k:'NK cells: CD16/CD56, kill MHC I–low cells ("missing self"), perforin/granzyme, ADCC via CD16; activated by IL-12, IL-15, IFN-α/β.'
},
{
 id:'im62', s:'Immunology', d:'Microbiology',
 q:'A 45-year-old woman receiving induction chemotherapy for acute myeloid leukemia has an absolute neutrophil count of 80/µL on day 10, with a tunneled central venous catheter in place. That evening her temperature rises to 38.8°C. She feels well, has no cough, dysuria, diarrhea, catheter-site erythema or mucositis beyond mild oral soreness, and her chest radiograph is clear. Blood cultures are drawn from the catheter and a peripheral vein and she is started within 45 minutes on an antipseudomonal beta-lactam. Cultures remain negative and she defervesces for 5 days, then becomes febrile again while still neutropenic on day 17 of broad-spectrum therapy, now with pleuritic right-sided chest pain and a dry cough. CT of the chest shows three peripheral nodules, the largest 2.4 cm, each surrounded by a rim of ground-glass attenuation, and serum galactomannan is positive at an index of 1.8. Bronchoalveolar lavage grows a septate mold with acute-angle branching. She asks why the first antibiotics worked and then stopped working, and why a fungus became the problem only after 2 weeks of neutropenia. The team also explains why her prolonged neutropenia, rather than her catheter, is the reason the second infection took hold, and what prophylaxis is used while counts remain this low.',
 labs:[['Absolute neutrophil count','80/µL'],['Temperature (day 10)','38.8°C'],['Blood cultures (day 10)','No growth'],['Chest radiograph (day 10)','Clear'],['Chest CT (day 17)','Nodules with halo sign'],['Serum galactomannan','1.8 index (positive)'],['Beta-D-glucan','Elevated'],['Bronchoalveolar lavage','Septate, acute-angle branching mold'],['Platelets','18,000/mm³'],['Creatinine','0.8 mg/dL']],
 ask:'Which statement about infections in this setting is most accurate?',
 c:[
  ['Neutropenic patients are mainly at risk for intracellular parasites', 'That is a T-cell problem.'],
  ['Fluconazole covers Aspergillus', 'Fluconazole does not cover molds.'],
  ['Neutropenia mainly predisposes to Pneumocystis', 'PCP relates to T-cell deficiency.'],
  ['Antibiotics should wait until cultures return', 'Delay increases mortality.'],
  ['Initial neutropenic fever needs immediate broad antipseudomonal antibiotics; prolonged neutropenia raises risk of invasive molds such as Aspergillus', 'Correct. Neutropenic fever (ANC <500, temperature ≥38.3°C or sustained ≥38.0°C) is an emergency: start antipseudomonal β-lactam (cefepime, piperacillin-tazobactam, meropenem) within an hour; add vancomycin for catheter infection, skin infection or hypotension. Neutrophil defects predispose to bacteria (gram-negatives, S. aureus) and fungi (Candida, Aspergillus). Persistent fever with halo-sign nodules suggests invasive aspergillosis (treat with voriconazole).'],
  ['The halo sign suggests Mycobacterium tuberculosis', 'It suggests angioinvasive mold.']
 ], a:4,
 k:'Neutropenic fever: immediate antipseudomonal β-lactam; prolonged neutropenia → Aspergillus (halo sign; voriconazole); neutrophils defend vs bacteria and fungi.'
},
{
 id:'im63', s:'Immunology', d:'Immunology',
 q:'A laboratory studies T-cell development using mice in which a fluorescent reporter marks each stage of thymocyte maturation. Precursors arriving from the bone marrow enter the subcapsular zone lacking CD4 and CD8, rearrange their T-cell receptor genes, and become double-positive (CD4+CD8+) cells in the cortex. There, cortical thymic epithelial cells display self-peptide bound to MHC class I and class II. Double-positive thymocytes whose receptors cannot bind any self-MHC molecule receive no survival signal and die within 3 to 4 days; the investigators find that fewer than 5% of the cells generated each day leave the cortex alive. Cells that do bind self-MHC with low affinity lose one co-receptor and move to the medulla as single-positive CD4+ or CD8+ cells. In the medulla, specialized epithelial cells and dendritic cells present peptides from tissue-restricted proteins such as insulin and thyroglobulin. Single-positive cells whose receptors engage these self-peptide–MHC complexes with high affinity undergo apoptosis, while a small subset of high-affinity CD4+ cells instead upregulates FOXP3. Mice engineered to lack the medullary transcriptional regulator that drives tissue-restricted antigen expression develop infiltration of multiple endocrine glands by lymphocytes, despite normal numbers of circulating T cells. Flow cytometry is performed on thymi from both strains at 6 weeks of age, and the recovered populations are shown; serum from the regulator-deficient animals contains autoantibodies against insulin and against parietal cell antigens, while the wild-type serum does not.',
 ex:[{t:'table',title:'Thymocyte populations recovered per 10,000 cells',head:['Stage','Location','Wild type','Regulator-deficient mice'],rows:[['Double negative','Subcapsular','620','640'],['Double positive','Cortex','7,900','7,750'],['CD4 single positive','Medulla','980','1,040'],['CD8 single positive','Medulla','410','450'],['FOXP3+ regulatory','Medulla','96','21']]}],
 ask:'Which statement about these two selection steps is most accurate?',
 c:[
  ['Positive selection removes cells that bind self-MHC', 'It keeps them.'],
  ['Both steps occur in the bone marrow', 'T cells mature in the thymus.'],
  ['Positive selection in the cortex keeps T cells that recognize self-MHC; negative selection in the medulla removes strongly self-reactive cells', 'Correct. Positive selection (cortex, cortical epithelial cells) ensures MHC restriction; cells binding MHC II become CD4 and MHC I become CD8. Negative selection (medulla, medullary epithelial cells and dendritic cells, with AIRE driving tissue-specific antigen expression) deletes high-affinity self-reactive clones or diverts them to Tregs. The thymus comes from the third pharyngeal pouch (epithelium) and is absent in DiGeorge syndrome.'],
  ['Negative selection keeps self-reactive cells', 'It removes them.'],
  ['Positive selection happens in the medulla', 'It occurs in the cortex.'],
  ['The thymus derives from the second pharyngeal pouch', 'It comes from the third pouch.']
 ], a:2,
 k:'Thymus: positive selection (cortex, MHC restriction) → negative selection (medulla, AIRE, deletes self-reactive); third pouch; DiGeorge.'
},
{
 id:'im64', s:'Immunology', d:'Immunology',
 q:'Researchers study antibody responses in volunteers given a protein vaccine followed by a booster 4 weeks later. Serum antibodies to the antigen are mostly IgM after the first dose, with modest binding strength. After the booster, antibodies are mostly IgG and bind the antigen about 100 times more tightly. Lymph node biopsies taken a week after each dose show enlarged follicles with germinal centers. Sequencing of immunoglobulin variable region genes from germinal center B cells shows an accumulation of point mutations in the complementarity-determining regions, and the cells with the highest-affinity receptors survive while others die. B cells from a patient with a rare defect in one enzyme show class switching to IgG and IgA but no accumulation of these point mutations, and the patient also has defective class switching in other assays.',
 ask:'Which enzyme and process explain these findings?',
 c:[
  ['RAG1 and RAG2, which perform V(D)J recombination in the bone marrow', 'RAG enzymes create the initial receptor diversity before antigen exposure; their loss causes SCID.'],
  ['DNA polymerase III, which proofreads bacterial DNA', 'This is a bacterial enzyme.'],
  ['Activation-induced cytidine deaminase (AID), which deaminates cytosine in immunoglobulin genes to drive somatic hypermutation and class switch recombination in germinal centers', 'Correct. In germinal centers, B cells that receive help from follicular helper T cells (CD40L–CD40 plus cytokines) express AID, which converts cytidine to uridine in immunoglobulin DNA. Repair of these lesions produces point mutations in the variable regions (somatic hypermutation) and double-strand breaks in switch regions (class switch recombination). B cells whose receptors bind antigen best capture and present more antigen, get more T-cell help and survive, which is affinity maturation. AID deficiency causes an autosomal recessive hyper-IgM syndrome with high IgM, low IgG and IgA, and enlarged lymph nodes.'],
  ['Caspase-8, which triggers apoptosis of low-affinity clones', 'Apoptosis removes low-affinity clones, but it does not create the mutations.'],
  ['Telomerase, which extends chromosome ends in dividing B cells', 'Telomerase maintains chromosome ends and does not mutate variable regions.'],
  ['Terminal deoxynucleotidyl transferase, which adds nucleotides at junctions', 'TdT adds junctional diversity during development, not in germinal centers.'],
  ['CD40 ligand on T cells, which itself mutates immunoglobulin genes', 'CD40L provides the signal for the germinal center reaction; AID performs the DNA changes.']
 ], a:2,
 k:'Germinal center: AID (cytidine deaminase) → somatic hypermutation (affinity maturation) and class switch recombination; needs CD40L–CD40 + cytokines; AID or CD40L defects → hyper-IgM.'
},
{
 id:'im65', s:'Immunology', d:'Immunology',
 q:'An immunology laboratory studies peripheral tolerance using T cells from a mouse whose entire T-cell repertoire recognizes a single model peptide. In the first condition, the peptide is presented by fibroblasts transfected to express MHC class II but no B7 family molecules. The T cells bind the complex, as shown by receptor clustering at the synapse, but produce almost no interleukin-2 and do not divide. When these same cells are recovered 4 days later and re-exposed to the peptide on fully competent dendritic cells that express abundant CD80 and CD86, they still fail to proliferate or secrete cytokines, although fresh T cells from a littermate respond briskly. Adding exogenous interleukin-2 to the unresponsive cells partially restores division, indicating that the receptor itself is intact. In a parallel transplant experiment, mice receiving a fully mismatched heart graft are treated with a fusion protein consisting of the extracellular domain of CTLA-4 linked to an immunoglobulin Fc region; graft survival is markedly prolonged, and the same class of agent is used in kidney transplant recipients to avoid calcineurin inhibitor nephrotoxicity. The investigators then ask which of the two signals the fusion protein interrupts, and why interrupting it produces lasting unresponsiveness rather than simple short-term suppression of the graft response.',
 labs:[['IL-2 (no B7 condition)','< 5 pg/mL'],['IL-2 (with B7 condition)','1,850 pg/mL'],['Proliferation, re-exposure','3% of control'],['Proliferation with added IL-2','54% of control'],['Receptor clustering','Present in both conditions'],['Graft survival, untreated','9 days'],['Graft survival, fusion protein','> 90 days'],['CD69 upregulation','Minimal without B7'],['Apoptosis at 24 hours','Not increased'],['FOXP3 induction','Modest without B7']],
 ask:'Which concept and drug are illustrated?',
 c:[
  ['Positive selection; basiliximab', 'Basiliximab blocks CD25 (IL-2 receptor).'],
  ['Anergy from excess costimulation; ipilimumab', 'Ipilimumab blocks CTLA-4 to enhance T-cell activity.'],
  ['Th2 polarization; dupilumab', 'Not related.'],
  ['Clonal deletion in the thymus; rituximab', 'Thymic deletion is central tolerance; rituximab targets CD20.'],
  ['Complement activation; eculizumab', 'Not related.'],
  ['Anergy from signal 1 without signal 2 (CD28–B7); belatacept blocks B7', 'Correct. T-cell activation needs signal 1 (TCR–peptide/MHC) and signal 2 (CD28 on T cells binding B7 on APCs). Signal 1 alone causes anergy, a mechanism of peripheral tolerance; others include Tregs (FOXP3, IL-10, TGF-β), CTLA-4 inhibition and activation-induced cell death (Fas/FasL). Abatacept and belatacept (CTLA-4–Ig) block B7 for rheumatoid arthritis and transplant rejection.']
 ], a:5,
 k:'Anergy: signal 1 without CD28–B7 costimulation (peripheral tolerance); abatacept/belatacept (CTLA-4–Ig) block B7; ipilimumab blocks CTLA-4.'
},
{
 id:'im66', s:'Immunology', d:'Immunology',
 q:'A 7-year-old girl is admitted on the sixth day of fever that has reached 39.8°C and has not responded to ibuprofen or to 3 days of oral amoxicillin given for presumed pharyngitis. Her parents report that she has been extremely irritable. Examination shows bilateral bulbar conjunctival injection without discharge and with perilimbal sparing, dry cracked red lips with a strawberry tongue, a polymorphous macular rash over the trunk and groin, firm swelling and erythema of both hands and feet, and a single 2.5-cm right anterior cervical lymph node. There is erythema and induration at the site of her BCG scar. Throat culture and a rapid streptococcal test are negative, as are blood cultures and testing for measles, adenovirus and Epstein-Barr virus. Echocardiography shows a left anterior descending coronary artery z-score of 2.8 with mild proximal dilation and normal ventricular function. She is treated urgently with a single 2 g/kg infusion of a pooled human plasma-derived product over 12 hours together with high-dose aspirin, and her fever resolves within 24 hours. The team explains to her parents how this product works and tells them that live vaccines, including her due varicella dose, must be deferred for 11 months. Her parents ask whether the infusion will stop her heart from being damaged, how long the coronary changes need to be followed by echocardiography, and whether her younger brother is at risk of the same illness.',
 labs:[['White blood cells','17,400/mm³ (neutrophil predominant)'],['Hemoglobin','10.2 g/dL'],['Platelets','620,000/mm³'],['Erythrocyte sedimentation rate','88 mm/h'],['C-reactive protein','142 mg/L'],['Albumin','2.9 g/dL'],['ALT','96 U/L'],['Sodium','131 mEq/L'],['Urinalysis','Sterile pyuria, 18 WBC/hpf'],['Blood cultures','No growth']],
 ask:'Which statement about the pooled product is most accurate?',
 c:[
  ['It is fresh frozen plasma that replaces clotting factors', 'FFP is not used for Kawasaki disease.'],
  ['It is IVIG, pooled IgG from many donors that blocks Fc receptors, neutralizes pathogens and modulates inflammation', 'Correct. IVIG is used for Kawasaki disease (reduces coronary aneurysm risk), immune thrombocytopenia, Guillain-Barré, myasthenic crisis, primary antibody deficiencies and some toxic shock cases. Mechanisms: Fc receptor blockade on macrophages, anti-idiotype antibodies, complement inhibition and replacing antibodies. Risks: anaphylaxis in IgA-deficient patients with anti-IgA, thrombosis, aseptic meningitis, renal injury (sucrose-containing).'],
  ['It is safe in IgA-deficient patients with anti-IgA antibodies', 'Anaphylaxis can occur.'],
  ['It is pooled IgM that activates complement', 'IVIG is IgG.'],
  ['It is monoclonal anti-TNF antibody', 'Infliximab is sometimes used for resistant cases but is not pooled plasma.'],
  ['It is albumin that expands volume', 'Albumin does not treat Kawasaki disease.']
 ], a:1,
 k:'IVIG: pooled IgG; Fc receptor blockade, anti-idiotypes; Kawasaki, ITP, GBS, myasthenia, antibody deficiency; anaphylaxis in IgA deficiency.'
},
{
 id:'mu74', s:'Multisystem', d:'Pathology',
 q:'A 46-year-old man comes for a comprehensive evaluation at the urging of his wife. His weight has risen from 98 to 141 kg over 12 years and his body mass index is 44 kg/m² with a waist circumference of 132 cm. His wife reports loud snoring every night with witnessed pauses in breathing followed by gasping, and he falls asleep at traffic lights and during meetings, scoring 17 on the Epworth Sleepiness Scale. He has burning retrosternal discomfort most nights that is worse when he lies flat and has required escalating doses of a proton pump inhibitor. Both knees ache after 10 minutes of walking, with morning stiffness lasting 10 minutes and crepitus on examination; radiographs show medial joint space narrowing and osteophytes without erosions. He has bilateral pitting ankle edema to the mid-shin, and an echocardiogram shows normal left ventricular systolic function with grade 1 diastolic dysfunction and an estimated pulmonary artery systolic pressure of 44 mm Hg. Type 2 diabetes was diagnosed 4 years ago and is treated with metformin. He has had two episodes of biliary colic and ultrasonography shows gallstones with a normal duct, as well as a diffusely echogenic liver. He does not drink alcohol, and hepatitis serologies, iron studies, ceruloplasmin and autoimmune markers are unremarkable. He asks which of his many problems are actually caused by his weight and which are unrelated.',
 labs:[['Body mass index','44 kg/m²'],['Waist circumference','132 cm'],['Epworth Sleepiness Scale','17'],['Hemoglobin A1c','7.8%'],['Alanine aminotransferase','74 U/L'],['Aspartate aminotransferase','52 U/L'],['AST:ALT ratio','0.7'],['Hepatic ultrasonography','Diffuse steatosis, gallstones'],['Pulmonary artery systolic pressure','44 mm Hg'],['Alcohol intake','None']],
 ask:'Which statement about obesity is most accurate?',
 c:[
  ['It increases risk of obstructive sleep apnea, GERD, osteoarthritis, type 2 diabetes, fatty liver disease and several cancers such as endometrial and colorectal', 'Correct. Obesity (BMI ≥30) affects almost every organ: cardiometabolic (diabetes, hypertension, dyslipidemia), MASLD/MASH, OSA and obesity hypoventilation, GERD, gallstones, weight-bearing osteoarthritis, PCOS and infertility, idiopathic intracranial hypertension, depression, and cancers (endometrial, breast after menopause, colorectal, kidney, esophageal adenocarcinoma). Excess adipose tissue raises leptin, estrogen and inflammatory cytokines.'],
  ['Obesity reduces leptin levels', 'Leptin levels rise (with leptin resistance).'],
  ['Obesity lowers the risk of endometrial cancer', 'Peripheral estrogen raises the risk.'],
  ['Obesity protects against osteoarthritis', 'It increases knee osteoarthritis risk.'],
  ['Sleep apnea is unrelated to weight', 'Weight is a major risk factor.'],
  ['Obesity reduces GERD', 'It increases intra-abdominal pressure and GERD.']
 ], a:0,
 k:'Obesity → OSA/OHS, GERD, OA, T2DM, MASLD, gallstones, PCOS, IIH, cancers (endometrial, breast, colorectal, kidney, esophageal adeno); ↑ leptin.'
},
{
 id:'mu75', s:'Multisystem', d:'Pharmacology',
 q:'A 50-year-old man who has drunk eight beers daily for 15 years presents with 2 days of nausea, vomiting and right upper quadrant pain. Four days ago he developed a painful molar and began taking acetaminophen, two 500 mg tablets every 6 hours, a total of 4 g daily, which is within the maximum labeled daily dose; he took no additional combination cold or opioid preparations and no nonsteroidal anti-inflammatory drugs. Because of the dental pain he has eaten almost nothing for 4 days, consuming only beer and broth, and he lost 3 kg. His last alcoholic drink was 36 hours ago. Examination shows a temperature of 37.4°C, pulse 104/min, blood pressure 118/72 mm Hg, scleral icterus, tender hepatomegaly 3 cm below the costal margin, no ascites, no spider angiomata, no palmar erythema and no asterixis. Laboratory studies show an aspartate aminotransferase of 6,800 U/L, alanine aminotransferase 5,900 U/L, total bilirubin 4.2 mg/dL, alkaline phosphatase 118 U/L, international normalized ratio 2.8, creatinine 1.4 mg/dL, lactate 3.4 mmol/L, arterial pH 7.33 and glucose 68 mg/dL. The serum acetaminophen concentration is 14 µg/mL, well below the Rumack-Matthew treatment line for a single acute ingestion, and the time of ingestion is not a single discrete point. Hepatitis A, B and C serologies, autoimmune markers and abdominal Doppler ultrasonography are unremarkable.',
 labs:[['Aspartate aminotransferase','6,800 U/L'],['Alanine aminotransferase','5,900 U/L'],['AST:ALT ratio','1.15'],['Total bilirubin','4.2 mg/dL'],['International normalized ratio','2.8'],['Glucose','68 mg/dL'],['Lactate','3.4 mmol/L'],['Creatinine','1.4 mg/dL'],['Acetaminophen concentration','14 µg/mL'],['Viral hepatitis serologies','Negative']],
 ask:'Which mechanism best explains his susceptibility to liver injury at usual doses?',
 c:[
  ['Alcohol inhibits glucuronidation directly', 'The key changes are CYP2E1 induction and glutathione loss.'],
  ['Acetaminophen damages zone 1 hepatocytes', 'It damages zone 3.'],
  ['Alcohol increases glutathione stores', 'It depletes them.'],
  ['Acute alcohol intoxication increases NAPQI', 'Acute alcohol competes for CYP2E1 and may be protective; chronic use is harmful.'],
  ['Chronic alcohol induces CYP2E1, raising NAPQI production, while fasting and alcohol deplete glutathione', 'Correct. Acetaminophen is mostly conjugated (glucuronidation, sulfation); a small part is oxidized by CYP2E1 to NAPQI, which is detoxified by glutathione. Chronic alcohol induces CYP2E1 and malnutrition depletes glutathione, so NAPQI damages zone 3 (centrilobular) hepatocytes. N-acetylcysteine replenishes glutathione and should be given even when timing is uncertain.'],
  ['N-acetylcysteine is useless after 24 hours', 'NAC is still given in liver injury.']
 ], a:4,
 k:'APAP + chronic alcohol/fasting: CYP2E1 induction ↑ NAPQI, glutathione depletion → zone 3 necrosis; give NAC.'
},
{
 id:'mu76', s:'Multisystem', d:'Microbiology',
 q:'A 50-year-old man underwent deceased-donor kidney transplantation 3 months ago for end-stage renal disease due to IgA nephropathy. The donor was cytomegalovirus seropositive and he was seronegative before transplantation, the highest-risk serologic combination. He received basiliximab induction and is maintained on tacrolimus, mycophenolate mofetil and prednisone, and he completed trimethoprim-sulfamethoxazole prophylaxis, which continues. Valganciclovir prophylaxis was stopped 1 week ago at the completion of a planned 3-month course. He now has 5 days of fever to 38.9°C, malaise, myalgia, anorexia and six watery stools daily without blood, and his creatinine has risen from a stable baseline of 1.3 to 2.1 mg/dL. Examination shows no graft tenderness, no rash and no lymphadenopathy. The white cell count has fallen to 2,200/mm³ with an absolute neutrophil count of 900/mm³ and the platelet count to 92,000/mm³; transaminases are twice the upper limit of normal. Stool studies for Clostridioides difficile, bacterial pathogens and ova and parasites are negative. Colonoscopy shows shallow, punched-out ulcers in the ascending colon, and biopsy shows enlarged endothelial and stromal cells with large basophilic intranuclear inclusions surrounded by a clear halo and smaller granular cytoplasmic inclusions. Plasma viral load by quantitative nucleic acid testing is 180,000 IU/mL, and graft biopsy shows no features of rejection.',
 labs:[['Donor/recipient serostatus','D+/R−'],['Months since transplant','3'],['Prophylaxis stopped','1 week ago'],['White blood cells','2,200/mm³'],['Absolute neutrophil count','900/mm³'],['Platelet count','92,000/mm³'],['Creatinine','2.1 mg/dL (from 1.3)'],['Colon biopsy','Intranuclear inclusions with halo'],['Plasma viral load','180,000 IU/mL'],['Graft biopsy','No rejection']],
 ask:'Which statement about infection timing after transplant is most accurate?',
 c:[
  ['CMV is mainly a problem in the first week', 'Surgical infections dominate the first month.'],
  ['Late infections are mostly opportunistic fungi', 'Late infections are mostly community acquired.'],
  ['Months 1–6 bring opportunistic infections from intense immunosuppression, especially CMV, so high-risk donor-positive/recipient-negative patients get valganciclovir prophylaxis', 'Correct. Post-transplant timeline: first month — surgical/nosocomial infections (wound, line, C. difficile) and donor-derived infections; months 1–6 — opportunistic infections (CMV, EBV, BK virus, Pneumocystis, Toxoplasma, Listeria, fungi); after 6 months — community-acquired infections and late viral disease (EBV-driven post-transplant lymphoproliferative disorder). Valganciclovir (inhibits viral DNA polymerase) causes myelosuppression.'],
  ['D−/R+ is the highest CMV risk', 'Donor-positive/recipient-negative is highest risk.'],
  ['Acyclovir is first-line for CMV', 'CMV lacks the thymidine kinase that activates acyclovir; ganciclovir is used.'],
  ['Owl-eye inclusions indicate HSV', 'They indicate CMV.']
 ], a:2,
 k:'Post-transplant infections: <1 mo surgical/nosocomial; 1–6 mo opportunistic (CMV, PCP); >6 mo community, PTLD; D+/R− CMV highest risk; valganciclovir.'
},
{
 id:'mu77', s:'Multisystem', d:'Pharmacology',
 q:'A 46-year-old woman is brought to the emergency department after being found unresponsive beside an empty bottle of pills. Her family says she has epilepsy and chronic pain and takes several medications. She is somnolent but rousable. Temperature is 36.8°C, pulse is 52/min, respirations are 8/min and shallow, and blood pressure is 96/58 mm Hg. Her pupils are 1 mm and sluggish. She has no tremor, clonus, or sweating, and her bowel sounds are decreased. Oxygen saturation is 88% on room air. Her fingerstick glucose is 96 mg/dL, and an ECG shows sinus bradycardia with normal QRS and QT intervals. A dose of a drug is given intravenously; within 2 minutes she becomes alert and her respirations rise to 18/min, but 40 minutes later she becomes drowsy again with respirations of 9/min.',
 ask:'Which statement best explains the drug given and the return of her symptoms?',
 c:[
  ['Sodium bicarbonate for sodium channel blockade', 'QRS is normal, so there is no sodium channel blockade.'],
  ['Naloxone, a competitive opioid receptor antagonist with a duration of action (about 30–90 minutes) shorter than that of many opioids, so repeat doses or an infusion are often needed', 'Correct. The opioid toxidrome is CNS depression, respiratory depression (the cause of death), miosis and reduced bowel sounds. Naloxone competitively displaces opioids from μ receptors and acts within minutes, but it wears off faster than long-acting opioids (methadone, sustained-release oxycodone), so resedation is common and repeat dosing or an infusion is used. Too much naloxone in an opioid-dependent patient precipitates withdrawal, which is unpleasant but not life threatening.'],
  ['Physostigmine, which reverses anticholinergic delirium', 'The anticholinergic toxidrome has dilated pupils, dry skin and tachycardia.'],
  ['Naltrexone, a long-acting oral opioid antagonist used for emergencies', 'Naltrexone is oral and used for maintenance treatment, not acute reversal.'],
  ['Atropine and pralidoxime for cholinergic excess', 'Cholinergic poisoning causes salivation, sweating, bronchorrhea and fasciculations.'],
  ['Dextrose, because the response proves hypoglycemia', 'Her glucose was normal.'],
  ['Flumazenil, a benzodiazepine antagonist, which caused rebound because of redistribution', 'Flumazenil can precipitate seizures in patients with epilepsy or chronic benzodiazepine use and does not reverse miosis and this toxidrome.']
 ], a:1,
 k:'Opioid toxidrome: CNS and respiratory depression, miosis, ↓bowel sounds; naloxone (competitive μ antagonist) acts in minutes but lasts 30–90 min → resedation with long-acting opioids; repeat/infuse.'
},
{
 id:'mu78', s:'Multisystem', d:'Physiology',
 q:'A 32-year-old man flies from a city at sea level directly to an airport at 3,800 m and begins trekking the following morning, ascending a further 900 m to sleep. He is unacclimatized and has taken no prophylactic medication. On the evening of day 2 he has a throbbing bifrontal headache, nausea, anorexia, dizziness and fragmented sleep with periodic breathing, scoring 7 on the Lake Louise score. He continues to ascend. By the afternoon of day 3 he is breathless at rest, cannot keep up with the group, and has a cough productive of pink frothy sputum. Examination at 4,700 m shows a temperature of 37.8°C, pulse 128/min, respirations 34/min and oxygen saturation 62% by pulse oximetry on room air, with central cyanosis, bilateral crackles over the mid and lower lung fields and a loud pulmonic component of the second heart sound. He is fully oriented with no ataxia on tandem gait and no papilledema. Portable ultrasonography shows numerous bilateral B lines and echocardiography estimates a pulmonary artery systolic pressure of 58 mm Hg with normal left ventricular systolic function and no valvular lesion. A companion of the same age who began acetazolamide 24 hours before the flight and ascended at the same rate is entirely well, with an oxygen saturation of 88%.',
 labs:[['Oxygen saturation (patient)','62% on room air'],['Oxygen saturation (companion)','88%'],['Lake Louise score day 2','7'],['Respirations','34/min'],['Lung ultrasonography','Numerous bilateral B lines'],['Pulmonary artery systolic pressure','58 mm Hg'],['Left ventricular function','Normal'],['Ataxia or altered mental status','Absent'],['Sleeping altitude day 2','4,700 m'],['Prophylaxis taken','None']],
 ask:'Which statement about his condition and prevention is most accurate?',
 c:[
  ['HAPE results from left ventricular failure', 'It is noncardiogenic.'],
  ['Hypoventilation is the first response to altitude', 'Hyperventilation is the first response.'],
  ['2,3-BPG falls at altitude', 'It rises.'],
  ['Acetazolamide causes metabolic alkalosis to improve oxygenation', 'It causes metabolic acidosis that stimulates ventilation.'],
  ['Dexamethasone is the first-line treatment of HAPE', 'Descent, oxygen and nifedipine are used for HAPE.'],
  ['Hypoxic pulmonary vasoconstriction is uneven, causing high-altitude pulmonary edema; acetazolamide speeds acclimatization by causing a bicarbonate diuresis that lets ventilation rise', 'Correct. At altitude, hypoxemia triggers hyperventilation (respiratory alkalosis), which limits further ventilation until the kidneys excrete bicarbonate (acetazolamide speeds this). Acute mountain sickness causes headache and nausea; HAPE results from uneven hypoxic vasoconstriction and capillary stress failure; HACE causes ataxia and confusion. Treatment: descent, oxygen, nifedipine for HAPE, dexamethasone for HACE. Chronic adaptation: increased EPO, 2,3-BPG and right ventricular hypertrophy.']
 ], a:5,
 k:'Altitude: hyperventilation → respiratory alkalosis; acetazolamide speeds acclimatization; HAPE (uneven HPV; descent, O2, nifedipine), HACE (dexamethasone); ↑ EPO, 2,3-BPG.'
},
{
 id:'mu79', s:'Multisystem', d:'Pathology',
 q:'A 45-year-old woman has had episodes for 3 years of abrupt facial and upper trunk flushing with intense pruritus, lightheadedness, palpitations, crampy abdominal pain and watery diarrhea, lasting 20 to 60 minutes and occurring once or twice a week. Episodes are triggered by hot baths, friction from a towel, alcohol, exercise and, on one occasion, intravenous contrast; two episodes were accompanied by near-syncope with a systolic pressure recorded at 78 mm Hg by paramedics. She has had severe epigastric pain with two endoscopically confirmed duodenal ulcers despite negative Helicobacter pylori testing and no use of nonsteroidal anti-inflammatory drugs. Three years ago she had full anaphylaxis with hypotension and airway edema after a single wasp sting, requiring epinephrine. Examination shows about 40 reddish-brown macules and small papules, 2 to 8 mm, scattered over the trunk and thighs, which urticate and become pruritic within 2 minutes of being stroked with a tongue depressor, with a surrounding flare. There is no hepatosplenomegaly or lymphadenopathy. Serum tryptase measured on three occasions at least a month apart, remote from any episode, is persistently 48 to 56 ng/mL. Bone marrow biopsy shows multifocal dense aggregates of more than 15 spindle-shaped mast cells, aberrantly expressing CD25 and CD2, and allele-specific polymerase chain reaction detects the KIT D816V mutation. Bone densitometry shows a lumbar spine T score of −2.7.',
 labs:[['Baseline serum tryptase','48–56 ng/mL'],['Darier sign','Positive'],['Bone marrow mast cell aggregates','Multifocal, >15 cells'],['Mast cell immunophenotype','CD25+, CD2+'],['KIT mutation','D816V'],['Helicobacter pylori','Negative'],['Duodenal ulcers','Two, endoscopically confirmed'],['Gastrin','Normal'],['24-hour urine 5-HIAA','Normal'],['Lumbar spine T score','−2.7']],
 ask:'Which statement about this condition is most accurate?',
 c:[
  ['Mast cells are derived from lymphoid progenitors', 'They come from myeloid progenitors.'],
  ['Imatinib reliably treats KIT D816V disease', 'D816V resists imatinib.'],
  ['Tryptase is normal in mastocytosis', 'Tryptase is typically raised.'],
  ['Clonal mast cells release histamine and other mediators; histamine can stimulate gastric acid, causing peptic ulcers', 'Correct. Systemic mastocytosis is a clonal mast cell disorder driven by activating KIT (CD117) D816V mutations. Mediator release causes flushing, pruritus, hypotension, anaphylaxis, diarrhea and peptic ulcer disease (H2-mediated acid). Darier sign (urticaria pigmentosa lesions swelling when rubbed) and high tryptase are typical. Treatment: H1 and H2 blockers, mast cell stabilizers (cromolyn) and KIT inhibitors (midostaurin, avapritinib).'],
  ['It is caused by a BCR-ABL fusion', 'That is CML.'],
  ['It is an IgE-mediated allergy to foods', 'It is a clonal disorder.']
 ], a:3,
 k:'Systemic mastocytosis: KIT D816V clonal mast cells; flushing, anaphylaxis, diarrhea, ulcers (histamine), Darier sign, ↑ tryptase; H1/H2 blockers, midostaurin/avapritinib.'
},
{
 id:'ms88', s:'Musculoskeletal', d:'Anatomy',
 q:'A 26-year-old competitive swimmer who trains 20 hours a week, predominantly butterfly and freestyle, has had 8 months of numbness and tingling along the medial aspect of the right forearm and in the ring and little fingers, with aching in the medial arm and the periscapular region. Symptoms are reliably provoked within 60 seconds of raising both arms overhead and opening and closing the hands, and by carrying a heavy bag on the right shoulder, and they resolve within minutes of lowering the arm. She has recently noticed difficulty with fine tasks such as buttoning and has dropped objects. Her right hand becomes pale, cold and painful when the arm is held elevated and abducted, with loss of the radial pulse in that position and a supraclavicular bruit; the hand recolours on lowering the arm, and there is no fixed pallor, no digital ulceration and no splinter hemorrhage. Examination shows wasting of the hypothenar eminence and of the first dorsal interosseous with weakness of finger abduction and adduction graded 4−/5, weakness of thumb abduction, reduced sensation to pinprick over the medial forearm, the little finger and the medial half of the ring finger, and preserved sensation over the lateral forearm and thumb. Reflexes are normal and there is no Tinel sign at the elbow or wrist and no Phalen sign. A chest radiograph shows a complete right cervical rib articulating with the first rib. Nerve conduction studies show a reduced medial antebrachial cutaneous sensory amplitude and a reduced ulnar sensory amplitude with normal ulnar conduction velocity across the elbow, and needle electromyography shows chronic denervation in abductor pollicis brevis and first dorsal interosseous.',
 labs:[['Chest radiograph','Right cervical rib'],['Symptom distribution','Medial forearm, ring and little fingers'],['Provocation','Arms overhead, 60 seconds'],['Radial pulse on elevation','Lost'],['Supraclavicular bruit','Present'],['Hypothenar and interosseous bulk','Wasted'],['Medial antebrachial cutaneous response','Reduced'],['Ulnar sensory amplitude','Reduced'],['Ulnar conduction across elbow','Normal'],['Tinel and Phalen signs','Absent']],
 ask:'Which structures are compressed, and where?',
 c:[
  ['The median nerve in the carpal tunnel', 'This affects the thumb, index and middle fingers.'],
  ['The ulnar nerve at the cubital tunnel', 'Cubital tunnel compression would not cause vascular symptoms or medial forearm numbness.'],
  ['The upper trunk (C5–C6) at Erb point', 'Erb palsy affects shoulder and elbow muscles.'],
  ['The lower trunk of the brachial plexus (C8–T1) and subclavian artery in the space between the anterior and middle scalene muscles and first rib', 'Correct. Thoracic outlet syndrome compresses the lower brachial plexus trunk and/or subclavian vessels in the scalene triangle, costoclavicular space or under pectoralis minor. Cervical ribs and scalene hypertrophy are causes. Neurogenic TOS causes C8–T1 symptoms with atrophy of thenar and intrinsic hand muscles (Gilliatt-Sumner hand); arterial TOS causes ischemia; venous TOS (Paget-Schroetter) causes arm swelling and thrombosis. The subclavian vein passes anterior to the anterior scalene.'],
  ['The long thoracic nerve', 'This causes winged scapula.'],
  ['The radial nerve in the spiral groove', 'This causes wrist drop.']
 ], a:3,
 k:'Thoracic outlet syndrome: cervical rib/scalenes compress lower trunk (C8–T1) ± subclavian artery/vein; ulnar-side symptoms, hand atrophy, ischemia.'
},
{
 id:'ms89', s:'Musculoskeletal', d:'Immunology',
 q:'A 31-year-old woman with systemic lupus erythematosus has had two pregnancy losses at 19 and 22 weeks of gestation, each with a morphologically normal fetus and placental infarction on examination, and an unprovoked left femoral deep vein thrombosis 2 years ago treated with 6 months of anticoagulation. She now presents with the sudden onset 4 hours ago of weakness of the right arm and the lower face with slurred speech; MRI of the brain shows an acute infarct in the left middle cerebral artery territory with no hemorrhage, and echocardiography shows no intracardiac thrombus but small verrucous valvular thickenings on the mitral valve. She has had no bleeding of any kind: no epistaxis, no gum bleeding, no menorrhagia and no bruising, despite a platelet count of 96,000/mm³ and an activated partial thromboplastin time of 62 seconds. A 1:1 mix of her plasma with normal pooled plasma fails to correct the prolonged activated partial thromboplastin time, and the prolongation is shortened by the addition of excess phospholipid; the prothrombin time, fibrinogen and thrombin time are normal and factor VIII activity is normal when measured at dilution. Dilute Russell viper venom time is prolonged with a positive confirmatory step. Her anticardiolipin IgG is 92 GPL units and her anti-beta-2 glycoprotein I IgG is 78 units, both high positive, and a rapid plasma reagin test is reactive while a specific treponemal antibody test is negative. Testing has been repeated on two occasions 12 weeks apart with concordant results, and her creatinine, urinalysis and complement levels are normal.',
 labs:[['Platelet count','96,000/mm³'],['Activated partial thromboplastin time','62 seconds'],['1:1 mixing study','No correction'],['Effect of excess phospholipid','Shortens the clotting time'],['Dilute Russell viper venom time','Prolonged, confirmed'],['Anticardiolipin IgG','92 GPL'],['Anti-beta-2 glycoprotein I IgG','78 units'],['Rapid plasma reagin','Reactive'],['Treponemal antibody','Negative'],['Repeat testing at 12 weeks','Concordant']],
 ask:'Which treatment is most appropriate for long-term prevention?',
 c:[
  ['Platelet transfusion', 'Not indicated.'],
  ['Rivaroxaban', 'DOACs have higher recurrence in high-risk APS.'],
  ['No therapy because PTT is prolonged', 'The PTT prolongation is an in-vitro artifact; patients clot.'],
  ['Penicillin for syphilis', 'The VDRL is a false positive (FTA-ABS negative).'],
  ['Aspirin alone', 'Insufficient after thrombosis.'],
  ['Lifelong warfarin', 'Correct. Antiphospholipid syndrome: arterial or venous thrombosis or pregnancy morbidity plus persistent antiphospholipid antibodies (lupus anticoagulant, anticardiolipin, anti-β2-GPI). Lupus anticoagulant prolongs PTT in vitro but causes clotting in vivo. False-positive VDRL comes from anticardiolipin. Warfarin is preferred; direct oral anticoagulants perform worse, especially in triple-positive or arterial disease. In pregnancy, heparin plus low-dose aspirin is used.']
 ], a:5,
 k:'Antiphospholipid syndrome: LA (prolonged PTT, clots in vivo), anticardiolipin (false + VDRL), anti-β2-GPI; warfarin long term; heparin + aspirin in pregnancy.'
},
{
 id:'ms90', s:'Musculoskeletal', d:'Biochemistry',
 q:'A 52-year-old man is referred with 8 years of progressive low back pain and stiffness and 3 years of pain in both knees and shoulders. The back pain is worse with activity, is accompanied by marked loss of lumbar flexion, and has not responded to physiotherapy or nonsteroidal anti-inflammatory drugs. He also reports bilateral hearing loss and two episodes of renal colic with stone passage. Examination shows a slate-blue to blackish discoloration of both sclerae lateral to the cornea, dark grey-blue pigmentation of the cartilage of both pinnae which feel firm and thickened, blue-black discoloration of the cerumen and of the skin overlying the costochondral junctions and the axillary and inguinal folds, and dark staining of the nails and of the webbing between the fingers. There is marked restriction of lumbar and cervical movement in all planes with loss of the lumbar lordosis, crepitus and effusions of both knees, and reduced shoulder abduction. His mother recalled that his cloth diapers turned black if left in a pail overnight, which was never investigated. Radiographs show dense calcification of multiple intervertebral discs with narrowing and vacuum phenomena throughout the lumbar spine, and severe bilateral knee osteoarthritis with chondrocalcinosis. A fresh urine sample is initially normal in colour but turns dark brown and then black over several hours on standing and immediately on alkalinization, and reduces Benedict reagent while being negative for glucose on dipstick.',
 labs:[['Sclerae','Slate-blue pigmentation'],['Ear cartilage','Blue-black, thickened'],['Urine on standing','Darkens to black'],['Urine on alkalinization','Immediate darkening'],['Urine dipstick glucose','Negative'],['Benedict reagent','Reducing substance present'],['Spine radiograph','Calcified discs, narrowing'],['Knees','Osteoarthritis with chondrocalcinosis'],['Childhood diapers','Stained black'],['Hearing','Bilateral loss']],
 ask:'Which enzyme is deficient?',
 c:[
  ['Branched-chain ketoacid dehydrogenase', 'That is maple syrup urine disease.'],
  ['Homogentisate oxidase', 'Correct. Alkaptonuria (autosomal recessive) is a defect in tyrosine degradation in which homogentisic acid accumulates and polymerizes into a dark pigment in connective tissue (ochronosis): blue-black sclera and ear cartilage, degenerative arthropathy of spine and large joints, and dark urine on standing. Nitisinone reduces homogentisic acid production.'],
  ['Tyrosinase', 'That is albinism.'],
  ['Cystathionine β-synthase', 'That is homocystinuria.'],
  ['Phenylalanine hydroxylase', 'That is PKU.'],
  ['Fumarylacetoacetate hydrolase', 'That is tyrosinemia type I, with liver and kidney failure.']
 ], a:1,
 k:'Alkaptonuria: homogentisate oxidase deficiency; ochronosis (dark cartilage/sclera), arthropathy, urine darkens on standing; nitisinone.'
},
{
 id:'ms91', s:'Musculoskeletal', d:'Genetics',
 q:'A 15-year-old boy has had difficulty climbing stairs since the age of 10 and increasing difficulty rising from the floor since 13, together with exercise-induced cramps in the thighs and calves and occasional dark urine after prolonged exertion. He can still run, though more slowly than his peers, and plays recreational soccer in goal; he has never used a wheelchair and walks 2 km without a break. Examination shows a lordotic stance, a waddling gait, firm symmetric enlargement of both calves, symmetric proximal weakness graded 4−/5 at the hip flexors and extensors and 4/5 at the shoulder abductors with preserved distal strength, a partial Gowers manoeuvre, and no scapular winging, no contractures beyond mild Achilles tightness and no scoliosis; sensation and reflexes are normal apart from reduced knee jerks. Creatine kinase is 4,200 U/L. An electrocardiogram shows tall R waves in V1 and an echocardiogram shows an ejection fraction of 54% with mild posterobasal hypokinesis. His mother has a creatine kinase of 420 U/L and no symptoms. Muscle biopsy shows variation in fiber size, scattered necrotic and regenerating fibers, mild endomysial fibrosis, and on dystrophin immunostaining a patchy, reduced but clearly present sarcolemmal signal, with immunoblot showing a dystrophin band of reduced quantity and smaller than normal molecular weight. Multiplex ligation-dependent probe amplification identifies a deletion of exons 45 to 47 of the dystrophin gene; the number of nucleotides removed by this deletion is an exact multiple of three.',
 labs:[['Age at symptom onset','10 years'],['Creatine kinase','4,200 U/L'],['Ambulation','Independent, 2 km'],['Dystrophin immunostain','Reduced but present, patchy'],['Dystrophin immunoblot','Smaller band, reduced quantity'],['Deletion','Exons 45–47'],['Nucleotides removed','Multiple of three'],['Ejection fraction','54%'],['Mother creatine kinase','420 U/L'],['Calves','Enlarged']],
 ask:'Why is his disease milder than Duchenne muscular dystrophy?',
 c:[
  ['The mutation affects a different gene', 'Both involve DMD.'],
  ['He has germline mosaicism', 'Not the explanation.'],
  ['An in-frame deletion preserves the reading frame, producing a shorter but partly functional dystrophin', 'Correct. Becker muscular dystrophy results from in-frame deletions (multiples of 3 nucleotides) in DMD, producing truncated but partially functional dystrophin. Onset is later (adolescence) and progression slower than Duchenne, which results from frameshift mutations and absent dystrophin. Both are X-linked; dilated cardiomyopathy is common in Becker and may be the main complication.'],
  ['A frameshift produces no dystrophin', 'That is Duchenne.'],
  ['The mutation is autosomal dominant', 'Both are X-linked.'],
  ['Cardiac involvement is absent in Becker', 'Cardiomyopathy is common.']
 ], a:2,
 k:'Becker: in-frame DMD deletion → truncated, partly functional dystrophin; later onset, milder; cardiomyopathy common.'
},
{
 id:'ms92', s:'Musculoskeletal', d:'Anatomy',
 q:'A 38-year-old warehouse worker felt a sudden tearing pain in the low back while lifting a 30 kg box from the floor with his trunk flexed and rotated. Within hours the back pain was accompanied by pain radiating from the left buttock down the posterior thigh and the posterolateral calf to the heel, the sole and the lateral border of the foot including the little toe, described as sharp and electric and made markedly worse by coughing, sneezing and straining at stool. He has no fever, no weight loss, no night pain, no history of cancer, no intravenous drug use and no recent infection, and he specifically has no urinary retention or incontinence, no fecal incontinence and no numbness of the perineum or inner thighs. Examination shows loss of the normal lumbar lordosis with paraspinal spasm and a list away from the painful side. Strength testing shows weakness of left plantar flexion, graded 4−/5, with inability to perform more than four single-leg heel raises on the left compared with 20 on the right, and weakness of toe flexion; left ankle dorsiflexion, great toe extension, knee extension and hip flexion are all 5/5. The left ankle reflex is absent while the right is 2+, and both patellar reflexes are 2+ and symmetric. Sensation to pinprick is reduced over the posterolateral calf, the lateral border of the foot, the heel and the little toe, with normal sensation over the dorsum of the foot, the first web space and the medial leg. Passive straight leg raising on the left reproduces the radiating leg pain at 40 degrees and the crossed straight leg raise is positive.',
 labs:[['Mechanism','Lifting with flexion and rotation'],['Pain radiation','Posterior thigh to lateral foot and little toe'],['Plantar flexion strength','4−/5 left'],['Single-leg heel raises','4 left, 20 right'],['Dorsiflexion and great toe extension','5/5'],['Ankle reflex','Absent on left'],['Patellar reflexes','2+ and symmetric'],['Sensory loss','Lateral foot, heel, little toe'],['Straight leg raise','Positive at 40° left'],['Perineal sensation and sphincters','Normal']],
 ask:'Which disc herniation and nerve root are most likely?',
 c:[
  ['Piriformis syndrome', 'Reflex loss suggests radiculopathy.'],
  ['L3–L4 disc compressing the L4 root', 'L4 affects the patellar reflex.'],
  ['L4–L5 disc compressing the L5 root', 'L5 affects dorsiflexion and great toe extension.'],
  ['L5–S1 disc compressing the L5 root', 'A posterolateral L5–S1 herniation usually affects S1.'],
  ['L5–S1 disc compressing the S1 root', 'Correct. Lumbar discs usually herniate posterolaterally, compressing the nerve root that exits one level below (L4–L5 → L5; L5–S1 → S1). S1: plantar flexion weakness, lost Achilles reflex, lateral foot sensory loss. L5: weak dorsiflexion and great toe extension, dorsum of foot numbness, no reflex change. L4: weak knee extension, lost patellar reflex, medial leg numbness.'],
  ['Cauda equina syndrome', 'No saddle anesthesia or bladder dysfunction.']
 ], a:4,
 k:'Lumbar disc: posterolateral herniation hits lower root; S1 (L5–S1): plantar flexion, Achilles reflex, lateral foot; L5: dorsiflexion, big toe; L4: patellar.'
},
{
 id:'ms93', s:'Musculoskeletal', d:'Physiology',
 q:'A sports physiology laboratory studies two groups of previously untrained young men after 6 months of supervised training, with vastus lateralis needle biopsies, cardiopulmonary exercise testing and whole-body imaging before and after. Group A trained by running 70 km a week at 70% of maximal oxygen uptake with no resistance work. Group B performed heavy resistance training three times a week at 85% of one-repetition maximum for the lower limb with no endurance work. In Group A, maximal oxygen uptake rose by 22%, the lactate threshold shifted to a higher workload, and the biopsy shows a 35% increase in capillary-to-fiber ratio, a 60% increase in mitochondrial volume density on electron microscopy, increased citrate synthase and succinate dehydrogenase activity, increased myoglobin content and a higher proportion of type I fibers, with mean fiber cross-sectional area essentially unchanged; expression of a transcriptional coactivator that drives mitochondrial biogenesis is markedly increased, and AMP-activated protein kinase phosphorylation rises after each session. In Group B, maximal oxygen uptake is unchanged, one-repetition maximum has risen by 48%, quadriceps cross-sectional area on MRI has increased by 14%, and the biopsy shows a 28% increase in mean fiber cross-sectional area, predominantly of type II fibers, with an increased number of myofibrils per fiber, satellite cell activation and myonuclear addition, while capillary density per fiber area and mitochondrial volume density are unchanged or slightly reduced; phosphorylation of a nutrient-sensing kinase and of its downstream ribosomal targets rises sharply after each session and muscle protein synthesis is elevated for 48 hours.',
 labs:[['Group A: maximal oxygen uptake','+22%'],['Group A: capillary-to-fiber ratio','+35%'],['Group A: mitochondrial volume density','+60%'],['Group A: fiber cross-sectional area','Unchanged'],['Group A: myoglobin','Increased'],['Group B: one-repetition maximum','+48%'],['Group B: fiber cross-sectional area','+28% (type II)'],['Group B: maximal oxygen uptake','Unchanged'],['Group B: mitochondrial density','Unchanged or lower'],['Group B: muscle protein synthesis','Elevated 48 hours']],
 ask:'Which statement best explains these adaptations?',
 c:[
  ['Endurance training increases oxidative capacity (mitochondrial biogenesis via PGC-1α), while resistance training causes hypertrophy through mTOR-driven protein synthesis', 'Correct. Endurance training activates AMPK and PGC-1α, increasing mitochondria, capillary density and myoglobin, especially in type I (slow, oxidative) fibers, and shifting some type IIx fibers toward IIa. Resistance training activates mTOR to add sarcomeres in parallel (hypertrophy), mostly in type II (fast, glycolytic) fibers. Fiber number changes little in adults.'],
  ['Type II fibers are rich in myoglobin', 'Type I fibers are rich in myoglobin.'],
  ['Mitochondria decrease with endurance training', 'They increase.'],
  ['Weightlifting mainly increases capillary density', 'It mainly increases fiber size.'],
  ['Resistance training increases fiber number (hyperplasia) mainly', 'Hypertrophy dominates in adults.'],
  ['Endurance training converts type I fibers into type IIb', 'Endurance training favors oxidative fibers.']
 ], a:0,
 k:'Endurance: AMPK/PGC-1α → mitochondria, capillaries, myoglobin (type I); resistance: mTOR → hypertrophy (type II).'
},
{
 id:'ms94', s:'Musculoskeletal', d:'Pathology',
 q:'A 58-year-old man with type 2 diabetes of 25 years\' duration, a hemoglobin A1c of 9.8% and established peripheral neuropathy presents with a swollen right foot. Three weeks ago he twisted the foot stepping off a low step; he continued to walk on it and work because it hurt only mildly, rating the pain 2 of 10. The foot is now grossly swollen, warm to touch and erythematous, with a skin temperature 6°C higher than the left foot on infrared measurement, and the medial longitudinal arch has collapsed so that the midfoot now bears weight directly, producing a convex plantar surface. Critically, when the leg is elevated above the level of the heart for 1 minute the erythema fades markedly and the foot becomes pale, and it reddens again on dependency. There is no skin break, no ulcer, no sinus tract, no fluctuance, no lymphangitic streaking and no inguinal lymphadenopathy. He is afebrile with a temperature of 36.9°C, a white cell count of 8,200/mm³, a C-reactive protein of 9 mg/L and an erythrocyte sedimentation rate of 22 mm/h, and blood cultures are negative. Dorsalis pedis and posterior tibial pulses are bounding with an ankle-brachial index of 1.3, and there is loss of protective sensation to a 10-g monofilament at all 10 sites, absent vibration sense at both malleoli and absent ankle reflexes. Radiographs show fragmentation of the tarsometatarsal joints with dorsolateral subluxation of the metatarsal bases, periarticular debris, loss of joint congruity and bone destruction, without periosteal new bone, sequestrum or cortical erosion adjacent to a soft tissue defect.',
 labs:[['Temperature','36.9°C'],['White blood cells','8,200/mm³'],['C-reactive protein','9 mg/L'],['Skin temperature difference','6°C warmer'],['Erythema on elevation','Fades'],['Skin break or ulcer','None'],['Ankle-brachial index','1.3'],['10-g monofilament','Absent at all sites'],['Pain score','2 of 10'],['Radiographs','Midfoot fragmentation and subluxation']],
 ask:'Which mechanism best explains this joint destruction?',
 c:[
  ['Osteoarthritis of the midfoot', 'OA does not cause rapid destruction like this.'],
  ['Avascular necrosis from steroids', 'Not the pattern.'],
  ['Crystal deposition in the joint', 'Gout causes severe pain and tophi.'],
  ['Septic arthritis', 'No fever, normal WBC and redness lessens with elevation.'],
  ['Loss of pain and proprioception lets repeated trauma go unnoticed, combined with neurovascular changes that weaken bone', 'Correct. Neuropathic (Charcot) arthropathy occurs with loss of protective sensation: diabetes (midfoot), tabes dorsalis (knee, hip) and syringomyelia (shoulder, elbow). Unchecked microtrauma and autonomic hyperemia (bone resorption) destroy joints. Acute Charcot foot mimics cellulitis or osteomyelitis, but redness falls with elevation. Treatment: offloading with total contact casting.'],
  ['Rheumatoid pannus', 'RA affects small joints symmetrically.']
 ], a:4,
 k:'Charcot joint: loss of protective sensation (diabetes midfoot, tabes knee, syringomyelia shoulder) → destructive arthropathy; offloading.'
},
{
 id:'ms95', s:'Musculoskeletal', d:'Pharmacology',
 q:'A 66-year-old man with a 24-year history of gout has chronic tophaceous disease with eight to ten acute flares a year despite prophylaxis. Examination shows large, firm, chalky white tophi over both olecranon bursae measuring up to 4 cm, multiple tophi over the proximal interphalangeal joints of both hands with overlying skin ulceration and discharge of pasty white material, and tophi over both Achilles tendons; radiographs show punched-out periarticular erosions with overhanging sclerotic margins and preserved joint space. His serum urate has never fallen below 9 mg/dL. He completed 12 months of allopurinol titrated to 800 mg daily, limited by pruritic rash at higher doses, and then 9 months of febuxostat 120 mg daily, neither of which brought his urate below 7.4 mg/dL; probenecid was ineffective because his creatinine clearance is 42 mL/min and he has a history of uric acid stones. His rheumatologist now plans an intravenous recombinant enzyme given every 2 weeks that catalyzes the oxidation of urate to a far more soluble downstream product that humans cannot otherwise make, producing a rapid and profound fall in serum urate and dissolution of tophi. Before the first infusion, an enzyme assay is sent, premedication with antihistamine and corticosteroid is prescribed, colchicine prophylaxis is started, and the patient is warned that serum urate will be monitored before each dose because a rise signals antibody formation and predicts infusion reactions.',
 labs:[['Serum urate','9.4 mg/dL'],['Creatinine clearance','42 mL/min'],['Allopurinol trial','800 mg daily, limited by rash'],['Febuxostat trial','120 mg daily, 9 months'],['Lowest urate achieved','7.4 mg/dL'],['Tophi','Elbows, hands, Achilles tendons'],['Radiographs','Punched-out erosions, overhanging edges'],['History of uric acid stones','Present'],['Planned route and interval','Intravenous, every 2 weeks'],['Pre-treatment enzyme assay','Sent']],
 ask:'Which drug is this, and why is G6PD testing required?',
 c:[
  ['Canakinumab; it blocks IL-1β', 'Not urate-lowering.'],
  ['Allopurinol; it causes rash in HLA-B*58:01 carriers', 'Allopurinol is a xanthine oxidase inhibitor.'],
  ['Colchicine; it causes neuropathy', 'Colchicine does not lower uric acid.'],
  ['Lesinurad; it inhibits URAT1', 'Lesinurad is oral and uricosuric.'],
  ['Probenecid; it causes kidney stones', 'Probenecid is oral and uricosuric.'],
  ['Pegloticase; it produces hydrogen peroxide, which can cause hemolysis and methemoglobinemia in G6PD deficiency', 'Correct. Pegloticase is a recombinant PEGylated uricase that converts uric acid to allantoin (more soluble), producing H2O2. It is used for refractory chronic gout. Risks: hemolysis and methemoglobinemia in G6PD deficiency, infusion reactions and anaphylaxis (antibodies reduce effect; monitor urate before each dose; often given with methotrexate). Rasburicase is a similar uricase used for tumor lysis syndrome.']
 ], a:5,
 k:'Pegloticase (uricase: urate → allantoin + H2O2): refractory gout; G6PD testing (hemolysis, methemoglobinemia); infusion reactions; rasburicase for TLS.'
},
{
 id:'ne110', s:'Neurology', d:'Anatomy',
 q:'A 34-year-old woman comes to the emergency department because of a severe headache, fever and double vision. One week ago she squeezed a painful pimple beside her nose. Two days ago the area became red and swollen, and today her right eye is swollen shut. Temperature is 39.4°C and pulse is 118/min. There is marked swelling of both eyelids on the right, with proptosis and chemosis. She cannot move the right eye laterally; later in the day, upward, downward and medial movements also become limited, the right pupil becomes dilated and sluggish, and sensation is reduced over the right forehead and cheek. Within 24 hours, similar eyelid swelling begins on the left. Visual acuity is mildly reduced on the right. MRI with venography shows a filling defect and enlargement of the right cavernous sinus extending across to the left. Blood cultures grow Staphylococcus aureus.',
 ask:'Which anatomic feature best explains how the infection spread and why lateral gaze was the first movement lost?',
 c:[
  ['Infection spread through the cribriform plate along olfactory nerves, and CN VI is the longest cranial nerve inside the skull', 'The cribriform plate route explains Naegleria meningitis, not cavernous sinus thrombosis; abducens length matters in raised intracranial pressure.'],
  ['Infection spread along the facial nerve to the brainstem, and CN VI shares its nucleus with CN VII', 'The facial nerve loops around the abducens nucleus, but this is not how facial infection reaches the cavernous sinus.'],
  ['Infection spread through the sigmoid sinus, and CN VI runs in the lateral wall of the cavernous sinus', 'The sigmoid sinus drains the ear region; CN VI lies within the sinus, not in its lateral wall.'],
  ['Infection spread through the maxillary sinus into the orbit, and CN VI enters the orbit through the inferior orbital fissure', 'CN VI enters the orbit through the superior orbital fissure; orbital cellulitis alone would not explain spread to the other side.'],
  ['Infection spread through the pterygoid plexus from the middle ear, and CN VI is compressed by the uncus', 'Uncal herniation compresses CN III, not CN VI.'],
  ['Infection spread through arteries to the circle of Willis, and CN VI is supplied only by the internal carotid artery', 'Septic thrombosis spreads through veins, not arteries.'],
  ['Valveless facial and ophthalmic veins drain the "danger triangle" of the face into the cavernous sinus, and the abducens nerve runs freely through the sinus beside the internal carotid artery rather than in its lateral wall', 'Correct. Venous blood from the central face can flow through the angular and superior ophthalmic veins (which lack valves) into the cavernous sinus, carrying infection with it. Within the sinus, CN VI lies free next to the internal carotid artery, so it is often affected first. CN III, IV, V1 and V2 lie in the lateral wall. The two cavernous sinuses connect through intercavernous sinuses, so infection spreads to the other side. Treatment is IV antibiotics, often with anticoagulation.']
 ], a:6,
 k:'Cavernous sinus: CN III, IV, V1, V2 in lateral wall; CN VI free beside ICA (affected first). Septic thrombosis from facial "danger triangle" via valveless ophthalmic veins; spreads to other side.'
},
{
 id:'ne111', s:'Neurology', d:'Anatomy',
 q:'Two right-handed patients are admitted to a stroke unit on the same day and are examined by the same resident. Patient 1 is a 74-year-old woman with atrial fibrillation who speaks copiously and without hesitation in long, well-articulated sentences delivered with normal rhythm and melody, but whose output is largely incomprehensible: it contains frequent semantic substitutions (\'I put it in the fork and it went around\') and invented words (\'I need the trabulator for my shindle\'). She cannot follow even single-step commands such as \'close your eyes\' or \'point to the ceiling\', answers \'yes\' to contradictory yes/no questions, and cannot point to named objects on a tray. She continues talking over the examiner, appears unconcerned, and when told she is not making sense, laughs and continues; she becomes irritated when the resident repeats a command. Her right visual field is restricted on confrontation and there is no hemiparesis. Patient 2 is a 61-year-old man with hypertension whose comprehension is excellent: he follows complex three-step commands, correctly answers syntactically difficult yes/no questions, and accurately points to named items. His output, however, is sparse and laboriously produced at fewer than 20 words a minute, consisting of effortful, poorly articulated content words with omission of small grammatical words and inflections (\'wife… hospital… car… no drive\'); he grimaces with the effort, strikes the bedrail and becomes tearful with frustration, repeatedly saying \'I know, I know\'. He has a right facial droop and 3 out of 5 strength in the right arm. Neither patient can repeat \'no ifs, ands, or buts\', and in both, writing mirrors the pattern of spoken output.',
 labs:[['Patient 1 fluency','fluent, normal prosody'],['Patient 1 comprehension','severely impaired'],['Patient 1 errors','semantic paraphasias, neologisms'],['Patient 1 awareness of deficit','absent'],['Patient 1 visual field','right field cut'],['Patient 2 fluency','nonfluent, <20 words/min'],['Patient 2 comprehension','intact'],['Patient 2 output','agrammatic, effortful'],['Patient 2 motor deficit','right facial droop, arm 3/5'],['Repetition','impaired in both']],
 ask:'Where are the lesions most likely located?',
 c:[
  ['Patient 2: primary motor cortex alone', 'This causes dysarthria, not aphasia.'],
  ['Patient 1: posterior superior temporal gyrus (Wernicke area); patient 2: inferior frontal gyrus (Broca area)', 'Correct. Wernicke (receptive) aphasia: fluent, meaningless speech, poor comprehension, unaware of deficits; inferior division of the left MCA. Broca (expressive) aphasia: nonfluent, telegraphic speech with intact comprehension, often with right arm and face weakness; superior division of left MCA. Both impair repetition. Conduction aphasia (arcuate fasciculus) impairs repetition with preserved fluency and comprehension.'],
  ['Both: watershed areas with spared repetition', 'Transcortical aphasias spare repetition.'],
  ['Patient 1: Broca area; patient 2: Wernicke area', 'Reversed.'],
  ['Patient 1: right temporal lobe', 'Language is left-dominant in most people.'],
  ['Both: arcuate fasciculus', 'Conduction aphasia spares comprehension and fluency.']
 ], a:1,
 k:'Wernicke (superior temporal): fluent, poor comprehension; Broca (inferior frontal): nonfluent, good comprehension; both impair repetition; transcortical spares it.'
},
{
 id:'ne112', s:'Neurology', d:'Pathology',
 q:'A 45-year-old woman is referred to a neurotology clinic after 14 months of recurrent attacks of vertigo. Each attack begins with a sensation of fullness and pressure in the right ear and an increase in a low-pitched roaring tinnitus she describes as \'like a seashell\'; within 20 minutes she develops intense, true rotatory vertigo with nausea and vomiting that forces her to lie still, and the spinning lasts 2 to 4 hours before gradually resolving, leaving her exhausted and unsteady for the rest of the day. She has had roughly one attack a month, with clusters of three attacks in some months and attack-free intervals of up to 8 weeks. Between episodes she feels entirely well apart from intermittent muffled hearing on the right that she has noticed fluctuates from day to day. The attacks are not triggered by rolling over in bed, by head position, by standing, by exertion or by visual patterns, and they are not accompanied by headache, photophobia, aura, diplopia, dysarthria, facial numbness, limb weakness or ataxia of the limbs. She has no history of migraine, head trauma, ear surgery, chronic otitis media, cholesteatoma, ototoxic drug exposure, syphilis or autoimmune disease. On examination between attacks the tympanic membranes are normal, the Dix-Hallpike maneuver provokes no nystagmus, the head impulse test is normal, there is no skew deviation, cranial nerves are intact, and gait and limb coordination are normal. Pure-tone audiometry shows a 40 dB sensorineural loss in the right ear confined to 250 and 500 Hz with normal thresholds at 2,000 and 4,000 Hz, and speech discrimination of 84% on the right. MRI of the brain and internal auditory canals with contrast is normal.',
 labs:[['Attack duration','2-4 hours'],['Attack frequency','~1 per month, clustering'],['Aural fullness','present, right ear, prodromal'],['Tinnitus','low-pitched roaring, right'],['Audiometry','40 dB SNHL at 250 and 500 Hz, right'],['High-frequency thresholds','normal'],['Speech discrimination','84% right'],['Dix-Hallpike','no nystagmus'],['Head impulse test','normal'],['MRI with contrast','normal']],
 ask:'What is the underlying pathology?',
 c:[
  ['Vertebrobasilar ischemia', 'Not with recurrent episodes and ear symptoms.'],
  ['Otosclerosis of the stapes footplate', 'That causes conductive loss without vertigo.'],
  ['Viral inflammation of the vestibular nerve', 'Vestibular neuritis lasts days without hearing loss.'],
  ['Increased endolymph volume and pressure (endolymphatic hydrops) in the membranous labyrinth', 'Correct. Ménière disease: episodic vertigo (minutes to hours), fluctuating low-frequency sensorineural hearing loss, tinnitus and aural fullness, from endolymphatic hydrops. Treatment: low-salt diet, diuretics, betahistine; intratympanic therapies for refractory cases. BPPV lasts seconds with head movement; vestibular neuritis lasts days without hearing loss; labyrinthitis has hearing loss and lasts days.'],
  ['Schwannoma of CN VIII', 'MRI is normal.'],
  ['Displaced otoconia in the posterior semicircular canal', 'That is BPPV (seconds).']
 ], a:3,
 k:'Ménière: endolymphatic hydrops; episodic vertigo (hours), low-frequency SNHL, tinnitus, aural fullness; salt restriction, diuretics.'
},
{
 id:'ne113', s:'Neurology', d:'Pathology',
 q:'A 76-year-old woman who has smoked a pack a day for 50 years comes to an ophthalmology clinic because of changes in the central vision of her left eye that began about 2 weeks ago and have worsened since. She first noticed that the vertical lines of her door frames and the edges of floor tiles appeared bent and wavy, and over the following days a grayish blurred patch appeared in the very center of her vision on that side, so that when she looks directly at a face the features are obscured while she can still see the outline of the head and the room around it. She has had no eye pain, redness, discharge, photophobia, flashes of light, a shower of new floaters or a curtain descending across the field. She has no diabetes, her blood pressure is well controlled, she takes no hydroxychloroquine or other retinotoxic medication, and she had uncomplicated cataract surgery in both eyes 6 years ago. On examination her best-corrected visual acuity is 20/25 in the right eye and 20/200 in the left, intraocular pressures are normal, pupils react briskly with no relative afferent pupillary defect, and the anterior segments and posterior chamber intraocular lenses are clear with no inflammation. Confrontation and formal perimetry show a dense central scotoma in the left eye with a full peripheral field. Dilated funduscopy of the right eye shows multiple medium and large soft drusen at the posterior pole with pigmentary mottling; the left macula shows confluent soft drusen together with a gray-green subretinal lesion about one disc diameter in size with surrounding subretinal hemorrhage and lipid. Optical coherence tomography shows subretinal fluid with a fibrovascular pigment epithelial detachment, and fluorescein angiography shows early lacy hyperfluorescence with late leakage beneath the fovea.',
 labs:[['Visual acuity','20/25 right, 20/200 left'],['Onset','2 weeks, progressive'],['Metamorphopsia','present, left eye'],['Visual field','dense central scotoma, left; periphery full'],['Pupils','no relative afferent defect'],['Right fundus','soft drusen, pigmentary mottling'],['Left macula','gray-green lesion with subretinal hemorrhage'],['OCT','subretinal fluid, fibrovascular PED'],['Fluorescein angiography','early lacy hyperfluorescence, late leak'],['Smoking','50 pack-years, current']],
 ask:'What is the most appropriate treatment?',
 c:[
  ['Intravitreal anti-VEGF injections', 'Correct. Age-related macular degeneration causes central vision loss. Dry (nonexudative) AMD: drusen and atrophy, slow loss; AREDS vitamins (zinc, vitamins C and E, lutein, zeaxanthin) slow progression. Wet (neovascular) AMD: choroidal neovascularization with fluid or blood causes rapid distortion (metamorphopsia) and is treated with anti-VEGF (ranibizumab, aflibercept, bevacizumab). Risk factors: age, smoking, family history.'],
  ['Cataract extraction', 'Cataracts cause blurry vision and glare, not central scotoma with hemorrhage.'],
  ['Oral prednisone', 'Not indicated.'],
  ['Observation only', 'Wet AMD needs prompt treatment.'],
  ['Laser peripheral iridotomy', 'This treats angle-closure glaucoma.'],
  ['Topical timolol', 'This treats glaucoma.']
 ], a:0,
 k:'AMD: dry (drusen; AREDS vitamins) vs wet (choroidal neovascularization, metamorphopsia; anti-VEGF); smoking is a risk factor.'
},
{
 id:'ne114', s:'Neurology', d:'Microbiology',
 q:'A 3-month-old girl is brought to the emergency department after 4 days of progressive illness. Her mother reports that the child, who previously passed a soft stool every day, has not had a bowel movement for 4 days; over the last 2 days she has fed poorly, taking only half her usual volume and tiring at the breast, and her cry has become weak and breathy rather than the loud cry her parents are used to. Today her eyelids have been drooping and she does not seem to look around the room, and when picked up she feels limp and her head lags markedly. She was born at term after an uncomplicated pregnancy, had a normal newborn examination and newborn screen, and was feeding and holding her head up appropriately until this week. She has had no fever, cough, vomiting, diarrhea or rash, and no sick contacts. The family moved 6 weeks ago into an apartment adjacent to a large construction site where soil is being excavated and the windows are often left open; the mother acknowledges that for the past 3 weeks she has dipped the baby\'s pacifier in honey several times a day to soothe her. On examination the infant is afebrile at 36.9°C, alert and visually attentive but with bilateral ptosis, sluggishly reactive pupils that are mid-dilated, reduced facial expression, a weak suck with pooled secretions, a feeble cry, diffuse hypotonia with head lag and a floppy posture, symmetrically diminished deep tendon reflexes, and no sensory deficit. There is no meningismus, no fontanelle bulge and no organomegaly. Cerebrospinal fluid analysis is normal, and electromyography shows brief, small-amplitude motor unit potentials with an incremental response to rapid repetitive stimulation. Stool testing confirms the diagnosis.',
 labs:[['Temperature','36.9°C'],['Constipation','4 days'],['Ptosis','bilateral'],['Pupils','mid-dilated, sluggish'],['Tone','diffuse hypotonia with head lag'],['Deep tendon reflexes','symmetrically diminished'],['CSF protein and cell count','normal'],['EMG repetitive stimulation','incremental response'],['Stool study','confirms diagnosis'],['Exposures','honey on pacifier; adjacent excavation']],
 ask:'How does the infant acquire the disease, and what is the treatment?',
 c:[
  ['Preformed toxin in canned food; give antibiotics', 'That is foodborne botulism; antibiotics are avoided in infants.'],
  ['Antibodies to presynaptic calcium channels', 'That is Lambert-Eaton.'],
  ['Ingested spores colonize the immature gut and produce toxin in situ; treat with botulism immune globulin', 'Correct. Infant botulism: Clostridium botulinum spores (from soil or honey) germinate in the infant intestine, where normal flora is not yet established, and make toxin that cleaves SNARE proteins, blocking acetylcholine release. Signs: constipation, descending flaccid paralysis, cranial nerve palsies ("floppy baby"). Treatment: human-derived botulism immune globulin; antibiotics are avoided. Adult foodborne botulism comes from preformed toxin in canned foods.'],
  ['Toxin blocking glycine release', 'That is tetanus.'],
  ['Autoantibodies against nicotinic receptors', 'That is myasthenia gravis.'],
  ['Wound contamination; penicillin and surgery', 'That is wound botulism.']
 ], a:2,
 k:'Infant botulism: spores (honey, soil) germinate in gut → toxin cleaves SNARE → floppy baby, constipation; botulism immune globulin.'
},
{
 id:'ne115', s:'Neurology', d:'Pathology',
 q:'Two patients present to the same emergency department within an hour with sudden painless loss of vision in one eye. Patient 1 is a 68-year-old man with permanent atrial fibrillation who stopped his anticoagulant 3 weeks ago before a dental procedure. Ninety minutes ago, while reading, the vision in his right eye went dark \'like a shade dropping\' and did not return; he has no pain, redness, headache, jaw claudication, scalp tenderness or proximal myalgias, and his erythrocyte sedimentation rate and C-reactive protein are normal. His visual acuity in that eye is counting fingers at 1 foot with a dense relative afferent pupillary defect; the anterior segment and intraocular pressure are normal. Dilated funduscopy shows diffuse retinal whitening and opacification of the posterior pole with marked attenuation of the arterioles and segmented, boxcar-like flow in the venules, and a bright red spot at the center of the macula where the thin fovea allows the underlying choroidal circulation to show through; a bright refractile plaque is visible at an arteriolar bifurcation. Patient 2 is a 60-year-old woman with high myopia (−9.00 diopters) who, over 2 days, saw repeated bright arcing flashes in the temporal field of her left eye and a sudden shower of dozens of new black floaters, and then noticed a dark curtain rising from below that now obscures the lower half of her field. Her acuity is 20/25 centrally with no afferent pupillary defect, the eye is white and painless, and funduscopy shows an elevated, mobile, corrugated gray sheet of retina in the superior fundus with a horseshoe tear at the 11 o\'clock position and pigment granules in the anterior vitreous.',
 labs:[['Patient 1 acuity','counting fingers at 1 foot'],['Patient 1 afferent pupillary defect','dense'],['Patient 1 fundus','retinal whitening, foveal red spot'],['Patient 1 vessels','attenuated arterioles, boxcar venules'],['Patient 1 ESR/CRP','normal'],['Patient 1 anticoagulation','stopped 3 weeks ago'],['Patient 2 refraction','−9.00 diopters'],['Patient 2 symptoms','flashes, floaters, ascending curtain'],['Patient 2 acuity','20/25 central'],['Patient 2 fundus','mobile retinal sheet with horseshoe tear']],
 ask:'Which statement about these patients is most accurate?',
 c:[
  ['Patient 2 needs only observation', 'Detachment needs urgent repair.'],
  ['Patient 1 has macular degeneration', 'AMD is gradual.'],
  ['Both have optic neuritis', 'Optic neuritis is painful with eye movement.'],
  ['Patient 1 has central retinal vein occlusion', 'CRVO shows diffuse hemorrhages.'],
  ['Patient 2 has acute angle-closure glaucoma', 'Glaucoma is painful.'],
  ['Patient 1 has central retinal artery occlusion, an ocular stroke needing urgent stroke workup; patient 2 has retinal detachment, an emergency needing surgical repair', 'Correct. CRAO (often embolic from carotid plaque or AF) causes sudden painless loss, a pale retina and a cherry-red macula (thin fovea shows choroidal blood). Rhegmatogenous retinal detachment follows a retinal tear (risk: myopia, trauma, cataract surgery) with photopsias, floaters and a curtain-like defect. Central retinal vein occlusion shows "blood and thunder" hemorrhages.']
 ], a:5,
 k:'CRAO: sudden painless loss, pale retina, cherry-red spot (embolic stroke); retinal detachment: flashes, floaters, curtain (myopia); CRVO: blood and thunder.'
},
{
 id:'ne116', s:'Neurology', d:'Anatomy',
 q:'A 70-year-old right-handed man with atrial fibrillation on apixaban is admitted after his wife noticed that his speech became \'jumbled\' 3 hours earlier. On examination in the stroke unit the next morning, his speech output is fluent with normal rate, prosody, phrase length and articulation, and he produces grammatically complete sentences; his spontaneous speech contains occasional phonemic paraphasias, such as saying \'tevelision\' for \'television\' and \'pasghetti\' for \'spaghetti\', which he notices and attempts to correct, sometimes approaching the target through several successive attempts. His auditory comprehension is excellent: he follows three-step commands, correctly answers complex yes/no questions including syntactically difficult ones, and points accurately to named objects and to body parts on command. Naming is mildly impaired with phonemic errors on low-frequency items. Reading comprehension is intact, though reading aloud contains similar sound substitutions. His repetition, however, is strikingly disproportionate to the rest of his language: asked to repeat \'no ifs, ands, or buts\', he produces \'no ifs… ands… no, no buts… bits… I know what I want to say\', and he cannot repeat non-words or multisyllabic words; he becomes visibly frustrated and says \'that\'s not right, let me try again\'. He has no hemiparesis, no visual field defect, no neglect, no apraxia of speech and no limb apraxia; there is mild right-sided oral-facial sensory loss. MRI shows a small infarct in the left supramarginal region involving the white matter deep to it.',
 labs:[['Handedness','right'],['Speech fluency','fluent, normal prosody'],['Errors','phonemic paraphasias, self-corrected'],['Auditory comprehension','intact, three-step commands'],['Repetition','severely impaired'],['Naming','mildly impaired, phonemic errors'],['Reading comprehension','intact'],['Motor examination','no hemiparesis'],['Visual fields','full; no neglect'],['MRI','left supramarginal infarct with deep white matter']],
 ask:'Which structure is most likely damaged?',
 c:[
  ['Wernicke area', 'Wernicke aphasia impairs comprehension.'],
  ['The arcuate fasciculus connecting Wernicke and Broca areas', 'Correct. Conduction aphasia results from damage to the arcuate fasciculus (supramarginal gyrus region, left parietal), disconnecting comprehension and speech production areas. Speech is fluent with phonemic paraphasias, comprehension is intact, and repetition is poor. Transcortical aphasias (watershed) spare repetition. Global aphasia affects all language functions.'],
  ['Watershed zone around language areas', 'Transcortical aphasias preserve repetition.'],
  ['Broca area', 'Broca aphasia is nonfluent.'],
  ['Right inferior frontal gyrus', 'This affects prosody in most people.'],
  ['Cerebellum', 'Cerebellar lesions cause ataxic dysarthria.']
 ], a:1,
 k:'Conduction aphasia: arcuate fasciculus; fluent speech, intact comprehension, poor repetition, aware of errors.'
},
{
 id:'ne117', s:'Neurology', d:'Pathology',
 q:'A 61-year-old man comes to the clinic because of shaking of both hands that has gradually worsened over 8 years. It makes it hard for him to drink from a cup, sign his name and use a screwdriver. The tremor is barely noticeable when his hands rest in his lap. His voice also trembles at times. He notices that the tremor is much less after a glass of wine at dinner. His father and his older sister had similar tremors. He has no slowness of movement, falls, loss of smell or change in handwriting size. He takes no medications and drinks little caffeine. On examination, there is a 7-Hz tremor of both hands when he holds his arms outstretched and during finger-to-nose testing, and a mild head tremor ("no-no"). Tone, gait, arm swing and finger-tapping speed are normal. Thyroid function and calcium are normal.',
 ask:'Which diagnosis and first-line treatment are most appropriate?',
 c:[
  ['Huntington disease; tetrabenazine', 'Huntington disease causes chorea, psychiatric changes and dementia, not isolated action tremor.'],
  ['Enhanced physiologic tremor from hyperthyroidism; methimazole', 'Thyroid function is normal.'],
  ['Cerebellar degeneration; no specific drug', 'Cerebellar tremor is an intention tremor with ataxia and dysmetria; his gait and coordination are otherwise normal.'],
  ['Asterixis from liver failure; lactulose', 'Asterixis is a negative myoclonus (flapping) from metabolic encephalopathy.'],
  ['Wilson disease; penicillamine', 'Wilson disease presents in younger people with liver disease, Kayser-Fleischer rings and wing-beating tremor.'],
  ['Parkinson disease; levodopa-carbidopa', 'Parkinson tremor is a slower (4–6 Hz) rest tremor with bradykinesia and rigidity, usually asymmetric.'],
  ['Essential tremor; propranolol or primidone', 'Correct. Essential tremor is the most common movement disorder: a bilateral, symmetric postural and kinetic (action) tremor of the hands, often with head or voice tremor, frequently autosomal dominant, and typically improved by alcohol. There is no bradykinesia or rigidity. It is linked to cerebellar and olivocerebellar circuit dysfunction. First-line drugs are propranolol (a nonselective β-blocker) and primidone; refractory cases may receive deep brain stimulation of the thalamus (ventral intermediate nucleus).']
 ], a:6,
 k:'Essential tremor: bilateral postural/action tremor, head/voice, AD family history, better with alcohol, no bradykinesia; propranolol or primidone; DBS of thalamic VIM if refractory.'
},
{
 id:'ne118', s:'Neurology', d:'Histology',
 q:'A neuropathologist examines autopsy brain tissue from a 44-year-old man with untreated HIV infection and a CD4 count of 40/mm³ who had 8 months of progressive cognitive decline, psychomotor slowing, apathy, gait unsteadiness and tremor before death, with MRI showing diffuse symmetric white matter signal change and cerebral atrophy without mass lesions or contrast enhancement. Cerebrospinal fluid during life showed a mild lymphocytic pleocytosis with a high HIV RNA level and negative studies for toxoplasma, cryptococcus, JC virus, cytomegalovirus and Epstein-Barr virus. On hematoxylin and eosin-stained sections of the basal ganglia, deep white matter and thalamus, the pathologist finds discrete clusters of small cells with scant cytoplasm and elongated, cigar-shaped, hyperchromatic nuclei, some aggregated around small vessels and around single degenerating neurons, together with scattered large cells containing 5 to 15 nuclei arranged in a horseshoe at the cell periphery. Immunohistochemistry shows these small cells and the multinucleated cells are positive for CD68, Iba1 and CD45 and negative for glial fibrillary acidic protein, while surrounding reactive cells with abundant eosinophilic cytoplasm and long radiating processes stain strongly for glial fibrillary acidic protein. In situ hybridization and p24 immunostaining localize viral nucleic acid and protein to the multinucleated cells and the small rod-nucleated cells, and not to neurons, oligodendrocytes or the glial fibrillary acidic protein-positive population. The pathologist notes to the residents that the same cell type, in other settings, engulfs apoptotic debris, prunes synapses during development in a complement-dependent manner, and proliferates in response to axonal injury.',
 labs:[['CD4 count','40/mm³'],['CSF','lymphocytic pleocytosis, high HIV RNA'],['Opportunistic pathogen studies','all negative'],['MRI','diffuse white matter change, atrophy'],['Cell nuclei','elongated, rod-shaped'],['Giant cells','multinucleated, peripheral nuclei'],['CD68 / Iba1 / CD45','positive'],['GFAP (small cells)','negative'],['p24 immunostain','positive in multinucleated cells'],['Embryologic origin of cell type','yolk-sac mesoderm']],
 ask:'Which statement about these cells is most accurate?',
 c:[
  ['They form myelin', 'Oligodendrocytes do.'],
  ['They are astrocytes derived from neural crest', 'Astrocytes derive from neuroectoderm and mark gliosis.'],
  ['They line the ventricles', 'Ependymal cells do.'],
  ['Microglia are CNS resident macrophages derived from yolk-sac mesoderm and form multinucleated giant cells in HIV encephalitis', 'Correct. Microglia arise from yolk sac precursors (mesoderm), act as CNS phagocytes and immune sentinels, and become activated with injury. In HIV, infected microglia fuse into multinucleated giant cells and form microglial nodules. Other glia: astrocytes (neuroectoderm; BBB support, gliosis, GFAP), oligodendrocytes (myelin), ependymal cells (line ventricles).'],
  ['They are GFAP-positive', 'GFAP marks astrocytes.'],
  ['They are neurons', 'Not neurons.']
 ], a:3,
 k:'Microglia: CNS macrophages from yolk-sac mesoderm; activated by injury; HIV → multinucleated giant cells; astrocytes are GFAP+.'
},
{
 id:'ne119', s:'Neurology', d:'Pathology',
 q:'A 50-year-old man with type 2 diabetes mellitus diagnosed 15 years ago comes to an ophthalmology clinic because of 4 months of gradually blurring vision in both eyes and difficulty reading price labels at work. He has not had an eye examination in 7 years, takes metformin and glipizide inconsistently, has not filled his statin or ACE inhibitor for a year, and continues to smoke half a pack a day. His most recent hemoglobin A1c is 10.2%, his blood pressure in clinic is 156/94 mm Hg, and a urine albumin-to-creatinine ratio is 420 mg/g. He has reduced sensation to monofilament testing at both great toes. He denies eye pain, redness, floaters, flashes, sudden visual loss or a curtain in the visual field. On examination his best-corrected visual acuity is 20/60 in the right eye and 20/50 in the left, intraocular pressures are 16 and 15 mm Hg, pupils are equal and reactive without a relative afferent defect, and the anterior segments and irides are normal with no neovascularization of the iris and a normal gonioscopic angle. Dilated funduscopy of both eyes shows numerous scattered microaneurysms, dot-and-blot intraretinal hemorrhages in all four quadrants, hard exudates in a partial circinate ring temporal to the fovea with associated macular thickening, several cotton-wool spots, venous beading in two quadrants, and intraretinal microvascular abnormalities. In addition, both eyes show fine tufts of new vessels arising on the surface of the optic disc, extending about a third of a disc area, with no vitreous or preretinal hemorrhage. Optical coherence tomography confirms center-involving macular edema and fluorescein angiography shows widespread capillary non-perfusion with late leakage from the disc vessels.',
 labs:[['Hemoglobin A1c','10.2%'],['Blood pressure','156/94 mm Hg'],['Urine albumin/creatinine','420 mg/g'],['Visual acuity','20/60 right, 20/50 left'],['Intraocular pressure','16 and 15 mm Hg'],['Fundus','microaneurysms, dot-blot hemorrhages, exudates'],['Venous beading','two quadrants'],['Disc neovascularization','present, both eyes'],['OCT','center-involving macular edema'],['Fluorescein angiography','capillary non-perfusion, disc leakage']],
 ask:'What process drives the new vessel growth, and how is it treated?',
 c:[
  ['Retinal ischemia from small-vessel damage releases VEGF; treat with anti-VEGF injections and/or panretinal laser photocoagulation', 'Correct. Diabetic retinopathy: nonproliferative (microaneurysms from pericyte loss, hemorrhages, hard exudates, cotton-wool spots, macular edema) and proliferative (neovascularization from ischemia-driven VEGF, causing vitreous hemorrhage and traction detachment). Treatments: glucose, BP and lipid control; anti-VEGF agents; panretinal photocoagulation. Annual eye exams are recommended.'],
  ['Increased intraocular pressure; treat with timolol', 'Not the mechanism.'],
  ['Retinal detachment; treat with vitrectomy first', 'Vitrectomy is for complications.'],
  ['Hypertension alone causes these vessels; treat with diuretics', 'Hypertensive retinopathy shows AV nicking.'],
  ['Autoimmune inflammation; treat with steroids only', 'Not the mechanism.'],
  ['Drusen deposits; treat with AREDS vitamins', 'That is AMD.']
 ], a:0,
 k:'Diabetic retinopathy: pericyte loss → microaneurysms; ischemia → VEGF → neovascularization; anti-VEGF, panretinal laser.'
},
{
 id:'ne120', s:'Neurology', d:'Genetics',
 q:'A 3-year-old girl is brought to a pediatric neurology clinic by her parents, who are concerned about loss of skills. She was born at term after an uncomplicated pregnancy with a normal birth weight and head circumference at the 50th percentile, and her early development was entirely typical: she sat unsupported at 6 months, pulled to stand at 9 months, walked at 13 months, had six single words including \'mama\', \'dada\', \'juice\' and \'more\' by 14 months, waved, pointed to request, fed herself with a spoon and stacked blocks. Beginning at about 16 months her parents noticed that she stopped using words she had previously said, and by 20 months she had no expressive language at all and no longer responded to her name consistently. Over the same period she lost the ability to grasp and manipulate objects purposefully: she no longer feeds herself or stacks blocks, and instead holds her hands together at the midline in near-continuous stereotyped wringing, washing and mouthing movements that cease only in sleep. Her parents also report episodes, several times a day while awake, in which she holds her breath for 20 to 30 seconds until she becomes dusky, followed by bursts of rapid deep breathing and air swallowing with abdominal distention; these never occur during sleep and have not been associated with convulsive movements. Serial measurements show her head circumference crossing from the 50th percentile at birth to the 3rd percentile now. On examination she makes little eye contact but visually tracks her mother intently, has a broad-based unsteady gait with jerky trunk movements, bruxism, cool mottled feet, and increased lower limb tone. Her parents and her 6-year-old brother are healthy, and there is no family history.',
 labs:[['Birth head circumference','50th percentile'],['Current head circumference','3rd percentile'],['Age at regression onset','16 months'],['Expressive language','lost entirely by 20 months'],['Hand use','lost; midline wringing stereotypies'],['Breathing episodes','breath-holding and hyperventilation, awake only'],['Gait','broad-based, ataxic'],['Tone','increased in lower limbs'],['EEG','background slowing, no electrographic seizures'],['Family history','none; parents and sibling healthy']],
 ask:'Which genetic mechanism is most likely?',
 c:[
  ['Trisomy 21', 'Down syndrome is present from birth.'],
  ['Deletion of paternal 15q11–q13', 'That is Prader-Willi.'],
  ['FMR1 CGG repeat expansion', 'Fragile X causes intellectual disability without regression.'],
  ['Maternal UBE3A loss', 'Angelman syndrome causes happy demeanor and seizures without regression.'],
  ['A de novo mutation in the X-linked MECP2 gene', 'Correct. Rett syndrome is an X-linked dominant disorder (MECP2, a methyl-CpG binding transcriptional regulator) seen almost only in girls because affected males usually die early. After normal early development, regression (6–18 months) with loss of language and hand skills, stereotyped hand-wringing, acquired microcephaly, breathing abnormalities, seizures and ataxia. Most mutations are de novo.'],
  ['Autosomal recessive HEXA deficiency', 'Tay-Sachs causes regression with cherry-red spot.']
 ], a:4,
 k:'Rett: de novo X-linked MECP2 in girls; regression after 6–18 mo, hand-wringing, acquired microcephaly, breathing irregularities.'
},
{
 id:'ps65', s:'Psychiatry', d:'Behavioral science',
 q:'A developmental psychologist is asked to explain two behaviors in one family. A 6-year-old boy received a series of four painful intramuscular injections at a pediatric clinic over 3 months during treatment for an infection; the nurse who gave them wore a white coat each time. He now begins to cry and cling to his mother as soon as he sees anyone in a white coat, including a pharmacist at the grocery store and a laboratory technician at his grandmother\'s hospital, and his heart rate rises and he sweats before anyone touches him. He showed no such reaction before the injections. His crying diminishes somewhat after several visits to the pediatrician in which he is weighed, measured and sent home without any needle, but returns in full after a single immunization. Separately, his 11-year-old sister rarely made her bed. Three months ago her parents began giving her 20 extra minutes of screen time on each morning she made it before leaving for school, and she now makes it almost every day without being asked; when the parents were away for 2 weeks and no screen time was given, the behavior fell off sharply, then resumed when the arrangement restarted. The psychologist is asked to name the kind of learning each child shows and the process illustrated by the fading and the return.',
 labs:[['Boy: original stimulus','Painful injection'],['Boy: paired stimulus','White coat'],['Boy: response to unrelated white coats','Crying, tachycardia, sweating'],['Boy: response after needle-free visits','Diminished'],['Boy: response after one immunization','Returned fully'],['Sister: behavior','Making her bed'],['Sister: consequence','20 minutes extra screen time'],['Sister: behavior frequency','Increased to near daily'],['Sister: behavior when reward removed','Declined'],['Sister: behavior when reward restored','Returned']],
 ask:'Which statement correctly identifies these two types of learning?',
 c:[
  ['The boy shows extinction', 'Extinction is the fading of a response.'],
  ['The sister shows classical conditioning', 'Her behavior changes because of consequences.'],
  ['The boy shows classical conditioning (a neutral stimulus paired with an unconditioned stimulus); the sister shows operant conditioning with positive reinforcement', 'Correct. Classical conditioning (Pavlov): a neutral stimulus (white coat) paired with an unconditioned stimulus (pain) comes to trigger a conditioned response (fear), an involuntary response; generalization spreads it to similar stimuli. Operant conditioning (Skinner): voluntary behavior changes with consequences: positive reinforcement (add a reward), negative reinforcement (remove an aversive stimulus), punishment (add aversive or remove desired) and extinction.'],
  ['The sister shows negative reinforcement', 'Screen time is added, so it is positive reinforcement.'],
  ['Both are operant conditioning', 'The boy\'s fear is an involuntary conditioned response.'],
  ['The boy shows habituation', 'Habituation is reduced response with repeated exposure.']
 ], a:2,
 k:'Classical conditioning: paired stimuli → involuntary response (generalization); operant: consequences shape voluntary behavior (positive/negative reinforcement, punishment).'
},
{
 id:'ps66', s:'Psychiatry', d:'Behavioral science',
 q:'A behavioral scientist studying habit formation interviews a 45-year-old man and his family. For the past 3 years he has spent 4 to 6 hours several nights a week at electronic slot machines. He is aware that he loses money over time, has twice promised his wife he would stop, and describes a powerful pull to continue playing after each session because the next pull of the lever might pay out; the machines pay unpredictably, sometimes after 3 plays and sometimes after 80, and he cannot predict when. He reports that he keeps playing longest on the machines that have gone the longest without paying. When a machine was taken out of service and replaced by one that paid nothing at all, he continued feeding it for nearly an hour before giving up. His wife contrasts this with his behavior at work: for 6 years he received a performance bonus every 3 months on a fixed date, and his output rose sharply in the 2 weeks before each payout and dropped almost to nothing in the weeks immediately after it, a pattern his supervisor documented on productivity charts. Their 8-year-old daughter received a sticker for every single tooth brushing when the habit was being established, learned it within days, and abandoned it within a week when the stickers stopped.',
 labs:[['Slot machine payout','Unpredictable number of plays'],['Persistence when payout stopped','~1 hour'],['Work bonus','Every 3 months, fixed date'],['Output before bonus','Sharply increased'],['Output after bonus','Near zero'],['Daughter: reinforcement','Every occurrence'],['Daughter: acquisition','Within days'],['Daughter: extinction after removal','Within 1 week'],['Hours gambling per session','4–6'],['Years of gambling','3']],
 ask:'Which reinforcement schedules explain these behaviors?',
 c:[
  ['Slot machines use a variable-ratio schedule (very resistant to extinction); the quarterly bonus is a fixed-interval schedule (scalloped responding)', 'Correct. Variable ratio: reward after an unpredictable number of responses; high, steady responding and the most resistance to extinction (gambling). Fixed ratio: reward after a set number of responses (piecework). Variable interval: reward after unpredictable time (checking email). Fixed interval: reward after set time, with a burst before each reward. Continuous reinforcement teaches fastest but extinguishes fastest.'],
  ['Gambling is driven by negative reinforcement only', 'Variable-ratio positive reinforcement drives it.'],
  ['Both are classical conditioning', 'Both are operant schedules.'],
  ['Continuous reinforcement is most resistant to extinction', 'It extinguishes quickly.'],
  ['Slot machines use a fixed-ratio schedule', 'Payouts are unpredictable.'],
  ['The bonus is a variable-interval schedule', 'It comes at a set time.']
 ], a:0,
 k:'Reinforcement schedules: variable ratio (gambling; most resistant to extinction), fixed interval (scallop before reward), continuous (fast learning, fast extinction).'
},
{
 id:'ps67', s:'Psychiatry', d:'Pharmacology',
 q:'A 19-year-old woman is brought to the emergency department from a music festival because of confusion and a seizure. Friends say she took two tablets of a "party drug" 5 hours earlier, then danced for hours in the heat and drank several liters of water because she felt overheated. She had jaw clenching and felt euphoric and very emotionally close to her friends. Temperature is 39.2°C, pulse is 128/min and blood pressure is 156/94 mm Hg. Her pupils are dilated. She is diaphoretic and confused, with clonus at both ankles. There is no neck stiffness.',
 labs:[['Serum sodium','118 mEq/L'],['Serum osmolality','248 mOsm/kg'],['Urine osmolality','480 mOsm/kg'],['Creatine kinase','3,900 U/L'],['Glucose','104 mg/dL']],
 ask:'Which mechanism best explains her low sodium and the drug\'s main effects?',
 c:[
  ['Sodium loss in sweat alone, with appropriately dilute urine', 'Her urine is concentrated, showing ADH activity.'],
  ['MDMA reverses serotonin (and norepinephrine and dopamine) transporters, releasing serotonin, which also stimulates ADH secretion; ADH plus heavy water intake causes dilutional hyponatremia', 'Correct. MDMA ("ecstasy," "molly") is an amphetamine derivative that causes massive serotonin release by reversing SERT, along with norepinephrine and dopamine release. It produces euphoria, empathy, bruxism and sympathomimetic effects. Serotonin-driven ADH release (concentrated urine despite low osmolality) and drinking large amounts of water cause severe hyponatremia, which can cause seizures and cerebral edema. Hyperthermia, serotonin syndrome and rhabdomyolysis are other dangers. Symptomatic hyponatremia is treated with hypertonic saline.'],
  ['Opioid receptor agonism causing ADH release with miosis', 'Her pupils are dilated, and the picture is sympathomimetic and serotonergic.'],
  ['Blockade of NMDA receptors causing vomiting and sodium loss', 'That describes PCP or ketamine, which cause nystagmus and dissociation.'],
  ['Stimulation of 5-HT2A receptors causing visual hallucinations and diuresis', 'LSD acts mainly as a 5-HT2A agonist and does not typically cause hyponatremia.'],
  ['Cannabinoid CB1 agonism causing cyclic vomiting', 'Cannabinoid hyperemesis follows chronic heavy use and causes vomiting relieved by hot showers.'],
  ['Mineralocorticoid deficiency from adrenal suppression', 'Acute stimulant use does not cause adrenal insufficiency.']
 ], a:1,
 k:'MDMA: reverses SERT (and NET/DAT) → serotonin release; euphoria, empathy, bruxism; dangers: hyponatremia (ADH + water), hyperthermia, serotonin syndrome, rhabdomyolysis.'
},
{
 id:'ps68', s:'Psychiatry', d:'Behavioral science',
 q:'A 29-year-old woman with a history of severe childhood abuse reports losing blocks of time, finding clothes in her closet she does not remember buying, and being called by a different name by people she does not recognize. Her partner describes her sometimes acting like a different person with a different voice and mannerisms. A second patient, a 22-year-old man, has recurrent episodes of feeling detached from his body, as if watching himself in a movie, while knowing these feelings are not real.',
 ask:'Which diagnoses best fit these patients?',
 c:[
  ['Schizophrenia for both', 'Reality testing is intact; dissociation is not psychosis.'],
  ['Malingering for the woman', 'No external incentive.'],
  ['Borderline personality disorder for the man', 'He lacks unstable relationships and affect.'],
  ['Dissociative amnesia with fugue for the man', 'He has detachment, not amnesia.'],
  ['Dissociative identity disorder for the woman; depersonalization/derealization disorder for the man', 'Correct. Dissociative identity disorder: two or more distinct personality states with recurrent memory gaps, strongly linked to childhood trauma; treated with long-term psychotherapy. Depersonalization/derealization disorder: persistent detachment from self or surroundings with intact reality testing. Dissociative amnesia: inability to recall important personal information, sometimes with fugue (travel).'],
  ['Conversion disorder for the woman', 'Conversion involves neurologic symptoms.']
 ], a:4,
 k:'Dissociative identity disorder (multiple identities, amnesia, childhood trauma); depersonalization/derealization (detachment with intact reality testing); dissociative amnesia ± fugue.'
},
{
 id:'ps69', s:'Psychiatry', d:'Behavioral science',
 q:'A 47-year-old man comes for a routine health maintenance visit arranged by his wife, who accompanies him and says in the waiting room that his drinking has become a problem. He works as a regional sales manager, travels 3 nights a week, and estimates his intake at "a few glasses of wine with clients," though his wife believes it is considerably more. On direct questioning in a nonjudgmental manner, he says he has often felt that he should cut down on his drinking, becomes irritated when his wife or his brother raise the subject, has felt guilty about how much he drinks after several occasions when he could not remember the end of an evening, and about twice a week has a drink in the morning to settle tremulousness in his hands before meetings. He has missed two early flights in the past 6 months. He has never had a withdrawal seizure or delirium, has never been arrested for driving while intoxicated, and has never sought treatment. He takes no medications. Examination shows a blood pressure of 148/92 mm Hg, a fine resting tremor of the outstretched hands, mild palmar erythema and no stigmata of chronic liver disease, hepatomegaly, jaundice or asterixis. He is attentive and fully oriented and asks whether his answers to these four questions mean anything.',
 labs:[['Blood pressure','148/92 mm Hg'],['Mean corpuscular volume','101 fL'],['Gamma-glutamyl transferase','142 U/L'],['Aspartate aminotransferase','74 U/L'],['Alanine aminotransferase','36 U/L'],['AST:ALT ratio','2.1'],['Total bilirubin','0.9 mg/dL'],['Platelet count','171,000/mm³'],['Morning drinks per week','About 2'],['Withdrawal seizures','None']],
 ask:'Which statement about this screening is most accurate?',
 c:[
  ['He should be screened only if he is intoxicated', 'Screening is routine.'],
  ['He answers yes to all four CAGE questions; two or more positive answers suggest an alcohol use disorder and need further assessment', 'Correct. CAGE: Cut down, Annoyed, Guilty, Eye-opener. ≥2 positive is clinically significant. AUDIT and AUDIT-C (and a single question on heavy drinking days) are recommended screening tools in primary care. Diagnosis of alcohol use disorder uses DSM-5 criteria (impaired control, social impairment, risky use, tolerance/withdrawal). Brief intervention and pharmacotherapy (naltrexone, acamprosate) follow.'],
  ['CAGE diagnoses alcohol use disorder by itself', 'It is a screening tool.'],
  ['One positive answer confirms dependence', 'Two or more are significant.'],
  ['Liver enzymes are required before screening', 'Screening uses questionnaires.'],
  ['CAGE stands for Craving, Abuse, Guilt and Enabling', 'Incorrect.']
 ], a:1,
 k:'CAGE (Cut, Annoyed, Guilty, Eye-opener): ≥2 positive → assess for AUD; AUDIT-C is the preferred primary care screen.'
},
{
 id:'rn95', s:'Renal', d:'Pathology',
 q:'A 26-year-old woman with a lifelong history of focal seizures that began as infantile spasms at 7 months, mild intellectual disability and known tuberous sclerosis complex presents to the emergency department with the sudden onset 2 hours ago of severe left flank pain radiating to the groin, associated with nausea, three episodes of vomiting, light-headedness and near-syncope. Examination shows a temperature of 36.8°C, a pulse of 126/min, a blood pressure of 86/52 mm Hg lying and unrecordable on sitting, cool clammy peripheries and marked left flank tenderness with fullness and bruising extending into the flank crease; she has approximately 30 firm red-brown papules over the nasolabial folds, cheeks and chin, four hypopigmented leaf-shaped macules over the trunk seen under a Wood lamp, a shagreen patch over the lumbar region and periungual fibromas on two toes. She takes levetiracetam and has had no trauma, no anticoagulant and no instrumentation; her platelet count and coagulation screen are normal. Hemoglobin has fallen from a baseline of 12.8 to 7.9 g/dL. Contrast-enhanced CT of the abdomen shows bilateral renal masses, five on the left and three on the right, the largest 9 cm in the left kidney, each containing well-defined regions with attenuation values of −60 to −90 Hounsfield units consistent with macroscopic fat admixed with tortuous aneurysmal vessels and soft tissue; the largest left-sided lesion shows active contrast extravasation with a 12 cm retroperitoneal hematoma. She is resuscitated with blood and undergoes selective transarterial embolization of a feeding segmental artery with cessation of bleeding and preservation of renal function.',
 labs:[['Hemoglobin','7.9 g/dL (baseline 12.8)'],['Blood pressure','86/52 mm Hg, orthostatic'],['Platelet count and coagulation','Normal'],['Largest renal mass','9 cm, left kidney'],['Number of renal masses','Eight, bilateral'],['Lesion attenuation','−60 to −90 Hounsfield units'],['Active extravasation','Present'],['Retroperitoneal hematoma','12 cm'],['Skin findings','Angiofibromas, ash-leaf macules, shagreen patch'],['Seizure onset','Infantile spasms at 7 months']],
 ask:'Which statement about these masses is most accurate?',
 c:[
  ['They are simple cysts', 'Cysts do not contain fat.'],
  ['They are metastases', 'Not consistent.'],
  ['They are renal cell carcinomas from VHL loss', 'Fat density suggests angiomyolipoma.'],
  ['They are angiomyolipomas made of blood vessels, smooth muscle and fat; mTOR inhibitors can shrink them', 'Correct. Renal angiomyolipomas are benign tumors (perivascular epithelioid cells) seen in most patients with tuberous sclerosis (TSC1/TSC2 loss → mTOR activation). Large ones (>4 cm) can bleed (Wunderlich syndrome). Treatment: everolimus, embolization or nephron-sparing surgery. TSC also causes renal cysts and occasionally renal cell carcinoma.'],
  ['They are Wilms tumors', 'Wilms tumors occur in children and lack fat.'],
  ['They are oncocytomas', 'Oncocytomas lack fat and have a central scar.']
 ], a:3,
 k:'Angiomyolipoma: vessels, smooth muscle, fat; tuberous sclerosis (mTOR); bleeding if >4 cm; everolimus, embolization.'
},
{
 id:'rn96', s:'Renal', d:'Pathology',
 q:'A routine anatomy ultrasound at 20 weeks of gestation shows that the left fetal renal fossa is occupied by a cluster of at least 12 anechoic cysts of markedly differing sizes, from 4 to 22 mm, arranged in a disorganized grape-like fashion with no identifiable renal pelvis, no reniform contour and no demonstrable communication between the cysts on real-time imaging; no normal renal parenchyma is seen between them, and colour Doppler shows an absent or severely attenuated left renal artery. The right kidney is of normal size, position and echotexture with normal corticomedullary differentiation and no cyst, the amniotic fluid index is normal at 14 cm, the fetal bladder fills and empties normally on serial observation, and there is no evidence of lower urinary tract obstruction, no hydronephrosis and no extrarenal anomaly on detailed survey of the heart, spine, limbs and face. There is no family history of renal disease or consanguinity, the mother has taken no teratogenic medication, and karyotype from amniocentesis is normal. The infant is delivered at term in good condition with a normal respiratory transition, normal facies and no limb deformity, and passes urine within 12 hours. Postnatal ultrasound at 1 week confirms the prenatal appearances, and a technetium-99m dimercaptosuccinic acid renal scan at 6 weeks shows no uptake whatsoever on the left with compensatory hypertrophy and 100% of differential function on the right. Voiding cystourethrography shows no vesicoureteral reflux into the contralateral kidney and serum creatinine is normal for age.',
 labs:[['Side affected','Left'],['Cyst appearance','Non-communicating, varying sizes'],['Normal parenchyma on affected side','None'],['Reniform contour','Absent'],['Contralateral kidney','Normal with compensatory hypertrophy'],['Amniotic fluid index','14 cm (normal)'],['Fetal bladder','Fills and empties normally'],['DMSA scan','No uptake on left, 100% right'],['Vesicoureteral reflux','None'],['Karyotype','Normal']],
 ask:'Which statement about this condition is most accurate?',
 c:[
  ['Nephrectomy is the standard treatment', 'Most are observed and involute.'],
  ['It causes Potter sequence when unilateral', 'Unilateral disease leaves normal amniotic fluid.'],
  ['It is inherited in an X-linked pattern', 'Usually sporadic.'],
  ['It is autosomal dominant polycystic kidney disease', 'ADPKD is bilateral and presents in adults.'],
  ['It is autosomal recessive polycystic kidney disease', 'ARPKD is bilateral with enlarged kidneys and liver fibrosis.'],
  ['It results from abnormal interaction between the ureteric bud and metanephric mesenchyme; unilateral disease has a good prognosis, and the affected kidney often involutes', 'Correct. Multicystic dysplastic kidney is a developmental anomaly (often with ureteric atresia) producing nonfunctioning cystic tissue with primitive ducts and cartilage on histology. It is usually unilateral and sporadic; the other kidney compensates (check for contralateral reflux or obstruction). Bilateral disease causes Potter sequence. Unlike polycystic kidney disease, it is not inherited.']
 ], a:5,
 k:'Multicystic dysplastic kidney: ureteric bud–metanephric mesenchyme failure; usually unilateral, sporadic, nonfunctioning, involutes; bilateral → Potter.'
},
{
 id:'rn97', s:'Renal', d:'Physiology',
 q:'A 62-year-old man is seen in the dialysis unit for a routine monthly visit. He has stage 5 chronic kidney disease from long-standing hypertension and type 2 diabetes and has been on in-center hemodialysis three times a week for the past 6 years. Over the last 8 months he has had deep, aching pain in his hips, thighs and ribs that is worse when he stands from a chair, and he has begun using a cane. He also describes relentless generalized itching that is worst at night and keeps him from sleeping; he has excoriations across his back and shoulders. He takes amlodipine, carvedilol, insulin glargine, a phosphate binder that he admits he frequently forgets to take with meals, and a low dose of a vitamin D analogue. His diet includes cheese, processed meats and two colas a day. On examination he is thin, with bony tenderness over both greater trochanters and a waddling gait. There is a well-functioning left upper arm arteriovenous fistula with a palpable thrill. Hand radiographs show subperiosteal resorption along the radial border of the middle phalanges, a granular \'salt and pepper\' skull, and a spine with alternating sclerotic and lucent bands described as a \'rugger jersey\' pattern. The dialysis nurse points out that the same hand films show dense tram-track calcification of the digital arteries. A bone densitometry study shows markedly reduced cortical bone at the distal radius with relatively preserved trabecular bone at the spine.',
 labs:[['Calcium','8.2 mg/dL (ref 8.6-10.2)'],['Phosphate','7.4 mg/dL (ref 2.5-4.5)'],['Intact PTH','912 pg/mL (ref 15-65)'],['25-hydroxyvitamin D','18 ng/mL (ref 20-50)'],['1,25-dihydroxyvitamin D','9 pg/mL (ref 20-45)'],['FGF23','markedly elevated'],['Alkaline phosphatase','412 U/L (ref 36-120)'],['Creatinine','8.9 mg/dL (ref 0.6-1.2)'],['Bicarbonate','19 mEq/L (ref 22-28)'],['Hemoglobin','9.8 g/dL (ref 13.5-17.5)']],
 ask:'Which sequence best explains his high PTH?',
 c:[
  ['High calcitriol suppresses calcium', 'Calcitriol is low.'],
  ['A parathyroid adenoma causes primary hyperparathyroidism', 'Calcium is low, so this is secondary.'],
  ['Phosphate retention raises FGF23 and lowers 1α-hydroxylation, so calcitriol and calcium fall and phosphate stimulates the parathyroids', 'Correct. CKD–mineral bone disorder: falling GFR causes phosphate retention; FGF23 rises and suppresses renal 1α-hydroxylase; low calcitriol reduces calcium absorption; low calcium and high phosphate stimulate PTH (secondary hyperparathyroidism), causing renal osteodystrophy (osteitis fibrosa cystica) and vascular calcification. Treatment: phosphate binders, active vitamin D, cinacalcet, parathyroidectomy for tertiary disease.'],
  ['Hypercalcemia stimulates PTH', 'High calcium suppresses PTH.'],
  ['FGF23 increases calcitriol production', 'FGF23 suppresses calcitriol.'],
  ['Low phosphate stimulates PTH', 'Phosphate is high.']
 ], a:2,
 k:'CKD-MBD: phosphate retention → ↑ FGF23 → ↓ calcitriol → ↓ Ca → ↑ PTH (secondary HPT); renal osteodystrophy, vascular calcification; binders, vitamin D, cinacalcet.'
},
{
 id:'rn98', s:'Renal', d:'Physiology',
 q:'A 58-year-old man with a 25-year history of heavy alcohol use and chronic diarrhea from alcohol-related pancreatic exocrine insufficiency, passing six loose fatty stools a day for 2 years, is admitted with profound weakness, muscle cramps and palpitations. He has taken omeprazole 40 mg daily for 4 years for reflux and takes no diuretic, no laxative beyond his pancreatic enzymes and no mineralocorticoid; he denies vomiting and there is no history of licorice ingestion or surreptitious diuretic use, and a urine diuretic screen is negative. Examination shows a cachectic man with a blood pressure of 112/70 mm Hg with no postural fall, generalized proximal weakness of 4−/5, a positive Trousseau sign after 2 minutes of cuff inflation, a positive Chvostek sign and no edema. The electrocardiogram shows sinus rhythm at 92/min with flattened T waves, prominent U waves, a prolonged QU interval and frequent ventricular ectopic beats in bigeminy. His potassium on admission is 2.6 mEq/L and his bicarbonate is 30 mEq/L with a chloride of 94 mEq/L and an arterial pH of 7.48. He receives 240 mEq of intravenous and oral potassium chloride over 24 hours with careful documentation of administration, yet his potassium remains 2.8 mEq/L the following morning; his urinary potassium excretion remains inappropriately high at 48 mEq/day with a transtubular potassium gradient of 9 despite the hypokalemia. His corrected calcium is 7.4 mg/dL with an albumin of 3.4 g/dL, an intact parathyroid hormone that is inappropriately low-normal at 14 pg/mL, a normal 25-hydroxyvitamin D and a serum magnesium of 0.9 mg/dL with a fractional excretion of magnesium of 6%.',
 labs:[['Potassium on admission','2.6 mEq/L'],['Potassium after 240 mEq replacement','2.8 mEq/L'],['Urinary potassium excretion','48 mEq/day'],['Transtubular potassium gradient','9'],['Magnesium','0.9 mg/dL'],['Fractional excretion of magnesium','6%'],['Corrected calcium','7.4 mg/dL'],['Parathyroid hormone','14 pg/mL'],['Bicarbonate','30 mEq/L'],['Urine diuretic screen','Negative']],
 ask:'Why does his potassium fail to correct?',
 c:[
  ['PPI blocks the Na+/K+-ATPase', 'PPIs block H+/K+-ATPase in the stomach; they cause hypomagnesemia.'],
  ['Low intracellular magnesium removes the block on ROMK channels, so the kidney keeps wasting potassium', 'Correct. Magnesium normally blocks potassium efflux through ROMK in the distal nephron. Hypomagnesemia (alcohol, diarrhea, PPIs, diuretics, aminoglycosides, cisplatin) causes renal potassium wasting and also impairs PTH release and action, causing hypocalcemia. Magnesium must be replaced before potassium and calcium will correct. Hypomagnesemia also causes arrhythmias (torsades).'],
  ['IV potassium chloride is ineffective in alkalosis', 'KCl works; magnesium is missing.'],
  ['He has excess insulin shifting potassium into cells', 'Urinary loss is the problem.'],
  ['Hypocalcemia causes renal potassium loss', 'Hypocalcemia here is due to low magnesium.'],
  ['Magnesium excess blocks potassium uptake', 'Magnesium is low.']
 ], a:1,
 k:'Hypomagnesemia (alcohol, diarrhea, PPI, diuretics, cisplatin) → refractory hypokalemia (ROMK) and hypocalcemia (↓ PTH); replace Mg first.'
},
{
 id:'rn99', s:'Renal', d:'Microbiology',
 q:'A 70-year-old man is on day 21 of an intensive care admission after an emergency laparotomy for a perforated sigmoid diverticulum with fecal peritonitis. He has had an indwelling urethral catheter throughout, now in place for 3 weeks without change, and has received 18 days of broad-spectrum antibacterial therapy with piperacillin-tazobactam followed by meropenem, together with enteral feeding, a central venous catheter and stress ulcer prophylaxis. He has been weaned from the ventilator, is alert and oriented, and is tolerating feeds. A urine specimen sent as part of a routine weekly screening protocol, rather than for any clinical indication, grows more than 100,000 colony-forming units/mL of Candida albicans on two consecutive specimens 3 days apart, with 20 to 30 white cells per high-power field. He has been afebrile for 8 days with a temperature today of 36.8°C, has no suprapubic or costovertebral angle tenderness, no dysuria or urgency since the catheter was placed, no rigors, and no new confusion. His white cell count is 7,600/mm³ with a normal differential, his C-reactive blotein and procalcitonin have both fallen to normal, his creatinine is 0.9 mg/dL and unchanged, and renal ultrasonography shows no hydronephrosis, no stone, no fungus ball and no perinephric collection. He is not neutropenic with an absolute neutrophil count of 4,200/mm³, is not a transplant recipient, is not receiving chemotherapy or corticosteroids, has no urinary tract malignancy, and no urologic instrumentation or procedure is planned. Two sets of blood cultures and an ophthalmologic examination for endophthalmitis are negative.',
 labs:[['Catheter duration','3 weeks'],['Urine culture','>100,000 CFU/mL Candida albicans, ×2'],['Urine white cells','20–30/hpf'],['Temperature','36.8°C, afebrile 8 days'],['White blood cells','7,600/mm³'],['Absolute neutrophil count','4,200/mm³'],['Creatinine','0.9 mg/dL, unchanged'],['Renal ultrasonography','No obstruction or fungus ball'],['Blood cultures','Negative'],['Planned urologic procedure','None']],
 ask:'What is the most appropriate management?',
 c:[
  ['Irrigate the bladder with amphotericin daily', 'Not routinely recommended.'],
  ['Start IV micafungin for 2 weeks', 'Echinocandins achieve poor urine levels and treatment is not needed.'],
  ['Remove or replace the catheter; antifungal therapy is generally not needed for asymptomatic candiduria', 'Correct. Candiduria is common in catheterized patients on antibiotics and usually reflects colonization. Treatment is recommended only for symptomatic infection, neutropenia, very low birth weight infants, or before urologic procedures. Removing the catheter often clears it. Fluconazole is used when treatment is needed (it reaches high urine levels); echinocandins have poor urine levels.'],
  ['Order a renal biopsy', 'Not indicated.'],
  ['Start oral nystatin', 'Nystatin is not absorbed.'],
  ['Continue the catheter and repeat the culture daily', 'Removing the catheter is key.']
 ], a:2,
 k:'Asymptomatic candiduria with catheter: remove/replace catheter, usually no antifungals; treat if symptomatic, neutropenic, or pre-urologic procedure (fluconazole).'
},
{
 id:'rn100', s:'Renal', d:'Pathology',
 q:'A 66-year-old man with end-stage kidney disease from diabetic nephropathy, who has declined dialysis for 8 months and has missed his last four nephrology appointments, is brought in by his daughter with 2 weeks of nausea and vomiting, intractable generalized itching with excoriations, anorexia, a metallic taste, hiccups, profound fatigue and 5 days of fluctuating confusion with reversal of his sleep-wake cycle. For 3 days he has had sharp central chest pain that is markedly worse lying flat and on inspiration and better sitting forward. Examination shows a temperature of 37.1°C, pulse 104/min, blood pressure 148/86 mm Hg with a paradoxical pulse of 8 mm Hg, a sallow yellow-brown complexion with excoriations, a uriniferous odour on the breath, coarse flapping tremor of the outstretched hands, and a coarse three-component friction rub audible at the left sternal border in systole and in both early and late diastole, unchanged by breath-holding; the jugular venous pressure is elevated without Kussmaul sign and the heart sounds are not muffled. He has bled for 40 minutes from a shaving cut and has two large spontaneous ecchymoses on the forearms with bleeding from the gums on brushing. Laboratory studies show a urea nitrogen of 180 mg/dL, a creatinine of 9.8 mg/dL, a potassium of 5.4 mEq/L, a bicarbonate of 16 mEq/L, a calcium of 8.2 mg/dL and a phosphate of 7.4 mg/dL, with a hemoglobin of 8.6 g/dL; the platelet count is 240,000/mm³, the prothrombin time, activated partial thromboplastin time and fibrinogen are all normal, and the bleeding time is markedly prolonged at 16 minutes. Echocardiography shows a small pericardial effusion without tamponade and an electrocardiogram shows no diffuse ST elevation.',
 labs:[['Urea nitrogen','180 mg/dL'],['Creatinine','9.8 mg/dL'],['Potassium','5.4 mEq/L'],['Bicarbonate','16 mEq/L'],['Phosphate','7.4 mg/dL'],['Platelet count','240,000/mm³'],['Prothrombin and partial thromboplastin times','Normal'],['Bleeding time','16 minutes'],['Pericardial rub','Three-component'],['Echocardiogram','Small effusion, no tamponade']],
 ask:'Which statement about his findings is most accurate?',
 c:[
  ['The friction rub reflects pleural effusion', 'It is pericardial.'],
  ['The bleeding is from thrombocytopenia', 'Platelet count is normal; function is impaired.'],
  ['Uremic pericarditis is treated with NSAIDs alone', 'Dialysis is the main treatment.'],
  ['Uremic toxins cause fibrinous pericarditis and platelet dysfunction; both are indications for urgent dialysis', 'Correct. Uremic syndrome: nausea, anorexia, pruritus, encephalopathy (asterixis), pericarditis (often without typical ECG changes), neuropathy and platelet dysfunction with prolonged bleeding time despite normal counts. Indications for urgent dialysis (AEIOU): Acidosis, Electrolytes (high K+), Ingestions, Overload, Uremic complications (pericarditis, encephalopathy, bleeding). Desmopressin improves uremic bleeding.'],
  ['Asterixis indicates liver failure only', 'Asterixis occurs in uremia too.'],
  ['Clotting factors are deficient', 'PT/PTT are normal.']
 ], a:3,
 k:'Uremia: pericarditis, encephalopathy, platelet dysfunction (normal count, ↑ bleeding time; desmopressin); AEIOU dialysis indications.'
},
{
 id:'rn101', s:'Renal', d:'Genetics',
 q:'A 12-year-old boy is referred to a pediatric nephrology clinic for rising blood pressure and worsening kidney function. He was born at 37 weeks after a pregnancy complicated by reduced amniotic fluid; at delivery his abdomen was distended by massively enlarged kidneys and he required mechanical ventilation for 9 days because of pulmonary hypoplasia. He survived the neonatal period and grew slowly, and he has needed antihypertensive therapy since age 4. Over the past year his parents have noticed that his abdomen looks fuller on the left side and that he tires easily during soccer. Two months ago he vomited a small amount of bright red blood after a coughing spell. He has never been jaundiced and has no abdominal pain. On examination his blood pressure is 142/92 mm Hg, he is at the 5th percentile for height, and both flanks are occupied by firm, smooth masses. The spleen is palpable 5 cm below the left costal margin, and there are dilated superficial abdominal veins. Upper endoscopy shows two columns of esophageal varices without active bleeding. Abdominal ultrasound demonstrates bilaterally enlarged, diffusely echogenic kidneys that have lost corticomedullary differentiation, with innumerable 1-2 mm cysts, together with a coarse, fibrotic-appearing liver, dilated intrahepatic bile ducts and a patent portal vein with reversed flow. Both parents are healthy and have normal kidney ultrasounds. A sister who died in infancy had identical findings at autopsy.',
 labs:[['Creatinine','2.4 mg/dL (ref 0.5-1.0)'],['eGFR','32 mL/min/1.73 m² (ref >90)'],['BUN','38 mg/dL (ref 7-20)'],['AST','34 U/L (ref 10-40)'],['ALT','29 U/L (ref 7-56)'],['Alkaline phosphatase','178 U/L (ref 40-360)'],['Total bilirubin','0.8 mg/dL (ref 0.2-1.2)'],['Albumin','3.9 g/dL (ref 3.5-5.0)'],['Platelets','88,000/mm³ (ref 150,000-400,000)'],['Hemoglobin','10.4 g/dL (ref 12-16)']],
 ask:'Which statement best describes this disease?',
 c:[
  ['Medullary sponge kidney', 'This is benign with normal kidney size.'],
  ['Autosomal dominant PKD1 mutation with berry aneurysms', 'That is ADPKD.'],
  ['Nephronophthisis with small kidneys', 'Kidneys are small or normal in nephronophthisis.'],
  ['Alport syndrome', 'Alport causes hematuria and hearing loss.'],
  ['Autosomal recessive PKHD1 (fibrocystin) defect causing collecting duct dilation and congenital hepatic fibrosis with portal hypertension', 'Correct. ARPKD presents in infancy with bilateral enlarged kidneys (radially arranged dilated collecting ducts) and can cause Potter sequence. Survivors have hypertension, CKD and congenital hepatic fibrosis (ductal plate malformation) leading to portal hypertension, splenomegaly and varices with preserved liver function. ADPKD (PKD1/PKD2) presents in adults with liver cysts and berry aneurysms.'],
  ['Multicystic dysplastic kidney', 'This is unilateral and sporadic.']
 ], a:4,
 k:'ARPKD: PKHD1 fibrocystin, infant enlarged kidneys (Potter), congenital hepatic fibrosis → portal hypertension; ADPKD adult with berry aneurysms.'
},
{
 id:'rn102', s:'Renal', d:'Anatomy',
 q:'A 40-year-old woman sustains a complete spinal cord injury at T6 in a fall and, after the period of spinal shock, develops a small-capacity bladder that empties reflexly at low volumes with simultaneous involuntary contraction of the external sphincter. During a teaching round at her bedside, a neurologist uses her urodynamic study to explain normal lower urinary tract control to a group of students. He describes that during the storage phase, as the bladder fills at 50 mL a minute with only a small rise in detrusor pressure because of the viscoelastic properties of the bladder wall, afferent traffic travels in the pelvic nerves to the sacral cord and then to the pontine micturition centre, while descending inhibition is maintained; sympathetic outflow arising from the intermediolateral cell column of the T11 to L2 segments travels in the hypogastric nerves, relaxing the detrusor through beta-3 adrenergic receptors and contracting the bladder neck and internal urethral sphincter through alpha-1 receptors, and somatic outflow from Onuf nucleus in the pudendal nerve keeps the striated external sphincter contracted. He then asks the students to describe the efferent limb of the voiding phase, in which the pontine micturition centre, once cortical permission is given, coordinates a sustained, powerful detrusor contraction with simultaneous relaxation of both sphincters, and he asks specifically which peripheral nerves and which receptor subtype mediate the detrusor contraction itself.',
 labs:[['Level of injury','T6, complete'],['Bladder behaviour','Reflex emptying at low volume'],['Filling rate on urodynamics','50 mL/min'],['Storage: sympathetic outflow','T11–L2, hypogastric nerves'],['Storage: detrusor receptor','Beta-3 adrenergic'],['Storage: internal sphincter receptor','Alpha-1 adrenergic'],['External sphincter innervation','Pudendal nerve, Onuf nucleus'],['Afferent pathway','Pelvic nerves to sacral cord'],['Coordinating centre','Pontine micturition centre'],['Voiding phase','Detrusor contraction, sphincter relaxation']],
 ask:'Which nerves mediate detrusor contraction during voiding?',
 c:[
  ['Hypogastric nerves (T11–L2) via α1 receptors', 'These contract the internal sphincter.'],
  ['Pudendal nerve via nicotinic receptors', 'This controls the external sphincter.'],
  ['Obturator nerve', 'It supplies thigh adductors.'],
  ['Hypogastric nerves via β3 receptors', 'β3 relaxes the detrusor.'],
  ['Vagus nerve', 'The vagus does not supply the bladder.'],
  ['Pelvic splanchnic nerves (S2–S4 parasympathetic) acting on M3 receptors', 'Correct. Parasympathetic pelvic splanchnics (S2–S4) release ACh on M3 receptors to contract the detrusor. Sympathetic hypogastric nerves (T11–L2) relax the detrusor (β3) and contract the internal sphincter (α1). The pudendal nerve (S2–S4, somatic) controls the external sphincter. Bethanechol stimulates M3 for urinary retention; oxybutynin blocks M3; mirabegron stimulates β3; tamsulosin blocks α1.']
 ], a:5,
 k:'Micturition: pelvic splanchnics S2–S4 (M3) contract detrusor; hypogastric T11–L2 (β3 relax detrusor, α1 internal sphincter); pudendal (external sphincter).'
},
{
 id:'rn103', s:'Renal', d:'Pharmacology',
 q:'A 66-year-old man with open-angle glaucoma inadequately controlled on topical therapy has taken oral acetazolamide 250 mg four times daily for 2 months as an adjunct while awaiting trabeculectomy. He now reports persistent fatigue and lethargy, a metallic taste, and tingling and numbness around the mouth and in the fingertips that began within days of starting the drug. Last week he passed a small stone after an episode of right loin-to-groin pain, and the stone analysis, now available, shows calcium phosphate. He has no diarrhea, no laxative or topiramate use, no ureteral diversion, no history of renal tubular disease, no diabetes and no hypoaldosteronism; he takes no other new medication and his renal function is normal. Examination shows normal volume status with a blood pressure of 132/78 mm Hg, no edema, no Kussmaul respiration at rest and a respiratory rate of 18/min, with a positive Chvostek sign and a normal neurologic examination otherwise. Laboratory studies show a sodium of 139 mEq/L, a potassium of 3.0 mEq/L, a chloride of 114 mEq/L, a bicarbonate of 16 mEq/L, a creatinine of 1.0 mg/dL, a calcium of 9.2 mg/dL and a phosphate of 3.0 mg/dL, with an arterial pH of 7.31, a PaCO2 of 31 mm Hg and a calculated serum anion gap of 9. Urine studies show a pH of 7.6 despite systemic acidemia, a bicarbonate concentration that is inappropriately high, a positive urine anion gap, a fractional excretion of bicarbonate above 15% after bicarbonate loading, and hypercalciuria with hypocitraturia.',
 labs:[['Sodium','139 mEq/L'],['Potassium','3.0 mEq/L'],['Chloride','114 mEq/L'],['Bicarbonate','16 mEq/L'],['Serum anion gap','9'],['Arterial pH','7.31'],['Urine pH','7.6'],['Fractional excretion of bicarbonate','>15%'],['Urine citrate','Low'],['Stone composition','Calcium phosphate']],
 ask:'Which mechanism explains his acid-base disorder?',
 c:[
  ['Inhibition of carbonic anhydrase in the proximal tubule blocks bicarbonate reabsorption, causing a normal anion gap metabolic acidosis', 'Correct. Acetazolamide blocks luminal and intracellular carbonic anhydrase in the PCT, causing bicarbonaturia (alkaline urine), hyperchloremic normal anion gap acidosis (like proximal RTA), hypokalemia and calcium phosphate stones. Uses: glaucoma, IIH, altitude sickness, metabolic alkalosis. Avoid in sulfa allergy (cross-reactivity concerns) and cirrhosis (ammonia).'],
  ['It causes lactic acidosis', 'The anion gap is normal.'],
  ['It inhibits the Na-K-2Cl cotransporter', 'That is a loop diuretic.'],
  ['It blocks distal H+ secretion', 'That resembles distal RTA.'],
  ['It causes ketosis', 'Anion gap is normal.'],
  ['It increases aldosterone, causing alkalosis', 'He has acidosis.']
 ], a:0,
 k:'Acetazolamide: PCT carbonic anhydrase inhibition → bicarbonaturia, NAGMA, hypokalemia, Ca-phosphate stones; uses: glaucoma, IIH, altitude.'
},
{
 id:'rp105', s:'Reproductive', d:'Microbiology',
 q:'A newborn has a continuous machine-like murmur, cloudy lenses in both eyes, and a blueberry-muffin rash. He fails his newborn hearing screen. His mother, who emigrated recently and was never vaccinated, had a mild fever with a rash and swollen glands behind her ears in the first trimester.',
 ask:'Which virus is responsible, and how could this have been prevented?',
 c:[
  ['Parvovirus B19; IVIG', 'Parvovirus causes hydrops fetalis.'],
  ['Varicella; acyclovir', 'Congenital varicella causes limb hypoplasia and skin scars.'],
  ['Cytomegalovirus; valganciclovir in pregnancy', 'CMV causes periventricular calcifications and hearing loss but not cataracts and PDA.'],
  ['Toxoplasma; avoiding cat litter', 'Toxoplasma causes chorioretinitis and hydrocephalus.'],
  ['Rubella; MMR given during the first trimester', 'MMR is a live vaccine and is avoided in pregnancy.'],
  ['Rubella virus; MMR vaccination before pregnancy', 'Correct. Congenital rubella (togavirus) is most severe with first-trimester infection: PDA (or pulmonary artery stenosis), cataracts, sensorineural deafness and "blueberry muffin" rash (extramedullary hematopoiesis). Prevention is MMR before pregnancy; MMR is live and contraindicated during pregnancy, so nonimmune women are vaccinated after delivery.']
 ], a:5,
 k:'Congenital rubella: PDA, cataracts, deafness, blueberry muffin rash; prevent with MMR before pregnancy (live; not during pregnancy).'
},
{
 id:'rp106', s:'Reproductive', d:'Anatomy',
 q:'A 32-year-old woman has a 2-cm smooth, painless cystic mass on the anterolateral wall of the upper vagina found at a routine exam. She has no symptoms. Biopsy shows a cyst lined by low cuboidal epithelium without mucin.',
 ask:'From which embryologic structure does this cyst most likely arise?',
 c:[
  ['Remnant of the paramesonephric duct', 'Müllerian ducts form the uterus and tubes.'],
  ['Urachus', 'Urachal remnants are at the umbilicus and bladder dome.'],
  ['Gubernaculum', 'This forms the ovarian and round ligaments.'],
  ['Bartholin gland duct obstruction', 'Bartholin cysts are at the posterolateral vaginal opening.'],
  ['Remnant of the mesonephric (Wolffian) duct', 'Correct. A Gartner duct cyst is a remnant of the mesonephric duct, which in females regresses without testosterone; remnants lie along the anterolateral vaginal wall. In males, the mesonephric duct forms the epididymis, vas deferens, seminal vesicles and ejaculatory duct (SEED). Paramesonephric (Müllerian) ducts form the fallopian tubes, uterus and upper vagina.'],
  ['Urogenital sinus', 'This forms the lower vagina and bladder.']
 ], a:4,
 k:'Gartner duct cyst: mesonephric (Wolffian) remnant on anterolateral vaginal wall; Bartholin cyst: posterolateral vestibule.'
},
{
 id:'rp107', s:'Reproductive', d:'Pathology',
 q:'A physician reviews four men with gynecomastia. A 14-year-old boy has a small tender subareolar disk. A 60-year-old man with cirrhosis has spider angiomas and testicular atrophy. A 55-year-old man takes spironolactone for heart failure. A 25-year-old man has a firm testicular mass and very high β-hCG.',
 ask:'Which mechanism is common to these cases?',
 c:[
  ['An increased ratio of estrogen effect to androgen effect at the breast', 'Correct. Gynecomastia (glandular tissue proliferation) comes from more estrogen or less androgen action. Causes: puberty (transient), aging, cirrhosis (increased aromatization and SHBG), drugs (spironolactone, cimetidine, ketoconazole, digoxin, GnRH analogs, 5α-reductase inhibitors, marijuana), Klinefelter, hypogonadism, hyperthyroidism, and hCG-secreting or estrogen-secreting tumors. Pubertal gynecomastia usually resolves.'],
  ['Increased prolactin in all cases', 'Prolactin is not the main mechanism.'],
  ['Breast cancer in all cases', 'Male breast cancer is rare and typically unilateral, hard and eccentric.'],
  ['Fat deposition only', 'That is pseudogynecomastia.'],
  ['Excess testosterone acting on breast tissue', 'Androgens oppose breast growth.'],
  ['Low estrogen production', 'Estrogen effect is relatively higher.']
 ], a:0,
 k:'Gynecomastia: ↑ estrogen/androgen ratio; puberty, cirrhosis, drugs (spironolactone, ketoconazole, cimetidine), Klinefelter, hCG tumors.'
},
{
 id:'rp108', s:'Reproductive', d:'Pathology',
 q:'A 28-year-old woman has a painful, tender swelling at the lower left side of the vaginal opening for 3 days, making walking and sitting difficult. Exam shows a 4-cm fluctuant, red mass at the 4 o\'clock position of the vestibule. She has had a painless swelling in the same area before.',
 ask:'Which structure is involved, and what is the treatment?',
 c:[
  ['Inguinal hernia; surgery', 'Not at this location.'],
  ['Vulvar carcinoma; vulvectomy', 'Not likely at this age without risk factors.'],
  ['Herpes simplex lesion; acyclovir', 'HSV causes painful vesicles and ulcers.'],
  ['A Bartholin gland duct obstruction with abscess; incision and drainage with a Word catheter or marsupialization', 'Correct. Bartholin (greater vestibular) glands lie at 4 and 8 o\'clock and secrete lubricating mucus; they are homologous to male bulbourethral glands. Duct blockage causes a cyst, which can become an abscess (polymicrobial, sometimes N. gonorrhoeae or Chlamydia). Treatment is drainage; in women over 40, biopsy to exclude carcinoma.'],
  ['A Gartner duct cyst; excision', 'Gartner cysts are on the anterolateral vaginal wall.'],
  ['A Skene gland abscess; antibiotics only', 'Skene glands are periurethral.']
 ], a:3,
 k:'Bartholin gland (4 and 8 o\'clock): cyst/abscess; drainage (Word catheter, marsupialization); biopsy if >40; homologous to bulbourethral glands.'
},
{
 id:'rp109', s:'Reproductive', d:'Genetics',
 q:'A 29-year-old woman, gravida 2, para 1, has vaginal spotting at 13 weeks of gestation. She has no nausea beyond what she had in her first pregnancy. Blood pressure is 118/72 mm Hg. Uterine size matches dates. Ultrasonography shows a fetus with growth restriction, syndactyly of the fingers and a large placenta with multiple cystic spaces; the fetal heart rate is 168/min. After counseling, the pregnancy ends and the products of conception are examined. Some chorionic villi are enlarged and edematous with focal mild trophoblast proliferation, mixed with normal-sized villi; fetal tissue is present. p57 immunostaining shows nuclear staining in the cytotrophoblast and villous stromal cells. DNA genotyping shows three sets of chromosomes: two from the father and one from the mother.',
 labs:[['β-hCG','98,000 mIU/mL (high-normal for gestational age)'],['TSH','Normal']],
 ask:'Which statement best describes this condition?',
 c:[
  ['Placental site trophoblastic tumor from intermediate trophoblast', 'This rare tumor makes little hCG and occurs after pregnancy.'],
  ['Trisomy 18 with a normal placenta', 'Trisomy 18 has 47 chromosomes and no molar villi.'],
  ['A partial hydatidiform mole, usually triploid (69,XXY or similar) from fertilization of a normal egg by two sperm; fetal parts are present and the risk of choriocarcinoma is low', 'Correct. A partial mole arises when one ovum is fertilized by two sperm (or a diploid sperm), giving a triploid conceptus with one maternal set and two paternal sets. Because a maternal genome is present, the paternally imprinted, maternally expressed gene p57 (CDKN1C) stains positive. Some villi are swollen, trophoblast proliferation is focal, fetal parts are present, and hCG is usually only modestly raised. Malignant transformation is uncommon (persistent disease in a few percent, choriocarcinoma rare). Follow hCG until it is undetectable.'],
  ['A complete mole, 46,XX with all chromosomes from the father, with no fetal tissue', 'Complete moles are diploid and androgenetic, have no fetal parts and stain negative for p57.'],
  ['Turner syndrome with cystic hygroma', 'Turner syndrome is 45,X; cystic hygroma is in the neck, not the placenta.'],
  ['Twin pregnancy with one normal fetus and one complete mole', 'Genotyping showed one triploid conceptus.'],
  ['Choriocarcinoma, a malignant trophoblast tumor without villi', 'Villi are present, and choriocarcinoma lacks villi.']
 ], a:2,
 k:'Partial mole: triploid (2 paternal + 1 maternal; dispermy), fetal parts, focal villous edema, p57+, modest hCG, low malignancy. Complete mole: 46,XX androgenetic, no fetus, p57−, very high hCG.'
},
{
 id:'rp110', s:'Reproductive', d:'Pharmacology',
 q:'A 68-year-old man with benign prostatic hyperplasia has weak stream, hesitancy and nocturia. He starts a drug that relaxes smooth muscle in the prostate and bladder neck with little effect on blood pressure. He is scheduled for cataract surgery next month.',
 ask:'Which drug and warning are most appropriate?',
 c:[
  ['Prazosin; it has no effect on blood pressure', 'Prazosin lowers blood pressure.'],
  ['Tamsulosin; it shrinks the prostate', 'It relaxes smooth muscle without shrinking the gland.'],
  ['Tamsulosin, a selective α1A antagonist; tell the eye surgeon because of floppy iris syndrome risk', 'Correct. α1A receptors dominate in prostate smooth muscle; tamsulosin gives symptom relief within days with less hypotension than nonselective α1 blockers (terazosin, doxazosin). Side effects: ejaculatory dysfunction, dizziness and intraoperative floppy iris syndrome during cataract surgery. Finasteride (5α-reductase inhibitor) shrinks the prostate over months.'],
  ['Bethanechol; it relaxes the bladder neck', 'Bethanechol contracts the detrusor.'],
  ['Finasteride; it causes rapid symptom relief within days', 'Finasteride works over months.'],
  ['Oxybutynin; it improves stream', 'Antimuscarinics can worsen retention.']
 ], a:2,
 k:'Tamsulosin: α1A antagonist for BPH, fast relief, ejaculatory dysfunction, floppy iris syndrome; finasteride shrinks prostate over months.'
},
{
 id:'rp111', s:'Reproductive', d:'Pathology',
 q:'A 50-year-old woman has postcoital bleeding. She has had normal Pap tests and HPV vaccination. Exam shows an exophytic mass on the upper anterior vaginal wall and red patches of glandular tissue in the vagina. Biopsy shows clear cells with glycogen-rich cytoplasm and "hobnail" nuclei. Her mother took a medication during pregnancy in the 1950s to prevent miscarriage.',
 ask:'Which exposure most likely explains her cancer?',
 c:[
  ['Radiation for cervical cancer', 'Not described.'],
  ['In utero diethylstilbestrol (DES) exposure', 'Correct. DES, a synthetic estrogen given until 1971, causes clear cell adenocarcinoma of the vagina and cervix in daughters, vaginal adenosis (persistent Müllerian glandular epithelium), uterine abnormalities (T-shaped uterus) and infertility. Sons have epididymal cysts. Most vaginal cancers are squamous cell carcinomas related to HPV.'],
  ['HPV 16 infection', 'HPV causes squamous cell carcinoma.'],
  ['Thalidomide exposure', 'Thalidomide causes limb defects.'],
  ['Tamoxifen use', 'Tamoxifen raises endometrial cancer risk.'],
  ['Unopposed estrogen in menopause', 'This causes endometrial cancer.']
 ], a:1,
 k:'In utero DES: vaginal/cervical clear cell adenocarcinoma, vaginal adenosis, T-shaped uterus; most vaginal cancer is HPV-related SCC.'
},
{
 id:'rp112', s:'Reproductive', d:'Pharmacology',
 q:'Two patients receive the same GnRH analog, but on different schedules. A 70-year-old man with metastatic prostate cancer gets a long-acting depot injection every 3 months. A 30-year-old woman with hypothalamic amenorrhea uses a pump that delivers the hormone in short bursts every 90 minutes to induce ovulation.',
 ask:'Which statement best explains the opposite effects?',
 c:[
  ['The two patients received different hormones', 'The same analog with different schedules.'],
  ['GnRH antagonists cause a flare', 'Antagonists do not cause a flare.'],
  ['Pulsatile GnRH stimulates LH and FSH release, while continuous exposure desensitizes and downregulates pituitary GnRH receptors', 'Correct. Physiologic GnRH is pulsatile. Pulsatile therapy restores gonadotropin release (infertility from hypothalamic dysfunction). Continuous agonists (leuprolide) cause an initial flare (surge in LH, FSH and testosterone; give an antiandrogen to prevent bone pain or obstruction) and then suppression (medical castration) for prostate cancer, endometriosis, fibroids and precocious puberty. GnRH antagonists (degarelix) suppress without flare.'],
  ['Leuprolide acts directly on the prostate', 'It acts on the pituitary.'],
  ['Continuous GnRH stimulates LH release long term', 'It suppresses after an initial flare.'],
  ['Pulsatile GnRH suppresses testosterone', 'It stimulates gonadotropins.']
 ], a:2,
 k:'GnRH: pulsatile → ↑ LH/FSH (fertility); continuous (leuprolide) → flare then suppression (prostate cancer, endometriosis); degarelix = no flare.'
},
{
 id:'rp113', s:'Reproductive', d:'Microbiology',
 q:'A 26-year-old woman had an emergency cesarean delivery after 20 hours of labor with ruptured membranes and multiple vaginal exams. On postpartum day 2 she has fever of 38.9°C, lower abdominal pain, a tender uterus and foul-smelling lochia. The incision looks normal. Blood pressure is normal.',
 ask:'What is the most appropriate treatment?',
 c:[
  ['IV clindamycin plus gentamicin to cover polymicrobial anaerobic and gram-negative organisms', 'Correct. Postpartum endometritis is the most common postpartum infection, with cesarean delivery (especially after labor) as the main risk factor, along with prolonged rupture of membranes and many vaginal exams. It is polymicrobial (anaerobes, gram-negative rods, streptococci). Treatment: clindamycin plus gentamicin until afebrile 24–48 hours. Prophylactic cefazolin before cesarean reduces risk.'],
  ['Immediate hysterectomy', 'Antibiotics are first-line.'],
  ['Oral amoxicillin alone', 'IV broad coverage is needed.'],
  ['Fluconazole', 'Not fungal.'],
  ['Observation; fever is expected after cesarean', 'Fever with uterine tenderness needs treatment.'],
  ['Acyclovir', 'Not viral.']
 ], a:0,
 k:'Postpartum endometritis: cesarean is the main risk; polymicrobial; clindamycin + gentamicin; cefazolin prophylaxis reduces risk.'
},
{
 id:'rs96', s:'Respiratory', d:'Immunology',
 q:'A 26-year-old nurse born in the Philippines starts a new hospital job and has employee health screening. She received BCG vaccine as an infant. She feels well, with no cough, fever, night sweats or weight loss. Her tuberculin skin test (TST) shows 14 mm of induration at 48 hours. Because of her BCG history, an interferon-γ release assay (IGRA) is performed on a blood sample, and it is positive. Chest x-ray is normal. HIV testing is negative. Her liver enzymes are normal.',
 ask:'Which statement best explains why the IGRA was used to interpret her result, and what is the most appropriate management?',
 c:[
  ['The result reflects recent BCG boosting by the TST itself; ignore both tests', 'Boosting can raise a repeat TST, but the IGRA is not affected by BCG.'],
  ['The IGRA detects antibodies against mycobacteria and confirms active tuberculosis; start four-drug therapy', 'IGRAs measure T-cell responses, not antibodies, and she has no evidence of active disease.'],
  ['The IGRA detects BCG antigens, so a positive result proves her TST reaction is from the vaccine; no treatment is needed', 'IGRA antigens are absent from BCG; a positive IGRA points to true infection.'],
  ['The IGRA measures T-cell IFN-γ release to antigens (ESAT-6, CFP-10) present in M. tuberculosis but absent from BCG, so a positive result indicates latent TB infection; treat latent infection, for example with rifampin for 4 months or isoniazid-rifapentine', 'Correct. TST is a type IV hypersensitivity response to purified protein derivative, which shares antigens with BCG and many nontuberculous mycobacteria, so it can be falsely positive after BCG. IGRAs use antigens from the RD1 region that BCG lacks, so they are more specific in BCG-vaccinated people. Neither test distinguishes latent from active disease; a normal chest x-ray and no symptoms mean latent infection, which is treated to prevent reactivation.'],
  ['The IGRA can distinguish latent from active disease, so sputum testing is unnecessary', 'IGRA cannot tell latent from active disease; symptoms and imaging guide that. She is asymptomatic with a normal x-ray.'],
  ['The IGRA detects M. tuberculosis DNA in blood; start isoniazid alone for 2 weeks', 'IGRA is not a nucleic acid test, and 2 weeks is not a treatment course.'],
  ['The IGRA measures IgE-mediated mast cell responses; repeat the TST in 1 year', 'Neither test is IgE mediated.']
 ], a:3,
 k:'TST (type IV DTH to PPD; false + after BCG/NTM) vs IGRA (T-cell IFN-γ to ESAT-6/CFP-10, absent in BCG; more specific). Neither separates latent vs active; latent → rifampin 4 mo, 3HP, INH.'
},
{
 id:'rs97', s:'Respiratory', d:'Genetics',
 q:'A 34-year-old woman has worsening shortness of breath over 2 years and two episodes of spontaneous pneumothorax. She has had chylous pleural fluid on one thoracentesis. She has never smoked. Chest CT shows numerous thin-walled round cysts evenly distributed throughout both lungs. Abdominal imaging shows a fat-containing renal mass. Exam shows multiple small facial papules over the nose and cheeks and hypopigmented ash-leaf macules on her back. Lung biopsy shows proliferating smooth muscle-like cells around airways, lymphatics and vessels that stain for HMB-45. Serum VEGF-D is elevated.',
 ask:'Which signaling pathway is overactive, and which drug targets it?',
 c:[
  ['Constitutive JAK2 signaling; ruxolitinib', 'Myeloproliferative neoplasms.'],
  ['Loss of the TSC1/TSC2 complex activates mTORC1; sirolimus (an mTOR inhibitor) stabilizes lung function', 'Correct. Lymphangioleiomyomatosis: cystic lung disease almost exclusively in women, sporadic or with tuberous sclerosis complex. TSC1 (hamartin) and TSC2 (tuberin) normally inhibit Rheb, which activates mTORC1; loss leads to growth of LAM cells (HMB-45 positive, estrogen-responsive) that destroy lung tissue and lymphatics (chylous effusions). Associated with renal angiomyolipomas. Sirolimus (binds FKBP12, inhibits mTOR) slows decline. Pneumothorax and obstructive PFTs with low DLCO are typical.'],
  ['Loss of CFTR chloride transport; ivacaftor', 'Cystic fibrosis causes bronchiectasis, not thin-walled cysts.'],
  ['Folliculin loss; no targeted therapy', 'Birt-Hogg-Dubé causes lower-lobe cysts, fibrofolliculomas and renal tumors, without LAM cells.'],
  ['Activated BCR-ABL tyrosine kinase; imatinib', 'That is chronic myeloid leukemia.'],
  ['Unopposed neutrophil elastase; α1-antitrypsin augmentation', 'Emphysema, not cysts with smooth muscle proliferation.']
 ], a:1,
 k:'LAM: women, TSC1/2 loss → mTORC1 activation; thin-walled cysts, pneumothorax, chylous effusions, angiomyolipoma; HMB-45+; sirolimus.'
},
{
 id:'rs98', s:'Respiratory', d:'Microbiology',
 q:'A 35-year-old sheep farmer in rural New South Wales presents with 10 days of fever to 39.8°C with rigors, a severe retro-orbital and frontal headache, profound myalgia, drenching sweats and a dry non-productive cough; he has no rash, no eschar, no lymphadenopathy and no jaundice. He spent the preceding 3 weeks assisting with lambing, handling placentas and birth fluids with bare hands, and sweeping dried bedding and dust from the lambing shed, generating visible airborne dust; he also helps at a nearby abattoir. He has not been bitten by ticks, has had no contact with standing water, has not drunk unpasteurized milk, and two coworkers at the same shed have had a similar febrile illness. Examination shows a temperature of 39.4°C, scattered crackles at both bases, and a liver edge palpable 2 cm below the costal margin and mildly tender, with no splenomegaly and no murmur audible at this time. Chest radiography shows bilateral patchy segmental infiltrates with a rounded opacity in the right lower lobe. Laboratory studies show a white cell count of 8,400/mm³, a platelet count of 118,000/mm³, an alanine aminotransferase of 210 U/L, an alkaline phosphatase of 260 U/L and a normal bilirubin. He recovers over 3 weeks on doxycycline. Eight months later he returns with 6 weeks of low-grade fever, fatigue, weight loss and a new 3/6 early diastolic murmur at the left sternal border with echocardiographic vegetations on a previously known bicuspid aortic valve; six sets of routine blood cultures held for 7 days show no growth, and serology shows a phase I IgG titre of 1:8192 exceeding the phase II titre.',
 labs:[['Exposure','Lambing, dried bedding dust'],['Platelet count','118,000/mm³'],['Alanine aminotransferase','210 U/L'],['Chest radiograph','Patchy infiltrates, rounded opacity'],['Initial treatment response','Recovery on doxycycline'],['Interval to second illness','8 months'],['Murmur','New early diastolic'],['Echocardiography','Vegetations on bicuspid aortic valve'],['Blood cultures ×6','No growth at 7 days'],['Phase I IgG titre','1:8192, exceeds phase II']],
 ask:'Which organism is most likely, and how is it transmitted?',
 c:[
  ['Brucella, from unpasteurized milk', 'Brucella causes undulant fever, not typically culture-negative endocarditis with phase I antibodies.'],
  ['Rickettsia rickettsii, from tick bites', 'This causes a rash starting on wrists and ankles.'],
  ['Leptospira, from water contaminated with urine', 'Leptospirosis causes conjunctival suffusion and kidney injury.'],
  ['Bartonella, from cat scratches', 'Bartonella causes culture-negative endocarditis but not after lambing.'],
  ['Francisella tularensis, from rabbits', 'Tularemia follows rabbit or tick exposure.'],
  ['Coxiella burnetii, inhaled from aerosols of birth products and dried excreta of infected animals', 'Correct. Q fever is caused by Coxiella burnetii, an obligate intracellular bacterium that forms spore-like resistant forms; transmission is by inhalation (no arthropod vector needed), especially from placentas of cattle, sheep and goats. Acute disease: fever, pneumonia, hepatitis. Chronic disease: culture-negative endocarditis (phase I antibodies). Treatment: doxycycline (plus hydroxychloroquine for endocarditis).']
 ], a:5,
 k:'Q fever: Coxiella burnetii, inhaled from livestock birth products; pneumonia, hepatitis; chronic culture-negative endocarditis (phase I IgG); doxycycline.'
},
{
 id:'rs99', s:'Respiratory', d:'Physiology',
 q:'A 70-year-old woman with severe chronic obstructive pulmonary disease, a forced expiratory volume in 1 second of 32% of predicted with a ratio of 0.42 and no bronchodilator reversibility, who stopped smoking 4 years ago after 50 pack-years, presents with 3 months of increasing ankle and leg swelling, abdominal fullness, early satiety and fatigue. Her resting oxygen saturation on room air is 86%, falling to 80% on walking 40 metres, and an arterial blood gas on room air shows a PaO2 of 49 mm Hg, a PaCO2 of 52 mm Hg, a pH of 7.37 and a bicarbonate of 30 mEq/L. Examination shows a barrel chest with reduced expansion and distant breath sounds, jugular venous distension to 8 cm above the sternal angle with prominent V waves, a left parasternal heave, a palpable and loud pulmonary component of the second heart sound, a soft pansystolic murmur at the lower left sternal border that increases on inspiration, tender hepatomegaly with a pulsatile edge, ascites and pitting edema to the thighs. Her hematocrit is 58%. Echocardiography shows a dilated, hypertrophied right ventricle with a free wall thickness of 7 mm and reduced longitudinal function, severe tricuspid regurgitation, an estimated pulmonary artery systolic pressure of 62 mm Hg, a dilated non-collapsing inferior vena cava, and a normal-sized left ventricle with an ejection fraction of 62%, normal diastolic indices and no valvular lesion on the left side. Right heart catheterization confirms a mean pulmonary artery pressure of 42 mm Hg with a pulmonary capillary wedge pressure of 9 mm Hg and a raised pulmonary vascular resistance.',
 labs:[['FEV1','32% of predicted'],['Resting oxygen saturation','86% on room air'],['PaO2','49 mm Hg'],['PaCO2','52 mm Hg'],['Hematocrit','58%'],['Pulmonary artery systolic pressure','62 mm Hg'],['Mean pulmonary artery pressure','42 mm Hg'],['Pulmonary capillary wedge pressure','9 mm Hg'],['Left ventricular ejection fraction','62%'],['Right ventricular free wall','7 mm, hypertrophied']],
 ask:'Which mechanism best explains her right heart failure, and which therapy improves survival?',
 c:[
  ['Hypoxia dilates pulmonary arteries; vasoconstrictors', 'Hypoxia constricts pulmonary vessels.'],
  ['Pulmonary embolism; thrombolysis', 'Chronic course.'],
  ['Tricuspid stenosis; valve repair', 'Not described.'],
  ['Chronic alveolar hypoxia causes pulmonary vasoconstriction and vascular remodeling; long-term oxygen therapy', 'Correct. Cor pulmonale is right ventricular hypertrophy and failure from lung disease. Hypoxic pulmonary vasoconstriction (unlike systemic vessels, which dilate) diverts blood from poorly ventilated areas; chronic hypoxia remodels arterioles, causing pulmonary hypertension. Long-term oxygen (≥15 h/day) for resting PaO2 ≤55 mm Hg or SpO2 ≤88% is the therapy proven to improve survival in COPD, along with smoking cessation.'],
  ['Left ventricular failure; ACE inhibitors', 'LV function is normal.'],
  ['Pericardial constriction; pericardiectomy', 'Not consistent.']
 ], a:3,
 k:'Cor pulmonale: hypoxic pulmonary vasoconstriction → pulmonary HTN → RV failure; long-term O2 (PaO2 ≤55 or SpO2 ≤88%) improves COPD survival.'
},
{
 id:'rs100', s:'Respiratory', d:'Microbiology',
 q:'A 45-year-old man presents with 12 hours of rapidly worsening severe sore throat, odynophagia so intense that he cannot swallow his own saliva, and a muffled hot-potato voice. He is drooling clear saliva into a cup, is anxious and is sitting upright leaning forward on his hands with the neck extended and the chin thrust forward, and he becomes markedly more distressed when asked to lie flat, which he refuses. Temperature is 39.4°C, pulse 122/min, respirations 26/min and oxygen saturation 95% on room air; he has mild inspiratory stridor at rest that is intermittent, with suprasternal retraction on deep inspiration. Examination of the oropharynx with a tongue depressor, performed cautiously, shows only mild erythema of the posterior wall with no exudate, no tonsillar enlargement, no uvular deviation, no peritonsillar bulge and no trismus, and the floor of the mouth is soft and not elevated. There is exquisite tenderness on gentle palpation of the anterior neck over the hyoid bone and thyrohyoid membrane, and anterior traction on the larynx is intensely painful. There is no subcutaneous emphysema and no neck mass. He received a full childhood immunization schedule including Haemophilus influenzae type b conjugate vaccine. A portable lateral soft tissue radiograph of the neck taken with him upright shows a markedly swollen, rounded epiglottis, thickened aryepiglottic folds and ballooning of the hypopharynx, with a normal prevertebral soft tissue thickness. The emergency physician, anesthetist and otolaryngologist are summoned simultaneously and no attempt is made to examine the larynx at the bedside.',
 labs:[['Temperature','39.4°C'],['Posture','Upright, leaning forward, refuses to lie flat'],['Drooling','Present'],['Voice','Muffled'],['Oropharynx on inspection','Mildly erythematous only'],['Tenderness over hyoid','Severe'],['Stridor','Intermittent at rest'],['Lateral neck radiograph','Swollen epiglottis, thick aryepiglottic folds'],['Prevertebral soft tissue','Normal'],['Hib immunization','Complete in childhood']],
 ask:'Which is the most important first step and the most likely cause in a vaccinated adult?',
 c:[
  ['Order a barium swallow', 'Not appropriate.'],
  ['Discharge with oral penicillin', 'Airway risk requires admission.'],
  ['Examine the throat with a tongue blade to get cultures first', 'This can precipitate obstruction, especially in children.'],
  ['Give nebulized racemic epinephrine and discharge', 'That treats croup.'],
  ['Secure the airway in a controlled setting; streptococci, S. aureus and H. influenzae are common causes', 'Correct. Acute epiglottitis can cause sudden airway obstruction. Since the Hib vaccine, it occurs more in adults, caused by Streptococcus species, S. aureus, nontypeable or type b H. influenzae. Management: keep the patient calm and upright, avoid throat exams with tongue depressors in children, secure the airway (fiberoptic intubation or surgical airway ready), then ceftriaxone plus vancomycin.'],
  ['Prescribe acyclovir for herpangina', 'Not consistent.']
 ], a:4,
 k:'Epiglottitis: drooling, muffled voice, tripod, thumb sign; secure airway first; adults: strep, S. aureus, H. influenzae; ceftriaxone + vancomycin.'
},
{
 id:'rs101', s:'Respiratory', d:'Pathology',
 q:'A 72-year-old man with rheumatic mitral stenosis diagnosed 30 years earlier, who declined valve surgery, had a 20-year history of exertional dyspnea, orthopnea, paroxysmal nocturnal dyspnea and recurrent hemoptysis, with echocardiography 1 year before death showing a mitral valve area of 0.9 cm², a mean transmitral gradient of 14 mm Hg, severe left atrial enlargement, an estimated pulmonary artery systolic pressure of 68 mm Hg and preserved left ventricular systolic function. He died of a lobar pneumonia. At autopsy, both lungs are heavy, with a combined weight of 1,850 g against an expected 800 g, and are firm and rubbery rather than spongy, with a diffuse rust-brown discoloration of the cut surface in the lower lobes described as brown induration, together with an area of grey consolidation in the right lower lobe corresponding to the terminal pneumonia. The pulmonary arteries show medial hypertrophy and intimal fibrosis, and the left atrium is markedly dilated with a mural thrombus. Microscopy of the uninvolved lower lobe shows alveolar septa that are thickened by fibrous tissue with dilated, congested capillaries, and within the alveolar spaces there are numerous large mononuclear cells with abundant cytoplasm packed with coarse, refractile, golden-brown granules; these granules stain an intense blue with a potassium ferrocyanide and hydrochloric acid method. The cells are positive for CD68 and negative for cytokeratin, and no fungal elements, no acid-fast organisms and no malignant cells are seen. Lung tissue iron content is markedly increased, while hepatic and myocardial iron content is normal.',
 labs:[['Mitral valve area','0.9 cm²'],['Mean transmitral gradient','14 mm Hg'],['Pulmonary artery systolic pressure','68 mm Hg'],['Combined lung weight','1,850 g'],['Cut surface','Rust-brown, firm'],['Alveolar cells','Large, golden-brown granules'],['Prussian blue stain','Intensely positive'],['CD68','Positive'],['Lung iron content','Markedly increased'],['Hepatic iron content','Normal']],
 ask:'What do these cells contain, and why?',
 c:[
  ['Melanin', 'Not found in lungs normally.'],
  ['Lipofuscin from aging', 'Lipofuscin is a wear-and-tear pigment not stained by Prussian blue.'],
  ['Hemosiderin from red cells leaking into alveoli due to raised pulmonary venous pressure', 'Correct. Chronic pulmonary congestion causes capillary leak and small hemorrhages; alveolar macrophages phagocytose RBCs and convert heme iron to hemosiderin ("heart failure cells"). Long-standing congestion gives "brown induration" with fibrosis. Similar macrophages occur in diffuse alveolar hemorrhage. Alveolar macrophages also clear dust and debris.'],
  ['Anthracotic carbon pigment', 'Carbon is black and Prussian-blue negative.'],
  ['Bilirubin', 'Not the explanation.'],
  ['Asbestos bodies', 'Asbestos bodies are ferruginous rods along fibers.']
 ], a:2,
 k:'Heart failure cells: alveolar macrophages with hemosiderin (Prussian blue+) from chronic pulmonary venous congestion; brown induration.'
},
{
 id:'rs102', s:'Respiratory', d:'Physiology',
 q:'A 65-year-old man with a 40 pack-year smoking history underwent an open right hemicolectomy through an upper midline incision 20 hours ago for colon cancer. He has a temperature of 38.0°C, a pulse of 96/min, respirations of 22/min and an oxygen saturation of 91% on room air, down from 96% preoperatively. He describes severe incisional pain rated 8 of 10 on coughing and is reluctant to take a deep breath or to cough, splinting the abdomen with his hands; he has received only two of the eight prescribed doses of analgesia because he declined them for fear of nausea, and has not been out of bed. Examination shows shallow tidal breathing with a tidal volume estimated at 300 mL, reduced chest expansion, dullness to percussion at both lung bases and markedly reduced breath sounds with fine end-inspiratory crackles at both bases that do not clear with coughing; there is no bronchial breathing, no purulent sputum, no pleural rub, no wheeze, no calf tenderness or swelling and no abdominal distension or peritonism. The wound is clean and dry with no erythema or discharge. Chest radiography shows bilateral linear, plate-like, horizontally oriented opacities at both bases with slight elevation of both hemidiaphragms and crowding of the basal vessels, with no lobar consolidation, no air bronchogram, no effusion and no pneumothorax. Arterial blood gas on room air shows a PaO2 of 61 mm Hg, a PaCO2 of 34 mm Hg and a pH of 7.46, with a calculated alveolar-arterial gradient of 38 mm Hg, and the hypoxemia corrects only partially with 40% oxygen. White cell count is 11,200/mm³, blood cultures are pending and a CT pulmonary angiogram performed because of the desaturation shows no pulmonary embolus.',
 labs:[['Temperature','38.0°C'],['Oxygen saturation','91% on room air'],['PaO2','61 mm Hg'],['PaCO2','34 mm Hg'],['Alveolar-arterial gradient','38 mm Hg'],['Response to 40% oxygen','Partial correction'],['Chest radiograph','Basal plate-like opacities, raised diaphragms'],['Breath sounds','Reduced at both bases'],['CT pulmonary angiogram','No embolus'],['Analgesia taken','2 of 8 prescribed doses']],
 ask:'Which mechanism best explains his hypoxemia, and what is the best prevention?',
 c:[
  ['Increased dead space ventilation; bronchodilators', 'Atelectasis causes shunt.'],
  ['Pneumonia; antibiotics immediately', 'Day 1 low-grade fever with basal plate-like opacities fits atelectasis.'],
  ['Hypoventilation from opioids alone; naloxone', 'Hypoxemia is from collapse, and pain control is needed.'],
  ['Diffusion limitation; steroids', 'Not the mechanism.'],
  ['Shallow breathing and pain lead to alveolar collapse (resorption atelectasis), causing shunt; incentive spirometry, early mobilization and pain control prevent it', 'Correct. Postoperative atelectasis is common after upper abdominal and thoracic surgery from reduced FRC, shallow breathing, mucus plugging and anesthesia. Collapsed alveoli are perfused but not ventilated (shunt), causing hypoxemia that responds poorly to O2 if large. Prevention: incentive spirometry, deep breathing, early ambulation and adequate analgesia. The trachea shifts toward large collapse.'],
  ['Pulmonary embolism; anticoagulation', 'PE is less likely on day 1 with these findings.']
 ], a:4,
 k:'Postop atelectasis: shallow breathing → alveolar collapse → shunt; incentive spirometry, ambulation, pain control.'
},
{
 id:'rs103', s:'Respiratory', d:'Anatomy',
 q:'A 16-year-old girl has had three episodes of radiographically confirmed left lower lobe pneumonia in 2 years, each with fever, productive cough and pleuritic pain, each requiring intravenous antibiotics, and each resolving clinically but with persistent abnormality at the same site on follow-up imaging. Between episodes she is well with normal exercise tolerance. She has no asthma, no eczema, no chronic rhinosinusitis, no otitis, no steatorrhea and no failure to thrive; her growth is at the 60th percentile. Sweat chloride testing on two occasions is 18 and 22 mmol/L, serum immunoglobulins including IgG subclasses and specific antibody responses to pneumococcal and tetanus vaccination are normal, a nasal nitric oxide measurement and ciliary brush biopsy exclude primary ciliary dyskinesia, HIV testing is negative, and a barium swallow and pH-impedance study show no aspiration or reflux. Bronchoscopy performed between episodes shows normal airway anatomy with patent segmental bronchi to all lobes, no endobronchial lesion and no foreign body, and notably no bronchial orifice leading to the abnormal territory. CT angiography of the chest shows a 6 cm mass of dysplastic, cystic and partly consolidated lung tissue within the visceral pleural envelope of the posterior basal segment of the left lower lobe, continuous with surrounding normal lung and sharing its pleura, which has no demonstrable communication with the tracheobronchial tree, and which is supplied by a 5 mm anomalous systemic artery arising directly from the descending thoracic aorta above the diaphragm, with venous drainage into the left inferior pulmonary vein.',
 labs:[['Episodes of pneumonia','Three in 2 years, same site'],['Sweat chloride','18 and 22 mmol/L'],['Immunoglobulins and vaccine responses','Normal'],['Ciliary studies','Normal'],['Reflux and aspiration studies','Normal'],['Bronchoscopy','No bronchus to the lesion'],['Lesion size','6 cm, posterior basal left lower lobe'],['Pleural covering','Shared with normal lung'],['Arterial supply','Descending thoracic aorta'],['Venous drainage','Left inferior pulmonary vein']],
 ask:'What is the most likely diagnosis?',
 c:[
  ['Foreign body aspiration', 'Not consistent with aortic supply.'],
  ['Pulmonary sequestration', 'Correct. Bronchopulmonary sequestration is nonfunctioning lung tissue without a normal bronchial connection and with systemic arterial supply (usually from the aorta). Intralobar sequestration (within the pleura of a normal lobe, usually left lower lobe) presents with recurrent infections; extralobar has its own pleura and presents in infancy. Treatment is surgical resection.'],
  ['Bronchiectasis from cystic fibrosis', 'CF is diffuse and upper lobe predominant.'],
  ['Pulmonary arteriovenous malformation', 'AVMs connect pulmonary arteries and veins.'],
  ['Bronchogenic cyst', 'These are fluid-filled and lack systemic arterial supply.'],
  ['Congenital pulmonary airway malformation', 'CPAM connects to airways and has pulmonary arterial supply.']
 ], a:1,
 k:'Pulmonary sequestration: no bronchial connection, systemic (aortic) blood supply; intralobar (recurrent LLL pneumonia) vs extralobar; resection.'
},
{
 id:'sk60', s:'Skin', d:'Genetics',
 q:'A 45-year-old man is referred for iron deficiency anemia. Since childhood he has had nosebleeds, now occurring four or five times a week and lasting up to 20 minutes, which have required nasal cautery three times and two emergency department visits for packing. For the past 2 years he has also had intermittent dark stools and increasing breathlessness on exertion. Examination shows conjunctival pallor and numerous 1- to 3-mm red macules and papules on the vermilion border of the lips, the dorsal tongue, the buccal mucosa and the pulps of several fingers; each blanches completely with pressure from a glass slide. His oxygen saturation is 93% seated and falls to 88% when he stands, and a soft continuous murmur is audible over the right lower lung field. His father had severe nosebleeds and died at 52 of complications from a brain abscess, and a paternal aunt had recurrent gastrointestinal bleeding. CT angiography of the chest shows a 2-cm arteriovenous malformation in the right lower lobe with a feeding artery of 4 mm, and contrast echocardiography shows late appearance of bubbles in the left atrium. He asks how all of these problems are connected, whether his two children should be tested, and why a lung abnormality would put his brain at risk.',
 labs:[['Hemoglobin','8.9 g/dL'],['Mean corpuscular volume','71 fL'],['Ferritin','6 ng/mL'],['Fecal occult blood','Positive'],['Oxygen saturation (seated)','93%'],['Oxygen saturation (standing)','88%'],['Chest CT angiography','2-cm right lower lobe AVM'],['Contrast echocardiography','Late left atrial bubbles'],['Platelets and INR','Normal'],['Family history','Father, paternal aunt affected']],
 ask:'Which statement about his condition is most accurate?',
 c:[
  ['It is caused by vitamin C deficiency', 'Scurvy causes perifollicular hemorrhages.'],
  ['It is autosomal recessive', 'It is autosomal dominant.'],
  ['Telangiectasias do not blanch', 'They blanch with pressure.'],
  ['It is autosomal dominant (ENG or ACVRL1 mutations affecting TGF-β signaling) and pulmonary AVMs allow paradoxical emboli and brain abscesses', 'Correct. Hereditary hemorrhagic telangiectasia (Osler-Weber-Rendu) causes mucocutaneous telangiectasias, recurrent epistaxis, GI bleeding and AVMs in the lungs, liver and brain. Pulmonary AVMs create right-to-left shunts, causing hypoxemia, stroke and brain abscess from paradoxical emboli; screening and embolization are recommended.'],
  ['It is caused by a platelet defect', 'Bleeding is from fragile vessels.'],
  ['It is an acquired liver disease', 'It is hereditary.']
 ], a:3,
 k:'HHT (Osler-Weber-Rendu): AD ENG/ACVRL1; telangiectasias, epistaxis, GI bleeding, AVMs (lung → paradoxical emboli, brain abscess).'
},
{
 id:'sk61', s:'Skin', d:'Microbiology',
 q:'A 42-year-old man who sorts imported goat wool at a textile mill notices a painless, itchy red papule on the extensor surface of his right forearm. Over 2 days it becomes a 1-cm vesicle filled with clear fluid, then ruptures and dries into a depressed black crust. Around the crust the forearm is strikingly swollen from wrist to elbow, with a firm nonpitting edema that is not tender and not warm, and there is tender epitrochlear and axillary lymphadenopathy. He has a temperature of 37.8°C and feels tired but has no cough, chest pain or breathlessness. No pus can be expressed from the lesion and the overlying skin is anesthetic. Two coworkers have had similar arm lesions in the past 5 years. Gram stain of vesicle fluid taken from the edge shows large, square-ended gram-positive rods in chains with clear central areas, and the organism grows as nonhemolytic, tenacious colonies on blood agar. A chest radiograph shows a normal mediastinum. He is started on ciprofloxacin and asks why his whole forearm is swollen when the sore itself is small and does not hurt. He also asks whether the lesion will need to be cut out, whether he can return to the sorting floor, and whether his coworkers and the imported bales should be reported to anyone.',
 labs:[['Temperature','37.8°C'],['Vesicle fluid Gram stain','Large boxcar gram-positive rods in chains'],['Blood agar','Nonhemolytic, tenacious colonies'],['Motility','Nonmotile'],['White blood cells','12,400/mm³'],['Chest radiograph','Normal mediastinum'],['Blood cultures','Pending'],['Lesion sensation','Anesthetic'],['Edema','Firm, nonpitting, nontender'],['Occupational exposure','Imported goat wool']],
 ask:'Which virulence factor explains the extensive edema?',
 c:[
  ['Lecithinase', 'That is C. perfringens α-toxin.'],
  ['Protein A binding IgG Fc', 'That is S. aureus.'],
  ['Lethal factor, a zinc protease', 'This mainly causes cell death.'],
  ['Hyaluronidase', 'This spreads streptococcal infection.'],
  ['Exotoxin A ADP-ribosylating EF-2', 'That is Pseudomonas.'],
  ['Edema factor, an adenylyl cyclase that raises cAMP in host cells', 'Correct. Bacillus anthracis has a polypeptide capsule (D-glutamate) and a tripartite toxin: protective antigen (binds and enters cells), edema factor (calmodulin-dependent adenylyl cyclase → edema) and lethal factor (zinc protease cleaving MAP kinase kinase → cell death). Cutaneous anthrax causes a painless black eschar with edema; inhalational anthrax causes hemorrhagic mediastinitis (widened mediastinum). Treatment: ciprofloxacin or doxycycline.']
 ], a:5,
 k:'Anthrax: D-glutamate capsule; protective antigen + edema factor (adenylyl cyclase) + lethal factor (MAPKK protease); painless black eschar; cipro/doxy.'
},
{
 id:'sk62', s:'Skin', d:'Pathology',
 q:'A pathologist assembles a teaching set from serial biopsies taken at the edge of clean, primarily closed surgical incisions in volunteers, sampled at set intervals. At 12 to 24 hours, the wound contains a fibrin clot with abundant neutrophils at the margins and the epidermis has begun to migrate beneath the clot, with a thin continuous layer bridging the defect by 48 hours. At day 3 to 5, neutrophils have largely been replaced by macrophages, and the space is filled with a pink, friable tissue containing plump fibroblasts, abundant new capillary sprouts and loose ground substance; immunostaining shows strong vascular endothelial growth factor expression, and the collagen present is predominantly a thin, immature type. By day 7 to 10, alpha-smooth muscle actin-positive cells appear and the wound edges draw together. Over the following weeks and months the capillaries regress, the cellularity falls, and the immature collagen is progressively replaced by thick parallel bundles of mature collagen through the action of zinc-dependent metalloproteinases, with tensile strength reaching about 70 to 80% of unwounded skin by 3 months. A student is asked to match each phase to its characteristic tissue and collagen type.',
 labs:[['Day 1 cells','Neutrophils'],['Day 3–5 cells','Macrophages, fibroblasts'],['Day 3–5 tissue','Granulation tissue with new capillaries'],['Early collagen type','Type III'],['Day 7–10','Myofibroblasts, wound contraction'],['Late collagen type','Type I'],['Remodeling enzymes','Zinc-dependent metalloproteinases'],['Epithelial bridging','48 hours'],['Tensile strength at 1 week','About 10%'],['Tensile strength at 3 months','70–80%']],
 ask:'Which statement about these phases is most accurate?',
 c:[
  ['Granulation tissue replaces the clot in the proliferative phase with type III collagen, which is later remodeled into type I collagen by metalloproteinases', 'Correct. Wound healing: inflammatory phase (hours–days: platelets, neutrophils, then macrophages), proliferative phase (days–weeks: granulation tissue with fibroblasts, new vessels via VEGF, type III collagen, myofibroblast contraction, re-epithelialization) and remodeling (weeks–months: type III replaced by type I collagen by zinc-dependent MMPs; strength reaches ~70–80% of normal). Vitamin C, zinc and good perfusion are needed; glucocorticoids, diabetes and infection impair healing.'],
  ['Zinc deficiency speeds remodeling', 'Zinc is needed for MMPs; deficiency impairs healing.'],
  ['Granulation tissue lacks blood vessels', 'It is rich in new capillaries.'],
  ['Neutrophils dominate on day 5', 'Macrophages dominate by days 3–5.'],
  ['Type I collagen is laid down first', 'Type III comes first.'],
  ['Scars reach 100% of original strength', 'About 70–80% maximum.']
 ], a:0,
 k:'Wound healing: inflammatory → proliferative (granulation tissue, type III collagen, VEGF, myofibroblasts) → remodeling (type I via MMPs/zinc; ~70–80% strength).'
},
{
 id:'sk63', s:'Skin', d:'Pharmacology',
 q:'A 35-year-old man with HIV and a CD4 count of 120/µL cannot take trimethoprim-sulfamethoxazole because of a documented severe sulfonamide reaction, so he is started on a sulfone drug for Pneumocystis prophylaxis at 100 mg daily. In the same clinic, a 50-year-old woman with biopsy-proven dermatitis herpetiformis and positive tissue transglutaminase antibodies is started on the same drug for rapid control of her intensely itchy vesicles while she begins a gluten-free diet. Two weeks later the man returns with exertional breathlessness, headache and fatigue. He looks dusky with slate-gray lips and nail beds. Pulse oximetry reads 85% and does not rise above 86% on a 100% non-rebreather mask, yet an arterial blood gas drawn at the same time shows a PaO2 of 96 mm Hg with normal pH and PCO2. Blood drawn into the syringe is chocolate-brown and does not turn red when shaken in room air. His chest radiograph is clear, his lungs are clear on auscultation and there is no fever or cough. Co-oximetry is requested, his hemoglobin has fallen from 14.1 to 11.8 g/dL, and the smear shows scattered bite cells with occasional Heinz bodies on supravital staining. The team is asked what happened and what should have been checked before the drug was started.',
 labs:[['Pulse oximetry','85%, unchanged on 100% oxygen'],['PaO2 (arterial)','96 mm Hg'],['Blood appearance','Chocolate-brown'],['Methemoglobin (co-oximetry)','22%'],['Hemoglobin','11.8 g/dL (was 14.1)'],['Peripheral smear','Bite cells'],['Supravital stain','Heinz bodies'],['Reticulocytes','4.8%'],['Chest radiograph','Clear'],['Haptoglobin','Low']],
 ask:'Which adverse effect occurred, and what should have been checked first?',
 c:[
  ['Sulfhemoglobinemia; TPMT', 'TPMT relates to thiopurines.'],
  ['Methemoglobinemia; G6PD levels, because deficiency also predisposes to hemolysis', 'Correct. Dapsone inhibits bacterial folate synthesis (like sulfonamides) and has anti-neutrophil effects. Uses: leprosy, Pneumocystis prophylaxis, dermatitis herpetiformis, other neutrophilic dermatoses. Toxicity: dose-related methemoglobinemia (low SpO2 with normal PaO2, "saturation gap"; treat with methylene blue except in G6PD deficiency) and hemolysis in G6PD deficiency; also agranulocytosis and hypersensitivity syndrome.'],
  ['Pulmonary embolism; D-dimer', 'PaO2 is normal.'],
  ['Pneumocystis pneumonia; CD4 count', 'Chocolate blood and saturation gap point to methemoglobin.'],
  ['Cyanide toxicity; lactate', 'Not from dapsone.'],
  ['Carbon monoxide poisoning; carboxyhemoglobin', 'No CO exposure.']
 ], a:1,
 k:'Dapsone: leprosy, PCP prophylaxis, dermatitis herpetiformis; methemoglobinemia (saturation gap, methylene blue) and G6PD hemolysis; check G6PD first.'
},
{
 id:'sk64', s:'Skin', d:'Pathology',
 q:'A 68-year-old man comes to the dermatology clinic because dozens of new lesions have appeared on his back, chest and arms over the past 10 weeks, where previously he had only a handful of similar spots for years. They itch. Examination shows more than 60 sharply demarcated, waxy, greasy-looking tan to dark brown papules and plaques with a verrucous surface that appear stuck onto the skin, several arranged along the skin lines of the back in a fir-tree pattern. He also has velvety hyperpigmentation of both axillae and multiple skin tags, both new. On review of systems, he has lost 9 kg in 4 months, feels full after half a meal, has intermittent dark stools and has had new epigastric discomfort. He has a 40-pack-year smoking history and his father died of stomach cancer. Examination shows conjunctival pallor and mild epigastric tenderness without a mass. A shave biopsy of a representative lesion shows a well-demarcated proliferation of basaloid keratinocytes with hyperkeratosis and keratin-filled pseudocysts, with no atypia. His dermatologist tells him that the lesions themselves are benign but that their sudden eruption, together with his other skin findings, calls for a specific next step. He asks whether the spots should be scraped off, whether they will keep multiplying, and whether they could be a sign of something inside him, as his wife read online after seeing his back.',
 labs:[['Hemoglobin','9.6 g/dL'],['Mean corpuscular volume','74 fL'],['Ferritin','8 ng/mL'],['Fecal occult blood','Positive'],['Albumin','3.3 g/dL'],['Weight change','−9 kg in 4 months'],['Biopsy','Basaloid proliferation with horn cysts'],['Atypia on biopsy','None'],['Axillae','New velvety hyperpigmentation'],['Skin tags','Multiple, new']],
 ask:'What is the most appropriate next step?',
 c:[
  ['Order a sentinel lymph node biopsy', 'Not indicated for benign lesions.'],
  ['Test for HPV', 'Not relevant.'],
  ['Reassurance only', 'The sudden eruption with weight loss needs evaluation.'],
  ['Evaluate for an internal malignancy, especially gastric adenocarcinoma', 'Correct. Seborrheic keratoses are common benign epidermal tumors of older adults (stuck-on, waxy, horn cysts). The sudden eruption of many lesions (Leser-Trélat sign) is a paraneoplastic sign of internal cancer, most often gastrointestinal adenocarcinoma (gastric). Acanthosis nigricans with sudden onset carries similar significance.'],
  ['Wide excision of every lesion', 'The lesions are benign; the concern is internal cancer.'],
  ['Start topical 5-fluorouracil', 'This treats actinic keratoses.']
 ], a:3,
 k:'Seborrheic keratosis: benign, stuck-on, horn cysts; sudden eruption = Leser-Trélat sign (GI adenocarcinoma, gastric).'
},
{
 id:'sk65', s:'Skin', d:'Pathology',
 q:'A 36-year-old woman with ulcerative colitis diagnosed 4 years ago, currently in remission on mesalamine, notices a small tender pustule on her right shin 2 days after bumping it against a coffee table. Over the next 10 days the pustule breaks down into an ulcer that enlarges from 1 to 6 cm, with severe pain out of proportion to its appearance. Examination shows a deep ulcer with a boggy necrotic base, a violaceous undermined border that overhangs the wound edge, and surrounding erythema; there is no lymphangitis, no fluctuance and pedal pulses are normal. She is afebrile. She was treated with 10 days of cephalexin and then 7 days of intravenous vancomycin and piperacillin-tazobactam for presumed infection without improvement. Wound swabs, tissue cultures for bacteria, mycobacteria and fungi, and blood cultures are all negative. A vascular study shows an ankle-brachial index of 1.05 bilaterally. Four days ago a plastic surgeon performed sharp debridement to remove the slough; within 48 hours the ulcer extended 2 cm further in every direction and a new pustule appeared at the site of an intravenous cannula on her forearm. Skin biopsy from the edge shows a dense dermal neutrophilic infiltrate without vasculitis or organisms on special stains. She asks why antibiotics and surgery have each made things worse.',
 labs:[['Temperature','36.9°C'],['White blood cells','11,200/mm³'],['Erythrocyte sedimentation rate','64 mm/h'],['C-reactive protein','48 mg/L'],['Tissue culture (bacteria, fungi, AFB)','No growth'],['Blood cultures','No growth'],['Ankle-brachial index','1.05 bilaterally'],['Biopsy','Dermal neutrophilic infiltrate, no vasculitis'],['ANCA','Negative'],['Albumin','3.4 g/dL']],
 ask:'Which statement about this lesion is most accurate?',
 c:[
  ['It is ecthyma gangrenosum from Pseudomonas', 'Cultures are negative and she is not neutropenic.'],
  ['It is a squamous cell carcinoma', 'Rapid onset and pathergy argue against SCC.'],
  ['It is pyoderma gangrenosum, a neutrophilic dermatosis treated with immunosuppression; surgical debridement worsens it (pathergy)', 'Correct. Pyoderma gangrenosum is a noninfectious neutrophilic ulcer associated with IBD (more often ulcerative colitis), rheumatoid arthritis and hematologic malignancies. Trauma triggers or enlarges lesions (pathergy). It is a diagnosis of exclusion; treatment is systemic corticosteroids, cyclosporine or TNF inhibitors. Erythema nodosum (tender shin nodules) is the other common IBD skin finding.'],
  ['It is a bacterial ulcer needing wide debridement', 'Cultures are negative; debridement worsens it.'],
  ['It is erythema nodosum', 'EN is nodules without ulceration.'],
  ['It is a venous stasis ulcer', 'Venous ulcers are at the medial malleolus without purple undermined borders.']
 ], a:2,
 k:'Pyoderma gangrenosum: neutrophilic ulcer with purple undermined border, pathergy; IBD, RA, heme malignancy; steroids, not debridement.'
}
);

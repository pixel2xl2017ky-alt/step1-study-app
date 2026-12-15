// Question bank, batch 11. Same format as questions-original.js; see tools/topic_map.tsv for the topic of each id.
// Written for this app (MIT License). Not yet reviewed by a physician.
window.ORIGINAL_QUESTIONS=window.ORIGINAL_QUESTIONS||[];
window.ORIGINAL_QUESTIONS.push(
{
 id:'bc87', s:'Biochem & genetics', d:'Biochemistry',
 q:'A clinical virology laboratory runs two assays on a plasma sample from a patient. In the first, a 300-base-pair region of a viral gene is amplified in a thermal cycler using a reaction containing template DNA, a pair of oligonucleotide primers complementary to sequences flanking the target region, the four deoxynucleoside triphosphates, magnesium chloride, buffer, and a thermostable DNA polymerase originally isolated from a bacterium that inhabits hot springs. Each cycle consists of heating to 95°C to separate the two strands of the duplex, cooling to approximately 55°C so that the primers can base-pair with their complementary sequences, and warming to 72°C, the temperature optimum of the enzyme, so that the polymerase extends each primer in the 5-prime to 3-prime direction; 35 such cycles are run, and the product is visualized as a single band of the expected size on a gel stained with an intercalating dye, alongside no-template and positive controls. In the second assay, performed to determine how much virus is present rather than merely whether it is present, the viral genome, which is RNA, is first copied into complementary DNA by a retroviral reverse transcriptase before amplification, and a fluorogenic hydrolysis probe is included so that fluorescence is measured at the end of every cycle; the cycle at which fluorescence crosses a threshold is compared with a standard curve of known concentrations to report a value in copies per millilitre.',
 labs:[['Target length','300 base pairs'],['Denaturation temperature','95°C'],['Annealing temperature','About 55°C'],['Extension temperature','72°C'],['Cycles','35'],['Polymerase','Thermostable, from a hot-spring bacterium'],['Product doubling','Each cycle'],['Second assay template','Viral RNA'],['Second assay first step','Reverse transcription to cDNA'],['Second assay readout','Fluorescence each cycle vs standard curve']],
 ask:'Which statement about these techniques is most accurate?',
 c:[
  ['RT-PCR detects DNA directly without conversion', 'RT converts RNA to cDNA.'],
  ['PCR measures protein levels', 'Western blot and ELISA detect proteins.'],
  ['Primers bind at 95°C', 'Strands separate at 95°C; primers anneal at lower temperatures.'],
  ['PCR needs a heat-labile polymerase that is replaced each cycle', 'Taq is heat stable.'],
  ['PCR uses denaturation, primer annealing and extension; reverse transcription PCR with real-time detection quantifies RNA (e.g., HIV viral load)', 'Correct. PCR steps: denature DNA (~95°C), anneal primers flanking the target (~55°C), extend with Taq polymerase (72°C); product doubles each cycle. RT-PCR uses reverse transcriptase to make cDNA from RNA. Quantitative (real-time) PCR measures fluorescence; fewer cycles to threshold means more starting template. Uses: viral loads, infectious diagnosis, genetic testing, detecting BCR-ABL.'],
  ['Product amount triples each cycle', 'It doubles each cycle.']
 ], a:4,
 k:'PCR: denature (95°C), anneal primers, extend (Taq, 72°C); doubles each cycle; RT-qPCR quantifies RNA (viral load).'
},
{
 id:'bc88', s:'Biochem & genetics', d:'Genetics',
 q:'A 19-year-old woman is referred because of heavy menstrual bleeding since menarche, easy bruising and prolonged bleeding after a wisdom tooth extraction. Her maternal grandfather and one of her two brothers have severe hemophilia A. Her parents are not related, and her father is healthy. Examination shows several bruises on her legs. Her platelet count and von Willebrand factor studies are normal. Genetic testing shows that she is heterozygous for the same F8 intron 22 inversion found in her brother; her karyotype is 46,XX. Methylation analysis of an X-linked marker in her blood cells shows that about 90% of her cells have inactivated the X chromosome carrying the normal F8 allele.',
 labs:[['Factor VIII activity','12% (normal 50–150%)'],['Prothrombin time','12 seconds (normal)'],['Activated partial thromboplastin time','46 seconds (prolonged)'],['aPTT after 1:1 mixing with normal plasma','Corrects']],
 ask:'Which mechanism best explains her bleeding disorder?',
 c:[
  ['An acquired factor VIII inhibitor', 'An inhibitor would prevent correction of the aPTT with mixing.'],
  ['Genomic imprinting of the paternal F8 allele', 'F8 is not imprinted, and X-inactivation is random with respect to parent of origin in most tissues.'],
  ['A dominant negative effect of the inverted F8 allele', 'The intron 22 inversion produces no factor VIII; it does not interfere with the normal protein.'],
  ['Skewed (nonrandom) X-inactivation, so most of her cells express the X chromosome that carries the F8 variant', 'Correct. In female cells, one X chromosome is randomly silenced early in development (lyonization; XIST, methylation, Barr body), and each daughter cell keeps that choice. By chance, or because of selection, most cells may silence the same X. A carrier with skewed inactivation of her normal X can make little factor VIII and bleed like an affected male (a "manifesting heterozygote"). The aPTT corrects with mixing, showing a factor deficiency, not an inhibitor.'],
  ['Von Willebrand disease type 2N reducing factor VIII stability', 'Type 2N is a possible cause of low factor VIII in women, but her VWF studies are normal and she carries the family F8 variant.'],
  ['Turner syndrome mosaicism with loss of one X', 'Her karyotype is 46,XX.'],
  ['Uniparental disomy of the paternal X chromosome', 'Paternal X disomy would give her two copies of her healthy father\'s X, not the variant.']
 ], a:3,
 k:'X-inactivation (lyonization) is random; skewed inactivation of the normal X lets female carriers of X-linked recessive disorders (hemophilia, DMD, G6PD) show disease.'
},
{
 id:'bc89', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 24-year-old man attends a sexual health clinic for screening after a condom failure 6 weeks earlier. The laboratory performs a fourth-generation combination immunoassay in which recombinant HIV-1 and HIV-2 antigens and an anti-p24 capture antibody are adsorbed to the wells of a microtiter plate; patient serum is added, the plate is washed, and bound analyte is detected with a secondary antibody conjugated to horseradish peroxidase, which converts a chromogenic substrate so that the intensity of color measured by a plate reader is proportional to the amount of analyte present. The result is reactive at 8.2 times the cut-off. Following the recommended algorithm, the laboratory then runs an immunoassay that differentiates HIV-1 from HIV-2 antibodies, which is reactive for HIV-1 antibody, and a quantitative nucleic acid test, which shows 420,000 copies/mL. In an unrelated research laboratory in the same building, an investigator studying a cellular signaling protein lyses cultured cells in a denaturing buffer containing sodium dodecyl sulfate and a reducing agent, resolves the solubilized proteins by size through a polyacrylamide gel, transfers them electrophoretically to a polyvinylidene fluoride membrane, blocks the membrane and incubates it with a primary antibody specific for the protein of interest followed by a labeled secondary antibody, and identifies a single band migrating at the expected 55 kDa alongside a molecular weight ladder.',
 labs:[['Screening assay format','Antigen and antibody capture on plate'],['Detection in screening assay','Enzyme-linked chromogenic substrate'],['Screening result','Reactive, 8.2 × cut-off'],['Differentiation assay','HIV-1 antibody reactive'],['Nucleic acid test','420,000 copies/mL'],['Research assay: separation','By size through polyacrylamide'],['Research assay: denaturant','Sodium dodecyl sulfate'],['Research assay: detection','Primary and labeled secondary antibody'],['Observed band','55 kDa'],['Nucleic acid separated in research assay','None']],
 ask:'Which statement about these protein tests is most accurate?',
 c:[
  ['Western blot detects RNA', 'Northern blot detects RNA.'],
  ['ELISA uses antibody–antigen binding with an enzyme-linked color change for sensitive screening; Western blot separates proteins by size before antibody detection', 'Correct. ELISA (and the 4th-generation HIV antigen/antibody immunoassay) detects antigens or antibodies with high sensitivity for screening. Western blot uses electrophoresis, membrane transfer and antibody probing to identify proteins by size; it was once used to confirm HIV. Blotting mnemonic SNoW DRoP: Southern–DNA, Northern–RNA, Western–protein. Southwestern detects DNA-binding proteins.'],
  ['Western blot is more sensitive and used for screening', 'ELISA is used for screening.'],
  ['ELISA separates proteins by size', 'Western blot does that.'],
  ['Southern blot detects proteins', 'Southern blot detects DNA.'],
  ['ELISA detects DNA sequences', 'ELISA detects proteins or antibodies.']
 ], a:1,
 k:'ELISA: sensitive antigen/antibody detection (screening); Western: proteins by size + antibody; SNoW DRoP (Southern DNA, Northern RNA, Western protein).'
},
{
 id:'bc90', s:'Biochem & genetics', d:'Genetics',
 q:'A 9-month-old boy with spinal muscular atrophy type 1, confirmed by homozygous deletion of exon 7 of SMN1 with two copies of SMN2, has profound hypotonia, a frog-leg posture, tongue fasciculations, absent deep tendon reflexes, a bell-shaped chest with paradoxical breathing and the ability to roll but not to sit unsupported. He is enrolled for a one-time intravenous infusion of a replicating-deficient viral vector carrying a functional copy of the SMN1 complementary DNA under a constitutive promoter. The vector capsid is of a serotype selected for its ability to cross the blood-brain barrier and transduce post-mitotic anterior horn motor neurons, which do not divide; within those neurons the delivered single-stranded DNA genome is converted to double-stranded form and persists predominantly as a stable extrachromosomal circular episome, with integration into host chromosomes occurring at only a very low frequency, so that transgene expression is durable in non-dividing cells but is progressively diluted in dividing tissues such as hepatocytes in a growing infant. Before the infusion, the child is tested for pre-existing serum antibodies against the capsid, which were negative at a titre below 1:50; children with higher titres are excluded. He is also started on prednisolone the day before infusion and monitored with weekly transaminases, platelet counts and troponin, because the principal expected toxicities are immune-mediated hepatocellular injury, thrombotic microangiopathy and myocardial injury rather than insertional mutagenesis.',
 labs:[['Genotype','Homozygous SMN1 exon 7 deletion'],['SMN2 copies','Two'],['Vector genome state in neurons','Episomal, non-integrating'],['Genome form delivered','Single-stranded DNA'],['Target cells','Post-mitotic motor neurons'],['Anti-capsid antibody titre','Below 1:50'],['Pre-infusion corticosteroid','Prednisolone'],['Monitoring','Transaminases, platelets, troponin'],['Expected toxicity','Immune hepatitis, microangiopathy'],['Insertional mutagenesis risk','Low']],
 ask:'Which vector is most likely, and why was antibody testing done?',
 c:[
  ['Bacteriophage; it infects human neurons', 'Phages infect bacteria.'],
  ['Lentivirus; it stays episomal', 'Lentiviruses integrate into host DNA.'],
  ['Adenovirus; it is not immunogenic', 'Adenovirus is strongly immunogenic.'],
  ['Adeno-associated virus; preexisting antibodies can neutralize the vector', 'Correct. AAV vectors are small, nonpathogenic, infect dividing and nondividing cells, and mostly stay episomal (low insertional mutagenesis risk). Neutralizing antibodies from natural infection block delivery. Risks: liver toxicity (steroids given) and immune responses. Lentiviral vectors integrate (used for ex vivo stem cell therapy, CAR-T) with insertional oncogenesis risk; adenovirus vectors are highly immunogenic.'],
  ['Herpes simplex virus; it integrates', 'HSV vectors stay episomal and are large.'],
  ['Retrovirus; it integrates only into neurons', 'Retroviruses integrate into dividing cells and pose insertional risk.']
 ], a:3,
 k:'Gene therapy vectors: AAV (episomal, dividing and nondividing cells, neutralizing antibodies, liver toxicity); lentivirus integrates (CAR-T, ex vivo); adenovirus immunogenic.'
},
{
 id:'bc91', s:'Biochem & genetics', d:'Biochemistry',
 q:'A molecular genetics laboratory investigates a family in which three males across two generations have a progressive myopathy, and a single-gene deletion is suspected. Two experiments are performed on material from an affected male and from a healthy control. In the first, high-molecular-weight genomic DNA is extracted from peripheral blood leukocytes and digested to completion with the restriction endonucleases EcoRI and HindIII in separate reactions; the resulting fragments are resolved by size on a 0.8% agarose gel under conditions that do not denature the fragments until after electrophoresis, transferred by capillary action onto a positively charged nylon membrane, immobilized by ultraviolet cross-linking, and hybridized overnight at high stringency with a radiolabeled double-stranded probe complementary to exons 45 through 52 of the candidate gene; the membrane is washed and exposed to film. In the affected male, a band present in the control is absent and no new band of altered size appears. In the second experiment, total RNA is extracted from a liver biopsy of each individual, resolved on a denaturing formaldehyde-agarose gel that prevents secondary structure, transferred to a membrane and probed with the same labeled sequence; the abundance of the transcript is then quantified by densitometry relative to a loading control, and the transcript is markedly reduced in the affected individual. Neither experiment involves antibodies, polymerase chain reaction amplification or protein separation at any step.',
 labs:[['Experiment 1 starting material','Genomic DNA from leukocytes'],['Experiment 1 enzymes','EcoRI and HindIII'],['Experiment 1 gel','0.8% agarose, non-denaturing'],['Experiment 1 probe','Radiolabeled DNA, exons 45–52'],['Experiment 1 result','Band absent in affected male'],['Experiment 2 starting material','Total RNA from liver'],['Experiment 2 gel','Denaturing formaldehyde-agarose'],['Experiment 2 result','Transcript markedly reduced'],['Antibodies used','None'],['Protein analyzed','None']],
 ask:'Which techniques are being used?',
 c:[
  ['Southern blot for DNA and Northern blot for mRNA', 'Correct. Southern blot detects DNA sequences (deletions, restriction fragment length polymorphisms, repeat expansions such as fragile X). Northern blot detects and sizes RNA to measure gene expression. Western blot detects protein. Microarrays measure expression of many genes or detect copy number variants and SNPs.'],
  ['ELISA for DNA and Western for mRNA', 'Incorrect.'],
  ['Karyotyping and FISH', 'These visualize chromosomes.'],
  ['Northern blot for DNA and Southern blot for mRNA', 'Reversed.'],
  ['Western blot for both', 'Western blot detects protein.'],
  ['Southwestern blot for both', 'Southwestern detects DNA-binding proteins.']
 ], a:0,
 k:'Southern = DNA (deletions, RFLP, repeats); Northern = RNA (expression); Western = protein; Southwestern = DNA-binding proteins.'
},
{
 id:'bc92', s:'Biochem & genetics', d:'Genetics',
 q:'A researcher studies a resected right-sided colon adenocarcinoma from a 74-year-old woman with no family history of cancer. Immunohistochemistry shows complete loss of nuclear MLH1 and PMS2 protein in tumor cells with retained MSH2 and MSH6 and intact internal control staining in stromal lymphocytes. Microsatellite analysis of five mononucleotide markers shows instability at all five, confirming a high level of microsatellite instability. Full sequencing of the MLH1 coding region and flanking splice sites, together with multiplex ligation-dependent probe amplification for exon-level deletions and duplications, identifies no pathogenic sequence variant and no copy number change in either allele; germline testing is likewise negative, and the tumor carries a BRAF V600E mutation. Bisulfite conversion followed by sequencing of the MLH1 promoter region shows dense methylation of cytosines within a CpG island spanning the transcription start site, with more than 80% of CpG dinucleotides methylated on both alleles, whereas adjacent normal colonic mucosa from the same patient shows less than 5% methylation at the same positions. Chromatin immunoprecipitation shows enrichment of methyl-CpG-binding protein and of histone H3 lysine 9 trimethylation across the promoter with loss of H3 lysine 4 trimethylation. Culturing a cell line derived from the tumor with 5-azacytidine, a nucleoside analogue that traps and depletes DNA methyltransferase, progressively reduces promoter methylation and restores both MLH1 messenger RNA and protein within five cell divisions, without any change in the nucleotide sequence of the gene.',
 labs:[['MLH1 and PMS2 protein','Absent by immunohistochemistry'],['MSH2 and MSH6','Retained'],['Microsatellite instability','High (5 of 5 markers)'],['MLH1 sequencing','No pathogenic variant'],['MLH1 copy number','Normal'],['Germline testing','Negative'],['BRAF','V600E mutation'],['Promoter CpG methylation, tumor','Over 80%'],['Promoter CpG methylation, normal mucosa','Under 5%'],['Effect of 5-azacytidine','MLH1 expression restored']],
 ask:'Which statement about this process is most accurate?',
 c:[
  ['Histone acetylation silences genes', 'Acetylation activates transcription.'],
  ['Methylation changes the DNA sequence', 'It is epigenetic; the sequence is unchanged.'],
  ['This is a germline MLH1 mutation (Lynch syndrome)', 'No mutation is present; this is sporadic silencing.'],
  ['Methylation of CpG islands increases transcription', 'It decreases transcription.'],
  ['Epigenetic changes cannot be reversed', 'Drugs can reverse them.'],
  ['Promoter CpG methylation silences genes by recruiting proteins that compact chromatin, without changing the DNA sequence', 'Correct. DNA methylation (by DNMTs) at CpG islands silences transcription; histone deacetylation and methylation of some residues also condense chromatin (heterochromatin), while histone acetylation opens it. Epigenetic silencing of tumor suppressors (MLH1 in sporadic MSI-high colon cancer, CDKN2A) is common. Methylation underlies imprinting and X inactivation. Azacitidine and decitabine (DNMT inhibitors) treat myelodysplastic syndromes.']
 ], a:5,
 k:'Epigenetics: CpG promoter methylation silences genes (sporadic MLH1 MSI colon cancer); histone acetylation opens chromatin; DNMT inhibitors (azacitidine).'
},
{
 id:'bc93', s:'Biochem & genetics', d:'Genetics',
 q:'A 24-year-old woman with sickle cell anemia who has had eight vaso-occlusive crises requiring admission in the past 2 years, two episodes of acute chest syndrome and a baseline hemoglobin of 7.2 g/dL despite maximally tolerated hydroxyurea is enrolled in a gene-editing program. Her hematopoietic stem and progenitor cells are mobilized with plerixafor, collected by apheresis and CD34-selected. Ex vivo, the cells are electroporated with a ribonucleoprotein complex consisting of a bacterial nuclease and a synthetic 20-nucleotide guide RNA whose spacer sequence is complementary to a target within the erythroid-specific GATA1-binding enhancer at intron 2 of BCL11A, immediately adjacent to a required protospacer-adjacent motif. BCL11A encodes a transcriptional repressor that normally silences the gamma-globin genes after birth. No repair template or donor DNA is supplied. Sequencing of the edited product shows on-target editing in 80% of alleles, consisting almost entirely of small insertions and deletions of 1 to 12 base pairs clustered at the predicted cut site, many causing frameshift disruption of the enhancer motif; a genome-wide off-target assay identifies no detectable editing at predicted alternative sites. The patient then receives myeloablative busulfan conditioning and the edited cells are reinfused. Six months later her fetal hemoglobin is 42% of total hemoglobin, F cells constitute 88% of erythrocytes, her total hemoglobin is 11.8 g/dL and she has had no crisis.',
 labs:[['Guide RNA length','20 nucleotides'],['Target','BCL11A erythroid enhancer, intron 2'],['Repair template supplied','None'],['On-target editing','80% of alleles'],['Edit type','Small insertions and deletions'],['Off-target editing','None detected'],['Conditioning','Myeloablative busulfan'],['Fetal hemoglobin at 6 months','42%'],['F cells','88%'],['Total hemoglobin at 6 months','11.8 g/dL']],
 ask:'Which statement about this technique is most accurate?',
 c:[
  ['Raising fetal hemoglobin worsens sickling', 'HbF inhibits sickling.'],
  ['The technique works by adding a new chromosome', 'It edits existing DNA.'],
  ['A guide RNA directs Cas9 to cut a matching DNA sequence; repair by nonhomologous end joining introduces small insertions or deletions that disrupt the target', 'Correct. CRISPR-Cas9 uses a guide RNA complementary to the target next to a PAM sequence; Cas9 makes a double-strand break. Nonhomologous end joining introduces indels (knocking out function); homology-directed repair with a template can insert precise changes. Disrupting BCL11A raises HbF, which inhibits HbS polymerization. Concerns include off-target edits.'],
  ['Cas9 is guided by a protein antibody', 'It is guided by RNA.'],
  ['Nonhomologous end joining produces precise, template-guided repair', 'NHEJ is error-prone; HDR uses a template.'],
  ['CRISPR edits RNA without changing DNA', 'Cas9 cuts DNA.']
 ], a:2,
 k:'CRISPR-Cas9: guide RNA + PAM → DSB; NHEJ (indels, knockout) or HDR (precise); BCL11A disruption ↑ HbF in sickle cell.'
},
{
 id:'bs86', s:'Biostatistics & epidemiology', d:'Behavioral science',
 q:'A 67-year-old retired factory worker meets a hospital social worker to sort out coverage for himself and two relatives, bringing a folder of letters he does not understand. He himself stopped working at 65, has no employer retiree coverage, and was recently hospitalized for 4 days with pneumonia and then prescribed an inhaler and a 10-day course of antibiotics; he also needs outpatient physical therapy and a follow-up specialist visit, and he asks which of these are covered and under which part of his program. His 30-year-old daughter earns 18,000 dollars a year working part time, is 22 weeks pregnant, has no insurance through her employer and lives in a state that expanded coverage in 2014; she has not yet had any prenatal care and asks whether delivery would be covered. His 70-year-old neighbor, who had a large middle cerebral artery stroke 8 months ago and is now permanently dependent for all activities of daily living, has savings of 2,000 dollars and a monthly income of 900 dollars and has lived in a skilled nursing facility for 6 months; her family has been told that her coverage for the facility changed after the first 100 days and wants to know what pays for custodial care from now on. The social worker explains the eligibility basis, the funding source and the benefit structure of each program.',
 labs:[['Patient age','67 years'],['Patient employment','Retired, no retiree coverage'],['Daughter annual income','$18,000'],['Daughter pregnancy','22 weeks'],['State Medicaid expansion','Yes'],['Neighbor age','70 years'],['Neighbor savings','$2,000'],['Neighbor monthly income','$900'],['Nursing facility stay','6 months'],['Skilled days used','Over 100']],
 ask:'Which statement about US public insurance is most accurate?',
 c:[
  ['Medicare is federal insurance for people ≥65 or with disability or ESRD; Medicaid is federal-state insurance based on low income, and covers long-term nursing home care', 'Correct. Medicare: Part A hospital, Part B outpatient/physician, Part C Medicare Advantage (private plans), Part D prescription drugs. It covers only short-term skilled nursing after hospitalization. Medicaid (joint federal and state) covers low-income people, including pregnant women and children, and is the main payer for long-term nursing home care. People eligible for both are "dual eligible."'],
  ['Medicare is the main payer for long-term custodial nursing home care', 'Medicaid is.'],
  ['Medicare Part D covers hospital stays', 'Part D covers drugs; Part A covers hospital.'],
  ['Medicaid is run only by the federal government', 'It is a joint federal-state program.'],
  ['Pregnant women cannot qualify for Medicaid', 'Pregnancy is a major eligibility group.'],
  ['Medicaid is only for people ≥65', 'It is income-based.']
 ], a:0,
 k:'Medicare: ≥65, disability, ESRD (A hospital, B outpatient, C Advantage, D drugs); Medicaid: low income, federal-state, long-term nursing home care.'
},
{
 id:'bs87', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A regional health system is deciding which of two direct-acting antiviral regimens for chronic hepatitis C to place on its formulary for treatment-naive patients with genotype 1 infection and compensated liver disease. Treatment A achieves a sustained virologic response in 97% of patients over 8 weeks; treatment B achieves 92% over 12 weeks. A health economist builds a Markov model over a lifetime horizon from the payer perspective, with health states for chronic infection, compensated and decompensated cirrhosis, hepatocellular carcinoma, transplantation and death, discounting both costs and health outcomes at 3% a year. Utility weights are drawn from published time trade-off studies, and costs include drug acquisition, monitoring, management of adverse effects and downstream costs of liver disease averted. Compared with treatment B, treatment A costs 50,000 dollars more per patient over the lifetime horizon and yields 2.5 additional quality-adjusted life years on average, driven mainly by fewer cases of decompensation and hepatocellular carcinoma. A probabilistic sensitivity analysis with 10,000 Monte Carlo simulations shows that the incremental results remain in the same quadrant of the cost-effectiveness plane in 94% of iterations, and one-way sensitivity analyses show the result is most sensitive to the price of treatment A and to the annual probability of progression to cirrhosis. The system has adopted an explicit willingness-to-pay threshold of 100,000 dollars per quality-adjusted life year gained.',
 labs:[['Incremental cost (A vs B)','$50,000'],['Incremental QALYs','2.5'],['Time horizon','Lifetime'],['Perspective','Payer'],['Discount rate','3% per year'],['Willingness-to-pay threshold','$100,000 per QALY'],['Sustained virologic response, A','97%'],['Sustained virologic response, B','92%'],['Probabilistic sensitivity analysis','94% same quadrant'],['Most influential parameter','Price of treatment A']],
 ask:'What is the incremental cost-effectiveness ratio, and how should it be interpreted?',
 c:[
  ['The ICER cannot be calculated without mortality data', 'QALYs already incorporate survival.'],
  ['$50,000 per QALY; cost-saving', 'Treatment A costs more, so it is not cost-saving.'],
  ['$20,000 per QALY; not cost-effective', 'It is below the threshold.'],
  ['$20,000 per QALY gained, which is below the threshold, so treatment A is considered cost-effective', 'Correct. ICER = Δcost / Δeffect = $50,000 / 2.5 QALY = $20,000 per QALY. Interventions below the willingness-to-pay threshold are considered cost-effective. Cost-effectiveness analysis compares cost per health outcome; cost-benefit analysis converts outcomes to money; cost-utility analysis uses QALYs (a type of cost-effectiveness analysis).'],
  ['2.5 QALYs per dollar', 'Not a meaningful ratio.'],
  ['$125,000 per QALY; not cost-effective', 'This misdivides.']
 ], a:3,
 k:'ICER = Δcost/ΔQALY; below willingness-to-pay threshold → cost-effective; cost-benefit uses money for outcomes.'
},
{
 id:'bs88', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'An epidemiologist preparing a public health report reviews the accumulated evidence that heavy cigarette smoking causes lung cancer, organizing it against a standard set of viewpoints for assessing causal inference from observational data. Prospective cohort studies of physicians and of large population samples show a relative risk of approximately 20 for current heavy smokers compared with never smokers. The association has been reproduced in more than 50 cohort and case-control studies in at least 20 countries, in both sexes and across ethnic groups, using different designs and different exposure measures. Within every cohort, risk rises monotonically with the number of pack-years and with the depth of inhalation, and falls progressively in the years after cessation, approaching but not reaching the never-smoker level after 15 years. In every prospective study the smoking history was recorded years to decades before any cancer was diagnosed. The association is far stronger for lung cancer than for most other causes of death, although smoking is also associated with several other diseases. Animal experiments show that tobacco smoke condensate produces squamous carcinoma in the respiratory epithelium of exposed animals, and laboratory work identifies polycyclic aromatic hydrocarbons that form DNA adducts at known mutational hotspots in TP53. Randomized smoking-cessation trials in high-risk populations show reductions in incidence. A trainee asks which of these viewpoints is logically indispensable, in the sense that causation is impossible without it.',
 labs:[['Relative risk, heavy smokers','About 20'],['Number of independent studies','Over 50'],['Countries represented','At least 20'],['Dose-response with pack-years','Present'],['Risk after cessation','Falls progressively'],['Exposure recorded before outcome','In all cohort studies'],['Animal carcinogenesis','Demonstrated'],['Mechanism','DNA adducts at TP53 hotspots'],['Cessation trials','Reduced incidence'],['Specificity','Partial; smoking causes other diseases']],
 ask:'Which criterion is considered essential for causation?',
 c:[
  ['Specificity: the exposure causes only one disease', 'Smoking causes many diseases; specificity is not required.'],
  ['Temporality: the exposure must precede the outcome', 'Correct. Bradford Hill criteria for causation: strength of association, consistency, specificity, temporality (the only required criterion), biological gradient (dose-response), plausibility, coherence, experimental evidence (e.g., reversibility when exposure stops) and analogy. Smoking and lung cancer satisfy nearly all.'],
  ['A relative risk above 100', 'No fixed number is required.'],
  ['Randomized trials in humans', 'Not required and often impossible.'],
  ['Analogy with similar exposures', 'Helpful but not required.'],
  ['Statistical significance alone', 'Significance does not establish causation.']
 ], a:1,
 k:'Bradford Hill: strength, consistency, specificity, temporality (required), dose-response, plausibility, coherence, experiment, analogy.'
},
{
 id:'bs89', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A 24-month randomized double-blind trial compares a new second-generation antipsychotic with placebo as adjunctive therapy in 400 adults with schizophrenia who are in symptomatic remission on a stable regimen, 200 allocated to each arm by permuted-block randomization stratified by site and baseline body mass index. The protocol prespecifies incident type 2 diabetes mellitus, defined by two fasting glucose values of at least 126 mg/dL or a hemoglobin A1c of at least 6.5% on two occasions, as a key safety endpoint, assessed by blinded adjudicators at 6-monthly visits with complete follow-up in 98% of participants and no differential dropout. Baseline characteristics are well balanced, including age, sex, body mass index, waist circumference, family history of diabetes, baseline hemoglobin A1c and concomitant antipsychotic. Over the 2 years, incident type 2 diabetes is adjudicated in 30 of the 200 patients in the drug group and in 10 of the 200 in the placebo group. Mean weight gain is 7.2 kg in the drug group and 0.8 kg with placebo. Symptom control, the primary efficacy endpoint, is modestly better with the drug. The data and safety monitoring board asks the investigators to express the excess risk of diabetes in absolute terms and to state how many patients would need to be treated with the drug for 2 years for one additional case of diabetes to occur.',
 ex:[{t:'table',title:'New-onset diabetes at 2 years',head:['Group','Patients','Diabetes'],rows:[['Drug','200','30'],['Placebo','200','10']]}],
 labs:[['Drug group size','200'],['Placebo group size','200'],['Diabetes cases, drug','30'],['Diabetes cases, placebo','10'],['Risk, drug group','15%'],['Risk, placebo group','5%'],['Mean weight gain, drug','7.2 kg'],['Mean weight gain, placebo','0.8 kg'],['Follow-up completeness','98%'],['Baseline balance','Achieved']],
 ask:'What are the absolute risk increase and number needed to harm?',
 c:[
  ['ARI 5%; NNH 20', 'Uses the placebo risk alone.'],
  ['ARI 10%; NNH 100', 'NNH is 1/0.10 = 10.'],
  ['ARI 10%; NNH 10', 'Correct. Risk with drug = 30/200 = 15%; placebo = 10/200 = 5%. Absolute risk increase = 15% − 5% = 10% (0.10). Number needed to harm = 1/ARI = 10: for every 10 patients treated for 2 years, one additional case of diabetes occurs. Relative risk = 3.'],
  ['ARI 15%; NNH 7', 'Uses the drug risk alone.'],
  ['ARI 3; NNH 3', 'Three is the relative risk.'],
  ['ARI 200%; NNH 0.5', 'That is the relative risk increase expressed as a percentage.']
 ], a:2,
 k:'ARI = risk exposed − risk unexposed; NNH = 1/ARI.'
},
{
 id:'bs90', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Investigators compare three study designs planned to examine whether a new inhaled corticosteroid reduces asthma exacerbations in children. Design 1 enrolls 4,000 children with asthma, randomly assigns half to the new inhaler and half to the standard inhaler, and follows both groups for 2 years. Design 2 identifies 500 children hospitalized for an exacerbation and 500 matched children who were not, then reviews pharmacy records for prior inhaler use. Design 3 enrolls 3,000 children with asthma already using inhalers chosen by their own physicians and follows them for 2 years, recording exacerbations. All three designs plan to collect the same outcome data.',
 ask:'Which statement best compares what these designs can establish?',
 c:[
  ['Design 3 can calculate an odds ratio but not a relative risk', 'Cohort studies can calculate incidence and relative risk.'],
  ['Design 1 cannot measure incidence because participants are assigned treatment', 'Randomized trials follow participants forward and measure incidence.'],
  ['Design 2 can measure prevalence of asthma in the population', 'Case-control studies cannot estimate prevalence or incidence.'],
  ['All three can establish causation equally well if the sample sizes are large', 'Sample size reduces random error, not bias or confounding.'],
  ['Design 3 is a cross-sectional study because exposure is not assigned', 'Cross-sectional studies measure exposure and outcome at one time; design 3 follows children forward.'],
  ['Design 1 is a randomized controlled trial that balances known and unknown confounders and can establish causation; design 2 is a case-control study that can only yield an odds ratio and is prone to recall and selection bias; design 3 is an observational cohort that yields relative risk but is vulnerable to confounding by indication', 'Correct. Randomization is the only design feature that balances unmeasured confounders, so randomized trials provide the strongest causal evidence. Case-control studies start from outcome and look back at exposure, which makes them efficient for rare outcomes but limits them to odds ratios and exposes them to recall and selection bias. Cohort studies measure incidence and relative risk and can address temporality, but treatment chosen by physicians reflects disease severity (confounding by indication), which statistical adjustment only partly addresses.'],
  ['Design 2 is the strongest design because matching removes all confounding', 'Matching controls only the matched variables and prevents studying them.']
 ], a:5,
 k:'Designs: RCT (randomization balances unknown confounders → causation); case-control (outcome → exposure; OR; recall/selection bias); cohort (RR, incidence; confounding by indication).'
},
{
 id:'bs91', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A hospital laboratory reports the results of a new quantitative assay for a biomarker of acute kidney injury in 1,000 patients, 100 of whom were later confirmed to have the condition by the reference standard. The assay results are shown by whether the condition was present.',
 ex:[{t:'table',title:'Assay results at a cutoff of 100 ng/mL',head:['','Kidney injury present','Kidney injury absent','Total'],rows:[['Assay positive','90','180','270'],['Assay negative','10','720','730'],['Total','100','900','1,000']]}],
 ask:'What are the test\'s likelihood ratios, and what do they mean for a patient with a pretest probability of 10%?',
 c:[
  ['LR+ is 4.5 and LR− is 0.125; a positive result raises the post-test probability to about 33%, and a negative result lowers it to about 1%', 'Correct. Sensitivity is 90/100 = 0.90 and specificity is 720/900 = 0.80. LR+ = sensitivity/(1 − specificity) = 0.90/0.20 = 4.5; LR− = (1 − sensitivity)/specificity = 0.10/0.80 = 0.125. Converting a 10% pretest probability to odds gives 1:9 (0.111). Multiplying by 4.5 gives post-test odds of 0.5, that is 1/3 or about 33%. Multiplying by 0.125 gives 0.014, about 1.4%. Likelihood ratios, unlike predictive values, do not change with prevalence, which is why they are useful at the bedside.'],
  ['LR+ is 1.1, so the test is useless', 'A likelihood ratio near 1 would mean no discrimination; here it is 4.5.'],
  ['LR+ is 4.5, which means a positive result makes the condition 4.5 times more likely than any other diagnosis', 'A likelihood ratio multiplies the odds of the condition, not its rank among diagnoses.'],
  ['LR+ is 4.5 and LR− is 0.125; the post-test probability after a positive result is 90%, because that is the sensitivity', 'Sensitivity is not a post-test probability; prevalence must be taken into account.'],
  ['LR− is 0.8, equal to the specificity', 'LR− is (1 − sensitivity)/specificity.'],
  ['The likelihood ratios cannot be calculated without knowing the prevalence', 'Likelihood ratios come from sensitivity and specificity alone.'],
  ['LR+ is 0.9 and LR− is 0.1; a positive result barely changes the probability', 'Those are the sensitivity and false-negative rate, not likelihood ratios.']
 ], a:0,
 k:'LR+ = sens/(1−spec); LR− = (1−sens)/spec; post-test odds = pretest odds × LR (convert odds ↔ probability). LRs are independent of prevalence; predictive values are not.'
},
{
 id:'bs92', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A multicenter randomized double-blind trial compares a new oral agent with placebo, added to guideline-directed therapy, in 6,400 patients with heart failure with reduced ejection fraction, with all-cause mortality as the primary endpoint and a planned follow-up of 36 months. The protocol, registered before the first patient was enrolled, specifies two interim efficacy analyses conducted by an independent statistician and reviewed by an independent data and safety monitoring board whose members have no financial or academic stake in the result and who are the only people with access to unblinded data. The protocol prespecifies an O\'Brien-Fleming stopping boundary with a nominal alpha of 0.001 at the first interim look and 0.004 at the second, preserving an overall two-sided type I error rate of 0.05. At the first interim analysis, conducted when half the planned events had accrued, the drug shows a 35% relative reduction in mortality with a hazard ratio of 0.65 and a nominal p value below 0.001, crossing the prespecified boundary; the effect is consistent across prespecified subgroups and across sites, adverse event rates are no higher in the treatment arm, and no safety signal has emerged. The board must decide whether to recommend continuation or termination, and the investigators are also asked to explain to the steering committee why the boundaries at interim looks are set so much more stringently than the final analysis boundary.',
 labs:[['Participants randomized','6,400'],['Primary endpoint','All-cause mortality'],['Interim looks planned','Two'],['Alpha at first interim','0.001'],['Overall two-sided alpha','0.05'],['Events accrued at interim','50% of planned'],['Hazard ratio','0.65'],['Nominal p value','<0.001'],['Subgroup consistency','Present'],['Safety signal','None']],
 ask:'What is the most appropriate action, and why are strict interim boundaries used?',
 c:[
  ['Continue to the end regardless of results', 'Continuing withholds a clearly better treatment.'],
  ['Investigators should look at results weekly to decide', 'Unplanned looks inflate error.'],
  ['Early stopping for benefit tends to underestimate the effect', 'It tends to overestimate.'],
  ['Stop only if the drug causes harm', 'Trials may also stop for benefit or futility.'],
  ['Stop the trial early for benefit; strict boundaries limit false-positive results from repeated looks at the data', 'Correct. Multiple interim analyses inflate type I error. Prespecified stopping rules (O\'Brien-Fleming, Haybittle-Peto) require very small p-values early, preserving the overall α. Trials can stop for benefit, harm or futility, decided by an independent DSMB. Trials stopped early for benefit may overestimate effect size.'],
  ['Strict boundaries increase type I error', 'They control it.']
 ], a:4,
 k:'Interim analyses: prespecified strict boundaries (O\'Brien-Fleming) control type I error; DSMB stops for benefit, harm or futility; early stops may overestimate effect.'
},
{
 id:'cv144', s:'Cardiovascular', d:'Physiology',
 q:'A 70-year-old woman comes to the clinic because of 2 weeks of worsening dyspnea on exertion, orthopnea requiring three pillows, paroxysmal nocturnal dyspnea and progressive leg swelling. She has ischemic cardiomyopathy following a myocardial infarction 4 years ago and has been maintained on lisinopril 20 mg daily, carvedilol 25 mg twice daily, spironolactone and furosemide. She has gained 3 kg in 2 weeks and reports no chest pain, palpitations, fever or recent dietary indiscretion beyond eating canned soup during a cold snap. Temperature is 36.7 C, pulse is 88/min, respirations are 22/min, and blood pressure is 112/68 mm Hg. Jugular venous pressure is 12 cm of water with a positive hepatojugular reflux. The apical impulse is displaced to the anterior axillary line, there is an S3 gallop and a grade 2/6 holosystolic murmur at the apex radiating to the axilla, and there are bibasilar crackles. There is 2+ pitting edema to the knees and mild tender hepatomegaly. Echocardiography shows a dilated left ventricle with an ejection fraction of 25%, global hypokinesis with akinesis of the inferior wall, moderate functional mitral regurgitation and an estimated pulmonary artery systolic pressure of 46 mm Hg. After diuresis relieves her congestion, her cardiologist stops the lisinopril, waits 36 hours to avoid overlapping inhibition of bradykinin metabolism, and begins a fixed-dose combination tablet containing sacubitril and valsartan, explaining that one component blocks the enzyme that degrades endogenous natriuretic peptides while the other blocks the angiotensin II type 1 receptor.',
 labs:[['B-type natriuretic peptide','1,450 pg/mL (<100)'],['Left ventricular ejection fraction','25% (>=55)'],['Estimated pulmonary artery systolic pressure','46 mm Hg (<35)'],['Sodium','133 mEq/L (135-145)'],['Potassium','4.3 mEq/L (3.5-5.0)'],['Creatinine','1.3 mg/dL (0.6-1.2)'],['Urea nitrogen','32 mg/dL (7-18)'],['Hemoglobin','12.2 g/dL (12-16)'],['Weight change','+3 kg over 2 weeks'],['Troponin I','0.03 ng/mL (<0.04)']],
 ask:'Which statement about natriuretic peptides and this drug is most accurate?',
 c:[
  ['BNP is released from the atria in response to low volume', 'It is released from ventricles in response to stretch.'],
  ['Sacubitril blocks the angiotensin receptor', 'Valsartan does; sacubitril inhibits neprilysin.'],
  ['Natriuretic peptides act through cAMP', 'They act through cGMP.'],
  ['Sacubitril should be combined with an ACE inhibitor', 'This combination risks angioedema.'],
  ['BNP causes sodium retention', 'It promotes natriuresis.'],
  ['BNP is released from stretched ventricular myocytes and causes natriuresis and vasodilation via cGMP; sacubitril blocks neprilysin, which degrades natriuretic peptides', 'Correct. ANP (atria) and BNP (ventricles) act on guanylyl cyclase receptors to raise cGMP, causing vasodilation, increased GFR (afferent dilation, efferent constriction), natriuresis and renin/aldosterone inhibition. BNP helps diagnose heart failure (high negative predictive value). Neprilysin inhibition raises natriuretic peptides (and bradykinin), so it is combined with an ARB, not an ACE inhibitor (angioedema risk; 36-hour washout). On sacubitril, NT-proBNP is the better marker because BNP is a neprilysin substrate.']
 ], a:5,
 k:'ANP/BNP: stretch → cGMP → natriuresis, vasodilation, ↓ RAAS; sacubitril (neprilysin inhibitor) + valsartan; no ACEi (angioedema, 36-h washout).'
},
{
 id:'cv145', s:'Cardiovascular', d:'Immunology',
 q:'A 55-year-old man comes to the transplant clinic because of 3 months of progressive fatigue and decreased exercise tolerance. He received an orthotopic heart transplant 6 years ago for idiopathic dilated cardiomyopathy and has been maintained on tacrolimus, mycophenolate and low-dose prednisone with good adherence and therapeutic drug levels. He has had two episodes of mild acute cellular rejection in the first year, both treated successfully, and has had no rejection since. He notably reports no chest pain or pressure with exertion, even when he now becomes short of breath climbing one flight of stairs. He has no fever, cough, orthopnea or edema, and he has not gained weight. Cytomegalovirus surveillance has been negative. Temperature is 36.9 C, pulse is 94/min, respirations are 16/min, and blood pressure is 118/74 mm Hg. Cardiac examination shows a regular rhythm with no murmur, rub or gallop; lungs are clear and there is no jugular venous distension or peripheral edema. ECG shows sinus rhythm at 94/min with no Q waves or ST changes. Echocardiogram shows a mildly reduced left ventricular ejection fraction of 45%, down from 60% a year ago, with global hypokinesis and impaired diastolic relaxation. Coronary angiography shows no discrete focal stenoses but diffuse, concentric, longitudinal narrowing of all three epicardial vessels extending into the small distal branches, with marked pruning of the distal vasculature; intravascular ultrasound shows circumferential intimal thickening of 0.9 mm without calcified or lipid-rich eccentric plaque. Endomyocardial biopsy shows no lymphocytic infiltrate and no myocyte necrosis, and C4d staining of capillaries is negative.',
 labs:[['Left ventricular ejection fraction','45% (was 60% one year ago)'],['Intravascular ultrasound intimal thickness','0.9 mm (<0.5)'],['Endomyocardial biopsy','Grade 0R, no cellular rejection'],['C4d immunostain','Negative'],['Donor-specific antibodies','Not detected'],['Tacrolimus trough','7.2 ng/mL (5-10)'],['LDL cholesterol','88 mg/dL (<100)'],['Hemoglobin A1c','6.0% (<5.7)'],['Creatinine','1.4 mg/dL (0.6-1.2)'],['CMV PCR','Undetectable']],
 ask:'Which statement best describes this process?',
 c:[
  ['Calcineurin inhibitor nephrotoxicity', 'Not a coronary process.'],
  ['Graft-versus-host disease', 'GVHD follows marrow transplant.'],
  ['Acute cellular rejection with lymphocytic infiltrates', 'The biopsy shows no acute rejection.'],
  ['Typical focal atherosclerosis', 'The pattern is diffuse and concentric.'],
  ['Chronic rejection with intimal smooth muscle proliferation (graft vasculopathy), driven by repeated immune injury to the endothelium', 'Correct. Cardiac allograft vasculopathy is the main long-term limit to survival after heart transplant. Unlike native atherosclerosis (focal, proximal), it is diffuse and concentric. Because the heart is denervated, ischemia is often silent and presents with heart failure, arrhythmias or sudden death. Mechanisms: chronic alloimmune injury (T cells and antibodies to donor HLA), CMV and risk factors. Chronic rejection in other organs: bronchiolitis obliterans (lung), vanishing bile ducts (liver), interstitial fibrosis (kidney).'],
  ['Hyperacute rejection from preformed antibodies', 'That happens within minutes.']
 ], a:4,
 k:'Chronic heart transplant rejection: diffuse concentric graft vasculopathy (intimal proliferation), silent ischemia (denervated heart).'
},
{
 id:'cv146', s:'Cardiovascular', d:'Genetics',
 q:'A 4-year-old girl is referred to the pediatric cardiology clinic because of a murmur noted at a preschool physical. Her parents describe her as strikingly outgoing: she approaches unfamiliar adults in waiting rooms, asks them personal questions, hugs strangers, and talks at length with an unusually rich vocabulary and a sing-song cadence, yet she cannot count past five, cannot complete a simple puzzle appropriate for her age, and becomes distressed by vacuum cleaners and other loud sounds. She walked at 20 months and spoke her first words at 22 months. As an infant she was hospitalized twice at 3 and 5 months for vomiting, constipation and irritability and was found to have an elevated serum calcium that normalized with dietary management. She has had recurrent otitis media and chronic constipation. Temperature is 36.8 C, pulse is 100/min, respirations are 22/min, and blood pressure is 112/68 mm Hg in the right arm and 94/60 mm Hg in the left. Her height and weight are at the 15th percentile. Facial features include a broad forehead, periorbital fullness, full cheeks, a short upturned nose with a bulbous tip, a long philtrum, a wide mouth with full lips and small widely spaced teeth; the irides show a lacy stellate pattern. There is a grade 3/6 harsh crescendo-decrescendo systolic ejection murmur loudest at the right upper sternal border radiating to the right neck, with a normally split second heart sound and no ejection click. Echocardiography shows an hourglass narrowing of the ascending aorta immediately above the sinotubular junction with a peak gradient of 38 mm Hg and a structurally normal trileaflet aortic valve, plus mild branch pulmonary artery stenosis.',
 labs:[['Peak gradient above aortic valve','38 mm Hg (<10)'],['Aortic valve morphology','Trileaflet, normal'],['Interarm systolic difference','18 mm Hg'],['Calcium (current)','9.8 mg/dL (8.8-10.8 child)'],['Calcium (infancy)','12.4 mg/dL'],['Renal ultrasound','Normal'],['TSH','2.6 microU/mL (0.4-4.0)'],['Hearing test','Mild hyperacusis, normal thresholds'],['Developmental assessment','Mild intellectual disability'],['Karyotype','46,XX (normal on standard banding)']],
 ask:'Which genetic change is most likely?',
 c:[
  ['45,X karyotype', 'Turner causes bicuspid valve and coarctation.'],
  ['Microdeletion of chromosome 7q11.23 including the elastin gene', 'Correct. Williams syndrome is a 7q11.23 deletion including ELN. Features: elfin facies, overly friendly social personality ("cocktail party"), intellectual disability with relative verbal strength, hypercalcemia (sensitivity to vitamin D), and supravalvular aortic stenosis and peripheral pulmonary stenosis from elastin haploinsufficiency.'],
  ['FBN1 mutation', 'Marfan causes aortic root dilation.'],
  ['Trisomy 21', 'Down syndrome causes AV septal defects.'],
  ['PTPN11 mutation', 'Noonan causes pulmonic stenosis.'],
  ['22q11.2 deletion', 'DiGeorge causes conotruncal defects and hypocalcemia.']
 ], a:1,
 k:'Williams: 7q11.23 deletion (ELN); elfin face, very friendly, ID, hypercalcemia, supravalvular aortic stenosis.'
},
{
 id:'cv147', s:'Cardiovascular', d:'Pharmacology',
 q:'A 45-year-old woman is brought to the emergency department by her husband 90 minutes after he found her slumped in a chair beside an empty bottle that had held sixty 100-mg metoprolol tartrate tablets filled 3 days earlier. She has a history of hypertension and major depressive disorder and left a note. She took no other medications, and her husband found no other empty containers, no alcohol and no insulin. Temperature is 36.4 C, pulse is 38/min, respirations are 14/min, and blood pressure is 70/40 mm Hg. She is confused, oriented only to person, and intermittently drowsy but protecting her airway. Her skin is cool with a capillary refill time of 4 seconds, and her jugular veins are flat. Cardiac examination shows a slow regular rhythm with no murmur or gallop; the lungs are clear and there is no peripheral edema. Bedside glucose is 58 mg/dL. ECG shows sinus bradycardia at 38/min with a PR interval of 230 ms, a narrow QRS of 94 ms and a normal QT interval, with no ST elevation and no terminal R wave in lead aVR. Bedside echocardiography shows globally depressed contractility with a visually estimated ejection fraction of 25% and no pericardial effusion. She receives 2 L of crystalloid and two 1-mg doses of intravenous atropine, after which her heart rate rises only transiently to 46/min and her blood pressure remains 74/44 mm Hg. A dextrose bolus corrects the hypoglycemia but she remains hypotensive and bradycardic, and the toxicology service is consulted about an agent that can raise myocardial cyclic AMP without acting at the blocked receptor.',
 labs:[['Glucose','58 mg/dL (70-100)'],['Heart rate','38/min'],['PR interval','230 ms (120-200)'],['QRS duration','94 ms (<120)'],['QTc','430 ms (<460)'],['Potassium','3.9 mEq/L (3.5-5.0)'],['Bicarbonate','18 mEq/L (22-28)'],['Lactate','4.2 mmol/L (0.5-2.2)'],['Acetaminophen level','Undetectable'],['Salicylate level','Undetectable']],
 ask:'Which treatment is most useful next, and how does it work?',
 c:[
  ['Glucagon, which activates its own Gs-coupled receptor to raise cAMP in cardiac cells, bypassing the blocked β receptor', 'Correct. β-blocker toxicity causes bradycardia, hypotension, AV block, hypoglycemia (especially in children) and seizures (propranolol, which is lipophilic). Glucagon increases cAMP independently of β receptors. Other measures: high-dose insulin with glucose (improves myocardial energy use), calcium, vasopressors, lipid emulsion and pacing.'],
  ['Naloxone', 'This reverses opioids.'],
  ['Physostigmine', 'This reverses anticholinergic toxicity and would worsen bradycardia.'],
  ['Digoxin immune Fab', 'This reverses digoxin.'],
  ['Esmolol', 'This is another β-blocker.'],
  ['Flumazenil', 'This reverses benzodiazepines.']
 ], a:0,
 k:'β-blocker overdose: bradycardia, hypotension, hypoglycemia; glucagon (cAMP via own receptor), high-dose insulin-euglycemia, calcium, pressors.'
},
{
 id:'cv148', s:'Cardiovascular', d:'Pharmacology',
 q:'A 58-year-old man comes to the emergency department because of a pounding headache, drenching sweats, tremor and palpitations that began 36 hours ago. He has resistant hypertension that required four agents to control: clonidine 0.3 mg three times daily, chlorthalidone, amlodipine and losartan. He left for a 10-day business trip 3 days ago and realized at the airport that he had packed only his other three pill bottles; he has taken no clonidine since the morning he departed. He has taken no decongestants, stimulants, cocaine or monoamine oxidase inhibitors, and he has not eaten aged cheeses or cured meats. He has no history of pheochromocytoma, thyroid disease or panic attacks, and he has never had a hypertensive emergency before. Temperature is 37.1 C, pulse is 118/min and regular, respirations are 22/min, and blood pressure is 220/124 mm Hg in both arms. He is anxious, flushed and diaphoretic with a fine resting tremor of the outstretched hands. Pupils are 4 mm and reactive. Cardiac examination shows a forceful apical impulse and an S4 gallop without murmur; lungs are clear and there is no peripheral edema. Funduscopic examination shows arteriovenous nicking without hemorrhages, exudates or papilledema. Neurologic examination is normal, and he is fully oriented. ECG shows sinus tachycardia with left ventricular hypertrophy by voltage criteria and no ischemic ST changes. Chest radiograph shows no pulmonary edema, and head CT without contrast is normal. His clonidine is restarted and his blood pressure and symptoms improve over several hours.',
 labs:[['Sodium','139 mEq/L (135-145)'],['Potassium','3.8 mEq/L (3.5-5.0)'],['Bicarbonate','24 mEq/L (22-28)'],['Creatinine','1.3 mg/dL (0.6-1.2), baseline 1.2'],['Glucose','142 mg/dL (70-100)'],['Troponin I','0.02 ng/mL (<0.04)'],['TSH','1.8 microU/mL (0.4-4.0)'],['Plasma metanephrines','Normal'],['Urine toxicology','Negative'],['Urinalysis','No protein, no blood']],
 ask:'Which mechanism explains this reaction?',
 c:[
  ['Increased renin release from ACE inhibitor withdrawal', 'Not the mechanism.'],
  ['Serotonin syndrome', 'No serotonergic drugs.'],
  ['Hypoglycemia', 'Not related.'],
  ['Abrupt loss of central α2 agonism removes inhibition of sympathetic outflow, causing a surge of norepinephrine', 'Correct. Clonidine (and guanfacine, methyldopa) stimulates presynaptic α2 receptors in the brainstem, reducing sympathetic outflow. Abrupt withdrawal causes rebound hypertension with catecholamine excess. It should be tapered. Clonidine is also used for ADHD, Tourette syndrome, and opioid withdrawal symptoms. Side effects: sedation, dry mouth, bradycardia.'],
  ['Unopposed α stimulation from β-blocker withdrawal', 'He stopped clonidine.'],
  ['Pheochromocytoma', 'Timing fits withdrawal.']
 ], a:3,
 k:'Clonidine: central α2 agonist ↓ sympathetic outflow; abrupt withdrawal → rebound hypertension; taper; uses: ADHD, Tourette, opioid withdrawal.'
},
{
 id:'cv149', s:'Cardiovascular', d:'Biochemistry',
 q:'A 42-year-old man is evaluated in the preventive cardiology clinic 3 months after a non-ST-elevation myocardial infarction that required stenting of the left circumflex artery. He is puzzled by the event because his risk factors appeared favorable: he has never smoked, has no diabetes, exercises four times a week, has a body mass index of 24 kg/m2, and his blood pressure has consistently measured around 118/74 mm Hg. His low-density lipoprotein cholesterol before the event was 98 mg/dL, his triglycerides were 104 mg/dL and his high-density lipoprotein cholesterol was 48 mg/dL. He takes no medications other than those started after the infarction. His father had a myocardial infarction at 48 and died of a second event at 54; a paternal uncle had bypass surgery at 46; and his 38-year-old brother was recently found to have coronary calcification on a screening scan. None of these relatives had markedly elevated LDL cholesterol, tendon xanthomas or corneal arcus. Screening for secondary causes is unrevealing: thyroid studies, creatinine, urine protein, liver enzymes and hemoglobin A1c are normal, and homocysteine is normal. Additional lipoprotein testing shows a markedly elevated concentration of a particle that contains one molecule of apolipoprotein B-100 covalently attached by a single disulfide bond to a large, highly glycosylated protein composed of repeated kringle domains with close structural homology to plasminogen, though it lacks fibrinolytic activity. The clinic notes that this concentration has been stable across three measurements over 2 years and did not change when his atorvastatin dose was escalated, nor after 6 months of intensive diet and exercise.',
 labs:[['Lipoprotein(a)','318 nmol/L (<75)'],['LDL cholesterol','98 mg/dL (<100)'],['HDL cholesterol','48 mg/dL (>40)'],['Triglycerides','104 mg/dL (<150)'],['Apolipoprotein B','92 mg/dL (<90)'],['Homocysteine','9 micromol/L (5-15)'],['Hemoglobin A1c','5.3% (<5.7)'],['TSH','1.5 microU/mL (0.4-4.0)'],['Urine protein','Negative'],['Lp(a) after statin escalation','Unchanged']],
 ask:'Which statement about this particle is most accurate?',
 c:[
  ['It is the main carrier of dietary triglycerides', 'That is chylomicrons.'],
  ['It is protective like HDL', 'It increases risk.'],
  ['It is produced in the intestine', 'It is made by the liver.'],
  ['Statins reduce it markedly', 'Statins do not lower it much.'],
  ['It is strongly lowered by diet and exercise', 'Lp(a) changes little with lifestyle.'],
  ['Lipoprotein(a) levels are mostly genetically determined and promote both atherosclerosis and thrombosis', 'Correct. Lp(a) is an LDL-like particle bound to apolipoprotein(a), which resembles plasminogen and may impair fibrinolysis; it also carries oxidized phospholipids. Levels are largely set by the LPA gene, change little with diet or statins, and independently raise risk of premature ASCVD and calcific aortic stenosis. Niacin and PCSK9 inhibitors lower it modestly; targeted therapies are being studied. Measuring it once is recommended in people with premature ASCVD or family history.']
 ], a:5,
 k:'Lp(a): LDL + apo(a) (plasminogen-like), genetic, atherogenic and thrombogenic, aortic stenosis; not lowered by lifestyle or statins.'
},
{
 id:'cv150', s:'Cardiovascular', d:'Pharmacology',
 q:'A 66-year-old woman comes to the clinic because of swelling of both ankles. She was started on amlodipine 5 mg daily 2 months ago for stage 2 hypertension, and the dose was increased to 10 mg daily 5 weeks ago, after which her home readings improved from the 160s to the 120s systolic. About 3 weeks ago she noticed that her shoes felt tight by the end of the day and that she now has indentations from her socks; the swelling is worse in the evening and nearly resolves overnight. She has no dyspnea, orthopnea, paroxysmal nocturnal dyspnea, chest pain, abdominal distension or weight gain beyond 1 kg. Her primary physician added furosemide 20 mg daily 2 weeks ago, which increased her urination but did not change the ankle swelling. She takes no NSAIDs, thiazolidinediones, gabapentin or hormonal therapy. Temperature is 36.8 C, pulse is 76/min, respirations are 14/min, and blood pressure is 124/76 mm Hg. Jugular venous pressure is 5 cm of water and there is no hepatojugular reflux. Cardiac and pulmonary examinations are normal with no S3, murmur or crackles. There is 2+ symmetric pitting edema to the mid shins without erythema, warmth, tenderness or varicosities, and no sacral edema when supine. The liver is not enlarged and there is no ascites. Echocardiogram shows a left ventricular ejection fraction of 62% with normal diastolic function and normal right heart pressures. Urinalysis shows no protein, serum albumin and thyroid studies are normal, and liver function tests are normal. Her physician reviews the hemodynamic basis of the finding and considers alternatives.',
 labs:[['Left ventricular ejection fraction','62% (>=55)'],['Estimated pulmonary artery systolic pressure','24 mm Hg (<35)'],['Albumin','4.1 g/dL (3.5-5.0)'],['Urine protein-creatinine ratio','0.06 (<0.2)'],['TSH','1.6 microU/mL (0.4-4.0)'],['Creatinine','0.8 mg/dL (0.6-1.2)'],['Sodium','140 mEq/L (135-145)'],['B-type natriuretic peptide','38 pg/mL (<100)'],['ALT','22 U/L (10-40)'],['Hemoglobin','13.4 g/dL (12-16)']],
 ask:'Which statement best explains this side effect?',
 c:[
  ['Hypoalbuminemia', 'Albumin is not affected.'],
  ['Venous dilation pooling blood in the legs', 'Arteriolar dilation without venous dilation is the mechanism.'],
  ['Preferential dilation of precapillary arterioles raises capillary hydrostatic pressure, causing edema that diuretics do not fix; adding an ACE inhibitor or ARB can reduce it', 'Correct. Dihydropyridine CCBs (amlodipine, nifedipine) act mainly on vascular smooth muscle L-type channels and cause flushing, headache, reflex tachycardia, gingival hyperplasia and peripheral edema. The edema comes from arteriolar but not venous dilation, so it is not volume overload. ACE inhibitors and ARBs dilate venules and reduce it. Non-dihydropyridines (verapamil, diltiazem) act more on the heart and cause bradycardia and constipation.'],
  ['Lymphatic obstruction', 'Not related.'],
  ['Heart failure from negative inotropy', 'Amlodipine has little negative inotropy.'],
  ['Sodium retention from aldosterone excess', 'Diuretics would help; this is not volume overload.']
 ], a:2,
 k:'Dihydropyridine CCB edema: arteriolar > venous dilation → ↑ capillary pressure; not diuretic responsive; ACEi/ARB helps; also flushing, gingival hyperplasia.'
},
{
 id:'cv151', s:'Cardiovascular', d:'Anatomy',
 q:'A 64-year-old man comes to the clinic because of recurrent episodes of dizziness, blurred vision and lightheadedness. Each episode begins within a minute of sustained overhead work with his left arm, such as painting a ceiling or hanging drywall, and resolves within 2 to 3 minutes of rest. During two episodes he also had brief double vision and a sense that the room was tilting; he has never lost consciousness, had a seizure, or had unilateral weakness or aphasia. He also notices aching fatigue in the left forearm with repetitive use. He has smoked a pack of cigarettes daily for 45 years and has hypertension, hyperlipidemia and claudication of the left calf. Temperature is 36.8 C, pulse is 74/min and regular, respirations are 16/min, and blood pressure is 154/88 mm Hg in the right arm and 116/72 mm Hg in the left arm, measured twice in each arm. The left radial and brachial pulses are diminished relative to the right, and a bruit is audible over the left supraclavicular fossa. Cardiac examination is normal, carotid upstrokes are symmetric with no carotid bruit, and neurologic examination between episodes is normal including cranial nerves, gait and cerebellar testing. Duplex ultrasonography of the vertebral and subclavian arteries shows antegrade flow in the right vertebral artery and, at rest, a to-and-fro biphasic waveform in the left vertebral artery that converts to fully retrograde flow during and after 2 minutes of left arm exercise with a cuff-induced hyperemia maneuver. CT angiography confirms the responsible stenosis.',
 labs:[['Right arm blood pressure','154/88 mm Hg'],['Left arm blood pressure','116/72 mm Hg'],['Interarm systolic difference','38 mm Hg (<15)'],['Left vertebral flow at rest','Biphasic to-and-fro'],['Left vertebral flow after arm exercise','Fully retrograde'],['Right vertebral flow','Antegrade'],['Carotid duplex','No significant stenosis'],['Left ankle-brachial index','0.72 (>0.9)'],['LDL cholesterol','164 mg/dL (<100)'],['Hemoglobin A1c','6.1% (<5.7)']],
 ask:'Where is the lesion?',
 c:[
  ['Thoracic outlet syndrome', 'TOS can compress the subclavian but does not typically reverse vertebral flow at rest/exercise in this way.'],
  ['Stenosis of the left subclavian artery proximal to the origin of the vertebral artery', 'Correct. In subclavian steal syndrome, proximal subclavian stenosis (usually atherosclerosis, also Takayasu) lowers pressure distal to it. During arm exercise, blood flows backward down the ipsilateral vertebral artery to supply the arm, "stealing" from the posterior circulation and causing vertebrobasilar symptoms. Arm BP differs by >15 mm Hg. Left side is more common.'],
  ['Left internal carotid stenosis', 'Carotid disease causes anterior circulation symptoms.'],
  ['Stenosis distal to the vertebral artery origin', 'This would not reverse vertebral flow.'],
  ['Basilar artery thrombosis', 'Symptoms would not depend on arm use.'],
  ['Coarctation of the aorta', 'Coarctation causes arm–leg BP differences.']
 ], a:1,
 k:'Subclavian steal: proximal subclavian stenosis → reversed vertebral flow with arm exercise → vertebrobasilar symptoms; arm BP difference.'
},
{
 id:'cv152', s:'Cardiovascular', d:'Pharmacology',
 q:'A 50-year-old man with chronic kidney disease and severe hypertension resistant to five agents is started on an additional oral drug after ambulatory monitoring confirmed persistent pressures above 170/105 mm Hg despite confirmed adherence and exclusion of primary aldosteronism, renal artery stenosis and pheochromocytoma. The new drug is a prodrug whose sulfate metabolite opens ATP-sensitive potassium channels in arteriolar smooth muscle, hyperpolarizing the cell and reducing calcium entry, which produces potent arteriolar dilation with little effect on venous capacitance. His blood pressure falls to 138/84 mm Hg within 2 weeks. Over the next 8 weeks, however, he develops a resting heart rate of 108/min with palpitations, a 4-kg weight gain with new 2+ pitting edema to the knees, and coarse dark hair growth over the forehead, cheeks, upper back and arms that his wife finds distressing. He reports mild exertional dyspnea but no chest pain, orthopnea or fever. Temperature is 36.9 C, pulse is 108/min, respirations are 18/min, and blood pressure is 138/84 mm Hg with a wide pulse pressure. The apical impulse is hyperdynamic, there is a soft systolic flow murmur, and jugular venous pressure is 9 cm of water. Echocardiography shows a normal ejection fraction of 58% with a moderate circumferential pericardial effusion measuring 14 mm without diastolic right atrial or right ventricular collapse and with normal respiratory variation in mitral inflow. Pericardial fluid analysis after a subsequent drainage shows a sterile exudate with no malignant cells and negative acid-fast staining, and thyroid studies and antinuclear antibody testing are normal.',
 labs:[['Heart rate','108/min'],['Pericardial effusion','14 mm, no tamponade physiology'],['Left ventricular ejection fraction','58% (>=55)'],['Weight change','+4 kg over 8 weeks'],['Creatinine','2.4 mg/dL (0.6-1.2), baseline 2.3'],['Sodium','138 mEq/L (135-145)'],['Potassium','4.6 mEq/L (3.5-5.0)'],['TSH','2.0 microU/mL (0.4-4.0)'],['Antinuclear antibody','Negative'],['Pericardial fluid culture','No growth']],
 ask:'Which drug is he taking, and what should be given with it?',
 c:[
  ['Minoxidil; a dihydropyridine CCB', 'This would worsen reflex tachycardia.'],
  ['Nitroprusside; thiosulfate', 'Nitroprusside is IV and releases NO.'],
  ['Minoxidil; a β-blocker and a loop diuretic to counter reflex tachycardia and fluid retention', 'Correct. Minoxidil hyperpolarizes arteriolar smooth muscle via K-ATP channels, causing strong arteriolar dilation. Reflex sympathetic activation (tachycardia) and renin-driven sodium retention require a β-blocker and a diuretic. Side effects include hypertrichosis (topical form treats hair loss) and pericardial effusion. Hydralazine (another arteriolar dilator) causes drug-induced lupus.'],
  ['Diazoxide; insulin', 'Diazoxide opens K-ATP but is used for hypoglycemia (insulinoma).'],
  ['Hydralazine; an ACE inhibitor alone', 'Hydralazine works by increasing cGMP, not K-ATP.'],
  ['Clonidine; a diuretic', 'Clonidine is central α2.']
 ], a:2,
 k:'Minoxidil: K-ATP opener, arteriolar dilation; give β-blocker + loop diuretic; hypertrichosis, pericardial effusion.'
},
{
 id:'cv153', s:'Cardiovascular', d:'Pharmacology',
 q:'A 70-year-old woman comes to the cardiology clinic for follow-up of permanent atrial fibrillation and chronic stable angina. She has taken verapamil 240 mg daily for 18 months for rate control and anginal symptoms, along with apixaban and atorvastatin. She reports that her palpitations are much improved but that she now has hard stools every 3 to 4 days with straining, despite increasing dietary fiber and water; she has started using an osmotic laxative twice a week. She denies syncope, presyncope, chest pain at rest, orthopnea or ankle swelling, and she walks a mile daily without dyspnea. She has no history of heart failure, pre-excitation or sick sinus syndrome. Temperature is 36.7 C, pulse is 52/min and irregularly irregular, respirations are 14/min, and blood pressure is 118/68 mm Hg with no orthostatic drop. Jugular venous pressure is normal and there is no hepatojugular reflux. Cardiac examination shows a variable-intensity first heart sound and no murmur, gallop or rub; lungs are clear and there is no peripheral edema. The abdomen is soft with mild left lower quadrant fullness and no tenderness. ECG shows atrial fibrillation with a mean ventricular rate of 52/min, a measured PR interval of 260 ms during an occasional conducted sinus beat on a prior tracing, a narrow QRS and no delta wave. Echocardiogram shows a left ventricular ejection fraction of 60% with normal wall motion. Her cardiologist is considering adding a beta-blocker for additional rate control and reviews the pharmacology before prescribing.',
 labs:[['Heart rate','52/min'],['PR interval','260 ms (120-200)'],['QRS duration','92 ms (<120)'],['Left ventricular ejection fraction','60% (>=55)'],['Potassium','4.2 mEq/L (3.5-5.0)'],['Magnesium','2.1 mg/dL (1.7-2.2)'],['Creatinine','1.0 mg/dL (0.6-1.2)'],['TSH','2.4 microU/mL (0.4-4.0)'],['Digoxin level','Not applicable (not prescribed)'],['Hemoglobin','13.1 g/dL (12-16)']],
 ask:'Which statement about verapamil is most accurate?',
 c:[
  ['It is safe in heart failure with reduced ejection fraction', 'Negative inotropy is harmful in HFrEF.'],
  ['It shortens the PR interval', 'It prolongs it.'],
  ['It causes diarrhea', 'It causes constipation.'],
  ['It blocks L-type calcium channels in the heart, slowing SA and AV nodal conduction; adding a β-blocker risks severe bradycardia and AV block', 'Correct. Non-dihydropyridine CCBs (verapamil > diltiazem) act on cardiac L-type channels: decrease nodal conduction (class IV antiarrhythmic), heart rate and contractility. Constipation (verapamil) is common, along with gingival hyperplasia. Combining with β-blockers or digoxin can cause bradycardia, heart block and heart failure. Avoid in HFrEF and in WPW with AF.'],
  ['It blocks sodium channels', 'It blocks calcium channels.'],
  ['It acts mainly on vascular smooth muscle with little cardiac effect', 'That describes dihydropyridines.']
 ], a:3,
 k:'Verapamil/diltiazem: cardiac L-type block → ↓ HR, AV conduction, contractility; constipation; avoid with β-blockers (block), HFrEF, WPW-AF.'
},
{
 id:'cv154', s:'Cardiovascular', d:'Pharmacology',
 q:'A 62-year-old man with heart failure with reduced ejection fraction comes to the clinic for optimization of his regimen. He had an anterior myocardial infarction 3 years ago and his ejection fraction has remained at 30%. He describes dyspnea walking up a single flight of stairs and on brisk level walking, which corresponds to New York Heart Association class II to III symptoms, but he has no orthopnea, edema or recent weight gain, and his jugular venous pressure and lung examination are normal. He takes sacubitril-valsartan, spironolactone, empagliflozin, atorvastatin, aspirin and metoprolol succinate 100 mg daily; attempts to increase the metoprolol to 150 mg and then 200 mg daily each produced symptomatic hypotension with systolic pressures in the low 90s and dizziness, so the dose was returned to 100 mg. His rhythm is sinus and his resting heart rate has remained 84 to 88/min on repeated visits and on ambulatory monitoring, with no atrial fibrillation, sinus pauses or high-grade block. Temperature is 36.8 C, pulse is 84/min and regular, respirations are 16/min, and blood pressure is 104/64 mm Hg. His cardiologist adds a drug that slows depolarization of sinoatrial node pacemaker cells by blocking the hyperpolarization-activated inward current responsible for the diastolic pacemaker potential, lowering heart rate without reducing blood pressure, atrioventricular conduction or myocardial contractility. Six weeks later his resting heart rate is 64/min and his exercise tolerance has improved, but he reports transient shimmering flashes of brightness in the periphery of his visual fields when moving from a dim room into sunlight; ophthalmologic examination is normal.',
 labs:[['Resting heart rate (before)','84/min'],['Resting heart rate (after)','64/min'],['Rhythm','Sinus'],['Left ventricular ejection fraction','30% (>=55)'],['Blood pressure','104/64 mm Hg'],['Potassium','4.1 mEq/L (3.5-5.0)'],['Creatinine','1.2 mg/dL (0.6-1.2)'],['TSH','1.7 microU/mL (0.4-4.0)'],['Hemoglobin','13.8 g/dL (13.5-17.5)'],['Ophthalmologic examination','Normal']],
 ask:'Which drug is this?',
 c:[
  ['Ranolazine, which blocks late sodium current', 'Used for angina.'],
  ['Diltiazem, which blocks L-type calcium channels', 'Reduces contractility; avoided in HFrEF.'],
  ['Adenosine, which opens K+ channels in the AV node', 'Very short acting.'],
  ['Amiodarone, which blocks K+ channels', 'Amiodarone has many effects and toxicities.'],
  ['Digoxin, which inhibits Na+/K+-ATPase', 'Digoxin increases contractility and vagal tone.'],
  ['Ivabradine, which inhibits the If (HCN) channel in SA node pacemaker cells', 'Correct. The funny current (If) is a hyperpolarization-activated Na+/K+ inward current that drives phase 4 depolarization in pacemaker cells. Ivabradine blocks it, slowing the heart rate without affecting contractility or BP. It reduces hospitalizations in HFrEF with HR ≥70 in sinus rhythm. Side effects: luminous phenomena (phosphenes, from retinal HCN channels), bradycardia, atrial fibrillation.']
 ], a:5,
 k:'Ivabradine: If (HCN) blocker slows SA node without ↓ BP/contractility; HFrEF with HR ≥70 sinus; phosphenes.'
},
{
 id:'cv155', s:'Cardiovascular', d:'Histology',
 q:'A graduate student in a vascular biology laboratory prepares transmission electron micrographs of capillary beds from several tissues of a perfusion-fixed rat in order to correlate ultrastructure with permeability measurements made in the same animal using tracers of graded molecular size. In skeletal muscle and cerebral cortex, the endothelial cells form an unbroken sheet joined by continuous occluding junctions with abundant tight junction strands, rest on an uninterrupted basal lamina, and contain numerous pinocytotic vesicles in muscle but very few in brain, where astrocytic end-feet and pericytes invest the vessel; a 2-nm tracer injected intravenously stays within the lumen in brain. In renal glomeruli, anterior pituitary and intestinal mucosa, the endothelial cytoplasm is attenuated and perforated by circular pores 60 to 80 nm across, some bridged by a thin diaphragm and, in the glomerulus, characteristically lacking one, over a continuous basal lamina; a 10-kDa tracer crosses readily while albumin largely does not. In liver, spleen and bone marrow, the endothelium is interrupted by wide intercellular gaps up to 1 micrometer across, the basal lamina is absent or present only in patches, and erythrocytes and leukocytes are caught in the act of passing between lumen and parenchyma; even albumin and chylomicron remnants pass freely, and in the liver the space of Disse contains microvilli of hepatocytes directly exposed to plasma. The student is asked to match each architecture to its exchange properties.',
 labs:[['Brain capillary junctions','Continuous, many tight junction strands'],['Brain pinocytotic vesicles','Very few'],['Muscle basal lamina','Continuous'],['Glomerular pore diameter','60-80 nm, no diaphragm'],['Pituitary pores','60-80 nm, diaphragm present'],['Liver interendothelial gaps','Up to 1 micrometer'],['Liver basal lamina','Absent or patchy'],['2-nm tracer in brain','Confined to lumen'],['10-kDa tracer in glomerulus','Crosses freely'],['Albumin in liver sinusoid','Crosses freely']],
 ask:'Which statement about these capillaries is most accurate?',
 c:[
  ['Continuous capillaries (brain, muscle) limit leakage; fenestrated capillaries (kidney, endocrine, intestine) allow small molecule exchange; sinusoids (liver, spleen, marrow) allow cells and proteins to pass', 'Correct. Continuous capillaries with tight junctions form the blood-brain barrier, aided by astrocyte foot processes. Fenestrated capillaries suit filtration and hormone secretion. Sinusoidal (discontinuous) capillaries let plasma proteins and blood cells move between blood and tissue, e.g., liver space of Disse and splenic red pulp.'],
  ['All capillaries have the same structure', 'They differ by tissue.'],
  ['Sinusoids lack any endothelium', 'They have discontinuous endothelium.'],
  ['Liver capillaries are continuous', 'They are sinusoidal.'],
  ['Brain capillaries are fenestrated', 'They are continuous with tight junctions.'],
  ['Glomerular capillaries are sinusoidal', 'They are fenestrated.']
 ], a:0,
 k:'Capillaries: continuous (brain BBB, muscle), fenestrated (kidney, endocrine, gut), sinusoidal (liver, spleen, marrow).'
},
{
 id:'en112', s:'Endocrine', d:'Physiology',
 q:'In a physiology study, healthy volunteers undergo two experiments while plasma ADH is measured. In experiment 1, hypertonic saline is infused slowly to raise plasma osmolality from 285 to 295 mOsm/kg without changing blood volume; ADH rises steeply once osmolality exceeds about 285. In experiment 2, 10% of blood volume is removed without changing osmolality; ADH changes little. When 25% of blood volume is removed, ADH rises sharply even if osmolality is slightly low.',
 ex:[{t:'line',title:'Plasma ADH in two experiments',x:{label:'Change from baseline (%)',min:0,max:25,step:5},y:{label:'Plasma ADH (pg/mL)',min:0,max:40},series:[{name:'↑ Osmolality',pts:[[0,1],[1,3],[2,5],[3,7],[4,9]]},{name:'↓ Blood volume',pts:[[0,1],[5,1.5],[10,2.5],[15,5],[20,14],[25,35]],dash:true}]}],
 ask:'Which statement explains these results?',
 c:[
  ['ADH release is independent of volume status', 'Large volume losses strongly stimulate it.'],
  ['Hypovolemia suppresses ADH to promote diuresis', 'It stimulates ADH.'],
  ['Baroreceptors are more sensitive than osmoreceptors to small changes', 'Osmoreceptors are more sensitive.'],
  ['ADH is released from the anterior pituitary in response to osmolality', 'It is released from the posterior pituitary.'],
  ['Hypothalamic osmoreceptors detect small changes in osmolality and drive ADH sensitively, while baroreceptors trigger ADH only after large volume losses, but then strongly and even at low osmolality', 'Correct. Osmoreceptors in the circumventricular organs (OVLT) sense a 1–2% osmolality change and stimulate supraoptic and paraventricular neurons to release ADH from the posterior pituitary (also thirst). Baroreceptors (carotid sinus, aortic arch, atria) need ~10% volume or pressure loss but then override osmolality, which is why hypovolemia (heart failure, cirrhosis, vomiting) causes hyponatremia. Nausea, pain and some drugs also stimulate ADH.'],
  ['Osmoreceptors are located in the kidney', 'They are in the hypothalamus (OVLT).']
 ], a:4,
 k:'ADH: osmoreceptors (OVLT) very sensitive to 1–2% osmolality change; baroreceptors need ~10% volume loss but then dominate → hypovolemic hyponatremia.'
},
{
 id:'en113', s:'Endocrine', d:'Pathology',
 q:'A 19-year-old woman undergoes laparoscopic appendectomy for 18 hours of periumbilical pain migrating to the right lower quadrant with anorexia, low-grade fever and a leukocyte count of 14,200/mm3; CT had shown a dilated appendix with wall thickening and periappendiceal fat stranding. The operation is uncomplicated and she recovers well. The pathology report describes an acutely inflamed appendix with transmural neutrophilic infiltration and, incidentally, a firm, well-circumscribed, yellow-tan nodule measuring 0.8 cm in greatest dimension located at the tip of the organ. Microscopically the nodule is composed of monotonous nests, trabeculae and small acini of uniform polygonal cells with abundant eosinophilic cytoplasm and round nuclei showing finely stippled chromatin described as salt and pepper, with no necrosis, no nuclear pleomorphism and a mitotic rate of less than 1 per 10 high-power fields; the Ki-67 proliferation index is 1%. Immunohistochemistry is diffusely positive for chromogranin A and synaptophysin and negative for cytokeratin 20. The lesion does not invade the mesoappendix beyond 1 mm, there is no lymphovascular or perineural invasion, and the proximal resection margin is free of tumor by 3 cm. Reviewing her history, she reports no episodic facial flushing, no secretory diarrhea, no wheezing, no telangiectasias and no right-sided cardiac murmur, and she has had no weight loss or pellagra-like dermatitis. Her 24-hour urinary 5-hydroxyindoleacetic acid and serum chromogranin A measured postoperatively are within normal limits, and CT of the chest, abdomen and pelvis shows no hepatic lesions or lymphadenopathy.',
 labs:[['Tumor size','0.8 cm (<1 cm)'],['Location','Appendiceal tip'],['Mitotic rate','<1 per 10 high-power fields'],['Ki-67 index','1% (grade 1)'],['Chromogranin A (stain)','Diffusely positive'],['Synaptophysin','Positive'],['Mesoappendiceal invasion','<1 mm'],['Resection margin','Free by 3 cm'],['24-hour urine 5-HIAA','4 mg (2-9)'],['CT chest/abdomen/pelvis','No metastases']],
 ask:'Which statement about this tumor is most accurate?',
 c:[
  ['It most often causes left-sided valve disease', 'Right-sided disease is typical; the lung inactivates serotonin.'],
  ['It is a well-differentiated neuroendocrine (carcinoid) tumor; small appendiceal tumors are usually cured by appendectomy, and carcinoid syndrome appears mainly with liver metastases', 'Correct. Neuroendocrine tumors arise from enterochromaffin cells (chromogranin, synaptophysin). The appendix tip is a common site; tumors <2 cm rarely spread. Carcinoid syndrome (flushing, diarrhea, wheezing, right-sided valve disease) occurs when serotonin escapes hepatic metabolism, usually with liver metastases. Measure urine 5-HIAA; treat symptoms with octreotide. Niacin deficiency can occur because tryptophan is diverted to serotonin.'],
  ['It is a mucinous adenocarcinoma needing right hemicolectomy', 'Histology shows neuroendocrine cells.'],
  ['The best marker is CEA', '5-HIAA and chromogranin A are used.'],
  ['It arises from goblet cells', 'It arises from neuroendocrine cells.'],
  ['Carcinoid syndrome is expected without metastases', 'The liver inactivates serotonin from gut tumors.']
 ], a:1,
 k:'Appendiceal carcinoid: chromogranin/synaptophysin, tip, <2 cm cured; carcinoid syndrome with liver mets (5-HIAA, octreotide), right heart valves, niacin deficiency.'
},
{
 id:'en114', s:'Endocrine', d:'Pharmacology',
 q:'A 45-year-old man with acromegaly comes to the endocrine clinic for further management. He presented 3 years ago with enlarging hands and feet requiring three ring resizings, coarsening facial features with frontal bossing and prognathism, macroglossia, obstructive sleep apnea, carpal tunnel syndrome, hypertension and new type 2 diabetes. Magnetic resonance imaging showed a 2.2-cm pituitary macroadenoma with left cavernous sinus invasion, and transsphenoidal resection achieved substantial debulking but left unresectable tumor laterally. Postoperatively his insulin-like growth factor 1 remained at 2.4 times the upper limit of normal for age and his growth hormone failed to suppress below 1 ng/mL after a 75-g oral glucose load. He was treated with a long-acting somatostatin receptor ligand for 14 months at maximal dose, which reduced his IGF-1 only to 1.9 times the upper limit, failed to normalize it, and was complicated by progressive cholelithiasis with two episodes of biliary colic, steatorrhea and worsening glycemic control. A dopamine agonist added for 6 months produced no further reduction. His endocrinologist now starts a daily subcutaneous injection of a pegylated, genetically modified analogue of human growth hormone that binds the extracellular domain of the growth hormone receptor at site 1 with high affinity but carries mutations that prevent productive dimerization at site 2, so that receptor activation and downstream JAK2-STAT5 signaling do not occur. Over 4 months his ring size decreases, his sweating and headaches improve, his hemoglobin A1c falls, and his IGF-1 normalizes to 0.9 times the upper limit, while measured serum growth hormone concentrations rise to roughly three times his pretreatment values and his tumor remains unchanged in size on imaging.',
 labs:[['IGF-1 after surgery','2.4x upper limit of normal'],['IGF-1 on somatostatin ligand','1.9x upper limit'],['IGF-1 on new therapy','0.9x upper limit'],['Growth hormone before new therapy','6 ng/mL'],['Growth hormone on new therapy','19 ng/mL'],['GH nadir after 75-g glucose','2.8 ng/mL (<1)'],['Hemoglobin A1c (before/after)','8.2% / 6.6% (<5.7)'],['Tumor size on MRI','2.2 cm, unchanged'],['ALT','34 U/L (10-40)'],['Gallbladder ultrasound','Cholelithiasis']],
 ask:'Which drug is this, and why does GH rise?',
 c:[
  ['Mifepristone; it blocks the GH receptor', 'Mifepristone blocks glucocorticoid and progesterone receptors.'],
  ['Pegvisomant; it shrinks the adenoma', 'It does not shrink the tumor.'],
  ['Recombinant IGF-1', 'This would worsen acromegaly.'],
  ['Octreotide; it stimulates GH', 'Octreotide inhibits GH and was already tried.'],
  ['Pegvisomant, a GH receptor antagonist; blocking IGF-1 production removes negative feedback on GH secretion', 'Correct. Pegvisomant binds GH receptors and blocks dimerization/signaling, lowering hepatic IGF-1. Because IGF-1 normally inhibits GH release, GH rises, so IGF-1 is used to monitor therapy. It does not shrink the tumor (follow with MRI). Monitor liver enzymes. Other acromegaly drugs: somatostatin analogs (octreotide, lanreotide; gallstones), cabergoline (D2 agonist).'],
  ['Bromocriptine; it raises IGF-1', 'Dopamine agonists can lower GH modestly.']
 ], a:4,
 k:'Pegvisomant: GH receptor antagonist → ↓ IGF-1, ↑ GH (lost feedback); monitor IGF-1 and LFTs; doesn\'t shrink tumor; octreotide → gallstones.'
},
{
 id:'en115', s:'Endocrine', d:'Genetics',
 q:'A 2-month-old girl is admitted with 4 days of vomiting, poor feeding, lethargy and rapid breathing. She was born at term at the 3rd percentile for weight after an uncomplicated pregnancy, and she has fed poorly and gained weight slowly since birth, with frequent wet diapers that her parents attributed to overfeeding. There is no family history of type 1 diabetes, but a maternal uncle was reportedly treated with insulin from infancy and later switched to tablets, and the mother had gestational diabetes. Temperature is 36.4 C, pulse is 184/min, respirations are 62/min and deep, and blood pressure is 68/38 mm Hg. She is lethargic with sunken eyes, dry mucous membranes, a capillary refill time of 4 seconds and decreased skin turgor. Her liver is not enlarged and there is no dysmorphism, no cataract and no midline defect. Laboratory studies show a glucose of 640 mg/dL, an arterial pH of 7.06, a bicarbonate of 6 mEq/L, an anion gap of 26 mEq/L, a serum beta-hydroxybutyrate of 7.4 mmol/L and large ketonuria. She is treated with fluids, insulin and potassium with full recovery. Because diabetes presenting before 6 months of age is almost never autoimmune, further studies are obtained: glutamic acid decarboxylase, islet antigen-2 and zinc transporter 8 autoantibodies are all negative, fasting C-peptide is 0.08 ng/mL, pancreatic imaging shows a normally formed gland, and exocrine function and karyotype are normal. Targeted sequencing identifies a heterozygous activating missense variant in KCNJ11, encoding the Kir6.2 pore-forming subunit of the beta-cell ATP-sensitive potassium channel, which renders the channel resistant to closure by intracellular ATP so that the beta cell remains hyperpolarized and cannot trigger calcium-dependent insulin exocytosis.',
 labs:[['Glucose','640 mg/dL (70-100)'],['Arterial pH','7.06 (7.35-7.45)'],['Bicarbonate','6 mEq/L (22-28)'],['Beta-hydroxybutyrate','7.4 mmol/L (<0.6)'],['Fasting C-peptide','0.08 ng/mL (0.8-3.1)'],['GAD65 autoantibody','Negative'],['IA-2 autoantibody','Negative'],['Zinc transporter 8 autoantibody','Negative'],['Pancreatic imaging','Normally formed gland'],['Genetic testing','Activating KCNJ11 (Kir6.2) variant']],
 ask:'Which treatment is most likely to allow her to stop insulin?',
 c:[
  ['Metformin', 'Metformin does not restore insulin secretion.'],
  ['GLP-1 agonist', 'Not effective for this defect.'],
  ['Pancreas transplant', 'Not first-line.'],
  ['Immunosuppression with teplizumab', 'This is not autoimmune.'],
  ['Diazoxide', 'Diazoxide opens K-ATP channels and would worsen it.'],
  ['High-dose oral sulfonylurea, which closes the overactive K-ATP channel to allow insulin release', 'Correct. Neonatal diabetes (onset <6 months) is usually monogenic, not autoimmune. Activating KCNJ11 or ABCC8 (SUR1) mutations keep K-ATP channels open, so β cells cannot depolarize and release insulin. Sulfonylureas bind SUR1 and close the channels, often controlling glucose better than insulin. Some patients also have developmental delay and epilepsy (DEND) because K-ATP channels exist in brain.']
 ], a:5,
 k:'Neonatal diabetes (<6 mo): activating KCNJ11/ABCC8 → K-ATP stays open; sulfonylureas close it and replace insulin.'
},
{
 id:'en116', s:'Endocrine', d:'Physiology',
 q:'A researcher studying the control of appetite compares two spontaneously obese mouse strains and then relates the findings to human physiology. Strain 1 mice eat nearly continuously from weaning, reach three times the body weight of wild-type littermates by 12 weeks, and are hyperphagic, hypothermic, infertile and hyperinsulinemic; their circulating concentration of a 167-amino-acid hormone secreted by white adipocytes in proportion to fat mass is undetectable. Daily intraperitoneal injection of the recombinant hormone into strain 1 reduces food intake by 60% within a week, normalizes body weight and body temperature, and restores fertility. Strain 2 mice are phenotypically almost identical in weight and hyperphagia, but their circulating concentration of the same hormone is 15 times that of wild-type littermates, and injection of the recombinant hormone at any dose produces no reduction in food intake; sequencing shows a truncating mutation in the gene encoding the hormone\'s long-form receptor. In both strains the hormone normally acts on neurons of the hypothalamic arcuate nucleus, inhibiting those that co-express neuropeptide Y and agouti-related peptide while stimulating those that express pro-opiomelanocortin, which in turn signal through the melanocortin-4 receptor in the paraventricular nucleus. In a parallel human study, 12 healthy volunteers restricted to 4 hours of sleep for two consecutive nights show a 28% rise in the fasting plasma concentration of a 28-amino-acid acylated peptide secreted by gastric oxyntic mucosa that normally peaks immediately before meals and falls after eating, an 18% fall in the adipocyte hormone, and a measured increase in subjective hunger ratings and in selection of calorie-dense foods.',
 labs:[['Strain 1 adipocyte hormone level','Undetectable'],['Strain 1 response to hormone injection','60% reduction in intake'],['Strain 2 adipocyte hormone level','15x wild type'],['Strain 2 response to hormone injection','No reduction'],['Strain 2 genetics','Truncating long-form receptor mutation'],['Arcuate NPY/AgRP neurons','Inhibited by the hormone'],['Arcuate POMC neurons','Stimulated by the hormone'],['Human sleep restriction: gastric peptide','+28%'],['Human sleep restriction: adipocyte hormone','-18%'],['Human subjective hunger','Increased']],
 ask:'Which statement about these hormones is most accurate?',
 c:[
  ['Leptin stimulates NPY neurons', 'Leptin inhibits NPY/AgRP neurons.'],
  ['Sleep deprivation lowers ghrelin', 'It raises ghrelin.'],
  ['Leptin from fat suppresses appetite through the arcuate nucleus (strain 2 has leptin receptor resistance); ghrelin from the stomach stimulates hunger', 'Correct. Leptin signals fat stores: it inhibits NPY/AgRP neurons and activates POMC neurons (α-MSH on MC4R) to reduce intake. Leptin deficiency (strain 1) responds to leptin; receptor defects (strain 2) do not. Common obesity has high leptin with resistance. Ghrelin from gastric fundus cells increases hunger and GH release; sleep deprivation raises ghrelin and lowers leptin. MC4R mutations are the most common monogenic obesity.'],
  ['Leptin is made by the stomach', 'It is made by adipocytes.'],
  ['Ghrelin suppresses appetite', 'Ghrelin stimulates appetite.'],
  ['Most obese people have low leptin', 'Most have high leptin.']
 ], a:2,
 k:'Leptin (fat): ↓ appetite via arcuate (inhibits NPY/AgRP, activates POMC/MC4R); ghrelin (stomach): ↑ hunger; sleep loss ↑ ghrelin ↓ leptin.'
},
{
 id:'en117', s:'Endocrine', d:'Pharmacology',
 q:'A 38-year-old woman with Graves disease is scheduled for total thyroidectomy because she developed agranulocytosis on methimazole. She has been made euthyroid with a β-blocker and other measures. For 10 days before surgery, she takes oral drops of potassium iodide (saturated solution). The surgeon explains that the gland will be firmer and less vascular, reducing blood loss. Two months later, a different patient with a nodular goiter who receives a large iodinated contrast load develops new thyrotoxicosis.',
 ask:'Which mechanism explains the preoperative effect of iodide in Graves disease?',
 c:[
  ['A large iodide load acutely inhibits thyroid hormone synthesis (organification) and release, and reduces gland vascularity (Wolff-Chaikoff effect)', 'Correct. High iodide transiently blocks organification and inhibits proteolysis of thyroglobulin, lowering hormone release (Wolff-Chaikoff). The normal gland escapes within days, so iodide is used short term: before thyroidectomy in Graves disease (less vascular gland) and in thyroid storm (given at least an hour after a thionamide so iodide is not used to make more hormone). In autonomous nodules or iodine-deficient goiters, an iodine load can instead cause hyperthyroidism (Jod-Basedow).'],
  ['Iodide destroys thyroid follicular cells permanently', 'That is radioactive iodine (I-131).'],
  ['Iodide inhibits peripheral conversion of T4 to T3 only', 'PTU and propranolol do this; iodide mainly blocks synthesis and release.'],
  ['Iodide increases thyroid blood flow to aid surgery', 'It decreases vascularity.'],
  ['Iodide blocks the TSH receptor antibody', 'Not the mechanism.'],
  ['Iodide stimulates thyroglobulin proteolysis', 'It inhibits release.']
 ], a:0,
 k:'Wolff-Chaikoff: high iodide → ↓organification and release, ↓vascularity (pre-thyroidectomy, thyroid storm after thionamide); escape in days; Jod-Basedow in nodular goiter.'
},
{
 id:'en118', s:'Endocrine', d:'Anatomy',
 q:'An embryology lecture traces the development of the pancreas and the clinical consequences of its two anlagen. The lecturer explains that at the end of the fourth week two endodermal outgrowths arise from the caudal foregut just distal to the stomach: a larger one on the dorsal aspect of the duodenum that grows into the dorsal mesentery, and a smaller one on the ventral aspect arising in common with the hepatic diverticulum and the biliary tree. During the fifth to seventh weeks the duodenum rotates to the right and becomes C-shaped, carrying the ventral outgrowth posteriorly and inferiorly around the duodenum until it comes to lie beneath and behind the dorsal outgrowth, where the two parenchymal masses fuse. Their duct systems normally fuse as well, so that the distal part of the dorsal duct joins the ventral duct to form the principal drainage channel opening at the major papilla alongside the common bile duct, while the proximal dorsal duct either regresses or persists as a smaller accessory channel opening more proximally at the minor papilla. The lecturer notes three clinically relevant variations: complete failure of the two duct systems to fuse, leaving most of the gland draining through the smaller proximal channel; persistence of a patent accessory channel alongside a normally fused main duct; and bifid growth of the ventral outgrowth so that pancreatic tissue encircles the second part of the duodenum, producing neonatal obstruction with a double-bubble sign and an association with trisomy 21. Students are asked which derivatives come from which outgrowth and which anomaly follows from failed duct fusion.',
 labs:[['Timing of outgrowth appearance','End of week 4'],['Ventral outgrowth origin','Common with hepatic diverticulum'],['Duodenal rotation','Weeks 5-7, to the right'],['Final position of ventral mass','Posterior and inferior to dorsal mass'],['Main duct opening','Major papilla, with common bile duct'],['Accessory duct opening','Minor papilla, proximal'],['Failed duct fusion','Most drainage via minor papilla'],['Encircling pancreatic tissue','Duodenal obstruction, double-bubble sign'],['Associated aneuploidy with encircling tissue','Trisomy 21'],['Islet appearance','Week 9, from branching ducts']],
 ask:'Which statement about pancreatic development is most accurate?',
 c:[
  ['The pancreas arises from neural crest', 'It arises from foregut endoderm.'],
  ['Pancreas divisum results from an extra bud', 'It results from failed duct fusion.'],
  ['The pancreas comes from midgut mesoderm', 'It is foregut endoderm.'],
  ['The ventral bud forms the uncinate process and part of the head and main duct; the dorsal bud forms the rest; failed duct fusion causes pancreas divisum', 'Correct. The ventral pancreatic bud (with the bile duct) rotates and forms the uncinate process, lower head and proximal main duct (of Wirsung). The dorsal bud forms the body, tail, upper head and accessory duct (of Santorini). Pancreas divisum (most common anomaly) drains most of the gland via the minor papilla; annular pancreas from an abnormal ventral bud encircles the duodenum. Islets and acini both arise from endoderm.'],
  ['The dorsal bud forms the uncinate process', 'The ventral bud does.'],
  ['Annular pancreas arises from the dorsal bud', 'It arises from the ventral bud.']
 ], a:3,
 k:'Pancreas: ventral bud (uncinate, lower head, main duct) + dorsal bud (body, tail, accessory duct); divisum = failed fusion; annular from ventral bud.'
},
{
 id:'en119', s:'Endocrine', d:'Biochemistry',
 q:'A 38-year-old woman comes to the clinic because of 14 months of paroxysmal attacks in which she develops a pounding bitemporal headache, forceful palpitations, drenching generalized sweating, pallor and a sense of impending doom; the attacks last 15 to 25 minutes, occur two or three times a week, and are sometimes precipitated by bending forward, micturition or palpation of the right flank. Home blood pressure readings during attacks have reached 230/120 mm Hg, with readings of 128/78 mm Hg between episodes. She has lost 6 kg despite a good appetite and has orthostatic lightheadedness. She takes no decongestants, stimulants, monoamine oxidase inhibitors or tricyclic antidepressants, and urine toxicology is negative. There is no family history of thyroid cancer, hyperparathyroidism, renal cell carcinoma, hemangioblastoma or neurofibromatosis, and she has no cafe-au-lait macules or mucosal neuromas. Temperature is 36.9 C, pulse is 94/min, respirations are 16/min, and blood pressure is 132/80 mm Hg supine, falling to 108/66 mm Hg on standing. Plasma free metanephrines are markedly elevated at more than four times the upper reference limit with a disproportionate rise in metanephrine relative to normetanephrine, and 24-hour urinary fractionated metanephrines confirm the result. Contrast-enhanced CT shows a 5-cm heterogeneous right adrenal mass with an unenhanced attenuation of 38 Hounsfield units and delayed washout, and metaiodobenzylguanidine scintigraphy shows intense uptake confined to that lesion. A pathologist reviewing the case with the team remarks that tumors arising within the adrenal medulla characteristically secrete epinephrine, often with metanephrine predominance as in this patient, whereas extra-adrenal paragangliomas of the organ of Zuckerkandl and sympathetic chain almost always secrete norepinephrine alone, and asks the team to explain the anatomic and biochemical basis of that difference.',
 labs:[['Plasma free metanephrine','4.2 nmol/L (<0.5)'],['Plasma free normetanephrine','1.8 nmol/L (<0.9)'],['24-hour urine metanephrines','Elevated, metanephrine predominant'],['Blood pressure during attack','230/120 mm Hg'],['Blood pressure between attacks','128/78 mm Hg'],['CT adrenal mass','5 cm, 38 Hounsfield units, delayed washout'],['MIBG scintigraphy','Intense uptake in right adrenal only'],['Glucose','138 mg/dL (70-100)'],['Hematocrit','48% (36-46)'],['Urine toxicology','Negative']],
 ask:'Why can adrenal medullary tumors produce epinephrine?',
 c:[
  ['PNMT is present in all sympathetic neurons', 'PNMT is mostly in the adrenal medulla.'],
  ['Catechol-O-methyltransferase makes epinephrine', 'COMT degrades catecholamines to metanephrines.'],
  ['Cortisol from the adjacent cortex, reaching the medulla via portal blood, induces PNMT, which methylates norepinephrine to epinephrine', 'Correct. Catecholamine synthesis: tyrosine → DOPA (tyrosine hydroxylase, rate-limiting) → dopamine (DOPA decarboxylase, B6) → norepinephrine (dopamine β-hydroxylase, vitamin C, copper) → epinephrine (PNMT, SAM). High cortisol in medullary blood induces PNMT. Pheochromocytoma: treat with α-blockade (phenoxybenzamine) before β-blockade, then surgery. Associated with MEN2, VHL, NF1.'],
  ['Sympathetic nerves deliver epinephrine to the tumor', 'The medulla makes epinephrine itself.'],
  ['Tyrosine hydroxylase converts norepinephrine to epinephrine', 'Tyrosine hydroxylase makes DOPA.'],
  ['Aldosterone activates dopamine β-hydroxylase', 'Not the mechanism.']
 ], a:2,
 k:'Catecholamines: tyrosine → DOPA (TH, rate-limiting) → dopamine → NE (DβH, vitamin C) → Epi (PNMT, induced by cortisol); pheo: α-block before β.'
},
{
 id:'en120', s:'Endocrine', d:'Physiology',
 q:'A 46-year-old woman is seen on the first postoperative day after total thyroidectomy with central compartment neck dissection for a 3.5-cm papillary thyroid carcinoma with clinically involved pretracheal nodes. The operation was prolonged and the surgeon\'s note records that two parathyroid glands could not be identified, one was devascularized and autotransplanted into the sternocleidomastoid, and the fourth was preserved in situ. Overnight she developed tingling and numbness around the mouth and in the fingertips of both hands, and this morning she reports painful cramping in both hands and calves and a sensation of tightness in the throat; she has no stridor, no dyspnea and no hoarseness. She has had no diarrhea, takes no proton pump inhibitor and her preoperative calcium, magnesium and vitamin D were normal. Temperature is 36.9 C, pulse is 88/min, respirations are 16/min, and blood pressure is 124/78 mm Hg; oxygen saturation is 98% on room air. The neck incision is clean and flat with no hematoma or swelling. Tapping over the facial nerve just anterior to the tragus produces visible twitching of the ipsilateral upper lip and nasal ala, and inflation of a sphygmomanometer cuff above systolic pressure for 3 minutes reproduces flexion at the metacarpophalangeal joints with extension of the interphalangeal joints and adduction of the thumb. Deep tendon reflexes are brisk. Laboratory studies show a markedly low total and ionized calcium with a rising phosphate, a normal magnesium, normal albumin and an undetectable intact parathyroid hormone drawn 12 hours after surgery. A 12-lead ECG shows sinus rhythm with a QTc of 512 ms, prolonged from a preoperative value of 420 ms, with no T-wave alternans or arrhythmia.',
 labs:[['Calcium','6.4 mg/dL (8.5-10.2)'],['Ionized calcium','0.78 mmol/L (1.1-1.4)'],['Phosphate','5.4 mg/dL (2.5-4.5)'],['Intact parathyroid hormone','<6 pg/mL (15-65)'],['Magnesium','2.0 mg/dL (1.7-2.2)'],['Albumin','4.0 g/dL (3.5-5.0)'],['QTc (postoperative)','512 ms (<460 women)'],['QTc (preoperative)','420 ms'],['Chvostek sign','Positive'],['Trousseau sign','Positive']],
 ask:'What is the cause, and what is the immediate treatment?',
 c:[
  ['Recurrent laryngeal nerve injury; observation', 'That causes hoarseness.'],
  ['Pseudohypoparathyroidism; PTH injection', 'PTH would be high.'],
  ['Vitamin D deficiency; ergocalciferol only', 'PTH would be high.'],
  ['Inadvertent removal or devascularization of the parathyroid glands; IV calcium gluconate followed by oral calcium and calcitriol', 'Correct. Postsurgical hypoparathyroidism is the most common cause of hypoparathyroidism: low calcium, high phosphate, low PTH. Hypocalcemia increases neuronal excitability (Chvostek and Trousseau signs, tetany, seizures, QT prolongation). Severe symptoms need IV calcium gluconate; long-term therapy is calcium and calcitriol (active vitamin D, since PTH is needed for 1α-hydroxylation). Hungry bone syndrome after parathyroidectomy has low phosphate.'],
  ['Hypomagnesemia; magnesium sulfate', 'Magnesium is normal.'],
  ['Hungry bone syndrome; oral phosphate', 'Phosphate is high, not low.']
 ], a:3,
 k:'Post-thyroidectomy hypoparathyroidism: ↓ Ca, ↑ phosphate, ↓ PTH; Chvostek, Trousseau, long QT; IV calcium gluconate, then calcium + calcitriol.'
},
{
 id:'en121', s:'Endocrine', d:'Pharmacology',
 q:'A 49-year-old woman with Hashimoto hypothyroidism has been stable for years on levothyroxine 100 µg daily, taken each morning with breakfast and coffee. Over 6 months her TSH has risen and she feels tired and cold, although she says she never misses a dose. Since then she has started ferrous sulfate for iron deficiency, a calcium carbonate supplement for bone health, and omeprazole for reflux, all taken with breakfast. She has also had bloating and loose stools, and new iron deficiency. Tissue transglutaminase IgA is positive.',
 labs:[['TSH','11.6 mU/L (6 months ago: 1.9)'],['Free T4','0.7 ng/dL'],['Ferritin','8 ng/mL'],['Tissue transglutaminase IgA','positive']],
 ask:'What best explains her rising TSH?',
 c:[
  ['Iron increases thyroxine-binding globulin', 'Estrogen raises TBG; iron binds levothyroxine in the gut.'],
  ['Reduced levothyroxine absorption from binding by iron and calcium, less gastric acid from the PPI, food and coffee at the time of dosing, and malabsorption from newly developed celiac disease', 'Correct. Levothyroxine is absorbed in the jejunum and ileum and needs gastric acid for dissolution. Absorption falls with food, coffee, iron, calcium, aluminum/magnesium antacids, bile acid sequestrants, sucralfate, PPIs, celiac disease, atrophic gastritis and H. pylori. Take it on an empty stomach 30–60 minutes before breakfast, separated by 4 hours from iron and calcium. Hashimoto is associated with other autoimmune diseases such as celiac disease. Higher dose needs also occur in pregnancy (↑TBG) and with CYP inducers.'],
  ['Omeprazole induces hepatic metabolism of thyroxine', 'Its main effect is lowering acid for absorption.'],
  ['Progression of Hashimoto thyroiditis that requires a higher dose regardless of her other medicines', 'The temporal link to new drugs and celiac disease is the key.'],
  ['Conversion of T4 to reverse T3 from illness', 'TSH would not rise this way.'],
  ['A TSH-secreting pituitary tumor', 'Free T4 is low, so TSH is appropriately high.']
 ], a:1,
 k:'Levothyroxine absorption ↓: food, coffee, iron, calcium, PPIs, sequestrants, celiac disease; take fasting 30–60 min before breakfast, separate from iron/calcium by 4 h.'
},
{
 id:'et117', s:'Ethics & communication', d:'Ethics',
 q:'A 24-year-old woman presents to a busy community clinic for a routine health maintenance visit, during which a first cervical cancer screening test and a pelvic examination are indicated; she has never had a pelvic examination before. She is seen by a male family physician who has not met her previously. She mentions during the history, without elaborating, that she had \'a bad experience\' at a student health center 2 years ago and that she has been putting off this appointment for months. In the examination room she keeps her arms folded, answers in short sentences, asks twice how long the examination will take, and says she is not sure she wants to go through with it. It is 4:40 PM, the clinic is running 50 minutes behind, the two medical assistants are rooming the last four patients of the day, and the nurse who usually assists has already left for a family obligation. The physician considers proceeding alone to avoid making the patient return another day, reasoning that she consented to the test when she scheduled the visit and that the examination takes only a few minutes. He also considers whether to explain the steps as he goes or to complete the examination quickly to minimize her discomfort, and whether anything about the encounter needs to be recorded beyond the findings. The clinic has a written policy on sensitive examinations, and a second assistant is available if asked, though calling her would add 15 minutes to the visit and keep two staff past the end of their shift.',
 labs:[['Patient age','24 years'],['Indication','first cervical cancer screening'],['Prior pelvic examination','none'],['Stated prior experience','described as \'bad\''],['Observed anxiety','arms folded, brief answers, hesitancy'],['Time','4:40 PM, clinic 50 min behind'],['Usual assisting nurse','unavailable'],['Second assistant','available if requested'],['Clinic policy','written policy on sensitive exams'],['Consent to examination','scheduled but not re-confirmed']],
 ask:'What is the most appropriate approach?',
 c:[
  ['Offer a chaperone for the sensitive exam, explain each step, and let her stop the exam at any time', 'Correct. Chaperones protect patients and clinicians during breast, pelvic, genital and rectal exams. Guidelines recommend offering a chaperone regardless of the clinician\'s or patient\'s gender, respecting the patient\'s preference, documenting the offer and the chaperone\'s name, explaining each step, and stopping if asked. If a patient declines, document it; if the physician prefers a chaperone, the exam may be rescheduled.'],
  ['Skip the explanation to reduce anxiety', 'Explaining steps reduces anxiety.'],
  ['Do the exam alone to save time', 'A chaperone should be offered.'],
  ['Require a chaperone even if she refuses one', 'Her preference should be respected and documented.'],
  ['Ask her boyfriend in the waiting room to act as chaperone', 'Family members are not ideal chaperones.'],
  ['Refuse to do the exam', 'The exam can proceed with appropriate safeguards.']
 ], a:0,
 k:'Sensitive exams: offer chaperone, explain each step, patient can stop; document offer and chaperone.'
},
{
 id:'et118', s:'Ethics & communication', d:'Ethics',
 q:'A 44-year-old man enrolls in a research study using whole-exome sequencing to look for genetic contributors to early-onset hearing loss. The consent form he signed states that findings unrelated to hearing loss may be identified and that participants may choose whether to be told about them. He checked the box declining results unrelated to his hearing. Sequencing now reveals a pathogenic BRCA2 variant. His family history includes a sister with breast cancer at 41. The study team debates what to do; the laboratory director points out that the finding is medically actionable and that his sister might benefit from knowing.',
 ask:'Which is the most appropriate action?',
 c:[
  ['Disclose the variant to him because it is medically actionable', 'Actionability is why the option was offered; it does not override the choice he made.'],
  ['Disclose it only if he develops cancer-related symptoms', 'Deferring to a future event substitutes the team’s judgment for his stated preference.'],
  ['Notify his sister directly so that she can pursue testing', 'Contacting a relative without the participant’s authorization breaches his confidentiality.'],
  ['Place the result in his medical record without telling him', 'Filing it where clinicians will act on it discloses it in substance while denying him the chance to decide.'],
  ['Honor his documented choice not to receive unrelated findings, and consider re-approaching him only to confirm that this remains his preference', 'A participant’s informed decision about which results he wants governs disclosure. The team may offer a single, neutral check that his preference still holds now that a result exists, but it should not disclose against that choice, and it cannot contact his relatives without his permission.'],
  ['Report the variant to the institutional review board for a decision on disclosure', 'Review boards set disclosure policy in advance; they do not override an individual participant’s documented election.']
 ], a:4,
 k:'Return of secondary research findings follows the participant’s documented informed choice; actionability does not override a refusal, and relatives cannot be contacted without permission.'
},
{
 id:'et119', s:'Ethics & communication', d:'Ethics',
 q:'An 88-year-old woman with Alzheimer disease diagnosed 9 years ago is seen at her nursing facility. She is now at a global deterioration stage 7: she no longer recognizes her children, speaks fewer than five intelligible words a day, is bedbound with contractures of both knees, is incontinent of urine and stool, and requires total assistance with all activities of daily living. Over the past 6 months she has had two hospital admissions for aspiration pneumonia and has lost 9 kg, falling from 54 to 45 kg. A speech-language pathologist\'s bedside evaluation and a videofluoroscopic swallow study show frank aspiration of thin liquids and delayed oral transit with pocketing of purees; she coughs and turns her head away during most feeding attempts, and meals take 45 minutes for her to take a quarter of the portion. She has a stage 2 sacral pressure ulcer. Her 61-year-old son, who holds a durable power of attorney for health care and is her only child, asks whether she should have a feeding tube placed, saying he cannot bear the thought of his mother \'starving to death\' and that the facility staff have told him the tube would make her safer and easier to care for. His mother executed no living will and never discussed artificial nutrition; she did once say, years before her diagnosis, that she \'never wanted to be a vegetable\', and she was a lifelong Catholic who attended Mass weekly. The son asks what the tube would and would not accomplish, and whether declining it would mean giving up on her.',
 labs:[['Dementia stage','GDS 7, bedbound, <5 words/day'],['Weight','45 kg (54 kg six months ago)'],['Hospitalizations','2 for aspiration pneumonia in 6 months'],['Swallow study','aspiration of thin liquids'],['Oral intake','~25% of meals over 45 minutes'],['Pressure ulcer','stage 2, sacral'],['Advance directive','none'],['Prior statements','\'never wanted to be a vegetable\''],['Surrogate','son, durable power of attorney'],['Religion','lifelong Catholic']],
 ask:'What is the most appropriate counseling?',
 c:[
  ['The ethics committee must decide', 'The proxy decides with medical guidance.'],
  ['Feeding tubes are legally required', 'They are not.'],
  ['Withholding tube feeding is euthanasia', 'Declining medical treatment is not euthanasia.'],
  ['The son\'s own wishes should guide the decision', 'He should use her values (substituted judgment).'],
  ['A feeding tube will prevent aspiration pneumonia', 'It does not prevent aspiration.'],
  ['Explain that feeding tubes in advanced dementia do not prolong life, prevent aspiration or improve comfort, and offer careful hand feeding focused on comfort', 'Correct. Evidence shows PEG tubes in advanced dementia do not improve survival, nutrition, pressure ulcers or aspiration and can cause agitation, restraints and complications. Careful hand feeding for comfort is recommended. The proxy should use substituted judgment (what she would want) and receive support; artificial nutrition is a medical treatment that can be declined.']
 ], a:5,
 k:'Advanced dementia: feeding tubes don\'t prolong life or prevent aspiration; careful hand feeding; proxy uses substituted judgment.'
},
{
 id:'et120', s:'Ethics & communication', d:'Ethics',
 q:'A 71-year-old man with adenocarcinoma of the pancreatic head metastatic to the liver and peritoneum, who stopped chemotherapy 3 weeks ago after progression on two lines, is seen at home by his physician. His prognosis is estimated in weeks: he is bedbound for more than half the day, has lost 16 kg, has a serum albumin of 2.4 mg/dL and a rising bilirubin, and has ascites requiring paracentesis every 10 days. His pain is poorly controlled: he rates constant epigastric and mid-back pain at 8 out of 10 despite oxycodone 10 mg every 6 hours as needed, which he takes inconsistently because he fears addiction and has been told to \'save it for when it gets bad\'; he has not received a long-acting opioid, no adjuvant for his neuropathic back pain, no celiac plexus block has been discussed, and he has not been referred to palliative care or hospice. He sleeps 2 to 3 hours a night because of pain and wakes his wife each time. He has no history of depression, denies pervasive sadness or anhedonia beyond his situation, and scores 7 on a depression screen. With his wife out of the room he says, looking directly at the physician, \'I want you to give me something to end my life now. I don\'t want to be a burden on my family.\' He has full decision-making capacity. His wife, who is 68 and has rheumatoid arthritis, has been providing all personal care, including transfers, alone, and he has mentioned twice that she looks exhausted. The state in which he lives does not permit physician-assisted death.',
 labs:[['Prognosis','weeks'],['Pain score','8/10, constant'],['Analgesia','oxycodone 10 mg q6h prn, taken inconsistently'],['Long-acting opioid','none prescribed'],['Celiac plexus block','not discussed'],['Palliative care / hospice','not referred'],['Sleep','2-3 hours/night'],['Depression screen','7 (mild)'],['Capacity','intact'],['State law','physician-assisted death not legal']],
 ask:'What is the most appropriate initial response?',
 c:[
  ['Arrange an involuntary psychiatric admission', 'Not indicated; explore and support first.'],
  ['Respond with empathy, explore the reasons behind the request (pain, depression, fear of being a burden), and address them through palliative care, symptom control and support, while explaining what you can and cannot do', 'Correct. Requests for hastened death often reflect treatable suffering: uncontrolled pain, depression, loss of control, or feeling like a burden. Explore openly, screen for depression, intensify symptom management, and involve palliative care, chaplaincy and family. Where physician-assisted death is illegal, it cannot be provided; euthanasia is illegal in the U.S. Patients may refuse life-sustaining treatment, and comfort-focused care is always available.'],
  ['Transfer his care to another physician without discussion', 'Abandonment.'],
  ['Prescribe a lethal dose because he has capacity', 'Illegal in his state and does not address his suffering.'],
  ['Increase opioids to a dose intended to cause death', 'Intending death is euthanasia.'],
  ['Tell him the topic cannot be discussed', 'Shuts down communication about suffering.']
 ], a:1,
 k:'Request for hastened death: empathize, explore causes (pain, depression, burden), palliative care; PAD only where legal; euthanasia illegal in U.S.'
},
{
 id:'et121', s:'Ethics & communication', d:'Ethics',
 q:'A 71-year-old man has been in the intensive care unit for 5 weeks after a cardiac arrest with prolonged downtime. He is ventilator-dependent, has had three bouts of ventilator-associated pneumonia, is on dialysis, and neurologic examination and imaging show devastating hypoxic injury with no purposeful response. Two neurologists agree that meaningful recovery is not expected. His son, who is his health care agent, insists on continued full support including chest compressions, saying his father "was a fighter" and that he is waiting for a miracle. The team believes further escalation would not achieve any goal the patient could value. Three family meetings with the attending and a chaplain have not changed the son’s position.',
 ask:'Which is the most appropriate next step?',
 c:[
  ['Extubate the patient because further treatment is futile', 'Withdrawal of life support without process or agreement is not the remedy for an impasse.'],
  ['Write a do-not-resuscitate order over the son’s objection today', 'Entering a unilateral order without the agreed review process bypasses the family’s role and the institution’s safeguards.'],
  ['Continue everything indefinitely without further discussion', 'Silent continuation abandons the question and prolongs treatment no one believes can help.'],
  ['Ask the son to obtain a court order if he wants treatment continued', 'Shifting the burden to litigation precedes rather than follows the institutional review that should come first.'],
  ['Tell the son that his authority as agent is revoked because of his decision', 'An agent is replaced only through a defined process when he is not acting on the patient’s wishes or interests, not by unilateral declaration at the bedside.'],
  ['Continue current support and engage the hospital ethics committee for a formal, process-based review with the family', 'When clinicians and a surrogate reach an impasse over potentially inappropriate treatment, the accepted path is a fair process: continued care meanwhile, a second medical opinion, ethics consultation with the family present, an offer of transfer, and only then consideration of limits. Unilateral withdrawal at the bedside short-circuits that process.']
 ], a:5,
 k:'Disagreement over potentially inappropriate life support is managed by a fair process: continue support, obtain second opinions and ethics consultation, and offer transfer before any unilateral limit.'
},
{
 id:'et122', s:'Ethics & communication', d:'Ethics',
 q:'A third-year fellow is asked by a pharmaceutical company’s medical affairs team to be the first author of a review article on a new anticoagulant. The company explains that a professional writing agency it pays has already produced a complete draft, including the figures and the reference list, and that the fellow may make any changes she wishes. The proposed acknowledgments thank the agency for "editorial assistance" but do not name the company. The fellow did not design, write or analyze anything in the draft, and she would receive an honorarium. Her division chief tells her it is a good way to build a publication record and that "everyone does this."',
 ask:'Which is the most appropriate response by the fellow?',
 c:[
  ['Accept, since she is free to edit the draft and the agency is acknowledged', 'A right to edit is not the same as having contributed, and acknowledging an unnamed agency hides the sponsor’s role.'],
  ['Accept and add her chief as senior author to distribute responsibility', 'Adding an uninvolved senior author compounds the misattribution rather than correcting it.'],
  ['Accept but donate the honorarium to charity', 'Redirecting the payment does not change who actually wrote the article or what readers are told.'],
  ['Decline authorship unless she makes a substantial intellectual contribution, and insist that the company’s role and the writer be disclosed', 'Authorship requires substantial contribution to the work plus approval and accountability for it. Lending a name to a sponsor-written manuscript is ghost authorship and misleads readers about who shaped the content. If she participates, she must do real intellectual work and the sponsor’s and writer’s roles must be named.'],
  ['Ask the journal to publish it anonymously', 'Anonymous publication is not available for this kind of review and sidesteps the accountability authorship carries.'],
  ['Accept as long as the data in the draft are accurate', 'Accuracy does not cure a false account of authorship and sponsorship.']
 ], a:3,
 k:'Authorship requires substantial intellectual contribution and accountability; lending a name to an industry-written manuscript is ghost authorship, and sponsor and writer roles must be disclosed.'
},
{
 id:'et123', s:'Ethics & communication', d:'Behavioral science',
 q:'A 61-year-old man is seen in the oncology clinic 10 days after a colonoscopy and staging workup established a diagnosis of adenocarcinoma of the sigmoid colon with multiple bilobar liver metastases and two small lung nodules. He works as a high school principal, has no other serious illness, walks 3 miles most days and has an excellent performance status; his tumor is microsatellite stable and RAS wild type, making him a candidate for combination chemotherapy with an anti-EGFR antibody, and his oncologist believes he is likely to tolerate treatment well. His wife and his 28-year-old daughter are in the room at his request. After the oncologist explains the stage, that the cancer cannot be cured but can often be controlled for a substantial period, and outlines the proposed first-line regimen, there is a silence. He then leans forward, makes eye contact and says, \'How long do I have?\' The oncologist knows from registry data and recent trials that median overall survival for patients with this disease receiving modern sequential therapy is roughly 2 to 3 years, that perhaps 1 in 5 live beyond 5 years, and that a minority progress rapidly within months, and that for any individual patient the spread around the median is very wide. The patient has not previously discussed his values or goals with the team, has no advance directive, has never asked about hospice, and has mentioned that he had planned to retire in 3 years and to take his wife to Portugal for their fortieth anniversary next spring.',
 labs:[['Stage','metastatic (liver, lung)'],['Performance status','ECOG 0'],['Microsatellite status','stable'],['RAS status','wild type'],['Median survival, similar patients','2-3 years'],['5-year survival','~20%'],['Advance directive','none'],['Prior goals-of-care discussion','none'],['Family present','wife and daughter, at his request'],['Stated plans','retirement in 3 years, trip next spring']],
 ask:'What is the most appropriate response?',
 c:[
  ['First ask what he wants to know and why, then give a range ("many people live 2–3 years, some less, some more"), acknowledge uncertainty and discuss hopes and plans', 'Correct. Prognosis should be shared honestly in a way the patient wants. Explore information preferences first, give realistic ranges rather than a single number, acknowledge uncertainty ("hope for the best, prepare for the worst"), and link to goals of care. Avoid false precision or false reassurance.'],
  ['Give the worst-case scenario only', 'Give a balanced range.'],
  ['Tell him he will be cured with chemotherapy', 'This is false reassurance.'],
  ['Avoid the question because prognosis is uncertain', 'Patients have a right to information.'],
  ['Give an exact number of months', 'False precision misleads.'],
  ['Tell only his family', 'The patient should decide who is told.']
 ], a:0,
 k:'Discussing prognosis: ask preferences, give ranges, acknowledge uncertainty, connect to goals of care.'
},
{
 id:'et124', s:'Ethics & communication', d:'Ethics',
 q:'At the end of an open abdominal hysterectomy for fibroids, the circulating nurse reports that the final laparotomy sponge count is off by one. The surgeon has already begun closing fascia, the patient is hemodynamically stable, and the operating room is running 90 minutes behind. The scrub technician says she is "almost certain" all sponges went into the kick bucket and offers to recount the discarded ones. The surgeon says the abdomen looked clear on her last sweep and asks to proceed with closure so the next case can start.',
 ask:'Which is the most appropriate next step?',
 c:[
  ['Complete the closure and order an abdominal CT scan the next morning', 'Delay to the following day adds radiation and risk with no advantage over imaging now.'],
  ['Complete the closure and recount the discarded sponges afterward', 'A recount of discarded sponges alone cannot exclude an item inside the patient.'],
  ['Stop closure, explore the wound methodically, and obtain an intraoperative radiograph before the patient leaves the operating room if the count cannot be reconciled', 'A count discrepancy is treated as a retained item until proven otherwise. The standard response is to halt closure, perform a systematic wound exploration and recount, and if the count still does not reconcile, image the patient before leaving the room. Schedule pressure and visual inspection alone are not adequate.'],
  ['Complete the closure and obtain an abdominal radiograph in the recovery room', 'Imaging after closure means that a retained sponge requires a second operation to retrieve.'],
  ['Report the discrepancy to the safety committee and proceed with closure', 'Incident reporting is appropriate later, but it does not substitute for resolving the count now.'],
  ['Accept the surgeon’s visual sweep and document that the count was reconciled', 'Documenting an unreconciled count as reconciled is inaccurate and removes the safeguard.']
 ], a:2,
 k:'An unreconciled surgical count is managed intraoperatively: stop closure, explore and recount, and image before the patient leaves the room if the count still does not reconcile.'
},
{
 id:'et125', s:'Ethics & communication', d:'Ethics',
 q:'The parents of a healthy 12-month-old girl bring her to a family medicine clinic for a well-child visit. She was born at term, has met all developmental milestones, is growing along the 60th percentile, and has received all recommended immunizations through 6 months. When the physician reviews the schedule and recommends the measles, mumps and rubella vaccine along with varicella today, the mother says firmly that they have decided against this particular vaccine. She explains that she and her husband read extensively online during the pregnancy, found accounts linking the vaccine to autism, and have a nephew with autism who they were told regressed shortly after his own vaccination. They accepted the earlier vaccines because \'those seemed different\', and they are not opposed to vaccination in principle. They are attentive, loving parents who have brought the child to every scheduled visit, follow the physician\'s advice on feeding and safety, and ask thoughtful questions. The physician is aware that an outbreak of measles is ongoing in an adjacent county, with 34 confirmed cases in the past 6 weeks, several in unvaccinated infants, and that the family attends a large religious congregation and uses a group day care three days a week. The child has no immunodeficiency, no egg allergy, no recent immunoglobulin administration and no contraindication to the vaccine. After the physician presents the evidence, answers their questions without dismissing them, and recommends vaccination clearly, the parents thank him but say they would like to wait, and ask whether they can keep coming to the clinic.',
 labs:[['Age','12 months'],['Growth percentile','60th'],['Development','all milestones met'],['Immunizations to date','complete through 6 months'],['Measles cases, adjacent county','34 in 6 weeks'],['Day care attendance','3 days/week'],['Contraindications to MMR','none'],['Parental stance','vaccine-specific refusal, not global'],['Clinic attendance','every scheduled visit'],['Immune status','normal']],
 ask:'What is the most appropriate next step?',
 c:[
  ['Report the parents to child protective services', 'Routine vaccine refusal is generally not neglect.'],
  ['Vaccinate the child without consent', 'Consent is needed.'],
  ['Agree that the vaccine is risky', 'This is inaccurate.'],
  ['Refuse to discuss further', 'Ongoing discussion may change their mind.'],
  ['Listen to their concerns, give clear evidence that MMR does not cause autism, explain the outbreak risk, and keep caring for the child if they still refuse', 'Correct. Parents may refuse vaccines for children; physicians should provide accurate information respectfully, use presumptive recommendations and motivational interviewing, document the refusal, and continue care (dismissal can leave children without care). Courts may intervene only when a refusal places a child at imminent serious risk; routine vaccine refusal usually does not reach that threshold, though rules vary.'],
  ['Dismiss the family from the practice immediately', 'Keeping the relationship allows future acceptance.']
 ], a:4,
 k:'Pediatric vaccine refusal: listen, give evidence, document refusal, continue care; not usually CPS or court unless imminent serious risk.'
},
{
 id:'et126', s:'Ethics & communication', d:'Behavioral science',
 q:'A 35-year-old woman, gravida 2 para 1, comes for a routine prenatal visit at 28 weeks of gestation. Her pregnancy has been uncomplicated: her blood pressure, weight gain, fundal height and glucose tolerance test are all normal, her anatomy scan was reassuring, and she has no history of preterm birth, autoimmune disease or immunodeficiency. When the obstetrician mentions that today is the right time for tetanus, diphtheria and acellular pertussis vaccination and that the inactivated influenza vaccine is also due as it is October, the patient hesitates. She says she is not against vaccines in general, received all of her own as a child and had the influenza vaccine two seasons ago, but that since becoming pregnant she has felt differently about putting anything into her body; she worries that a vaccine given now could \'reach the baby\' and cause harm, and says she has read conflicting accounts in an online parenting forum and heard from her sister that it is safer to wait until after delivery. She has no allergy to vaccine components, has never had Guillain-Barré syndrome, and has no fever or acute illness today. She adds, looking directly at the obstetrician, that she trusts her and wants to do whatever is best for the baby, but that she does not understand why these particular vaccines cannot wait a few months. Her 3-year-old son had a prolonged coughing illness last winter that was never tested, and she plans to have her mother, who has not had a pertussis booster in decades, stay with them for the first month after delivery.',
 labs:[['Gestational age','28 weeks'],['Blood pressure','112/68 mm Hg'],['Glucose tolerance test','normal'],['Anatomy scan','normal'],['Allergy to vaccine components','none'],['History of Guillain-Barré','none'],['Acute illness today','none'],['Season','October'],['Household contact booster status','grandmother not boosted'],['Prior influenza vaccine','received two seasons ago']],
 ask:'Which communication approach is most effective?',
 c:[
  ['Show graphic pictures of sick babies', 'Fear-based messaging is less effective.'],
  ['Present all vaccines as optional with no recommendation', 'A clear recommendation is more effective.'],
  ['End the discussion if she hesitates', 'Explore concerns instead.'],
  ['Make a clear, presumptive recommendation, ask about her specific concerns, and explain that maternal antibodies protect the newborn', 'Correct. A strong presumptive recommendation ("Today you\'re due for Tdap and flu vaccines") increases uptake. If hesitant, use open-ended questions, acknowledge concerns, and correct misinformation with simple facts: Tdap at 27–36 weeks transfers anti-pertussis IgG across the placenta to protect newborns too young to be vaccinated; inactivated flu vaccine protects mother and infant. Live vaccines (MMR, varicella) are avoided in pregnancy.'],
  ['Tell her that vaccines are given only after delivery', 'Tdap and flu are given during pregnancy.'],
  ['Give MMR as well', 'Live vaccines are avoided in pregnancy.']
 ], a:3,
 k:'Vaccine hesitancy: presumptive recommendation, explore concerns; Tdap at 27–36 weeks (IgG to newborn), inactivated flu; no live vaccines in pregnancy.'
},
{
 id:'gi130', s:'Gastrointestinal', d:'Pathology',
 q:'A 72-year-old woman with known cholelithiasis, documented on ultrasound 2 years ago and managed conservatively, is brought to the emergency department by her daughter after 2 days of worsening right upper quadrant pain with fever and shaking chills. The pain is constant and severe, radiating to the right scapula, and is associated with nausea and two episodes of vomiting. Her daughter noticed yesterday that her eyes looked yellow and that her urine was the color of tea while her stools were pale. Over the past 8 hours she has become progressively confused, first repeating questions and now not recognizing her daughter. She has no history of liver disease, alcohol use, hepatitis, recent travel, new medications, acetaminophen use or prior biliary surgery. On arrival her temperature is 39.4°C, heart rate 124/min, respiratory rate 26/min and blood pressure 82/50 mm Hg, which rises only to 92/56 mm Hg after 2 liters of crystalloid, and her oxygen saturation is 94% on room air. She is lethargic, oriented to person only, with scleral icterus and jaundiced skin, marked right upper quadrant tenderness with voluntary guarding and a positive Murphy sign, and no rebound, ascites, asterixis or stigmata of chronic liver disease; her extremities are warm with a capillary refill of 3 seconds. Right upper quadrant ultrasonography shows a dilated common bile duct of 14 mm with an echogenic shadowing stone at its distal end, multiple gallbladder stones with a wall thickness of 4 mm, and dilated intrahepatic ducts; the liver parenchyma is normal and there is no perihepatic fluid. Blood cultures are drawn and she is started on broad-spectrum antibiotics and vasopressors while the gastroenterology and surgical teams are called.',
 labs:[['Temperature','39.4°C'],['Blood pressure','82/50 mm Hg, fluid-refractory'],['WBC','19,000/mm³ with left shift'],['Total bilirubin','5.8 mg/dL (direct 4.4)'],['Alkaline phosphatase','480 U/L'],['ALT / AST','142 / 118 U/L'],['Lactate','3.9 mmol/L'],['Creatinine','1.9 mg/dL'],['Ultrasound','common bile duct 14 mm with distal stone'],['Mental status','oriented to person only']],
 ask:'What is the most likely diagnosis and the key treatment?',
 c:[
  ['Pancreatic cancer; Whipple procedure', 'Fever and septic shock suggest infection.'],
  ['Acute ascending cholangitis; IV antibiotics and urgent biliary drainage by ERCP', 'Correct. Ascending cholangitis is infection of an obstructed biliary tree, usually from a common bile duct stone, also strictures or tumors. Charcot triad: fever, jaundice, RUQ pain; Reynolds pentad adds hypotension and confusion (septic shock). Organisms: E. coli, Klebsiella, Enterococcus, anaerobes. Treatment: fluids, antibiotics and urgent ERCP with sphincterotomy and stone removal.'],
  ['Primary sclerosing cholangitis; ursodiol', 'This is chronic.'],
  ['Hepatitis A; supportive care', 'Not with a dilated duct and sepsis.'],
  ['Acute cholecystitis; cholecystectomy within a week', 'Cholecystitis has normal bilirubin.'],
  ['Biliary colic; analgesics', 'Fever and jaundice indicate infection.']
 ], a:1,
 k:'Ascending cholangitis: Charcot triad (fever, jaundice, RUQ pain) ± Reynolds pentad (shock, confusion); antibiotics + urgent ERCP.'
},
{
 id:'gi131', s:'Gastrointestinal', d:'Physiology',
 q:'A clinical physiology laboratory studies the determinants of insulin secretion in 12 healthy normal-weight volunteers using a two-day crossover protocol. On day 1, after an overnight fast, each subject ingests 75 g of glucose dissolved in water, and plasma glucose, insulin and C-peptide are sampled every 10 minutes for 3 hours. On day 2, the same subjects receive an intravenous infusion of 20% dextrose whose rate is continuously adjusted by a computer algorithm so as to reproduce, minute by minute, each individual\'s own plasma glucose curve from day 1; the resulting glucose profiles on the two days are superimposable, with matched peak concentrations of 162 mg/dL at 40 minutes and identical areas under the glucose curve. Despite identical glycemia, the insulin response differs markedly: the peak plasma insulin is 94 µU/mL on day 1 versus 38 µU/mL on day 2, and the integrated insulin and C-peptide responses on day 1 are approximately 2.4 times those on day 2, a difference that accounts for about 60% of the total insulin secreted after the oral load. Measurement of two gut peptides shows that their plasma concentrations rise promptly after the oral load, reaching 4- to 6-fold above fasting within 30 minutes, but do not change during the intravenous study; both have very short plasma half-lives of 2 to 7 minutes and are cleaved at the penultimate alanine by a circulating serine protease. Infusing the peptides during the intravenous glucose study restores the larger insulin response, and the amplifying effect disappears when plasma glucose is held at fasting levels. In a separate cohort of patients with type 2 diabetes, an oral drug that inhibits the degrading protease raises the intact peptide concentrations and lowers hemoglobin A1c without causing hypoglycemia.',
 labs:[['Oral glucose load','75 g'],['Peak glucose (both days)','162 mg/dL at 40 minutes'],['Glucose area under curve','identical by design'],['Peak insulin, oral day','94 µU/mL'],['Peak insulin, intravenous day','38 µU/mL'],['Integrated insulin response ratio','2.4-fold oral vs IV'],['Gut peptide rise, oral','4- to 6-fold'],['Gut peptide rise, intravenous','none'],['Peptide half-life','2-7 minutes'],['Effect at fasting glucose','no insulin amplification']],
 ask:'Which explains the greater insulin response to oral glucose?',
 c:[
  ['Gut hormones GLP-1 (from L cells) and GIP (from K cells) amplify glucose-stimulated insulin release', 'Correct. The incretin effect accounts for up to 70% of insulin release after oral glucose. GLP-1 (ileum/colon L cells) and GIP (duodenum/jejunum K cells) act on Gs-coupled receptors on β cells to boost glucose-dependent insulin secretion. GLP-1 also suppresses glucagon, slows gastric emptying and reduces appetite. DPP-4 rapidly degrades incretins; DPP-4 inhibitors (gliptins) prolong them. The incretin effect is reduced in type 2 diabetes.'],
  ['Oral glucose is absorbed faster than IV glucose', 'The glucose curves were matched.'],
  ['IV glucose inhibits insulin release', 'Not true.'],
  ['Gastrin stimulates β cells strongly', 'Not the incretin effect.'],
  ['Secretin directly stimulates insulin', 'Secretin acts on pancreatic ducts.'],
  ['Cholecystokinin is the main incretin', 'CCK is not the main incretin.']
 ], a:0,
 k:'Incretin effect: GLP-1 (L cells) and GIP (K cells) amplify glucose-dependent insulin; DPP-4 degrades them; gliptins inhibit DPP-4.'
},
{
 id:'gi132', s:'Gastrointestinal', d:'Biochemistry',
 q:'A 30-year-old man with celiac disease diagnosed 9 years ago, who has never adhered to a gluten-free diet and continues to eat bread and pasta daily, presents with multiple complaints that have accumulated over 2 years. He passes three to five bulky, pale, greasy, foul-smelling stools a day that float and leave an oily residue, and he has lost 11 kg. He reports that for the past year he has been unable to see well when he walks into a dimly lit room or drives at dusk, taking many minutes to adjust, and his wife has noticed he gropes for light switches. He bruises after minimal contact, with large ecchymoses on his arms and thighs, and bled for 40 minutes after a dental cleaning. He has deep, aching pain in both hips and the lower back that is worse on weight-bearing, and has difficulty rising from a chair. Over the past 8 months he has become unsteady, walking with a wide base and staggering in the dark or when his eyes are closed in the shower. On examination he is thin with temporal wasting; his conjunctivae are dry and lusterless with triangular, foamy, keratinized grey plaques on the bulbar conjunctiva adjacent to the lateral limbus, and the corneas are hazy. He has numerous ecchymoses of varying age with no petechiae, proximal muscle weakness with a waddling gait, and tenderness over the pubic rami and tibiae. Neurologic examination shows absent ankle reflexes, loss of vibration sense at the ankles and knees, impaired joint position sense in the toes, a markedly positive Romberg sign and limb dysmetria. Duodenal biopsy shows total villous atrophy with crypt hyperplasia and intraepithelial lymphocytosis.',
 labs:[['72-hour fecal fat','32 g/day'],['Prothrombin time','26 s (INR 2.4)'],['25-hydroxyvitamin D','8 ng/mL'],['Alkaline phosphatase','412 U/L'],['Calcium / phosphate','8.2 / 2.1 mg/dL'],['Serum vitamin A','0.9 µmol/L (low)'],['Serum vitamin E / lipid ratio','markedly reduced'],['Tissue transglutaminase IgA','>100 U/mL'],['Duodenal biopsy','total villous atrophy'],['Hemoglobin','10.4 g/dL, MCV 74 fL']],
 ask:'Which set of deficiencies best explains his findings?',
 c:[
  ['Copper and selenium', 'Not consistent.'],
  ['Water-soluble B vitamins only', 'Night blindness and prolonged PT point to fat-soluble vitamins.'],
  ['Vitamin C and zinc', 'Not consistent.'],
  ['Iron and folate only', 'These cause anemia, not night blindness or bleeding.'],
  ['Thiamine and niacin', 'Not consistent.'],
  ['Fat-soluble vitamins A, D, E and K from fat malabsorption', 'Correct. Fat malabsorption (celiac, cystic fibrosis, cholestasis, pancreatic insufficiency, short bowel, orlistat) reduces absorption of vitamins A (night blindness, Bitot spots, xerophthalmia), D (osteomalacia, secondary hyperparathyroidism), E (ataxia, neuropathy, hemolysis) and K (bleeding with prolonged PT). Treatment: treat the cause and give water-miscible supplements.']
 ], a:5,
 k:'Fat malabsorption → ↓ A (night blindness, Bitot spots), D (osteomalacia), E (ataxia, hemolysis), K (↑ PT).'
},
{
 id:'gi133', s:'Gastrointestinal', d:'Pathology',
 q:'An 80-year-old woman is brought to the emergency department after 3 days of colicky central abdominal pain, repeated vomiting and progressive distension. The pain comes in waves lasting a few minutes with pain-free intervals, and she has vomited 10 times, the vomitus becoming thicker and feculent in odor over the past day. She has passed no flatus for 24 hours and no stool for 2 days. She has a 10-year history of symptomatic cholelithiasis with multiple episodes of biliary colic and one admission 4 months ago for acute cholecystitis treated with antibiotics alone because she declined surgery; during that admission ultrasound reported a contracted, thick-walled gallbladder containing several stones, the largest measuring 3.4 cm. She has had no fever, jaundice or dark urine during this illness, and has had no previous abdominal operations, no hernia repairs and no known malignancy. On examination her temperature is 37.2°C, heart rate 108/min and blood pressure 118/70 mm Hg with dry mucous membranes. The abdomen is distended and tympanitic with high-pitched, tinkling bowel sounds and intermittent rushes, with mild diffuse tenderness but no guarding, rebound or palpable mass; there is no groin hernia on careful examination of both inguinal and femoral regions, and rectal examination shows an empty, collapsed rectum. Supine and upright abdominal radiographs show multiple dilated loops of small bowel up to 4.5 cm with air-fluid levels and a paucity of colonic gas, together with branching lucencies projected over the central liver in the distribution of the biliary tree, and a 3.5 cm rounded, laminated calcific density overlying the right lower quadrant that was not present on a radiograph taken 4 months ago.',
 labs:[['Temperature','37.2°C'],['Heart rate','108/min'],['WBC','12,800/mm³'],['Total bilirubin','1.0 mg/dL'],['Alkaline phosphatase','102 U/L'],['Lactate','1.8 mmol/L'],['Bowel sounds','high-pitched and tinkling'],['Radiograph','dilated small bowel with air-fluid levels'],['Biliary tree','branching lucencies (pneumobilia)'],['Right lower quadrant','3.5 cm laminated calcific density']],
 ask:'What is the most likely mechanism of her obstruction?',
 c:[
  ['Adhesions from prior surgery', 'Air in the biliary tree and an ectopic stone point to gallstone ileus.'],
  ['Volvulus of the sigmoid colon', 'That causes a coffee-bean sign.'],
  ['A large gallstone eroded through a cholecystoenteric fistula into the bowel and lodged at the ileocecal valve', 'Correct. Gallstone ileus (more common in elderly women) occurs when a stone >2.5 cm passes through a fistula between the gallbladder and duodenum and obstructs the narrowest part of the small bowel, the terminal ileum. Rigler triad: small bowel obstruction, pneumobilia and an ectopic gallstone. Treatment: enterolithotomy.'],
  ['Incarcerated hernia', 'Not consistent with pneumobilia.'],
  ['Paralytic ileus from hypokalemia', 'Not mechanical.'],
  ['Colon cancer', 'Not consistent with pneumobilia.']
 ], a:2,
 k:'Gallstone ileus: cholecystoenteric fistula, stone lodges at ileocecal valve; Rigler triad (SBO, pneumobilia, ectopic stone).'
},
{
 id:'gi134', s:'Gastrointestinal', d:'Microbiology',
 q:'A 60-year-old man with alcohol-related cirrhosis, Child-Pugh class B, and hereditary hemochromatosis treated irregularly with phlebotomy, presents to a Gulf Coast emergency department in late July with 18 hours of fever, rigors, prostration and severe pain in both lower legs. The previous evening he ate a dozen raw oysters at a coastal restaurant; he has no open wounds, has not waded in seawater and has not handled fish or crabs. The leg pain began about 12 hours after the meal as a burning discomfort and has become excruciating, waking him from sleep and out of proportion to the appearance of the skin. On arrival his temperature is 39.3°C, heart rate 128/min, blood pressure 84/48 mm Hg that improves only transiently with 3 liters of crystalloid, and respiratory rate 28/min. He is confused and oriented only to person. Examination of both legs shows diffuse, dusky, erythematous and violaceous patches extending from the ankles to the mid-thighs, exquisite tenderness, and multiple tense hemorrhagic bullae ranging from 1 to 6 cm that have appeared and enlarged over the past 6 hours, several having ruptured to leave dusky ulcerated bases; there is no crepitus and no visible wound of entry. He has ascites, spider angiomata and palmar erythema. Blood cultures drawn at presentation and cultures of bullous fluid grow, within 12 hours, a curved, comma-shaped, oxidase-positive gram-negative rod that is lactose-fermenting on TCBS agar and whose growth is markedly enhanced in media containing 1% to 6% sodium chloride and absent in salt-free media. Surgical exploration shows necrosis of fascia and subcutaneous tissue requiring extensive debridement.',
 labs:[['Temperature','39.3°C'],['Blood pressure','84/48 mm Hg, fluid-refractory'],['WBC','2,900/mm³ with bandemia'],['Platelets','62,000/mm³'],['Lactate','6.2 mmol/L'],['Ferritin','1,840 ng/mL'],['Transferrin saturation','88%'],['Blood and bulla cultures','curved oxidase-positive gram-negative rod'],['Growth requirement','enhanced in 1-6% NaCl'],['Exposure','raw Gulf oysters, 24 hours prior']],
 ask:'Which organism is most likely, and why was he at high risk?',
 c:[
  ['Aeromonas; freshwater exposure', 'Not from raw oysters.'],
  ['Vibrio cholerae; low stomach acid', 'Cholera causes watery diarrhea without bullae.'],
  ['Listeria; pregnancy', 'Listeria is gram-positive.'],
  ['Campylobacter; poultry', 'Not consistent.'],
  ['Vibrio vulnificus; iron overload and liver disease favor its growth and impair clearance', 'Correct. Vibrio vulnificus lives in warm seawater and shellfish; it causes severe wound infections (necrotizing fasciitis) and primary septicemia after raw oyster ingestion, especially in people with liver disease or iron overload (hemochromatosis). Mortality is high. Treatment: doxycycline plus a third-generation cephalosporin and surgical debridement. V. parahaemolyticus causes self-limited gastroenteritis from seafood; V. cholerae causes rice-water diarrhea.'],
  ['Vibrio parahaemolyticus; immunosuppression', 'This usually causes gastroenteritis.']
 ], a:4,
 k:'Vibrio vulnificus: raw oysters/seawater wounds; sepsis with hemorrhagic bullae in liver disease/iron overload; doxycycline + ceftriaxone, debridement.'
},
{
 id:'gi135', s:'Gastrointestinal', d:'Anatomy',
 q:'A 2-day-old boy born at 37 weeks to a 38-year-old mother begins vomiting after every feed. The vomitus is forceful, non-projectile and uniformly bile-stained green, and he has now had eight such episodes in 24 hours with progressively poorer feeding and 9% weight loss. The pregnancy was complicated by polyhydramnios noted from 28 weeks with an amniotic fluid index of 29 cm requiring one amnioreduction, and a second-trimester ultrasound was reported as showing a \'possible double bubble\' with a thickened nuchal fold. At birth he had hypotonia, a flat facial profile with upslanting palpebral fissures and epicanthal folds, a single transverse palmar crease bilaterally, a wide sandal gap and a harsh systolic murmur; a rapid fluorescence in situ hybridization study has confirmed trisomy 21, and echocardiography shows a complete atrioventricular septal defect. On examination the epigastrium is fullness but the lower abdomen is scaphoid and soft, there is no tenderness, guarding, erythema or discoloration of the abdominal wall, bowel sounds are present, and the anus is patent with meconium having been passed twice. A nasogastric tube drains 60 mL of bilious fluid. Plain abdominal radiography shows a markedly dilated stomach and a dilated proximal duodenum forming a classic double-bubble appearance, with a modest amount of gas scattered distally throughout the small bowel and colon rather than a gasless abdomen. An upper gastrointestinal contrast study shows the duodenojejunal flexure in the normal position to the left of the midline at the level of the duodenal bulb with no corkscrew appearance, excluding malrotation with midgut volvulus. At laparotomy a firm collar of pancreatic tissue, continuous with the head of the pancreas, is found completely encircling and constricting the second part of the duodenum.',
 labs:[['Vomitus','bilious, after every feed'],['Weight loss','9% of birth weight'],['Amniotic fluid index','29 cm (polyhydramnios)'],['Karyotype (FISH)','trisomy 21'],['Echocardiogram','complete atrioventricular septal defect'],['Abdominal radiograph','double bubble with distal gas'],['Upper GI series','normal duodenojejunal flexure position'],['Nasogastric output','60 mL bilious'],['Anus / meconium','patent / passed'],['Operative finding','pancreatic ring encircling second part of duodenum']],
 ask:'Which embryologic error explains this finding?',
 c:[
  ['Hypertrophy of the pyloric muscle', 'That causes nonbilious vomiting at 2–6 weeks.'],
  ['Failure of duodenal recanalization', 'That is duodenal atresia.'],
  ['Failure of the dorsal and ventral ducts to fuse', 'That is pancreas divisum.'],
  ['Failure of neural crest migration', 'That is Hirschsprung disease.'],
  ['Malrotation with volvulus', 'Volvulus is a twist of the midgut, not a pancreatic ring.'],
  ['Abnormal rotation of a bifid ventral pancreatic bud that forms a ring around the duodenum', 'Correct. Annular pancreas results when the ventral bud splits and its two parts migrate around the duodenum, fusing with the dorsal bud and encircling it. It causes duodenal obstruction (double bubble, polyhydramnios) and is associated with Down syndrome. Duodenal atresia (failed recanalization) is also linked to Down syndrome and shows a double bubble without distal gas.']
 ], a:5,
 k:'Annular pancreas: ventral bud encircles duodenum → obstruction (double bubble), Down syndrome; duodenal atresia = failed recanalization.'
},
{
 id:'gi136', s:'Gastrointestinal', d:'Pathology',
 q:'A 41-year-old man presents to the emergency department with 14 hours of severe, constant epigastric pain that began the morning after a weekend during which he drank approximately 20 standard drinks a day. The pain radiates directly through to the mid-back, is unrelieved by antacids, and he finds partial relief only by sitting up and leaning forward or lying in a knee-chest position; he has vomited eight times without relief of the pain and cannot keep down liquids. He has no history of gallstones, has had no prior episodes, takes no medications known to cause pancreatitis, has no family history of pancreatic disease, and has had no recent trauma, endoscopic procedure or mumps exposure. On examination he is restless and diaphoretic, with a temperature of 37.9°C, heart rate 118/min, blood pressure 108/68 mm Hg and respiratory rate 24/min. There is marked epigastric tenderness with voluntary guarding but no rebound, hypoactive bowel sounds, and no jaundice, palpable mass, flank discoloration or periumbilical ecchymosis. Serum lipase is 2,100 U/L and amylase 1,480 U/L, with a normal total bilirubin and alkaline phosphatase, a triglyceride level of 180 mg/dL and a corrected calcium that is normal on admission; right upper quadrant ultrasound shows no gallstones, no biliary sludge and a normal common bile duct. Contrast-enhanced CT performed on day 2 for persistent pain shows a diffusely enlarged, edematous pancreas with homogeneous enhancement of the entire gland, extensive peripancreatic fat stranding and small volumes of acute peripancreatic fluid, without necrosis, pseudocyst or vascular complication. On the morning of day 2 his total calcium is 7.6 mg/dL with an albumin of 4.0 g/dL and an ionized calcium of 0.98 mmol/L, and he reports perioral tingling with a positive Chvostek sign; his magnesium, phosphate and parathyroid hormone are normal.',
 labs:[['Lipase','2,100 U/L'],['Amylase','1,480 U/L'],['Total calcium (day 2)','7.6 mg/dL'],['Ionized calcium','0.98 mmol/L'],['Albumin','4.0 g/dL'],['Magnesium / phosphate / PTH','normal'],['Triglycerides','180 mg/dL'],['Bilirubin / alkaline phosphatase','normal'],['Ultrasound','no gallstones or duct dilation'],['CT','edematous pancreas, fat stranding, no necrosis']],
 ask:'Which mechanism best explains this condition and the low calcium?',
 c:[
  ['Increased amylase binds calcium', 'Fat necrosis binds calcium.'],
  ['Trypsin is activated only in the duodenum', 'In pancreatitis it activates inside the pancreas.'],
  ['Pancreatic islet destruction causes hypocalcemia', 'Islets do not regulate calcium.'],
  ['Calcitonin excess', 'Not the mechanism.'],
  ['Premature activation of trypsin within the pancreas triggers autodigestion; released lipase causes fat necrosis that binds calcium (saponification)', 'Correct. Acute pancreatitis: trypsinogen activation to trypsin inside acinar cells activates other enzymes, causing autodigestion, inflammation and fat necrosis. Causes (I GET SMASHED): idiopathic, gallstones, ethanol, trauma, steroids, mumps, autoimmune, scorpion sting, hypercalcemia/hypertriglyceridemia, ERCP, drugs. Diagnosis needs 2 of 3: typical pain, lipase >3× normal, imaging. Hypocalcemia is a marker of severity. Complications: pseudocyst, necrosis, ARDS, DIC.'],
  ['Hypercalcemia from PTH release', 'Calcium is low.']
 ], a:4,
 k:'Acute pancreatitis: intrapancreatic trypsin activation → autodigestion; fat necrosis binds Ca (hypocalcemia); gallstones, alcohol, ↑ TG, ↑ Ca, drugs.'
},
{
 id:'gi137', s:'Gastrointestinal', d:'Physiology',
 q:'A 58-year-old man with Child-Pugh class B cirrhosis from alcohol use disorder and hepatitis C, abstinent for 1 year, is brought to the emergency department by his wife because of 2 days of increasing confusion and somnolence. She reports that he became disoriented about the day and the place, slept through most of yesterday, and this morning could not find his way to the bathroom in his own home; two nights ago he passed three black, tarry, foul-smelling stools, and yesterday he vomited a small amount of coffee-ground material. He has not missed any medications, has taken no new sedatives, opioids, benzodiazepines or diuretics, has had no fever, cough, dysuria or abdominal pain, and has not been constipated. On examination his temperature is 36.8°C, heart rate 104/min, blood pressure 102/62 mm Hg with a 14 mm Hg postural drop, and he is drowsy but rousable, oriented only to person, with slowed responses and inattention; he cannot recite the months backward. When he holds his arms outstretched with wrists extended and fingers spread, there are irregular, sudden, non-rhythmic flexion movements at the wrists and metacarpophalangeal joints with rapid return to position, occurring several times a minute on both sides. There is no focal neurologic deficit, no neck stiffness, no papilledema and no seizure activity, and his pupils are 3 mm and reactive. He has spider angiomata, palmar erythema, gynecomastia and moderate ascites with a fluid wave, and the rectal examination shows melena. Diagnostic paracentesis shows 120 polymorphonuclear cells/µL and a negative culture. He is started on an oral non-absorbable disaccharide titrated to three soft stools a day, together with a poorly absorbed oral antibiotic, and the gastroenterology team is called for endoscopy.',
 labs:[['Ammonia','142 µmol/L'],['Hemoglobin','8.4 g/dL (11.6 three weeks ago)'],['BUN / creatinine','48 / 1.2 mg/dL'],['INR','1.8'],['Albumin','2.6 g/dL'],['Total bilirubin','3.4 mg/dL'],['Sodium','131 mEq/L'],['Ascitic PMN count','120/µL, culture negative'],['Rectal examination','melena'],['Asterixis','present bilaterally']],
 ask:'How does the sugar help?',
 c:[
  ['Colonic bacteria ferment lactulose to acids that convert NH3 to NH4+, which is trapped in the gut and excreted', 'Correct. Hepatic encephalopathy results when ammonia and other toxins bypass the failing liver (portosystemic shunting) and reach the brain, where astrocytes convert ammonia to glutamine (swelling, altered neurotransmission). Triggers: GI bleeding (protein load), infection, constipation, sedatives, hypokalemia, alkalosis, dehydration. Lactulose acidifies the colon and is a laxative; rifaximin reduces ammonia-producing bacteria.'],
  ['It inhibits glutamine synthesis in the brain', 'Not the mechanism.'],
  ['It alkalinizes the colon', 'It acidifies the colon.'],
  ['It increases hepatic urea cycle activity', 'Not the mechanism.'],
  ['It slows bowel transit', 'It speeds transit.'],
  ['It is absorbed and binds ammonia in the blood', 'Lactulose is not absorbed.']
 ], a:0,
 k:'Hepatic encephalopathy: ammonia bypasses liver (triggers: GI bleed, infection, constipation, sedatives); lactulose traps NH4+; rifaximin.'
},
{
 id:'gi138', s:'Gastrointestinal', d:'Histology',
 q:'A pathology student is given two hematoxylin and eosin-stained sections of normal gastrointestinal mucosa taken from the same adult at autopsy and asked to identify each and to account for the structural differences in functional terms. Biopsy A shows the mucosal surface thrown into tall, slender, finger-like and leaf-shaped projections averaging 600 µm in height with a core of lamina propria containing a central lacteal, capillaries and strands of smooth muscle; the surface is covered by tall columnar cells with basally placed nuclei and a prominent, strongly periodic acid-Schiff-positive apical border that on electron microscopy consists of densely packed microvilli with a filamentous glycocalyx. Scattered among them are goblet cells comprising about 10% of the surface epithelium, and between the projections are simple tubular crypts whose bases contain cells packed with large eosinophilic apical granules as well as occasional enteroendocrine cells. The villus-to-crypt height ratio is approximately 4 to 1, and the submucosa in one field contains coiled mucous glands. Biopsy B shows a completely flat mucosal surface with no projections of any kind, perforated by closely packed, straight, non-branching tubular crypts that extend from the surface to the muscularis mucosae like test tubes in a rack; both the surface epithelium and the crypts are heavily populated by goblet cells comprising more than 40% of the epithelial population, the surface columnar cells have a thin and inconspicuous apical specialization, and no granule-rich cells are present at the crypt bases. The lamina propria in B contains scattered lymphoid aggregates, and the outer muscle layer in the adjacent full-thickness section is gathered into three discrete longitudinal bands.',
 labs:[['Biopsy A surface','tall finger-like projections, ~600 µm'],['Biopsy A apical specialization','dense microvilli with glycocalyx'],['Biopsy A goblet cells','~10% of surface epithelium'],['Biopsy A crypt base','granule-rich cells present'],['Biopsy A villus-to-crypt ratio','4:1'],['Biopsy B surface','entirely flat, no projections'],['Biopsy B crypts','straight, non-branching, test-tube-like'],['Biopsy B goblet cells','>40% of epithelium'],['Biopsy B crypt base','no granule-rich cells'],['Adjacent muscle layer in B','three longitudinal bands']],
 ask:'Which statement about these biopsies is most accurate?',
 c:[
  ['The colon has Paneth cells in abundance', 'Paneth cells are mainly small intestine.'],
  ['A is esophagus', 'Esophagus has stratified squamous epithelium.'],
  ['The colon has more villi than the ileum', 'The colon lacks villi.'],
  ['A is small intestine (villi increase surface area for nutrient absorption); B is colon (crypts without villi, many goblet cells, water absorption)', 'Correct. Small intestine has villi, microvilli (brush border with disaccharidases), crypts of Lieberkühn with Paneth cells and stem cells. Duodenum has Brunner glands; ileum has Peyer patches. The colon lacks villi; its crypts are rich in goblet cells, and it absorbs water and electrolytes. Villous atrophy with crypt hyperplasia suggests celiac disease.'],
  ['B is stomach', 'Stomach has gastric pits and glands.'],
  ['A is colon and B is small intestine', 'Reversed.']
 ], a:3,
 k:'Small intestine: villi, brush border, crypts, Paneth cells; colon: no villi, crypts with many goblet cells, water absorption.'
},
{
 id:'gi139', s:'Gastrointestinal', d:'Pathology',
 q:'A 50-year-old man who has drunk a pint of spirits daily for 25 years presents with 3 years of recurrent epigastric pain. The pain is dull and boring, radiates straight through to the mid-back, is worse 30 minutes after eating and when lying flat, is partly relieved by sitting forward and by curling up, and has led to five emergency department visits over the past 2 years, on three of which his lipase was normal and on two mildly elevated. Over the past year the pain has become almost constant at a lower intensity. He also reports passing bulky, pale, greasy stools that float, leave an oily film on the water and are difficult to flush, two or three times daily, and he has lost 14 kg over 18 months despite a reasonable appetite; he avoids fatty food because it worsens both the pain and the stools. Three months ago he was found to have a fasting glucose of 212 mg/dL and a hemoglobin A1c of 8.9% and was started on insulin, with one episode of symptomatic hypoglycemia. He has had no jaundice, fever, melena or vomiting. On examination he is thin and sarcopenic with temporal wasting, has mild epigastric tenderness without guarding or a palpable mass, no jaundice, no ascites, no stigmata of chronic liver disease and no palpable gallbladder. Contrast-enhanced CT of the abdomen shows an atrophic pancreas studded with coarse, scattered intraductal and parenchymal calcifications throughout the head, body and tail, with a markedly dilated and irregular, beaded main pancreatic duct measuring up to 9 mm with alternating strictures and dilations in a chain-of-lakes configuration, and no mass, pseudocyst, biliary dilation or vascular encasement; magnetic resonance cholangiopancreatography confirms these findings.',
 labs:[['Lipase','38 U/L (normal)'],['Fecal elastase','<50 µg/g'],['72-hour fecal fat','24 g/day'],['Hemoglobin A1c','8.9%'],['Fasting glucose','212 mg/dL'],['Total bilirubin','0.8 mg/dL'],['Alkaline phosphatase','96 U/L'],['CA 19-9','22 U/mL'],['CT','diffuse pancreatic calcification, beaded duct'],['Weight change','−14 kg over 18 months']],
 ask:'Which statement about this condition is most accurate?',
 c:[
  ['The condition is reversible with abstinence', 'Fibrosis is irreversible.'],
  ['Irreversible fibrosis destroys acinar and islet tissue, causing exocrine insufficiency (steatorrhea) and endocrine insufficiency (diabetes); lipase may be normal', 'Correct. Chronic pancreatitis: alcohol is the most common adult cause (also cystic fibrosis in children, genetic and autoimmune causes, smoking). Features: chronic pain, calcifications, "chain of lakes" duct, steatorrhea with fat-soluble vitamin deficiency, and diabetes. Lipase is often normal because little tissue remains; fecal elastase is low. Treatment: abstinence, pancreatic enzyme replacement, pain control. Risk of pancreatic adenocarcinoma rises.'],
  ['Steatorrhea comes from bile acid loss', 'It comes from lipase deficiency.'],
  ['Lipase is typically markedly elevated', 'It is often normal because little tissue remains.'],
  ['Calcifications indicate acute pancreatitis', 'They indicate chronic pancreatitis.'],
  ['Diabetes is unrelated to pancreatitis', 'Islet destruction causes diabetes.']
 ], a:1,
 k:'Chronic pancreatitis: alcohol, fibrosis, calcifications, chain-of-lakes duct; steatorrhea + diabetes; lipase often normal; enzyme replacement.'
},
{
 id:'gi140', s:'Gastrointestinal', d:'Microbiology',
 q:'A 7-year-old girl living in a rural village in Central America is brought to a clinic because of 4 months of increasing tiredness, pallor and breathlessness when she walks uphill to school. Her family has no indoor plumbing, the yard is used for defecation, and she and her siblings walk barefoot. She has a craving for soil, which she eats most days, and her mother reports an itchy rash on the soles of both feet several months ago. On examination she is pale with conjunctival pallor and a soft systolic flow murmur, with koilonychia and angular cheilitis; her abdomen is soft without hepatosplenomegaly and there is no lymphadenopathy, rash or edema. Her hemoglobin is 6.8 g/dL with a mean corpuscular volume of 62 fL, a ferritin of 4 ng/mL, a transferrin saturation of 4% and an absolute eosinophil count of 1,480/mm³; her stool is positive for occult blood. Microscopic examination of a direct stool smear and a Kato-Katz preparation shows numerous oval eggs, 60 by 40 µm, with a thin, smooth, colorless shell and a segmented 4- to 8-cell embryo within, separated from the shell by a clear space. Her 5-year-old brother, examined the same day, has 2 weeks of crampy periumbilical pain, intermittent abdominal distension and reduced appetite, and 3 days ago his mother saw him pass, from the rectum, a cream-colored, cylindrical, tapered worm about 22 cm long, which she brought in a jar. He also had a dry cough with wheeze and transient patchy pulmonary opacities on a chest radiograph taken 6 weeks ago, at which time his eosinophil count was 2,100/mm³. His stool microscopy shows rounded, thick-shelled eggs 60 µm across with a coarse, bumpy, mammillated albuminous outer coat stained bile-brown.',
 labs:[['Girl\'s hemoglobin','6.8 g/dL'],['Girl\'s MCV','62 fL'],['Girl\'s ferritin','4 ng/mL'],['Girl\'s eosinophils','1,480/mm³'],['Girl\'s stool occult blood','positive'],['Girl\'s eggs','thin-shelled oval, segmented embryo'],['Boy\'s passed worm','22 cm, cylindrical, tapered'],['Boy\'s eggs','thick knobby mammillated shell'],['Boy\'s prior chest radiograph','transient patchy opacities'],['Boy\'s eosinophils (6 weeks ago)','2,100/mm³']],
 ask:'Which statement about these infections is most accurate?',
 c:[
  ['Ascaris causes iron deficiency through blood sucking', 'Hookworm does.'],
  ['Neither causes eosinophilia', 'Tissue-migrating helminths cause eosinophilia.'],
  ['The girl has hookworm (larvae penetrate skin, adults suck blood causing iron deficiency); the boy has Ascaris (eggs ingested, larvae migrate through lungs); both are treated with albendazole', 'Correct. Hookworms (Necator, Ancylostoma) enter through skin of bare feet, migrate through lungs and attach to the small intestine, causing blood loss and iron deficiency anemia. Ascaris lumbricoides is acquired by eating eggs (knobby shell), larvae migrate through lungs (Löffler syndrome) and large adults can cause bowel or biliary obstruction. Both are treated with benzimidazoles (albendazole, mebendazole).'],
  ['Both were infected by skin penetration', 'Ascaris eggs are ingested.'],
  ['Hookworm eggs have knobby shells', 'Ascaris eggs are knobby.'],
  ['Both are treated with praziquantel', 'Praziquantel treats flukes and tapeworms.']
 ], a:2,
 k:'Hookworm: skin penetration, blood loss → iron deficiency; Ascaris: ingested eggs (knobby), lung migration (Löffler), obstruction; albendazole/mebendazole.'
},
{
 id:'gp138', s:'General principles', d:'Biochemistry',
 q:'A laboratory investigates how eukaryotic cells dispose of misfolded and damaged proteins. Cells are pulse-labeled and a temperature-sensitive misfolded reporter protein is tracked. On shift to the non-permissive temperature the reporter is rapidly modified by covalent attachment of chains of a highly conserved 76-amino-acid protein, linked through the carboxy-terminal glycine of one molecule to the epsilon-amino group of lysine 48 of the next, generating chains of four or more subunits. Modified substrates are then delivered to a large, barrel-shaped, multisubunit 26S complex comprising a hollow 20S catalytic core of four stacked heptameric rings whose interior beta subunits bear threonine protease active sites, capped at each end by a 19S regulatory particle containing AAA-ATPases that recognize the chain, remove it for recycling, unfold the substrate and thread it into the lumen; degradation requires ATP hydrolysis and yields short peptides. Substrate selection is conferred by a three-enzyme cascade in which an activating enzyme charges the tag in an ATP-dependent manner, a conjugating enzyme carries it, and a large family of ligases provides substrate specificity. In a translational arm, the investigators treat cultured multiple myeloma cells, which secrete large quantities of immunoglobulin and therefore carry a heavy load of misfolded protein, with a boronic acid dipeptide that reversibly inhibits the chymotrypsin-like activity of the catalytic core; the cells accumulate polyubiquitinated immunoglobulin light chains, mount a terminal unfolded protein response with CHOP induction, and undergo apoptosis at concentrations that spare non-secretory cell lines.',
 labs:[['Tag protein size','76 amino acids'],['Chain linkage','Lysine 48 to C-terminal glycine'],['Minimum chain length for targeting','4 subunits'],['Degradation complex','26S (20S core + 19S caps)'],['Catalytic residue type','Threonine'],['ATP requirement','Yes, for unfolding and translocation'],['Enzyme cascade','Activating, conjugating, ligase'],['Myeloma cells after boronic acid dipeptide','Polyubiquitinated light chains accumulate'],['Unfolded protein response','CHOP induced'],['Non-secretory cell lines','Largely spared']],
 ask:'Which statement about this pathway is most accurate?',
 c:[
  ['Ubiquitin ligases tag proteins with polyubiquitin for degradation by the 26S proteasome; proteasome inhibitors such as bortezomib kill myeloma cells', 'Correct. The ubiquitin-proteasome system degrades short-lived, damaged and misfolded proteins (E1 activating, E2 conjugating, E3 ligase enzymes tag them). Myeloma cells make large amounts of protein and depend on it; bortezomib and carfilzomib cause ER stress and apoptosis. Defects in the pathway are linked to Parkinson disease (parkin is an E3 ligase) and Angelman syndrome (UBE3A). Lysosomes and autophagy handle long-lived proteins and organelles.'],
  ['Misfolded proteins are exported by exocytosis', 'Not the main pathway.'],
  ['Proteasome inhibitors stimulate myeloma growth', 'They cause apoptosis.'],
  ['Ubiquitin targets proteins to the nucleus', 'It targets them for degradation.'],
  ['Lysosomes degrade ubiquitinated proteins without ATP', 'The proteasome uses ATP.'],
  ['Mannose-6-phosphate tags proteins for proteasomes', 'M6P targets enzymes to lysosomes.']
 ], a:0,
 k:'Ubiquitin-proteasome: E1/E2/E3 tag proteins → 26S proteasome (ATP); bortezomib in myeloma; parkin and UBE3A are E3 ligases.'
},
{
 id:'gp139', s:'General principles', d:'Microbiology',
 q:'An infectious disease lecture on zoonotic infections presents four patients seen at the same referral center over a month. The first is a 29-year-old veterinary assistant with 3 weeks of low-grade fever, malaise and a tender, 3-cm right epitrochlear lymph node with overlying erythema; 2 weeks before onset she was scratched on the right forearm by a 6-month-old kitten from a shelter, and a 5-mm erythematous papule formed at the scratch site and crusted over. Her node aspirate shows suppurative granulomas with stellate microabscesses and pleomorphic bacilli on Warthin-Starry silver stain. The second is a 47-year-old hunter in Arkansas with abrupt fever to 39.4 C, headache and a painful 1.5-cm ulcer with a raised, indurated border on the right index finger, with tender right axillary adenopathy; 4 days before onset he skinned and dressed several wild rabbits bare-handed. His blood cultures are negative on routine media and the laboratory requests cysteine-supplemented media and biosafety level 3 handling. The third is a 38-year-old dairy worker in the Central Valley with 6 weeks of undulating fevers that peak in the evening and resolve by morning, drenching sweats with a peculiar musty odor, arthralgias, low back pain and hepatosplenomegaly; he drinks unpasteurized milk and eats fresh soft cheese from his own herd, and a sacroiliac radiograph shows erosive change. The fourth is a 44-year-old municipal sewer maintenance worker with abrupt fever, severe calf and lumbar myalgia, striking conjunctival suffusion without purulent discharge, jaundice with a bilirubin of 14 mg/dL, acute kidney injury and thrombocytopenia after wading through standing water in rat-infested tunnels.',
 labs:[['Patient 1 node aspirate','Stellate microabscesses, Warthin-Starry positive bacilli'],['Patient 1 exposure','Kitten scratch, 2 weeks prior'],['Patient 2 lesion','Indurated finger ulcer with axillary adenopathy'],['Patient 2 culture requirement','Cysteine-supplemented media, BSL-3'],['Patient 3 fever pattern','Undulant, evening peaks'],['Patient 3 exposure','Unpasteurized milk and soft cheese'],['Patient 3 imaging','Erosive sacroiliitis'],['Patient 4 examination','Conjunctival suffusion without discharge'],['Patient 4 bilirubin','14 mg/dL (0.2-1.2)'],['Patient 4 exposure','Standing water, rat-infested tunnels']],
 ask:'Which pairing of animal exposure and organism is correct?',
 c:[
  ['Rat urine → Yersinia pestis', 'Plague is from fleas.'],
  ['Cat scratch → Bartonella henselae; rabbit → Francisella tularensis; raw milk → Brucella; rat urine → Leptospira', 'Correct. Zoonoses: Bartonella (cat scratch disease, bacillary angiomatosis in AIDS), Francisella (tularemia from rabbits, ticks, deer flies), Brucella (unpasteurized dairy; undulant fever), Leptospira interrogans (water contaminated by rat urine; Weil disease with jaundice and renal failure), Pasteurella (cat/dog bites), Yersinia pestis (fleas, rodents), Coxiella (livestock birth products), Borrelia (Ixodes ticks).'],
  ['Cat scratch → Pasteurella; rabbit → Brucella', 'Pasteurella causes bite cellulitis; Brucella comes from dairy.'],
  ['Rabbit → Coxiella; cat scratch → Francisella', 'Incorrect.'],
  ['Raw milk → Leptospira; rat urine → Brucella', 'Reversed.'],
  ['Cat scratch → Toxoplasma', 'Toxoplasma comes from cat feces.']
 ], a:1,
 k:'Zoonoses: Bartonella (cat scratch), Francisella (rabbits, ticks), Brucella (dairy), Leptospira (rat urine), Pasteurella (bites), Y. pestis (fleas), Coxiella (livestock).'
},
{
 id:'gp140', s:'General principles', d:'Pharmacology',
 q:'A 44-year-old man with advanced HIV (CD4 count 22/µL) has had painful, enlarging perianal ulcers for 6 weeks. Viral PCR of the ulcer base is positive for herpes simplex virus type 2. He has taken high-dose oral valacyclovir and then IV acyclovir for 2 weeks without improvement. Viral resistance testing shows a mutation that causes loss of thymidine kinase activity in the virus. He is started on a different IV antiviral. Two weeks later the ulcers are healing, but his creatinine has risen from 0.9 to 1.7 mg/dL, and he reports tingling around his mouth. His total serum calcium is normal, but ionized calcium is low and serum magnesium is low.',
 ask:'Which drug was most likely started, and why does it work against this virus?',
 c:[
  ['Oseltamivir, which blocks viral neuraminidase', 'Oseltamivir treats influenza.'],
  ['Ganciclovir, which is activated by the viral UL97 kinase', 'Ganciclovir activation in HSV-infected cells also depends on thymidine kinase, and its main toxicity is marrow suppression.'],
  ['Letermovir, which inhibits the CMV terminase complex', 'Letermovir works only against CMV.'],
  ['Valganciclovir at a higher dose to overcome resistance', 'Higher doses do not overcome absent thymidine kinase.'],
  ['Ribavirin, which inhibits IMP dehydrogenase', 'Ribavirin is used for hepatitis C and RSV and causes hemolytic anemia.'],
  ['Famciclovir, a prodrug of penciclovir', 'Penciclovir also needs viral thymidine kinase.'],
  ['Foscarnet, a pyrophosphate analog that binds viral DNA polymerase directly without needing activation by viral thymidine kinase', 'Correct. Acyclovir and ganciclovir must be phosphorylated first by viral kinases (HSV/VZV thymidine kinase, CMV UL97). Most acyclovir-resistant HSV lacks thymidine kinase. Foscarnet binds the pyrophosphate-binding site of viral DNA polymerase directly, so it remains active. Its toxicities are nephrotoxicity and chelation of divalent cations, causing low ionized calcium and low magnesium (with seizures, tingling), plus low potassium and phosphate. Cidofovir (a nucleotide analog activated by host kinases) is another option but is also nephrotoxic.']
 ], a:6,
 k:'Foscarnet: pyrophosphate analog, binds viral DNA polymerase without kinase activation (TK-deficient HSV, UL97-mutant CMV); nephrotoxic, chelates Ca/Mg → low ionized Ca, Mg, seizures.'
},
{
 id:'gp141', s:'General principles', d:'Pathology',
 q:'A 40-year-old man hiking in the Sonoran Desert in Arizona is bitten on the lateral left ankle by a snake he describes as having a broad triangular head, vertical pupils, a pit between each eye and nostril, and a rattle. He is brought to the emergency department 70 minutes later. By arrival the ankle and calf are markedly swollen and tense with ecchymosis extending to the knee, and there are two fang punctures 14 mm apart oozing non-clotting blood; the calf circumference is 9 cm greater than the right and the swelling has advanced 6 cm in the 30 minutes since arrival, marked at the leading edge. He reports severe burning pain, a metallic taste and perioral tingling, and he has bleeding from the gingival margins and from an intravenous site, with one episode of hematemesis. He has normal strength, no ptosis, no diplopia, no dysphagia and no fasciculations, and his respiratory effort and vital capacity are normal, arguing against a neurotoxic envenomation. Temperature is 37.0 C, pulse is 118/min, respirations are 22/min, and blood pressure is 104/62 mm Hg; compartment pressures in the anterior and deep posterior compartments measured with a needle manometer are 22 and 19 mm Hg. Laboratory studies show a platelet count of 60,000/mm3, a fibrinogen below 50 mg/dL, a prothrombin time that does not clot and is reported as unmeasurable, an INR greater than 10 and a markedly elevated D-dimer, with a normal creatinine and a creatine kinase of 680 U/L. A prehospital responder had applied an arterial tourniquet above the knee and attempted incision and oral suction, both of which were removed on arrival.',
 labs:[['Platelet count','60,000/mm3 (150,000-450,000)'],['Fibrinogen','<50 mg/dL (200-400)'],['Prothrombin time','Unmeasurable (11-15 s)'],['INR','>10 (0.9-1.1)'],['D-dimer','Markedly elevated'],['Hemoglobin','12.8 g/dL (13.5-17.5)'],['Creatine kinase','680 U/L (30-200)'],['Creatinine','1.0 mg/dL (0.6-1.2)'],['Anterior compartment pressure','22 mm Hg (<30)'],['Neurologic examination','Normal strength, no ptosis']],
 ask:'Which statement about this envenomation is most accurate?',
 c:[
  ['Heparin should be given for low fibrinogen', 'This would worsen bleeding.'],
  ['Coagulopathy is best treated with vitamin K', 'Vitamin K does not reverse venom effects.'],
  ['Venom is mainly neurotoxic, causing paralysis', 'That is coral snakes.'],
  ['Antivenom is contraindicated with coagulopathy', 'Antivenom treats coagulopathy.'],
  ['Pit viper venom contains thrombin-like and fibrinolytic enzymes causing consumptive coagulopathy; treat with antivenom, not tourniquets or fresh frozen plasma alone', 'Correct. Rattlesnake (pit viper) venom causes local tissue injury and "venom-induced consumption coagulopathy": thrombin-like enzymes cleave fibrinogen without forming stable clots, causing low fibrinogen, prolonged PT and thrombocytopenia. Antivenom (Fab fragments) is the definitive therapy; blood products are reserved for active bleeding. Avoid tourniquets, incision and suction. Coral snake venom is neurotoxic.'],
  ['A tourniquet should be applied tightly', 'Tourniquets worsen local injury.']
 ], a:4,
 k:'Pit viper envenomation: local tissue injury, consumptive coagulopathy (↓ fibrinogen, ↑ PT, ↓ platelets); antivenom; no tourniquet; coral snake = neurotoxic.'
},
{
 id:'gp142', s:'General principles', d:'Behavioral science',
 q:'A 60-year-old man is seen in the diabetes education clinic 1 week after being diagnosed with type 2 diabetes with a hemoglobin A1c of 11.2% and symptomatic hyperglycemia; because of marked glucotoxicity his physician has started basal insulin with plans to taper later, and he must learn to draw up and inject insulin, rotate sites, use a glucose meter and recognize and treat hypoglycemia. He left school after the eighth grade, works as a warehouse loader, and tells the nurse that reading is hard for him and that \'papers with small print\' make his eyes tired; a brief screen suggests limited health literacy. He says plainly that he \'learns best by doing\' and that he could not follow the pharmacy\'s printed pamphlet. He lives alone, has adequate vision with reading glasses, has no tremor and has normal hand strength and dexterity. He speaks English as his first language and declines an interpreter. At the first teaching visit the nurse spent 40 minutes explaining the pathophysiology of diabetes and the pharmacokinetics of insulin using a printed handout with diagrams, and at the end the patient said he understood and had no questions; he returned today having given no injections at all over the past week, with a fasting glucose of 290 mg/dL, saying he \'did not want to do it wrong.\' He is willing and motivated and his pen device, meter and supplies are all present and unopened. The nurse has 30 minutes for this visit and wants both to teach the skill and to verify in a non-shaming way that he can actually perform it and knows what to do if his glucose is low.',
 labs:[['Hemoglobin A1c','11.2% (<5.7)'],['Fasting glucose today','290 mg/dL (70-100)'],['Injections given in past week','0 of 7'],['Health literacy screen','Limited'],['Education level','8th grade'],['Visual acuity with correction','Adequate'],['Hand dexterity and strength','Normal'],['Preferred learning style (patient-stated)','Hands-on'],['Interpreter needed','No'],['Supplies on hand','Pen, meter, strips, all unopened']],
 ask:'Which teaching approach is most effective?',
 c:[
  ['Show a video without discussion', 'Active practice and teach-back work better.'],
  ['Teach his wife instead', 'Teach the patient directly (family can join).'],
  ['Use plain language, demonstrate, have him perform the injection, and use teach-back to confirm understanding', 'Correct. Effective patient education uses plain language, small chunks of information, demonstration and return demonstration, written and visual aids at an appropriate reading level, and teach-back ("To make sure I explained it well, can you show me how you\'ll do it at home?"). Universal precautions for health literacy assume patients may not understand complex instructions.'],
  ['Explain everything once quickly', 'Small chunks and repetition help.'],
  ['Ask "Do you understand?"', 'Yes/no questions do not confirm understanding.'],
  ['Give a detailed pamphlet with technical terms', 'This may not be understood.']
 ], a:2,
 k:'Patient education: plain language, demonstration with return demonstration, teach-back, small chunks; assume limited health literacy.'
},
{
 id:'gp143', s:'General principles', d:'Pharmacology',
 q:'Two patients present 6 days apart with bleeding. The first is a 3-year-old boy brought in after his mother found him in the garage with a chewed green waxy block from an open bait station; a week later he developed extensive bruising over the trunk and limbs, bleeding from the gums when his teeth were brushed, and red urine, with no fever, rash or joint swelling. The second is a 45-year-old man who intentionally ingested a large quantity of the same commercial product in a suicide attempt and presents 10 days later with gum bleeding, epistaxis, hematuria and a tense, painful right calf with an expanding hematoma on ultrasound. Both have normal vital signs apart from mild tachycardia. In both, the prothrombin time is markedly prolonged with an INR above 9, the activated partial thromboplastin time is mildly prolonged, the thrombin time is normal and fibrinogen is normal, the platelet count and morphology are normal, and mixing with normal plasma corrects the prothrombin time, excluding an inhibitor. Factor assays show factors II, VII, IX and X all markedly reduced with normal factors V and VIII, confirming a vitamin K-dependent defect rather than liver failure, and both have normal transaminases and albumin. Neither takes warfarin and a warfarin immunoassay is negative, but a send-out liquid chromatography-mass spectrometry assay detects a long-acting 4-hydroxycoumarin rodenticide at high concentration in both. Both are given intravenous vitamin K with correction of the INR within 12 hours, but in each case the INR rises again whenever treatment is interrupted, and serial measurement over the following weeks shows a requirement for continued therapy.',
 labs:[['INR','Above 9 (0.9-1.1)'],['Activated partial thromboplastin time','Mildly prolonged'],['Thrombin time','Normal'],['Fibrinogen','Normal'],['Platelet count','Normal'],['Mixing study','Corrects'],['Factors II, VII, IX, X','Markedly reduced'],['Factors V and VIII','Normal'],['Warfarin immunoassay','Negative'],['LC-MS rodenticide assay','Long-acting 4-hydroxycoumarin, high level']],
 ask:'Which explanation and treatment are most accurate?',
 c:[
  ['Platelet inhibition; give platelets', 'Platelets are normal.'],
  ['A single dose of vitamin K is sufficient', 'Superwarfarins require prolonged therapy.'],
  ['Strychnine poisoning; give benzodiazepines', 'Strychnine causes seizures and rigidity, not bleeding.'],
  ['Long-acting vitamin K antagonists (superwarfarins) block vitamin K epoxide reductase for weeks to months; treat with high-dose oral vitamin K for a long period and plasma products for active bleeding', 'Correct. Brodifacoum and similar rodenticides are highly lipophilic, long-acting VKORC1 inhibitors. They deplete factors II, VII, IX and X (and proteins C/S); PT rises first because factor VII has the shortest half-life. Treatment: vitamin K1 (phytonadione) often for months, with 4-factor PCC or FFP for serious bleeding. Vitamin K3 (menadione) is ineffective.'],
  ['Heparin-like rodenticides; give protamine', 'Rodenticides are vitamin K antagonists.'],
  ['Factor VIII deficiency; give desmopressin', 'Not consistent.']
 ], a:3,
 k:'Superwarfarin (brodifacoum): long-acting VKORC1 inhibition, ↑ PT for weeks; prolonged high-dose vitamin K1, PCC/FFP if bleeding.'
},
{
 id:'gp144', s:'General principles', d:'Physiology',
 q:'A 6-year-old boy is pulled unconscious from the deep end of a community swimming pool after an estimated 4 minutes submerged in fresh, chlorinated water. Bystanders began rescue breaths at poolside and paramedics found him apneic and pulseless, delivering 3 minutes of chest compressions and bag-mask ventilation before return of spontaneous circulation. On arrival in the emergency department he has spontaneous irregular respirations at 32/min and a palpable pulse of 140/min, but he is unresponsive to voice with a Glasgow Coma Scale score of 7 and extensor posturing to pain. Temperature is 35.4 C, blood pressure is 96/58 mm Hg, and oxygen saturation is 82% despite a non-rebreather mask delivering 100% oxygen. Auscultation shows diffuse coarse crackles and scattered wheezes throughout both lung fields with frothy pink fluid suctioned from the airway. He is intubated and ventilated. Chest radiograph shows bilateral fluffy perihilar and basal alveolar infiltrates with air bronchograms and a normal cardiac silhouette; echocardiography shows a vigorously contracting left ventricle with an ejection fraction of 68%, normal filling pressures and no valvular lesion, excluding cardiogenic pulmonary edema. Arterial blood gas on 100% oxygen with 10 cm of positive end-expiratory pressure shows a pH of 7.21, a PaCO2 of 44 mm Hg and a PaO2 of 54 mm Hg, giving a PaO2 to FiO2 ratio of 54; the alveolar-arterial oxygen gradient is markedly widened and the hypoxemia corrects only slightly with increases in inspired oxygen but improves substantially when PEEP is raised to 14 cm of water and recruitment maneuvers are performed.',
 labs:[['Oxygen saturation on 100% FiO2','82%'],['PaO2 on 100% FiO2','54 mm Hg (75-105)'],['PaO2/FiO2 ratio','54 (>300 normal)'],['PaCO2','44 mm Hg (35-45)'],['Arterial pH','7.21 (7.35-7.45)'],['Alveolar-arterial gradient','Markedly widened'],['Response to increased FiO2','Minimal'],['Response to increased PEEP','Substantial improvement'],['Left ventricular ejection fraction','68% (>=55)'],['Chest radiograph','Bilateral alveolar infiltrates, normal heart size']],
 ask:'Which mechanism best explains his hypoxemia?',
 c:[
  ['Left heart failure from volume overload', 'Edema is noncardiogenic.'],
  ['Dead space ventilation from pulmonary embolism', 'Not consistent.'],
  ['Hypoventilation from opioids', 'Not relevant.'],
  ['Large electrolyte shifts from freshwater are the main cause of death', 'Clinically important electrolyte changes are rare.'],
  ['Diffusion limitation from fibrosis', 'Acute process, not fibrosis.'],
  ['Aspirated water washes out and damages surfactant, causing alveolar collapse and noncardiogenic pulmonary edema (shunt)', 'Correct. In drowning, the main injury is hypoxia from aspiration: fresh or salt water disrupts surfactant and damages the alveolar-capillary membrane, causing atelectasis, ARDS-like edema and intrapulmonary shunt. Differences between fresh and salt water (electrolyte shifts) are rarely clinically important. Priorities are early rescue breathing, oxygen, PEEP and treating hypothermia. Brain injury from hypoxia determines outcome.']
 ], a:5,
 k:'Drowning: aspiration → surfactant loss, atelectasis, noncardiogenic edema (shunt); hypoxic brain injury drives outcome; PEEP, O2, rewarm.'
},
{
 id:'gp145', s:'General principles', d:'Histology',
 q:'A regenerative medicine laboratory compares three cell populations for their differentiation capacity, using the same battery of assays for each. The first population is derived from the inner cell mass of a 5-day human blastocyst donated after in vitro fertilization; these cells express OCT4, NANOG and SOX2, grow indefinitely in culture with a normal karyotype, form embryoid bodies in suspension containing neuroectodermal rosettes, beating cardiomyocytes and gut-like epithelium, and generate teratomas containing tissues of all three germ layers when injected into immunodeficient mice, but they do not contribute to the trophectoderm or placenta. The second population is isolated from adult bone marrow by sorting for CD34 and CD90 with absence of lineage markers; in colony assays and after transplantation into lethally irradiated recipients these cells reconstitute erythrocytes, granulocytes, monocytes, platelets and both B and T lymphocytes for the life of the animal, but they produce no neurons, hepatocytes or cardiomyocytes in any assay and form no teratomas. The third population is generated by transducing adult dermal fibroblasts from a 54-year-old donor with four defined transcription factors, OCT4, SOX2, KLF4 and MYC; after 3 weeks the cells adopt a compact colony morphology, silence the exogenous transgenes, reactivate the endogenous pluripotency network, reset their DNA methylation and, like the first population, form embryoid bodies and teratomas containing derivatives of ectoderm, mesoderm and endoderm, while also failing to contribute to extraembryonic tissue. The investigators are asked to assign the correct potency term to each population.',
 labs:[['Population 1 source','Blastocyst inner cell mass, day 5'],['Population 1 teratoma contents','All three germ layers'],['Population 1 trophectoderm contribution','None'],['Population 2 markers','CD34+, CD90+, lineage-negative'],['Population 2 reconstitution','All blood lineages, lifelong'],['Population 2 non-hematopoietic differentiation','None detected'],['Population 2 teratoma formation','None'],['Population 3 factors','OCT4, SOX2, KLF4, MYC'],['Population 3 teratoma contents','All three germ layers'],['Population 3 extraembryonic contribution','None']],
 ask:'Which statement about these stem cells is most accurate?',
 c:[
  ['Pluripotent cells cannot form ectoderm', 'They form all three germ layers.'],
  ['Embryonic stem cells are unipotent', 'They are pluripotent.'],
  ['Adult fibroblasts are naturally pluripotent', 'They require reprogramming.'],
  ['iPSCs can form the placenta', 'Pluripotent cells do not form placenta.'],
  ['Embryonic stem cells and induced pluripotent stem cells are pluripotent; hematopoietic stem cells are multipotent', 'Correct. Totipotent cells (zygote to early morula) form embryo and placenta. Pluripotent cells (inner cell mass, iPSCs) form all three germ layers but not the placenta. Multipotent adult stem cells (hematopoietic, mesenchymal) form cells of one lineage family. iPSCs avoid embryo use and allow patient-specific cells, though MYC raises tumor risk. Stem cells renew by asymmetric division.'],
  ['Hematopoietic stem cells are totipotent', 'They are multipotent.']
 ], a:4,
 k:'Stem cells: totipotent (zygote, placenta + embryo), pluripotent (ICM, iPSCs; three germ layers), multipotent (hematopoietic, mesenchymal).'
},
{
 id:'gp146', s:'General principles', d:'Microbiology',
 q:'A travel medicine clinic runs a teaching session on vector-borne disease using four recent cases. The first is a 42-year-old man from rural North Carolina who, 6 days after removing an engorged tick from his thigh following yard work, developed fever to 40 C, severe headache, myalgia and nausea, followed on day 4 of illness by a blanching macular rash that began on the wrists and ankles, spread centripetally to the trunk, became petechial, and notably involved the palms and soles; he has hyponatremia, thrombocytopenia and elevated transaminases. The second is a 28-year-old woman from coastal Connecticut who, 3 weeks after a summer hike, noticed an expanding annular erythematous lesion on the posterior thigh that grew to 12 cm over 10 days with central clearing, accompanied by fatigue, arthralgia and a facial palsy. The third is a 51-year-old safari guide returning from the Serengeti with intermittent high fevers, a painful indurated chancre on the shoulder at the site of a painful daytime fly bite, posterior cervical lymphadenopathy, and progressive daytime somnolence with nocturnal insomnia; cerebrospinal fluid shows pleocytosis with elevated IgM and motile trypomastigotes on wet preparation. The fourth is a 34-year-old woman returning from Barbados with abrupt high fever, a maculopapular rash and incapacitating symmetric polyarthralgia of the wrists, ankles and small hand joints that persists for 6 weeks after the fever resolves, with mosquito bites recalled from daytime exposure around her accommodation. Students are asked to match each illness to the arthropod that transmits it.',
 labs:[['Patient 1 rash distribution','Wrists and ankles first, includes palms and soles'],['Patient 1 sodium','128 mEq/L (135-145)'],['Patient 1 platelet count','82,000/mm3 (150,000-450,000)'],['Patient 2 lesion','12-cm annular rash with central clearing'],['Patient 2 neurologic finding','Facial palsy'],['Patient 3 inoculation site','Painful chancre, daytime fly bite'],['Patient 3 cerebrospinal fluid','Pleocytosis, elevated IgM, trypomastigotes'],['Patient 4 fever and rash','Abrupt, maculopapular'],['Patient 4 joint symptoms','Symmetric polyarthralgia persisting 6 weeks'],['Patient 4 exposure','Daytime mosquito bites, Caribbean']],
 ask:'Which pairing of vector and disease is correct?',
 c:[
  ['Ixodes → RMSF; Dermacentor → Lyme', 'Reversed.'],
  ['Sandfly → Lyme disease', 'Sandflies carry leishmaniasis.'],
  ['Dermacentor tick → Rocky Mountain spotted fever; Ixodes tick → Lyme disease; tsetse fly → African trypanosomiasis; Aedes mosquito → chikungunya', 'Correct. Vectors: Ixodes (Lyme, babesiosis, anaplasmosis), Dermacentor (RMSF, tularemia), Amblyomma (ehrlichiosis), Aedes (dengue, Zika, chikungunya, yellow fever), Anopheles (malaria), Culex (West Nile), sandfly (leishmaniasis), tsetse fly (African sleeping sickness), reduviid bug (Chagas), body louse (epidemic typhus, trench fever), flea (plague, endemic typhus).'],
  ['Anopheles → chikungunya', 'Anopheles carries malaria.'],
  ['Tsetse fly → Chagas disease', 'Chagas is from reduviid bugs.'],
  ['Culex → yellow fever', 'Aedes carries yellow fever.']
 ], a:2,
 k:'Vectors: Ixodes (Lyme, babesia, anaplasma), Dermacentor (RMSF), Aedes (dengue, Zika, chikungunya, YF), Anopheles (malaria), tsetse (sleeping sickness), sandfly (leishmania).'
},
{
 id:'gp147', s:'General principles', d:'Pharmacology',
 q:'A 26-year-old man is found unresponsive on the floor of a public restroom at a bus terminal. Paramedics find a used syringe, a cooker and a small folded wax paper packet beside him. On their arrival his respiratory rate is 4/min with shallow, irregular effort, his pupils are 1 mm and minimally reactive, and his oxygen saturation is 78% on room air with cyanotic lips; his pulse is 56/min and his blood pressure is 96/58 mm Hg, and there are fresh track marks in the left antecubital fossa. His Glasgow Coma Scale score is 6. He receives bag-mask ventilation with 100% oxygen and 0.4 mg of intravenous naloxone, after which within 90 seconds his respiratory rate rises to 16/min, his saturation rises to 97%, his pupils dilate to 4 mm and he awakens, sits up, pulls at the mask and becomes agitated and diaphoretic with piloerection and yawning. He refuses transport initially but agrees to be observed in the emergency department. Ninety minutes after the naloxone dose, while lying on a gurney, he becomes progressively drowsy again; his respiratory rate falls to 7/min, his pupils constrict to 2 mm and his oxygen saturation drifts to 88% on room air, requiring a second naloxone dose. His glucose is 94 mg/dL, head CT is normal, ethanol is undetectable, and a urine immunoassay is negative for opiates but a confirmatory test later detects a synthetic opioid with a reported elimination half-life of 8 to 12 hours. He has no fever, no focal neurologic deficit and clear lungs on auscultation.',
 labs:[['Initial respiratory rate','4/min'],['Initial oxygen saturation','78% on room air'],['Initial pupil size','1 mm'],['Response to naloxone','Respiratory rate 16/min within 90 s'],['Time to recurrence','90 minutes'],['Respiratory rate at recurrence','7/min'],['Glucose','94 mg/dL (70-100)'],['Ethanol','Undetectable'],['Urine opiate immunoassay','Negative'],['Confirmatory testing','Synthetic opioid, half-life 8-12 h']],
 ask:'Why did his symptoms return?',
 c:[
  ['He developed tolerance to naloxone', 'Not the mechanism.'],
  ['Naloxone has a shorter duration of action (30–90 min) than many opioids, so repeated doses or an infusion may be needed', 'Correct. Naloxone is a competitive μ-opioid antagonist with rapid onset and short duration. Long-acting opioids (methadone, extended-release forms) and potent synthetics (fentanyl analogs) can outlast it, so patients need observation and repeated dosing or infusion. In opioid-dependent patients, it can precipitate withdrawal. Naltrexone is a long-acting oral antagonist used for maintenance, not overdose.'],
  ['Opioid overdose causes dilated pupils', 'It causes miosis.'],
  ['Naloxone is a partial agonist that causes respiratory depression', 'It is a pure antagonist.'],
  ['Naloxone has a longer half-life than most opioids', 'It is shorter.'],
  ['Flumazenil would have prevented this', 'Flumazenil reverses benzodiazepines.']
 ], a:1,
 k:'Opioid overdose: miosis, respiratory depression; naloxone (short-acting μ antagonist) may wear off before long-acting opioids → re-dose/infusion; observe.'
},
{
 id:'gp148', s:'General principles', d:'Microbiology',
 q:'A 66-year-old woman in the intensive care unit recovering from an exacerbation of heart failure has had a non-tunneled triple-lumen central venous catheter in the right internal jugular vein for 10 days, placed urgently without full barrier precautions on the night of admission and used for vasoactive infusions and intermittent blood draws. On day 10 she develops a temperature of 38.9 C with rigors and a leukocyte count of 14,200/mm3. A careful search finds no alternative source: her chest radiograph shows no infiltrate, her urinalysis and urine culture are negative, she has no diarrhea, her abdomen is benign, she has no decubitus ulcer, her surgical sites are absent and she has no new murmur; the catheter exit site is clean without erythema, tenderness or purulence. Two sets of blood cultures are drawn simultaneously, one through the distal catheter lumen and one from a peripheral vein in the contralateral arm, each with equal volumes and processed in an automated continuous-monitoring system. Both sets grow gram-positive cocci in grape-like clusters that are catalase positive, coagulase negative, novobiocin susceptible and oxacillin resistant with mecA detected; the catheter-drawn bottles signal positive at 11 hours while the peripheral bottles signal at 14 hours, a differential time to positivity of 3 hours. Transthoracic and then transesophageal echocardiography show no valvular vegetation. Scanning electron microscopy of the catheter tip after removal shows a thick extracellular polysaccharide matrix encasing adherent cocci in multilayered aggregates, and quantitative roll-plate culture yields more than 500 colony-forming units.',
 labs:[['Catheter culture time to positivity','11 hours'],['Peripheral culture time to positivity','14 hours'],['Differential time to positivity','3 hours (>2 h significant)'],['Catalase','Positive'],['Coagulase','Negative'],['Novobiocin','Susceptible'],['Oxacillin','Resistant (mecA positive)'],['Catheter tip roll-plate culture','>500 colony-forming units'],['Transesophageal echocardiography','No vegetation'],['Alternative source','None identified']],
 ask:'Which statement about this infection is most accurate?',
 c:[
  ['Staphylococcus epidermidis forms biofilms on catheters; remove the catheter and give vancomycin', 'Correct. Central line–associated bloodstream infection: coagulase-negative staphylococci (biofilm-forming S. epidermidis) are most common, also S. aureus, gram-negative rods and Candida. Earlier positivity of the line culture (≥2 hours) suggests the catheter source. Treatment: remove the catheter in most cases and give vancomycin (frequent methicillin resistance). Prevention bundles: hand hygiene, maximal barriers, chlorhexidine, avoid femoral site, daily review and prompt removal.'],
  ['The organism is likely Streptococcus pyogenes', 'Clusters and catalase-positive suggest staphylococci.'],
  ['Antibiotic-coated catheters remove the need for bundles', 'Bundles remain essential.'],
  ['Keep the catheter and give cefazolin', 'Many are methicillin-resistant, and removal is usually needed.'],
  ['Femoral lines have the lowest infection risk', 'Femoral lines carry higher risk.'],
  ['Coagulase-negative staph growth should be dismissed as contamination', 'It can cause true line infections, especially with matching cultures.']
 ], a:0,
 k:'CLABSI: S. epidermidis biofilm (also S. aureus, GNR, Candida); differential time to positivity; remove line, vancomycin; prevention bundles.'
},
{
 id:'gp149', s:'General principles', d:'Pharmacology',
 q:'A 70-year-old man with severe chronic obstructive pulmonary disease has taken sustained-release theophylline 300 mg twice daily for 6 years, with levels historically between 11 and 14 mcg/mL. He also takes tiotropium, an inhaled corticosteroid-formoterol combination and no other drugs, and he smoked for 50 years but stopped abruptly 10 days ago when he was diagnosed with community-acquired pneumonia and started on oral ciprofloxacin 500 mg twice daily; he was given no change in his theophylline dose. Three days into the antibiotic course he developed nausea with six episodes of vomiting, insomnia and a coarse tremor, and today his wife found him agitated and then witnessed a generalized tonic-clonic seizure lasting 90 seconds, after which he was postictal for 20 minutes. Temperature is 37.4 C, pulse is 140/min, respirations are 24/min, and blood pressure is 102/58 mm Hg. He is drowsy and tremulous with brisk reflexes and no focal deficit or meningism. Cardiac monitoring shows a narrow-complex irregular tachycardia at 140/min with at least three distinct P-wave morphologies and varying PP, PR and RR intervals, consistent with multifocal atrial tachycardia. Laboratory studies show a serum theophylline concentration of 38 mcg/mL, hypokalemia, hypophosphatemia, hypomagnesemia, hyperglycemia and a mild metabolic acidosis with an elevated lactate, a constellation characteristic of beta-adrenergic overstimulation from methylxanthine toxicity. Head CT is normal and his glucose was 212 mg/dL at the time of the seizure, excluding hypoglycemia. The team discusses both the pharmacokinetic basis of the rise and the drug\'s own mechanism of action, including the effects of smoking cessation on its clearance.',
 labs:[['Theophylline level','38 mcg/mL (10-20)'],['Prior theophylline levels','11-14 mcg/mL'],['Potassium','2.9 mEq/L (3.5-5.0)'],['Phosphate','1.6 mg/dL (2.5-4.5)'],['Magnesium','1.4 mg/dL (1.7-2.2)'],['Glucose','212 mg/dL (70-100)'],['Lactate','4.4 mmol/L (0.5-2.2)'],['Heart rhythm','Multifocal atrial tachycardia, 140/min'],['Head CT','Normal'],['Smoking status','Stopped 10 days ago after 50 pack-years']],
 ask:'Which mechanism explains the toxicity, and how is theophylline thought to work?',
 c:[
  ['Smoking raises theophylline levels', 'Smoking induces CYP1A2 and lowers levels.'],
  ['Theophylline stimulates adenosine receptors', 'It blocks them.'],
  ['Ciprofloxacin induces CYP1A2, lowering theophylline', 'It inhibits CYP1A2.'],
  ['Ciprofloxacin inhibits CYP1A2, raising theophylline levels; theophylline inhibits phosphodiesterase and blocks adenosine receptors', 'Correct. Theophylline (methylxanthine) causes bronchodilation by inhibiting PDE (↑ cAMP) and antagonizing adenosine. It has a narrow therapeutic window: toxicity causes vomiting, tachyarrhythmias and seizures (adenosine blockade lowers seizure threshold). It is metabolized by CYP1A2, which is inhibited by ciprofloxacin, erythromycin and cimetidine and induced by smoking. Severe toxicity may need hemodialysis or charcoal hemoperfusion.'],
  ['Theophylline is a β2 agonist', 'It is a PDE inhibitor and adenosine antagonist.'],
  ['Theophylline toxicity is treated with adenosine', 'Not a treatment.']
 ], a:3,
 k:'Theophylline: PDE inhibitor + adenosine antagonist; narrow window (arrhythmias, seizures); CYP1A2 (↑ by cipro/erythromycin/cimetidine, ↓ by smoking); dialysis.'
},
{
 id:'hm108', s:'Heme & onc', d:'Pharmacology',
 q:'A 66-year-old man presented 3 months ago with fatigue, severe mid-back pain and confusion, and was found to have multiple lytic lesions in the vertebrae, skull and pelvis, a hemoglobin of 8.2 g/dL, a serum calcium of 12.4 mg/dL and a creatinine of 2.6 mg/dL. Serum protein electrophoresis showed a 4.1 g/dL IgG kappa monoclonal spike and a bone marrow biopsy showed 62% clonal plasma cells, establishing a diagnosis of symptomatic multiple myeloma. He was started on a triplet regimen consisting of weekly subcutaneous injections of an agent that reversibly and selectively inhibits the chymotrypsin-like activity of the 26S proteasome, together with lenalidomide and dexamethasone, with bisphosphonate therapy and aggressive hydration. His calcium and creatinine normalized, his back pain improved markedly and his monoclonal protein fell to 0.9 g/dL. At his visit after the second month of therapy he reports a new, distressing burning and tingling sensation in both feet that began in the toes and has ascended to the mid-foot, worse at night, with a sensation of walking on sand; he has also noticed that his slippers feel as though they are bunched under his soles. On examination he has symmetric loss of vibration and pinprick sensation in a stocking distribution to the ankles, absent ankle jerks, and preserved strength; there is no orthostatic hypotension. His vitamin B12, thyroid studies and hemoglobin A1c are normal and he drinks no alcohol. At the start of therapy the hematologist also prescribed daily oral acyclovir, which he has taken without interruption, and he asks today why an antiviral is part of a cancer regimen.',
 labs:[['Monoclonal IgG kappa','0.9 g/dL (from 4.1)'],['Bone marrow plasma cells','62% at diagnosis'],['Calcium','9.4 mg/dL (12.4 at diagnosis)'],['Creatinine','1.2 mg/dL (2.6 at diagnosis)'],['Hemoglobin','10.8 g/dL'],['Platelets','104,000/mm³'],['Vitamin B12','488 pg/mL'],['Hemoglobin A1c','5.4%'],['TSH','2.1 µU/mL'],['Nerve conduction','axonal sensory neuropathy']],
 ask:'Why is acyclovir prophylaxis given with this drug?',
 c:[
  ['Bortezomib is metabolized to an antiviral', 'Not true.'],
  ['Bortezomib suppresses only B cells', 'Not the reason.'],
  ['Bortezomib causes hemorrhagic cystitis', 'That is cyclophosphamide.'],
  ['Bortezomib causes CMV pneumonitis in most patients', 'VZV reactivation is the main concern.'],
  ['Acyclovir prevents neuropathy', 'Acyclovir does not prevent neuropathy.'],
  ['Bortezomib raises the risk of varicella-zoster reactivation', 'Correct. Bortezomib (and carfilzomib) inhibit the proteasome, causing accumulation of misfolded proteins and apoptosis in plasma cells. Side effects: peripheral neuropathy (less with subcutaneous dosing), thrombocytopenia and herpes zoster reactivation (prevent with acyclovir). Carfilzomib has more cardiotoxicity. Other myeloma drugs: lenalidomide (thromboembolism), daratumumab (anti-CD38), dexamethasone.']
 ], a:5,
 k:'Bortezomib: proteasome inhibitor for myeloma; peripheral neuropathy, thrombocytopenia, zoster reactivation (acyclovir prophylaxis).'
},
{
 id:'hm109', s:'Heme & onc', d:'Pharmacology',
 q:'A 30-year-old woman with systemic lupus erythematosus is admitted with class IV diffuse proliferative lupus nephritis confirmed on kidney biopsy, with a creatinine of 2.1 mg/dL, 4.2 g of proteinuria and active urinary sediment. She is treated with pulse methylprednisolone followed by a high-dose intravenous cyclophosphamide induction regimen dosed at 750 mg/m². Because the infusion was given in the late afternoon and she was nauseated, she drank very little that evening and received only maintenance intravenous fluids overnight; no uroprotective agent accompanied the infusion. Three days later she develops burning on urination, urinary frequency every 20 minutes and suprapubic pain, and she passes bright red urine containing small clots that twice caused her to strain to void. She is afebrile with normal blood pressure, has mild suprapubic tenderness without costovertebral angle tenderness, and has no vaginal bleeding; her last menstrual period was 2 weeks ago. Urinalysis shows large blood with more than 100 red cells per high-power field, no red cell casts, no dysmorphic red cells, trace protein unchanged from baseline, and no nitrites or leukocyte esterase. Urine culture and a urine BK virus and adenovirus PCR panel are negative, her platelet count and coagulation studies are normal, and renal ultrasound shows no hydronephrosis, stone or mass. Cystoscopy performed for persistent clot retention reveals diffuse, friable, edematous bladder mucosa with widespread punctate hemorrhage and oozing, without a focal lesion or tumor.',
 labs:[['Urine RBC','>100/hpf'],['Urine RBC casts','absent'],['Urine culture','no growth'],['Urine BK/adenovirus PCR','negative'],['Platelets','224,000/mm³'],['PT/aPTT','normal'],['Creatinine','2.1 mg/dL'],['Hemoglobin','10.8 g/dL'],['Cystoscopy','diffuse mucosal hemorrhage'],['Cyclophosphamide dose','750 mg/m² IV']],
 ask:'Which metabolite caused this, and what could have prevented it?',
 c:[
  ['Platinum; amifostine', 'Amifostine protects against cisplatin kidney injury.'],
  ['Uric acid; rasburicase', 'Not the cause.'],
  ['Acrolein; mesna and aggressive hydration', 'Correct. Cyclophosphamide and ifosfamide are nitrogen mustard alkylating agents activated by liver CYP450. Their metabolite acrolein damages bladder urothelium, causing hemorrhagic cystitis. Mesna (a thiol that binds acrolein in urine) and hydration prevent it. Other effects: myelosuppression, SIADH, infertility, bladder cancer; ifosfamide also causes Fanconi syndrome and neurotoxicity.'],
  ['Bilirubin; phototherapy', 'Not related.'],
  ['Formaldehyde; leucovorin', 'Leucovorin rescues methotrexate toxicity.'],
  ['Reactive oxygen species; dexrazoxane', 'Dexrazoxane prevents anthracycline cardiotoxicity.']
 ], a:2,
 k:'Cyclophosphamide/ifosfamide: alkylating; acrolein → hemorrhagic cystitis (mesna + hydration); SIADH, infertility, bladder cancer.'
},
{
 id:'hm110', s:'Heme & onc', d:'Immunology',
 q:'Two patients with hemolytic anemia are presented together at a hematology teaching conference, and both have spherocytes on the peripheral smear and a positive direct antiglobulin test. Patient 1 is a 65-year-old man with chronic lymphocytic leukemia diagnosed 4 years ago, managed with observation, who presents with 3 weeks of fatigue, scleral icterus and dark urine that began during an upper respiratory infection. His hemoglobin has fallen from 12.4 to 7.2 g/dL with a reticulocyte count of 9%, his lactate dehydrogenase is elevated, haptoglobin is undetectable and indirect bilirubin is 3.4 mg/dL. His direct antiglobulin test is strongly positive with anti-IgG reagent and negative with anti-C3d, the hemolysis has been continuous rather than episodic, and his smear shows numerous microspherocytes with polychromasia and no agglutination at room temperature. Patient 2 is a 22-year-old woman recovering from radiographically confirmed Mycoplasma pneumoniae pneumonia 3 weeks ago who now has fatigue and episodes in which her fingertips, nose and ears turn dusky blue and ache when she goes outside in the cold, resolving indoors. Her direct antiglobulin test is negative with anti-IgG and strongly positive with anti-C3d, her cold agglutinin titer is 1:2,048 with anti-I specificity, and the laboratory reports that her blood clumped visibly in the collection tube at room temperature, producing a spuriously high mean corpuscular volume that normalized when the sample was warmed to 37°C before analysis. Her hemolysis is mild and chiefly extravascular in the liver. The conference asks which statement about these two anemias is most accurate.',
 labs:[['Patient 1 hemoglobin','7.2 g/dL'],['Patient 1 DAT','IgG positive, C3d negative'],['Patient 1 reticulocytes','9%'],['Patient 1 haptoglobin','undetectable'],['Patient 2 DAT','IgG negative, C3d positive'],['Patient 2 cold agglutinin titer','1:2,048, anti-I'],['Patient 2 hemoglobin','10.1 g/dL'],['Patient 2 MCV','spuriously high until warmed'],['Both smears','spherocytes'],['Patient 2 Mycoplasma serology','positive']],
 ask:'Which statement about these anemias is most accurate?',
 c:[
  ['The DAT is negative in autoimmune hemolysis', 'It is positive.'],
  ['Patient 2 should be treated mainly with steroids', 'Steroids are less effective in cold agglutinin disease.'],
  ['Warm AIHA is mediated by IgM', 'It is IgG.'],
  ['Patient 1 has warm IgG autoimmune hemolysis cleared by splenic macrophages (steroids first-line); patient 2 has cold IgM agglutinins fixing complement (avoid cold)', 'Correct. Warm AIHA: IgG binds RBCs at 37°C; splenic macrophages remove membrane, forming spherocytes; causes include SLE, CLL, drugs (α-methyldopa, penicillin). Treatment: steroids, rituximab, splenectomy. Cold agglutinin disease: IgM binds at low temperature and fixes complement (DAT C3+), causing agglutination, acrocyanosis and mostly extravascular hemolysis in the liver; causes include Mycoplasma, EBV and lymphoproliferative disorders. Steroids work poorly; keep warm, rituximab.'],
  ['Cold agglutinins are associated with CLL only', 'Infections such as Mycoplasma and EBV are common causes.'],
  ['Both are IgE-mediated', 'They are IgG or IgM.']
 ], a:3,
 k:'Warm AIHA: IgG, spherocytes, SLE/CLL/drugs, steroids; cold agglutinin: IgM + complement (DAT C3+), Mycoplasma/EBV, acrocyanosis, avoid cold.'
},
{
 id:'hm111', s:'Heme & onc', d:'Pharmacology',
 q:'A 35-year-old man with a left testicular mass undergoes radical inguinal orchiectomy showing a mixed nonseminomatous germ cell tumor, and staging CT demonstrates bulky retroperitoneal lymphadenopathy and three pulmonary nodules. His pre-treatment creatinine is 0.9 mg/dL with a normal urinalysis, his audiogram is normal, and he has no diabetes, hypertension or prior nephrotoxic exposure. He begins a standard three-drug regimen that includes cisplatin 20 mg/m² daily for 5 days, together with etoposide and bleomycin, and receives an antiemetic regimen including a 5-HT3 antagonist, dexamethasone and aprepitant. Because of persistent nausea during the infusion days his oral intake was poor, and the volume of intravenous fluid administered before and after each cisplatin dose was less than the protocol specified; he received no mannitol and his urine output was documented as 0.6 to 0.8 mL/kg/h. One week after completing the first cycle he returns for laboratory monitoring feeling fatigued, with cramping in both calves and intermittent twitching of the facial muscles. He also reports a constant high-pitched ringing in both ears that began during the second infusion day and difficulty hearing his young daughter\'s voice and the beeping of the microwave, though conversation at normal pitch is intelligible. On examination he is euvolemic with a blood pressure of 118/74 mm Hg, a positive Chvostek sign, and no rash or edema. Urinalysis shows no protein, blood or casts, and renal ultrasound is normal. A repeat audiogram shows bilateral sensorineural hearing loss confined to frequencies above 4,000 Hz.',
 labs:[['Creatinine','1.8 mg/dL (0.9 baseline)'],['Magnesium','1.1 mg/dL'],['Potassium','3.0 mEq/L'],['Calcium','7.8 mg/dL'],['Urine magnesium','inappropriately high'],['Urinalysis','no protein, blood or casts'],['Urine output during cycle','0.6-0.8 mL/kg/h'],['Audiogram','high-frequency sensorineural loss'],['Hemoglobin','11.6 g/dL'],['Platelets','148,000/mm³']],
 ask:'Which measure most effectively reduces the kidney injury?',
 c:[
  ['NSAIDs for pain', 'NSAIDs worsen kidney injury.'],
  ['Dexrazoxane', 'This prevents anthracycline cardiotoxicity.'],
  ['Leucovorin', 'Leucovorin rescues methotrexate toxicity.'],
  ['Mesna', 'Mesna prevents hemorrhagic cystitis.'],
  ['Aggressive IV saline hydration (chloride diuresis), with amifostine as an option', 'Correct. Cisplatin (platinum, cross-links DNA) is toxic to the proximal tubule, causing AKI and magnesium/potassium wasting, plus ototoxicity, peripheral neuropathy and severe nausea. Saline hydration reduces nephrotoxicity (high chloride keeps cisplatin less reactive); amifostine (free radical scavenger) is a protective agent. Carboplatin causes less nephrotoxicity but more myelosuppression.'],
  ['Loop diuretics with fluid restriction', 'Fluid restriction worsens injury.']
 ], a:4,
 k:'Cisplatin: DNA cross-linking; nephrotoxicity (Mg/K wasting; saline, amifostine), ototoxicity, neuropathy, emesis; carboplatin = more myelosuppression.'
},
{
 id:'hm112', s:'Heme & onc', d:'Microbiology',
 q:'A 30-year-old man returns to his home country after 6 months working as a hydrologist in rural villages of eastern Sudan, where he slept outdoors without a bed net. Two months ago he developed fever that has persisted ever since, typically with two peaks a day, accompanied by drenching night sweats, progressive weakness and a 12 kg weight loss. Over the same period his abdomen has become visibly distended with a dragging sensation in the left upper quadrant and early satiety, and his wife has noticed that his skin, particularly over the forehead, temples and hands, has become noticeably darker than before. He has had no cough, dysuria, diarrhea, rash or joint pain, and he took no antimalarial prophylaxis. He has had three episodes of epistaxis in the past month. On examination his temperature is 38.9°C, he is cachectic with temporal wasting, and his conjunctivae are pale. The spleen is firm, non-tender and palpable 14 cm below the left costal margin crossing the midline, and the liver edge is palpable 5 cm below the right costal margin; there is no peripheral lymphadenopathy, no jaundice and no stigmata of chronic liver disease, and the skin shows diffuse grayish hyperpigmentation without ulcers or nodules. Laboratory studies show pancytopenia with a markedly raised erythrocyte sedimentation rate and a polyclonal hypergammaglobulinemia with reversal of the albumin-to-globulin ratio. Thick and thin blood smears show no malaria parasites, HIV serology is negative, and blood cultures are sterile. A Giemsa-stained bone marrow aspirate shows numerous macrophages distended with small oval intracellular organisms 2 to 4 µm across, each containing a round nucleus and a smaller, deeply staining rod-shaped structure set at an angle to it.',
 labs:[['Hemoglobin','7.4 g/dL'],['WBC','1,900/mm³'],['Platelets','62,000/mm³'],['ESR','118 mm/h'],['Total protein','10.2 g/dL'],['Albumin','2.4 g/dL'],['Polyclonal IgG','markedly elevated'],['Malaria smears','negative'],['HIV serology','negative'],['Marrow aspirate','macrophages with amastigotes']],
 ask:'What is the most likely diagnosis and vector?',
 c:[
  ['African trypanosomiasis, from tsetse flies', 'Trypomastigotes are extracellular in blood.'],
  ['Visceral leishmaniasis (kala-azar), transmitted by sandflies', 'Correct. Leishmania donovani infects macrophages (amastigotes with kinetoplast) and causes fever, massive splenomegaly, pancytopenia, hypergammaglobulinemia and skin darkening ("kala-azar" = black fever). Sandflies are the vector. Treatment: liposomal amphotericin B or miltefosine (sodium stibogluconate in some regions). Cutaneous leishmaniasis causes ulcers.'],
  ['Chagas disease, from reduviid bugs', 'Chagas affects heart and GI tract.'],
  ['Histoplasmosis, from bat guano', 'Histoplasma yeasts lack a kinetoplast.'],
  ['Schistosomiasis, from snails', 'Not consistent.'],
  ['Malaria, transmitted by Anopheles', 'Malaria parasites are in RBCs, not macrophages.']
 ], a:1,
 k:'Visceral leishmaniasis (L. donovani, sandfly): macrophages with amastigotes (kinetoplast), massive splenomegaly, pancytopenia, ↑ IgG, skin darkening; liposomal amphotericin B.'
},
{
 id:'hm113', s:'Heme & onc', d:'Pharmacology',
 q:'A 48-year-old woman completed adjuvant chemotherapy 13 months ago for a 3.2 cm, node-positive, hormone receptor-positive, HER2-negative invasive ductal carcinoma of the left breast. Her regimen consisted of four cycles of doxorubicin and cyclophosphamide followed by weekly paclitaxel, with a cumulative doxorubicin dose of 240 mg/m²; she also received left-sided breast irradiation and is now on anastrozole. A transthoracic echocardiogram obtained before chemotherapy showed a left ventricular ejection fraction of 62% with normal chamber dimensions and no valvular disease, and she had no history of hypertension, diabetes, coronary disease, alcohol excess or peripartum cardiomyopathy. Over the past 3 months she has noticed increasing breathlessness, first on climbing two flights of stairs and now on walking across a parking lot, along with a dry cough when lying flat, two-pillow orthopnea and swelling of both ankles that is worst in the evening. She has gained 4 kg without a change in diet. On examination her heart rate is 104/min, blood pressure 106/68 mm Hg, jugular venous pressure elevated to 9 cm, with a laterally displaced diffuse apical impulse, an audible third heart sound, a soft holosystolic murmur at the apex radiating to the axilla, bibasilar crackles and bilateral pitting edema to the mid-shin. An electrocardiogram shows sinus tachycardia with low voltage and no Q waves, and coronary CT angiography shows no obstructive disease. Repeat echocardiography demonstrates a dilated left ventricle with an end-diastolic diameter of 6.3 cm, global hypokinesis, an ejection fraction of 32% and moderate functional mitral regurgitation.',
 labs:[['Ejection fraction (pre-treatment)','62%'],['Ejection fraction (now)','32%'],['LV end-diastolic diameter','6.3 cm'],['NT-proBNP','3,840 pg/mL'],['Troponin T','0.04 ng/mL'],['Cumulative doxorubicin','240 mg/m²'],['Creatinine','1.0 mg/dL'],['TSH','1.6 µU/mL'],['Coronary CT angiography','no obstructive disease'],['Hemoglobin','12.1 g/dL']],
 ask:'Which mechanism explains this toxicity, and which drug can reduce it?',
 c:[
  ['Thiopurine accumulation; allopurinol', 'Not related.'],
  ['HER2 blockade; trastuzumab discontinuation', 'That is trastuzumab toxicity, usually reversible.'],
  ['Folate antagonism; mesna', 'Not related.'],
  ['Inhibition of microtubules; leucovorin', 'Microtubule drugs are vincas/taxanes.'],
  ['Platinum cross-linking; amifostine', 'That is cisplatin.'],
  ['Iron-dependent free radical formation and topoisomerase IIβ inhibition in myocytes; dexrazoxane, an iron chelator', 'Correct. Anthracyclines (doxorubicin, daunorubicin) intercalate DNA, inhibit topoisomerase II and generate free radicals. Cumulative dose-dependent dilated cardiomyopathy is the key toxicity; dexrazoxane reduces it. Monitoring includes baseline and follow-up echo. Trastuzumab causes reversible cardiotoxicity (not dose-dependent). Other doxorubicin effects: myelosuppression, alopecia, red urine.']
 ], a:5,
 k:'Anthracyclines: DNA intercalation, topo II, free radicals → dose-dependent dilated cardiomyopathy; dexrazoxane; trastuzumab toxicity is reversible.'
},
{
 id:'hm114', s:'Heme & onc', d:'Pathology',
 q:'A 71-year-old man comes to the clinic because of his third episode of pneumonia in 12 months. He also had shingles last year. He has mild fatigue but no fever, night sweats or weight loss. There are painless, rubbery, mobile lymph nodes up to 2 cm in the neck and axillae, and the spleen tip is palpable. Flow cytometry of peripheral blood shows a population of small B cells expressing CD19, CD20 (dim), CD5 and CD23 with only κ light chains on their surface; cyclin D1 is not overexpressed. The peripheral smear shows many small, mature-looking lymphocytes with clumped chromatin and many ruptured cells.',
 labs:[['Leukocyte count','58,000/µL (88% lymphocytes)'],['Hemoglobin','12.6 g/dL'],['Platelets','162,000/µL'],['Serum IgG','420 mg/dL (normal 700–1,600)'],['Serum IgA','38 mg/dL (low)'],['Serum IgM','22 mg/dL (low)'],['Direct antiglobulin test','Negative']],
 ask:'Which statement best explains his recurrent bacterial infections?',
 c:[
  ['Deficiency of the terminal complement components', 'Terminal complement deficiency predisposes to Neisseria infections, not this pattern.'],
  ['Defective NADPH oxidase in neutrophils', 'Chronic granulomatous disease is an inherited disorder presenting in childhood with catalase-positive infections.'],
  ['The clonal B cells do not mature into plasma cells and crowd out normal B cells, causing hypogammaglobulinemia and poor opsonization of encapsulated bacteria', 'Correct. Chronic lymphocytic leukemia/small lymphocytic lymphoma is a clonal proliferation of small mature CD5+ CD23+ B cells, often with smudge cells on the smear. Hypogammaglobulinemia is common and worsens with time, causing sinopulmonary infections with encapsulated bacteria; IVIG helps patients with repeated serious infections. Autoimmune cytopenias (warm AIHA, ITP), Richter transformation to diffuse large B-cell lymphoma, and second cancers are other complications.'],
  ['Neutropenia from marrow replacement by blasts', 'His platelets and hemoglobin are near normal, and the cells are mature lymphocytes, not blasts.'],
  ['Cyclin D1 overexpression from t(11;14) suppresses T-cell function', 'Mantle cell lymphoma is also CD5+ but CD23− and cyclin D1+, which does not fit.'],
  ['Loss of splenic function from tumor infiltration (functional asplenia)', 'The spleen is enlarged, and splenic function loss is not the main defect in CLL.'],
  ['The tumor B cells secrete large amounts of a monoclonal IgM that blocks neutrophils', 'A monoclonal IgM spike is typical of Waldenström macroglobulinemia; his immunoglobulins are all low.']
 ], a:2,
 k:'CLL/SLL: CD5+ CD23+ small B cells, smudge cells, older adults; hypogammaglobulinemia → encapsulated bacterial infections; AIHA/ITP, Richter transformation. Mantle cell: CD5+ CD23− cyclin D1.'
},
{
 id:'hm115', s:'Heme & onc', d:'Genetics',
 q:'A 26-year-old woman of Greek descent is referred because her hemoglobin has been mildly low on several routine checks. She has had no fatigue, bleeding or jaundice and eats a varied diet including red meat. Her menstrual periods are light. She has been taking oral iron prescribed for "anemia" for 6 months without any change in her blood counts. Her father has been told he has "small red cells." Examination is normal, with no splenomegaly. The peripheral smear shows microcytic, hypochromic red cells with target cells and basophilic stippling. She and her partner are planning a pregnancy.',
 labs:[['Hemoglobin','11.3 g/dL'],['Red blood cell count','6.0 million/µL (high)'],['Mean corpuscular volume','63 fL'],['Red cell distribution width','13.2% (normal)'],['Ferritin','118 ng/mL'],['Serum iron and transferrin saturation','Normal'],['HbA2 by electrophoresis','5.4% (normal 2.0–3.3%)'],['HbF','1.8%']],
 ask:'Which statement best explains her laboratory findings?',
 c:[
  ['She has sideroblastic anemia from impaired ALA synthase', 'Sideroblastic anemia raises iron and ferritin and shows ringed sideroblasts.'],
  ['She is heterozygous for a β-globin mutation that lowers β-chain production; δ-chains pair with α-chains in greater amounts, raising HbA2', 'Correct. β-Thalassemia minor (trait) causes marked microcytosis with mild or no anemia, a high red cell count, a normal RDW and normal iron studies (Mentzer index MCV/RBC under 13 suggests thalassemia). Less β-chain means relatively more α2δ2 (HbA2) and sometimes HbF. Iron does not help and can cause overload. If her partner is also a carrier, each pregnancy has a 25% risk of β-thalassemia major, so partner testing and genetic counseling are indicated.'],
  ['She has iron deficiency that has not yet responded because of poor absorption', 'Normal ferritin and iron studies exclude iron deficiency.'],
  ['She has lead poisoning inhibiting ferrochelatase', 'Lead causes stippling, but not a high HbA2 and family history of small cells.'],
  ['She has anemia of chronic disease from high hepcidin', 'She has no inflammatory illness, and the MCV is far lower than usual for anemia of chronic disease.'],
  ['She has α-thalassemia trait from deletion of two α-globin genes', 'α-Thalassemia trait causes microcytosis but a normal HbA2.'],
  ['She has hereditary spherocytosis with a high MCHC', 'Spherocytosis has a normal or mildly low MCV, spherocytes and hemolysis.']
 ], a:1,
 k:'β-Thalassemia minor: marked microcytosis, high RBC count, normal RDW and iron, ↑HbA2 (>3.5%); Mentzer <13; iron does not help; partner testing (25% thal major risk).'
},
{
 id:'hm116', s:'Heme & onc', d:'Pharmacology',
 q:'A 32-year-old man completed six cycles of combination chemotherapy for stage IIB nodular sclerosing Hodgkin lymphoma 4 months ago; his regimen included doxorubicin, bleomycin, vinblastine and dacarbazine, with a cumulative bleomycin dose of 270 units. During the fifth cycle he underwent an elective shoulder arthroscopy, during which he received high inspired oxygen concentrations for 2 hours. For the past 6 weeks he has had a persistent dry, hacking cough and progressive breathlessness, initially only when jogging and now when carrying groceries up a single flight of stairs; he denies fever, night sweats, weight loss, chest pain, orthopnea or leg swelling, and he has not travelled or been exposed to birds, molds, hot tubs or occupational dusts. He has never smoked. On examination his temperature is 36.9°C, respiratory rate 22/min, oxygen saturation 93% at rest falling to 86% after walking 200 meters, and there is no clubbing. Auscultation reveals fine, dry end-inspiratory crackles over both lung bases that do not clear with coughing, with normal heart sounds and no jugular venous distention or edema. He has also noticed curious linear, flagellate streaks of dark brown hyperpigmentation across his upper back and shoulders in a pattern he attributes to scratching. Chest radiography shows bibasilar reticular opacities with reduced lung volumes, and high-resolution CT demonstrates subpleural reticulation, traction bronchiectasis and patchy ground-glass opacity most severe in the lower lobes with no lymphadenopathy or effusion. PET-CT shows no hypermetabolic nodal disease. Echocardiography is normal, bronchoalveolar lavage is culture-negative with a lymphocytic and neutrophilic differential, and pulmonary function testing is performed.',
 labs:[['FVC','68% predicted'],['FEV1/FVC','0.86'],['Total lung capacity','64% predicted'],['DLCO','41% predicted'],['Resting SpO₂','93%'],['Exertional SpO₂','86%'],['Cumulative bleomycin','270 units'],['BAL culture','negative'],['BAL differential','lymphocytes and neutrophils'],['Echocardiogram','normal, no pulmonary hypertension']],
 ask:'Why is the lung especially vulnerable to this drug?',
 c:[
  ['Lung and skin have low levels of the hydrolase that inactivates bleomycin, allowing free radical DNA damage and fibrosis', 'Correct. Bleomycin binds iron and makes free radicals that break DNA (G2 phase). It is inactivated by bleomycin hydrolase, which is scarce in lung and skin, so toxicity concentrates there: pulmonary fibrosis (worse with high oxygen exposure, age and renal impairment) and skin hyperpigmentation (flagellate streaks). It causes little myelosuppression. Other drugs causing pulmonary fibrosis: busulfan, methotrexate, amiodarone, nitrofurantoin.'],
  ['The lung concentrates the drug through active transport', 'Low inactivating enzyme is the reason.'],
  ['Bleomycin inhibits topoisomerase I in the lung', 'It acts via free radicals.'],
  ['The toxicity is an IgE-mediated allergy', 'It is direct toxicity.'],
  ['Bleomycin causes marked myelosuppression', 'It is relatively marrow sparing.'],
  ['High oxygen protects the lung from bleomycin', 'High oxygen worsens injury.']
 ], a:0,
 k:'Bleomycin: free radical DNA breaks; low bleomycin hydrolase in lung/skin → pulmonary fibrosis (worse with high O2), hyperpigmentation; minimal myelosuppression.'
},
{
 id:'im67', s:'Immunology', d:'Immunology',
 q:'A 6-year-old boy has had large, nontender lymph nodes in the neck, axillae and groin and an enlarged spleen since the age of 2. The nodes wax and wane but have never fully resolved, and he has had no fevers, night sweats or weight loss, and no unusual or severe infections. At age 3 he was treated with corticosteroids for autoimmune hemolytic anemia, and at age 5 for immune thrombocytopenia with a platelet count of 11,000/mm³. Two excisional lymph node biopsies showed marked paracortical expansion without malignancy, and bone marrow examination was normal apart from erythroid hyperplasia. His mother had unexplained splenomegaly and a splenectomy in her twenties. Examination shows multiple 2- to 3-cm mobile nodes in all major chains and a spleen palpable 6 cm below the costal margin. Flow cytometry of peripheral blood shows an expanded population of CD3-positive T cells that express the alpha-beta receptor but lack both CD4 and CD8, making up 9% of lymphocytes. In vitro, his activated lymphocytes fail to die when their Fas receptor is cross-linked by an agonist antibody, while control cells undergo apoptosis. Serum vitamin B12 and soluble interleukin-2 receptor levels are markedly elevated. His parents ask whether the persistent lymph node enlargement means cancer will eventually develop, whether his spleen should be removed as his mother’s was, and whether his younger sister should be tested.',
 labs:[['White blood cells','12,800/mm³'],['Hemoglobin','10.8 g/dL'],['Platelets','96,000/mm³'],['Reticulocytes','4.2%'],['Direct antiglobulin test','Positive (IgG)'],['Double-negative T cells','9% of lymphocytes (normal <1.5%)'],['Vitamin B12','1,980 pg/mL (high)'],['Soluble IL-2 receptor','3,400 U/mL (high)'],['Fas-induced apoptosis assay','No apoptosis'],['Lymph node biopsy','Paracortical hyperplasia, no lymphoma']],
 ask:'Which process is defective?',
 c:[
  ['Complement-mediated lysis', 'Not related.'],
  ['Thymic expression of self-antigens via AIRE', 'That is APS-1.'],
  ['Activation-induced cell death of lymphocytes through the Fas–Fas ligand extrinsic apoptosis pathway', 'Correct. Autoimmune lymphoproliferative syndrome (most often FAS mutations) prevents elimination of activated or self-reactive lymphocytes. Features: chronic lymphadenopathy, splenomegaly, autoimmune cytopenias, high double-negative T cells, and higher lymphoma risk. Fas (CD95) binding to FasL activates caspase-8 (extrinsic pathway), which matters for peripheral tolerance.'],
  ['Regulatory T cell development via FOXP3', 'That is IPEX.'],
  ['The intrinsic mitochondrial apoptosis pathway via BCL-2', 'Fas uses the extrinsic pathway.'],
  ['B-cell maturation via BTK', 'That is X-linked agammaglobulinemia.']
 ], a:2,
 k:'ALPS: FAS defect → no activation-induced cell death; lymphadenopathy, splenomegaly, autoimmune cytopenias, double-negative T cells.'
},
{
 id:'im68', s:'Immunology', d:'Immunology',
 q:'A hematology laboratory reviews peripheral blood flow cytometry from three patients seen on the same morning. Patient 1 is a 64-year-old man with a lymphocyte count of 28,000/mm³ and bulky cervical adenopathy; his cells express CD19, CD20 and CD5, are negative for CD23, and overexpress cyclin D1 on immunohistochemistry of a node, with a t(11;14) translocation on cytogenetics. Patient 2 is a 23-year-old woman with pancytopenia, gum hypertrophy and 68% circulating blasts; the blasts express CD34, CD13 and CD33 and stain for myeloperoxidase, and Auer rods are seen on the smear. Patient 3 is a 41-year-old man with oral thrush and 3 months of diarrhea whose lymphocyte gate shows a markedly reduced population of cells co-expressing CD3 and CD4, with a preserved CD3 and CD8 population and an inverted ratio. A fourth specimen, from a lymph node of a 19-year-old with painless cervical nodes and night sweats, shows scattered large binucleate cells expressing CD15 and CD30 but lacking CD45 and CD20. A medical student asks how these surface markers identify the lineage and maturity of each population. The attending asks the student to assign each population to its lineage and stage of maturation using the surface markers alone, before any genetic result is considered.',
 labs:[['Patient 1 lymphocytes','28,000/mm³'],['Patient 1 phenotype','CD19+, CD20+, CD5+, CD23−'],['Patient 2 blasts','68% of nucleated cells'],['Patient 2 phenotype','CD34+, CD13+, CD33+, MPO+'],['Patient 3 CD4 count','96/µL'],['Patient 3 CD4:CD8 ratio','0.1'],['Patient 4 large cells','CD15+, CD30+, CD45−'],['Hemoglobin (patient 2)','7.1 g/dL'],['Platelets (patient 2)','22,000/mm³'],['HIV antigen/antibody (patient 3)','Positive']],
 ask:'Which marker assignment is correct?',
 c:[
  ['CD19/CD20 mark B cells; CD13/CD33 with MPO mark myeloid cells; CD3 marks T cells, CD4 helper T cells; CD34 marks stem/progenitor cells', 'Correct. Key markers: B cells (CD19, CD20, CD21 EBV receptor, CD40), T cells (CD3, with CD4 or CD8), NK (CD16, CD56), myeloid (CD13, CD33, CD14 monocytes, CD15), stem cells (CD34), platelets (CD41/61 = GPIIb/IIIa), Reed-Sternberg (CD15, CD30). Patient 1 fits mantle cell lymphoma (CD5+, CD23−, cyclin D1, t(11;14)); patient 2 AML; patient 3 suggests HIV.'],
  ['CD34 marks mature neutrophils', 'CD34 marks progenitors.'],
  ['CD15 marks NK cells', 'CD15 marks granulocytes and Reed-Sternberg cells.'],
  ['CD56 marks plasma cells only', 'CD56 marks NK cells (and some myeloma).'],
  ['CD3 marks B cells', 'CD3 marks T cells.'],
  ['CD20 marks T helper cells', 'CD20 marks B cells.']
 ], a:0,
 k:'CD markers: B (19, 20, 21), T (3, 4, 8), NK (16, 56), myeloid (13, 33, 14, 15), stem (34), RS cells (15, 30); mantle cell CD5+ CD23− cyclin D1.'
},
{
 id:'im69', s:'Immunology', d:'Genetics',
 q:'A 2,900-g girl is born at 39 weeks to a 31-year-old woman whose pregnancy was uncomplicated and who declined prenatal screening. At 6 hours of age the infant is dusky with an oxygen saturation of 84% in both the right hand and the left foot, and a harsh systolic murmur with a single second heart sound is heard at the left sternal border. Echocardiography shows a single arterial trunk overriding a large ventricular septal defect, with the pulmonary arteries arising from it, and a right-sided aortic arch. On day 2 she has focal clonic seizures of the left arm; serum calcium is 6.4 mg/dL with an ionized calcium of 0.78 mmol/L, phosphate is 8.1 mg/dL, magnesium is normal and parathyroid hormone is inappropriately low at 7 pg/mL. A chest radiograph taken for the murmur shows absence of the normal thymic shadow. She has a cleft of the secondary palate, posteriorly rotated low-set ears, a short philtrum and hooded eyelids. Flow cytometry shows a CD3 count of 420/µL with normal B-cell and natural killer cell numbers, and the blood bank is asked to provide irradiated, cytomegalovirus-safe products for her surgery. The genetics team is consulted about the combination of a conotruncal heart defect, hypoparathyroidism, thymic absence and these facial features, and about testing both parents before the next pregnancy.',
 labs:[['Calcium','6.4 mg/dL'],['Ionized calcium','0.78 mmol/L'],['Phosphate','8.1 mg/dL'],['Parathyroid hormone','7 pg/mL (low)'],['Magnesium','2.0 mg/dL'],['CD3+ T cells','420/µL (low)'],['CD19+ B cells','Normal'],['CD16/56+ NK cells','Normal'],['Chest radiograph','Absent thymic shadow'],['Oxygen saturation','84% preductal and postductal']],
 ask:'Which embryologic structures failed to develop normally?',
 c:[
  ['The bone marrow stem cells', 'B cells are normal.'],
  ['The third and fourth pharyngeal pouches, from a 22q11.2 microdeletion', 'Correct. 22q11.2 deletion (DiGeorge) causes failed development of the 3rd pouch (thymus and inferior parathyroids) and 4th pouch (superior parathyroids), plus neural crest-related conotruncal heart defects (truncus arteriosus, tetralogy of Fallot, interrupted aortic arch). Mnemonic CATCH-22: Cardiac, Abnormal facies, Thymic aplasia (T-cell deficiency, viral and fungal infections), Cleft palate, Hypocalcemia. Blood products should be irradiated.'],
  ['The ureteric bud', 'Not related.'],
  ['The second pharyngeal pouch', 'This forms the palatine tonsil.'],
  ['The first and second pharyngeal arches', 'These form jaw, ear ossicles and facial muscles.'],
  ['The thyroid diverticulum', 'Thyroid comes from the floor of the pharynx.']
 ], a:1,
 k:'22q11 deletion: 3rd/4th pouch failure (thymus, parathyroids) + conotruncal defects; CATCH-22; T-cell deficiency, hypocalcemia; irradiate blood products.'
},
{
 id:'im70', s:'Immunology', d:'Immunology',
 q:'A 32-year-old man had a mononucleosis-like illness with fever and rash 8 years ago. He then felt well. Now he has oral thrush and weight loss. HIV test is positive. A graph of his course shows changes in CD4 count and viral load over time.',
 ex:[{t:'line',title:'Natural course of untreated HIV infection (schematic)',x:{label:'Years after infection',min:0,max:10,step:2},y:{label:'Relative level',min:0,max:10},series:[{name:'CD4 count',pts:[[0,9],[0.2,5],[0.6,7.5],[2,6.5],[4,5.2],[6,4],[8,2.5],[9,1.5],[10,0.8]]},{name:'Viral load',dash:true,pts:[[0,0],[0.15,9],[0.6,3],[2,3.2],[4,3.6],[6,4.5],[8,6.5],[10,8.5]]}]}],
 ask:'What best explains the fall in viral load after the initial illness?',
 c:[
  ['Neutralizing antibodies eradicate the virus', 'Antibodies do not eradicate it.'],
  ['NK cells are the main cause of CD4 loss', 'CD4 loss is from viral effects and immune activation.'],
  ['The virus is completely cleared from the body', 'HIV persists in latent reservoirs.'],
  ['CD8+ cytotoxic T-cell responses and antibodies control viremia, setting a viral load "set point" during clinical latency', 'Correct. Acute HIV causes high viremia and a temporary CD4 drop. Cytotoxic T cells (and later antibodies) partially control replication, establishing a set point that predicts progression. During latency, the virus keeps replicating in lymph nodes, gradually destroying CD4 cells (direct killing, pyroptosis, immune activation). AIDS (CD4 <200) brings opportunistic infections. ART suppresses viral load and restores CD4 counts.'],
  ['The virus stops replicating during latency', 'Replication continues in lymphoid tissue.'],
  ['CD4 cells increase permanently after acute infection', 'They decline over time.']
 ], a:3,
 k:'HIV: acute high viremia → CD8 response sets viral set point → clinical latency with ongoing replication → CD4 decline → AIDS <200.'
},
{
 id:'im71', s:'Immunology', d:'Immunology',
 q:'A 34-year-old operating room nurse comes to employee health because of reactions at work. For 2 years she has had itching and a dry, fissured rash on both hands that appears a day or so after long cases; over the past 4 months she has developed a different pattern, with hives on her forearms, sneezing, chest tightness and audible wheeze, and twice swelling of her lips, beginning within 10 to 15 minutes of donning gloves and scrubbing. The last episode, during a case using powdered gloves, required intramuscular epinephrine in the recovery room. She also reports itching and tingling of the mouth after eating bananas, avocados and kiwi, and once vomiting after a smoothie containing all three. She has mild intermittent asthma and allergic rhinitis and uses an albuterol inhaler twice a month. She has had no previous surgery and no spina bifida. Today she is asymptomatic. Vital signs are normal and lungs are clear. The dorsum of both hands shows lichenified plaques with fissures. Serum testing for specific IgE is positive at a high class for natural rubber latex, and skin prick testing to a latex extract raises a 9-mm wheal with flare; prick testing to banana and avocado is also positive.',
 labs:[['White blood cells','7,400/mm³'],['Eosinophils','420/µL (normal <500)'],['Total IgE','385 IU/mL (normal <100)'],['Latex-specific IgE','> 17.5 kU/L (class 5)'],['Banana-specific IgE','3.9 kU/L'],['Avocado-specific IgE','2.4 kU/L'],['Tryptase (baseline)','4.1 ng/mL (normal <11.4)'],['Spirometry FEV1','92% of predicted'],['Patch test, thiuram mix','Positive at 72 hours'],['Patch test, latex protein','Negative']],
 ask:'Which statement best explains her immediate reactions?',
 c:[
  ['Complement deficiency', 'Not related.'],
  ['Non-IgE mast cell degranulation from opioids', 'Not related.'],
  ['Type IV hypersensitivity to latex', 'Type IV is delayed eczema, not immediate hives and wheezing.'],
  ['Immune complex reaction', 'That is type III.'],
  ['Irritant contact dermatitis', 'Not immediate or systemic.'],
  ['Type I hypersensitivity to natural rubber latex proteins, with cross-reactivity to some fruits (latex-fruit syndrome)', 'Correct. Latex allergy is IgE-mediated (urticaria, asthma, anaphylaxis) and is common in health workers and patients with spina bifida or many surgeries. Cross-reacting fruit proteins (banana, avocado, kiwi, chestnut) cause latex-fruit syndrome. Irritant contact dermatitis and type IV allergic contact dermatitis to glove chemicals (accelerators) cause delayed eczema instead. Management: latex-free environment, epinephrine auto-injector.']
 ], a:5,
 k:'Latex allergy: type I (IgE), health workers/spina bifida, latex-fruit syndrome (banana, avocado, kiwi); type IV causes delayed glove dermatitis.'
},
{
 id:'mu80', s:'Multisystem', d:'Microbiology',
 q:'A 45-year-old man with type 1 diabetes and a hemoglobin A1c of 11.4%, who ran out of insulin 4 days ago, is admitted with diabetic ketoacidosis: glucose 612 mg/dL, arterial pH 7.08, bicarbonate 6 mEq/L and large serum ketones. Over the first 36 hours of insulin and fluid therapy he develops severe left-sided facial pain, retro-orbital headache, left facial numbness in the distribution of the maxillary division of the trigeminal nerve, and purulent nasal discharge. Examination shows proptosis of the left eye with chemosis, restricted extraocular movement in all directions on the left, a sluggish pupil, reduced visual acuity to counting fingers, and a 2-cm black, anesthetic, necrotic eschar on the left hard palate adjacent to the nasal septum that does not bleed when probed. Nasal endoscopy shows pale, insensate turbinate mucosa with areas of black discoloration. Contrast-enhanced MRI shows left maxillary and ethmoid sinus opacification with loss of contrast enhancement of the turbinates and early extension into the orbital apex, with a filling defect in the left cavernous sinus. Biopsy of the palatal lesion shows broad, ribbon-like, irregularly branching hyphae that are pauciseptate and branch at approximately right angles, with prominent invasion of vessel walls, thrombosis and extensive tissue necrosis; a silver stain confirms the morphology and there are no yeast forms or narrow acute-angle branching septate hyphae.',
 labs:[['Arterial pH on admission','7.08'],['Bicarbonate','6 mEq/L'],['Glucose','612 mg/dL'],['Hemoglobin A1c','11.4%'],['Serum ketones','Large'],['Palatal lesion','Black, anesthetic eschar'],['Biopsy hyphae','Broad, pauciseptate, right-angle'],['Vascular invasion','Present'],['MRI','Loss of turbinate enhancement, orbital apex'],['Visual acuity (left)','Counting fingers']],
 ask:'Which statement about this infection is most accurate?',
 c:[
  ['Candida pseudohyphae; fluconazole', 'Not consistent.'],
  ['Voriconazole is the treatment of choice', 'Voriconazole does not treat Mucorales.'],
  ['Pseudomonas; ciprofloxacin', 'Not a fungus.'],
  ['Aspergillus with acute-angle septate hyphae; voriconazole', 'These hyphae are nonseptate and wide-angled.'],
  ['Mucormycosis thrives in acidosis and high iron availability; treatment is urgent surgical debridement plus liposomal amphotericin B', 'Correct. Mucor and Rhizopus (Mucorales) cause rhino-orbital-cerebral infection in patients with DKA, neutropenia, iron overload (deferoxamine) or steroids. Acidosis releases iron from transferrin, which the fungi use. The hyphae invade vessels, causing necrosis. Treatment: correct DKA, debride, amphotericin B (isavuconazole or posaconazole as alternatives). Voriconazole does not cover Mucor. Diabetes also predisposes to malignant otitis externa (Pseudomonas) and emphysematous infections.'],
  ['Antifungals alone without surgery are adequate', 'Debridement is essential.']
 ], a:4,
 k:'Mucormycosis: DKA/iron overload/neutropenia; nonseptate right-angle hyphae, angioinvasive rhino-orbital-cerebral; debridement + amphotericin B.'
},
{
 id:'mu81', s:'Multisystem', d:'Biochemistry',
 q:'A 28-year-old woman undergoes upper endoscopy for investigation of dyspepsia. Topical benzocaine spray is applied to the oropharynx twice for pharyngeal anesthesia before the procedure, and she receives no other medication except midazolam. Twenty minutes after the spray she becomes short of breath, anxious and complains of headache; the nursing staff note that her lips, tongue and nail beds are gray-blue. Pulse oximetry reads 85% and does not rise above 86% despite a non-rebreather mask delivering 100% oxygen for 10 minutes. She is alert, with a respiratory rate of 26/min, pulse 112/min and blood pressure 128/78 mm Hg. Chest examination is clear with no wheeze, no stridor and equal breath sounds; there is no urticaria, angioedema or hypotension to suggest anaphylaxis, and a chest radiograph and bedside echocardiogram are normal with no shunt on agitated saline study. Arterial blood drawn for gas analysis is noted to appear chocolate-brown and does not turn bright red on exposure to air; the measured arterial PaO2 is 410 mm Hg with a calculated oxygen saturation of 99%, pH 7.42 and PaCO2 34 mm Hg, a marked discrepancy from the pulse oximeter. Co-oximetry shows a methemoglobin fraction of 32% with a carboxyhemoglobin of 1%. She has no family history of cyanosis and no known enzyme deficiency, and a glucose-6-phosphate dehydrogenase assay is pending.',
 labs:[['Pulse oximetry','85% on 100% oxygen'],['Arterial PaO2','410 mm Hg'],['Calculated oxygen saturation','99%'],['Methemoglobin','32%'],['Carboxyhemoglobin','1%'],['Arterial pH','7.42'],['Blood appearance','Chocolate-brown'],['Chest radiograph','Normal'],['Agitated saline echocardiogram','No shunt'],['G6PD assay','Pending']],
 ask:'Which treatment is most appropriate, and how does it work?',
 c:[
  ['Hydroxocobalamin', 'This treats cyanide.'],
  ['Naloxone', 'Not related.'],
  ['Hyperbaric oxygen to displace carbon monoxide', 'That treats CO poisoning.'],
  ['Sodium nitrite', 'This induces methemoglobin.'],
  ['N-acetylcysteine', 'Not related.'],
  ['Methylene blue, which acts as an electron carrier for NADPH-methemoglobin reductase to reduce Fe3+ back to Fe2+', 'Correct. Oxidizing agents (benzocaine and other topical anesthetics, dapsone, nitrites, primaquine) convert heme iron to ferric (Fe3+), which cannot bind O2 and shifts the curve left. Pulse oximetry reads ~85%, PaO2 is normal ("saturation gap"). Methylene blue uses NADPH (from the pentose phosphate pathway) to reduce methemoglobin; it is avoided in G6PD deficiency (use vitamin C or exchange transfusion). Methemoglobin is intentionally induced (nitrites) to treat cyanide poisoning.']
 ], a:5,
 k:'Methemoglobinemia (benzocaine, dapsone, nitrites): Fe3+, SpO2 ~85% with normal PaO2, chocolate blood; methylene blue (NADPH; not in G6PD deficiency).'
},
{
 id:'mu82', s:'Multisystem', d:'Pathology',
 q:'A 34-year-old electrician is brought in after contacting a 480-volt line with his right hand while standing in a puddle. Coworkers found him rigid and unable to let go, then unresponsive for about a minute. On arrival he is awake but confused, with pulse 118/min and blood pressure 104/66 mm Hg. There is a 2-cm charred wound on the right palm and a smaller one on the left heel; the right forearm is tense and exquisitely painful with passive finger extension. Urine is dark red-brown and dipstick is strongly positive for blood with no red cells on microscopy. Creatine kinase is 48,000 U/L, potassium 5.9 mEq/L and creatinine 1.6 mg/dL. The electrocardiogram shows sinus tachycardia with occasional ventricular ectopy.',
 ask:'Which statement about his injury is most accurate?',
 c:[
  ['Current traveling through deep tissue causes far more damage than the skin wounds suggest, so he needs cardiac monitoring, aggressive fluids for rhabdomyolysis and assessment for compartment syndrome', 'Electrical injury follows the path of current, and muscle and nerve damage is typically much greater than the entry and exit wounds suggest. Management is continuous cardiac monitoring, generous isotonic fluid to clear myoglobin, correction of hyperkalemia, and urgent fasciotomy if compartment pressures rise.'],
  ['The dark urine indicates hemolysis, so haptoglobin should guide treatment', 'A dipstick positive for blood with no red cells, alongside a very high creatine kinase, points to myoglobin from muscle breakdown.'],
  ['Fluid restriction should be used to protect the kidneys from volume overload', 'Restricting fluid worsens myoglobin-induced kidney injury.'],
  ['Cardiac monitoring is unnecessary once the initial electrocardiogram shows sinus rhythm', 'Ectopy and conduction disturbance can appear after the initial tracing, so monitoring continues.'],
  ['Compartment syndrome is excluded because distal pulses are present', 'Pulses are often preserved until late; pain on passive stretch is the earlier sign.'],
  ['The surface burns define the extent of injury, so fluid needs can be calculated from the burned body surface area', 'Standard surface-area formulas underestimate the requirement because most of the damage is deep.']
 ], a:0,
 k:'Electrical injury damages deep tissue along the current path far beyond the visible burns: expect rhabdomyolysis, hyperkalemia, arrhythmia and compartment syndrome, and give generous fluids with cardiac monitoring.'
},
{
 id:'mu83', s:'Multisystem', d:'Pathology',
 q:'A 56-year-old man has had documented temperatures above 38.3°C on at least nine occasions over the past 5 weeks, usually in the late afternoon, recorded on a home thermometer and twice confirmed in clinic. He has lost 4 kg without dieting, has drenching night sweats that require changing his shirt, and feels profoundly fatigued, but has no localizing symptoms: no cough, dyspnea, dysuria, diarrhea, headache, rash, joint swelling or focal pain. He has no immunocompromising condition, has not been hospitalized, has no indwelling device or prosthesis, has not travelled outside the country, has no animal or tick exposure, has not used intravenous drugs, and takes no medication other than occasional acetaminophen. A thorough initial evaluation has been completed over 3 weeks and includes a detailed history and repeated physical examinations, complete blood count with differential, comprehensive metabolic panel, urinalysis with microscopy, three sets of blood cultures drawn off antibiotics, urine culture, chest radiography and a fourth-generation HIV antigen-antibody test, all of which have failed to reveal a cause. Examination today shows a temperature of 38.6°C, no murmur, no splinter hemorrhages, no palpable lymphadenopathy, no hepatosplenomegaly, no temporal artery tenderness and no synovitis. He has not received empiric antibiotics or corticosteroids at any point, and his physician is considering what to do next.',
 labs:[['Peak temperature','38.6°C'],['Duration of fever','5 weeks'],['Weight loss','4 kg'],['White blood cells','9,800/mm³'],['Hemoglobin','11.2 g/dL'],['Erythrocyte sedimentation rate','78 mm/h'],['Blood cultures ×3','No growth'],['Chest radiograph','Normal'],['HIV antigen-antibody','Negative'],['Empiric antibiotics given','None']],
 ask:'Which statement about this situation is most accurate?',
 c:[
  ['FUO requires fever for only 3 days', 'It requires ≥3 weeks.'],
  ['Most FUO cases are factitious', 'Factitious fever is uncommon.'],
  ['Empiric steroids are first-line', 'Steroids can mask infection or lymphoma.'],
  ['Malignancy is not a cause of FUO', 'Lymphoma is a classic cause.'],
  ['This is fever of unknown origin; infections, malignancies and noninfectious inflammatory diseases are the main categories, and CT of the chest/abdomen/pelvis is a common next step', 'Correct. Classic FUO: temperature >38.3°C on several occasions for ≥3 weeks without diagnosis after initial evaluation. Main categories: infections (endocarditis, abscesses, TB, osteomyelitis), malignancy (lymphoma, renal cell carcinoma, leukemia), and noninfectious inflammatory diseases (adult-onset Still disease, giant cell arteritis in elders, vasculitis), plus drug fever and factitious fever. Next steps: CT, PET-CT, targeted biopsies; avoid empiric antibiotics or steroids in stable patients.'],
  ['Empiric broad-spectrum antibiotics should be started in all patients', 'Empiric therapy in stable patients can hide the diagnosis.']
 ], a:4,
 k:'FUO: >38.3°C, ≥3 weeks, no diagnosis after workup; infections, malignancy (lymphoma), inflammatory (Still, GCA); CT/PET, biopsy; avoid empiric therapy.'
},
{
 id:'mu84', s:'Multisystem', d:'Pharmacology',
 q:'A 2-year-old boy, weight 13 kg, is brought to the emergency department 2 hours after his mother found him beside an open bottle of her prenatal vitamins with sugar-coated tablets scattered on the floor; she estimates that as many as 30 tablets are missing, each containing 65 mg of elemental iron. He vomited five times on the way to hospital, with streaks of bright red blood in the last two episodes, and has had three loose dark stools. He complains of abdominal pain and has drawn his knees up. Temperature is 37.2°C, pulse 168/min, blood pressure 78/44 mm Hg, respirations 36/min and capillary refill is 4 seconds; he is pale with cool mottled extremities but is awake and crying. The abdomen is diffusely tender without rigidity or rebound. An abdominal radiograph shows numerous radiopaque tablet fragments in the stomach and proximal small bowel. Activated charcoal was considered by the triage nurse. Initial laboratory studies show a serum bicarbonate of 12 mEq/L with an anion gap of 22, a lactate of 5.8 mmol/L, a glucose of 168 mg/dL and a serum iron concentration of 620 µg/dL drawn 3 hours after ingestion; coagulation studies and transaminases are so far normal. His mother asks whether he will be fine once the vomiting settles, having read that there is a period when children with this poisoning appear to improve.',
 labs:[['Estimated elemental iron ingested','About 150 mg/kg'],['Pulse','168/min'],['Blood pressure','78/44 mm Hg'],['Serum bicarbonate','12 mEq/L'],['Anion gap','22'],['Lactate','5.8 mmol/L'],['Serum iron (3 hours)','620 µg/dL'],['Abdominal radiograph','Radiopaque tablets'],['Hematemesis','Present'],['Transaminases','Normal so far']],
 ask:'Which statement about this poisoning is most accurate?',
 c:[
  ['Penicillamine is the chelator of choice', 'Deferoxamine is used for iron.'],
  ['Iron is directly corrosive to the GI tract and, once absorbed, disrupts mitochondrial function causing metabolic acidosis and shock; IV deferoxamine chelates it', 'Correct. Iron toxicity progresses through stages: GI (vomiting, hematemesis, diarrhea), a latent phase, then shock with metabolic acidosis (free iron damages mitochondria), hepatotoxicity, and later gastric outlet scarring. Activated charcoal does not bind iron; whole-bowel irrigation removes pills. Deferoxamine binds free iron (urine turns "vin rosé"). Prolonged deferoxamine is linked to ARDS and Yersinia infections.'],
  ['Iron causes metabolic alkalosis', 'It causes metabolic acidosis.'],
  ['Activated charcoal effectively binds iron', 'Charcoal does not bind iron.'],
  ['A latent phase means he is cured', 'Shock and liver failure can follow.'],
  ['Iron toxicity is mainly neurotoxic', 'It is mainly GI, metabolic and hepatic.']
 ], a:1,
 k:'Iron overdose: GI corrosion → latent → shock, acidosis, liver failure → GI scarring; charcoal ineffective; whole-bowel irrigation; IV deferoxamine.'
},
{
 id:'mu85', s:'Multisystem', d:'Pharmacology',
 q:'A 2-year-old boy living in a house built in 1940 that is being renovated is irritable, constipated and has lost words he previously used. Blood lead level is 58 µg/dL. Hemoglobin is 9.6 g/dL with basophilic stippling. X-rays of the knees show dense metaphyseal lines.',
 ex:[{t:'img',title:'Peripheral blood smear',src:'images/basophilic-stippling.jpg',alt:'Blood smear with several red cells containing fine blue dots throughout the cytoplasm.',credit:'Prof. Erhabor Osaro, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener">CC BY-SA 4.0</a>, via <a href="https://commons.wikimedia.org/wiki/File:Basophilic_stippling_2.jpg" target="_blank" rel="noopener">Wikimedia Commons</a> (resized)'}],
 ask:'Which treatment is most appropriate?',
 c:[
  ['Methylene blue', 'Used for methemoglobinemia.'],
  ['Iron supplements alone', 'These do not remove lead.'],
  ['Remove the lead source and give oral succimer (DMSA)', 'Correct. Lead poisoning inhibits ALA dehydratase and ferrochelatase (microcytic anemia, basophilic stippling, ring sideroblasts), causes neurocognitive decline, abdominal colic, and "lead lines" in bone (and gums in adults), plus wrist/foot drop in adults. Children with blood lead ≥45 µg/dL need chelation: oral succimer; for ≥70 µg/dL or encephalopathy, IV CaNa2EDTA plus dimercaprol. Removing the source is essential.'],
  ['Penicillamine as first-line', 'It is a less preferred option.'],
  ['Observation only', 'This level needs chelation.'],
  ['Deferoxamine', 'This chelates iron.']
 ], a:2,
 k:'Lead: ALA dehydratase/ferrochelatase inhibition, basophilic stippling, neurocognitive decline, lead lines; succimer (≥45 µg/dL); EDTA + dimercaprol if ≥70 or encephalopathy.'
},
{
 id:'ms96', s:'Musculoskeletal', d:'Anatomy',
 q:'A 6-year-old boy has had a painless limp for 6 weeks. His mother says he sometimes complains of mild knee pain after playing soccer. He has no fever, recent illness or trauma. He is small for his age. On exam he walks with an antalgic gait. Internal rotation and abduction of the right hip are limited and mildly painful. The knee exam is normal. Temperature is 36.9°C. A frog-leg pelvic radiograph shows a small, flattened, sclerotic and partly fragmented right femoral head with a widened joint space. The acetabulum is normal.',
 labs:[['WBC','7,400/mm³'],['ESR','9 mm/h'],['CRP','0.3 mg/dL (normal <0.8)']],
 ask:'Which process underlies this condition?',
 c:[
  ['Post-viral synovial inflammation that resolves in days', 'Transient synovitis follows a viral illness and lasts days, with normal x-ray.'],
  ['Shallow acetabulum from abnormal fetal positioning', 'That is developmental dysplasia of the hip (infants; Ortolani/Barlow).'],
  ['Bacterial seeding of the joint space', 'Septic arthritis causes fever, high ESR/CRP and acute pain.'],
  ['Idiopathic interruption of blood supply to the capital femoral epiphysis causing avascular necrosis', 'Correct. Legg-Calvé-Perthes disease: idiopathic osteonecrosis of the femoral head in children aged 4–10 (boys > girls, often small for age). The epiphysis depends on the medial circumflex femoral artery (lateral epiphyseal branches). Painless limp or referred knee pain (obturator nerve), limited internal rotation and abduction. X-ray: flattening, sclerosis, fragmentation, then remodeling. Normal inflammatory markers help exclude septic arthritis.'],
  ['Displacement of the femoral epiphysis through the physis in an obese adolescent', 'That is slipped capital femoral epiphysis (age 10–16, obesity, "ice cream falling off the cone").'],
  ['Defective type I collagen causing repeated microfractures', 'Osteogenesis imperfecta causes multiple fractures and blue sclerae.']
 ], a:3,
 k:'Legg-Calvé-Perthes: idiopathic AVN of femoral head, age 4–10, painless limp, limited internal rotation/abduction, flattened sclerotic fragmented epiphysis.'
},
{
 id:'ms97', s:'Musculoskeletal', d:'Pathology',
 q:'A 58-year-old woman has had a swelling behind her right knee for 3 months. It feels tight when she squats. She has osteoarthritis of both knees. Today her right calf became suddenly painful and swollen after gardening. On exam there is a fluctuant mass in the medial popliteal fossa between the medial head of the gastrocnemius and the semimembranosus tendon; it is more prominent with knee extension. The calf is swollen with erythema and tenderness. Compression ultrasound shows no deep vein thrombosis but a crescent of fluid tracking down the calf from the popliteal fossa.',
 ask:'Which mechanism best explains the mass and the calf findings?',
 c:[
  ['Synovial fluid from the knee joint distends the gastrocnemius-semimembranosus bursa through a one-way valve; rupture releases fluid into the calf', 'Correct. A Baker (popliteal) cyst is a distended gastrocnemius-semimembranosus bursa that communicates with the knee joint. It forms when an intra-articular process (osteoarthritis, rheumatoid arthritis, meniscal tear) raises synovial fluid production. Rupture causes calf pain and swelling that mimic DVT (pseudothrombophlebitis); ultrasound distinguishes them. Treat the underlying joint disease.'],
  ['Tear of the anterior cruciate ligament', 'An ACL tear causes acute instability and hemarthrosis.'],
  ['Thrombosis of the popliteal vein', 'Ultrasound shows no DVT.'],
  ['Aneurysmal dilation of the popliteal artery', 'A popliteal aneurysm is pulsatile and linked to abdominal aortic aneurysm.'],
  ['Infection of the prepatellar bursa', 'Prepatellar bursitis is anterior (housemaid knee).'],
  ['Malignant tumor of synovium', 'Synovial sarcoma is uncommon and not fluid-filled.']
 ], a:0,
 k:'Baker cyst: synovial fluid in gastrocnemius-semimembranosus bursa from knee joint disease (OA, RA, meniscal tear); rupture mimics DVT.'
},
{
 id:'ms98', s:'Musculoskeletal', d:'Histology',
 q:'A 64-year-old man has had trouble climbing stairs and getting up from a chair for 2 months. He has been taking prednisone 40 mg daily for 4 months for polymyalgia-like symptoms and then for interstitial lung disease. He has no muscle pain or rash. Exam shows proximal leg weakness with normal reflexes and sensation, a round face and thin skin with bruises. A muscle biopsy of the vastus lateralis is done.',
 labs:[['Creatine kinase','82 U/L (normal 30–200)'],['Aldolase','normal'],['ESR','12 mm/h'],['TSH','1.8 mU/L'],['Potassium','3.9 mEq/L']],
 ask:'Which biopsy finding is most likely?',
 c:[
  ['Ragged red fibers on Gomori trichrome', 'That suggests mitochondrial myopathy.'],
  ['Rimmed vacuoles and inclusions', 'That is inclusion body myositis (quadriceps and finger flexors, older adults).'],
  ['Absent dystrophin with fiber necrosis and fat replacement', 'That is Duchenne dystrophy in boys.'],
  ['Selective atrophy of type 2 (fast-twitch) fibers without inflammation or necrosis', 'Correct. Glucocorticoid myopathy is a painless proximal weakness with normal CK. Steroids increase protein breakdown (ubiquitin-proteasome, myostatin) and reduce synthesis (lower IGF-1 and mTOR signaling). Type 2b (fast glycolytic) fibers are most affected. Treat by tapering the steroid, exercise, and nonfluorinated steroids where possible.'],
  ['Perifascicular atrophy with perivascular CD4 T-cell infiltrates', 'That is dermatomyositis (rash, high CK).'],
  ['Endomysial CD8 T cells invading non-necrotic fibers', 'That is polymyositis (high CK).']
 ], a:3,
 k:'Steroid myopathy: painless proximal weakness, normal CK, type 2 fiber atrophy without inflammation; taper steroid.'
},
{
 id:'ms99', s:'Musculoskeletal', d:'Pathology',
 q:'A 13-year-old boy who plays competitive basketball 5 days a week, with frequent jumping and sprinting, has had pain below both knees for 2 months, worse on the right. The pain is provoked within minutes by jumping, sprinting, going up stairs and kneeling, eases within 15 minutes of rest, and is absent at night and at rest; he has no locking, no giving way, no swelling of the joint itself and no systemic symptoms. He has grown 9 cm in the past year and his mother reports he has outgrown two pairs of shoes. Examination shows a prominent, firm, tender bony enlargement at the proximal tibia immediately distal to the inferior pole of the patella on both sides, more marked on the right, with overlying soft tissue swelling but no erythema, no warmth, no fluctuance and no joint effusion. Pain is reproduced exactly by resisted knee extension and by a single-leg squat, and by direct pressure on the tuberosity, and he has tight hamstrings and quadriceps with a popliteal angle of 50 degrees. The patella tracks normally, the patellar apprehension test is negative, and the collateral and cruciate ligaments and both menisci are intact with negative Lachman, anterior drawer, McMurray and Thessaly tests. Hip examination, including internal rotation in flexion, is normal and painless, excluding referred hip pathology. He is afebrile with a normal white cell count, erythrocyte sedimentation rate and C-reactive protein. A lateral radiograph of the right knee shows soft tissue swelling anterior to the tibial tuberosity with irregularity and fragmentation of the apophysis and a small separate ossicle anterior to it, with a normal joint space and no bone destruction, periosteal reaction or soft tissue mass.',
 labs:[['Age','13 years'],['Growth in past year','9 cm'],['Site of tenderness','Tibial tuberosity, bilateral'],['Provoking activities','Jumping, sprinting, kneeling'],['Night pain','Absent'],['Joint effusion','Absent'],['Popliteal angle','50°'],['Ligament and meniscal tests','Negative'],['Inflammatory markers','Normal'],['Radiograph','Apophyseal fragmentation with ossicle']],
 ask:'Which mechanism explains this condition?',
 c:[
  ['Malignant osteoid production near the metaphysis', 'Osteosarcoma causes night pain, a mass and sunburst periosteal reaction.'],
  ['Repeated traction by the patellar tendon on the tibial tubercle apophysis during a growth spurt', 'Correct. Osgood-Schlatter disease is a traction apophysitis: the quadriceps pulls through the patellar ligament on the immature tibial tuberosity (a secondary ossification center), causing microavulsions. Common in active adolescents in growth spurts. Treat with rest, ice, NSAIDs and stretching; it resolves with physeal closure, sometimes leaving a bump.'],
  ['Inflammation of the prepatellar bursa', 'That is over the patella, not the tibial tubercle.'],
  ['Fragmentation of a subchondral bone fragment in the femoral condyle', 'That is osteochondritis dissecans.'],
  ['Hematogenous bacterial infection of the metaphysis', 'Osteomyelitis causes fever and systemic signs.'],
  ['Osteonecrosis of the femoral head', 'That is Legg-Calvé-Perthes.']
 ], a:1,
 k:'Osgood-Schlatter: traction apophysitis of tibial tubercle in active adolescents during growth spurts; self-limited.'
},
{
 id:'ms100', s:'Musculoskeletal', d:'Immunology',
 q:'A 27-year-old man with Crohn disease diagnosed 3 years ago has had low back pain and stiffness for 8 months. The stiffness lasts over an hour in the morning, improves with exercise and wakes him in the second half of the night. Over the past month his bowel symptoms flared, and his right knee and left ankle became swollen; these joint swellings settle when the bowel flare is controlled. He also has a tender red nodule on his shin. Exam shows reduced lumbar flexion and tenderness over both sacroiliac joints.',
 labs:[['Rheumatoid factor','negative'],['Anti-CCP','negative'],['CRP','3.2 mg/dL'],['HLA-B27','positive'],['Fecal calprotectin','860 µg/g']],
 ask:'Which statement best describes this joint disease?',
 c:[
  ['It is a seropositive erosive arthritis of the small hand joints', 'RF and anti-CCP are negative; that describes rheumatoid arthritis.'],
  ['It is a septic arthritis from bacterial translocation from the gut', 'The pattern is sterile and immune-mediated.'],
  ['It results from antibodies against type II collagen', 'Not the mechanism.'],
  ['It is caused by monosodium urate crystal deposition', 'That is gout.'],
  ['Peripheral arthritis follows bowel activity, but the axial sacroiliitis is linked to HLA-B27 and runs independently of gut inflammation', 'Correct. Enteropathic arthritis is a seronegative spondyloarthropathy with Crohn disease or ulcerative colitis. Peripheral (large-joint, oligoarticular) arthritis parallels gut activity; axial disease (sacroiliitis, spondylitis) is HLA-B27 associated and independent of bowel activity. Shared mechanisms: gut barrier leak, IL-23/IL-17 axis. Anti-TNF agents treat both bowel and joints; NSAIDs may worsen IBD.'],
  ['Axial disease improves fully when colitis is in remission', 'Axial disease is independent of bowel activity.']
 ], a:4,
 k:'Enteropathic arthritis (IBD): peripheral oligoarthritis follows gut activity; axial sacroiliitis is HLA-B27-linked and independent; anti-TNF helps both.'
},
{
 id:'ms101', s:'Musculoskeletal', d:'Anatomy',
 q:'A 12-year-old boy has had left knee pain and a limp for 5 weeks. He has no fever or trauma. His BMI is at the 98th percentile. When he lies supine and the left hip is flexed, the thigh rotates outward (obligatory external rotation). Internal rotation is limited and painful. A frog-leg lateral pelvic radiograph shows the left femoral epiphysis displaced posteriorly and inferiorly relative to the metaphysis; a line along the superior femoral neck (Klein line) does not intersect the epiphysis.',
 ask:'Through which structure did the injury occur?',
 c:[
  ['The anterior cruciate ligament', 'Knee pain here is referred from the hip.'],
  ['The femoral neck cortex in an osteoporotic fracture', 'Not in a child.'],
  ['The proximal femoral physis (zone of hypertrophic cartilage), weakened by shear forces during the adolescent growth spurt', 'Correct. Slipped capital femoral epiphysis: the epiphysis slips through the hypertrophic zone of the growth plate, the weakest zone. Risk factors: obesity, growth spurt, endocrine disease (hypothyroidism, GH therapy, renal osteodystrophy). Knee pain is referred via the obturator nerve. Treat with in situ screw fixation; avoid weight bearing. Risk of avascular necrosis and contralateral slip.'],
  ['The ligamentum teres artery', 'It supplies little blood in adolescents and is not the site of slippage.'],
  ['The resting (reserve) zone of the physis', 'The slip occurs through the hypertrophic zone.'],
  ['The acetabular labrum', 'Labral tears occur in older athletes.']
 ], a:2,
 k:'SCFE: obese adolescent, referred knee pain, obligatory external rotation; slip through hypertrophic zone of physis; screw fixation.'
},
{
 id:'ms102', s:'Musculoskeletal', d:'Anatomy',
 q:'A 3-year-old girl is brought to an urgent care center because she will not use her left arm. One hour earlier, while walking along the pavement with her father, she stepped off a curb and he lifted her by the left hand and wrist with a sudden upward and forward pull to keep her from falling; the arm was extended and the forearm pronated at the time. She cried for about 30 seconds and then stopped, and since then she has held the arm immobile at her side with the elbow slightly flexed and the forearm fully pronated, declining to reach for a toy or a biscuit offered on the left but taking both readily with the right hand. She has not complained of pain at rest and is playing happily and interacting normally. There is no history of a fall onto the arm, no direct blow, no twisting injury, no previous fracture and no prior similar episode, and the account has been consistent and has been given by two adults who were both present. Examination shows no swelling, no bruising, no erythema, no warmth and no deformity anywhere in the limb, no tenderness over the clavicle, the humeral shaft, the olecranon, the distal radius or the scaphoid, and no palpable step. The hand is warm with a strong radial pulse and she moves her fingers and wrist freely. She cries and withdraws the arm only when the forearm is passively supinated or when the radial head is palpated. Anteroposterior and lateral radiographs of the elbow, forearm and clavicle show no fracture and no posterior fat pad sign, with normal alignment of the radiocapitellar line.',
 labs:[['Age','3 years'],['Mechanism','Axial pull on extended pronated arm'],['Arm position','Adducted, slightly flexed, pronated'],['Swelling or bruising','None'],['Point tenderness','None except radial head'],['Pain on passive supination','Present'],['Radial pulse','Strong'],['Radiographs','No fracture, no fat pad sign'],['Radiocapitellar line','Normal'],['Prior episodes','None']],
 ask:'Which structure is displaced?',
 c:[
  ['The biceps tendon ruptures', 'This occurs in adults with eccentric loading.'],
  ['The ulnar nerve slips out of the cubital tunnel', 'This causes numbness of the ring and small fingers.'],
  ['The ulna dislocates posteriorly from the trochlea', 'Elbow dislocation causes deformity.'],
  ['The olecranon fractures', 'There would be swelling and x-ray findings.'],
  ['The distal humerus fractures above the condyles', 'Supracondylar fractures cause swelling and a fat pad sign.'],
  ['The annular ligament slips over the radial head into the radiocapitellar joint (radial head subluxation)', 'Correct. Nursemaid elbow: axial traction on an extended, pronated forearm lets the radial head slip partly out of the annular ligament, which is lax in young children (age 1–4). Child holds arm pronated and refuses to use it; x-rays normal. Reduce with supination plus flexion or hyperpronation; a click is often felt.']
 ], a:5,
 k:'Nursemaid elbow: pull on extended pronated arm (age 1–4) → radial head slips under annular ligament; normal x-ray; reduce by supination-flexion or hyperpronation.'
},
{
 id:'ms103', s:'Musculoskeletal', d:'Microbiology',
 q:'A 71-year-old woman had a right total knee replacement 14 months ago. For 4 months she has had increasing knee pain, especially at rest, and a small draining sinus at the lower end of the scar. She has no fever. Radiographs show a lucent line around the tibial component. Joint aspirate WBC count is 4,800/mm³ with 82% neutrophils. Cultures grow a gram-positive coccus in clusters that is catalase positive and coagulase negative, and is resistant to methicillin. Repeat cultures from surgery grow the same organism.',
 ask:'Which feature of the organism best explains why antibiotics alone are unlikely to cure this infection?',
 c:[
  ['It is an obligate intracellular pathogen', 'Staphylococci are extracellular.'],
  ['It produces an exotoxin that causes toxic shock', 'Not a feature of S. epidermidis.'],
  ['It has a polysaccharide capsule that blocks complement', 'Biofilm is the key factor here.'],
  ['It produces protein A that binds the Fc portion of IgG', 'Protein A is a S. aureus factor (coagulase positive).'],
  ['It forms spores that survive sterilization', 'Staphylococci do not form spores.'],
  ['It forms a biofilm on the prosthesis surface, embedding bacteria in a polysaccharide matrix where they grow slowly and resist antibiotics and immune clearance', 'Correct. Staphylococcus epidermidis (coagulase-negative staphylococcus) causes late prosthetic joint and device infections through biofilm (polysaccharide intercellular adhesin). Biofilm bacteria are metabolically slow and shielded, so cure usually needs surgery (removal of the prosthesis, often two-stage exchange) plus antibiotics (vancomycin for methicillin-resistant strains, often with rifampin for biofilm).']
 ], a:5,
 k:'Late prosthetic joint infection: S. epidermidis biofilm → resistant to antibiotics and immunity; usually needs prosthesis removal plus vancomycin ± rifampin.'
},
{
 id:'ne121', s:'Neurology', d:'Pathology',
 q:'A 66-year-old man has had slowly worsening, painless blurry vision in both eyes over 2 years. He has trouble driving at night because of glare and halos around headlights. He has type 2 diabetes for 15 years and has smoked for 40 years. He took inhaled and oral corticosteroids for COPD flares. Visual acuity is 20/70 in both eyes. Pupils react normally. On direct ophthalmoscopy the red reflex is dimmed with dark opacities against it. The fundus is hard to see but appears normal.',
 ask:'Which process is responsible for the vision loss?',
 c:[
  ['Drusen and degeneration of the macula', 'Macular degeneration causes central vision loss with a normal red reflex.'],
  ['Retinal detachment', 'This causes floaters, flashes and a curtain over vision.'],
  ['Opacification of the lens from protein aggregation and oxidative damage', 'Correct. Cataracts: painless, gradual vision loss, glare and halos, dim red reflex. Risk factors: age, smoking, alcohol, UV light, diabetes (sorbitol accumulation via aldose reductase), corticosteroids (posterior subcapsular), trauma, galactosemia, congenital rubella. Treatment is lens extraction with an artificial lens.'],
  ['Increased intraocular pressure damaging the optic nerve', 'Glaucoma causes peripheral vision loss and optic disc cupping, with a normal red reflex.'],
  ['Neovascularization of the retina', 'Proliferative diabetic retinopathy is seen on fundoscopy.'],
  ['Corneal ulceration', 'This is painful.']
 ], a:2,
 k:'Cataract: painless lens opacity, glare, dim red reflex; risk: age, smoking, diabetes (sorbitol), steroids (posterior subcapsular), galactosemia, rubella.'
},
{
 id:'ne122', s:'Neurology', d:'Anatomy',
 q:'A 69-year-old right-handed retired bank manager is brought to the emergency department by his wife after he was unable to complete a transaction at a hardware store. She reports that he stood at the counter unable to write a check, forming only a few illegible marks where his signature should go, and then could not work out whether the $7.45 change he was handed from a $20 bill was correct, becoming distressed and saying the numbers \'would not line up\'. At home that afternoon he could not use the television remote correctly and put his left shoe on his right foot. He has permanent atrial fibrillation and stopped his apixaban 2 weeks ago in preparation for a colonoscopy that was later cancelled. On examination he is alert, attentive and fully oriented to person, place and time. His spontaneous speech is fluent and grammatical with normal prosody and no paraphasias, his auditory comprehension is intact for three-step commands and syntactically complex sentences, his repetition is normal, and his object naming is preserved. Asked to write a dictated sentence, however, he produces only fragmentary, malformed letters and cannot write his own name, and he writes no better with his left hand or with block capitals. He cannot perform single-digit subtraction or addition, either written or mental, and cannot indicate which of two numbers is larger. Asked, with his eyes closed, which finger the examiner is touching, he cannot name it or indicate the corresponding finger on his other hand, and he repeatedly confuses left and right, raising his left hand when asked for the right and being unable to point to the examiner\'s right ear. Strength, tone, reflexes, sensation, visual fields and coordination are entirely normal, and there is no neglect.',
 labs:[['Handedness','right'],['Spontaneous speech','fluent, grammatical'],['Comprehension and repetition','intact'],['Naming','preserved'],['Writing','severely impaired with either hand'],['Calculation','unable to add or subtract single digits'],['Finger identification','impaired, bilateral'],['Left-right orientation','confused, on self and examiner'],['Motor, sensory, fields','normal; no neglect'],['Anticoagulation','stopped 2 weeks ago']],
 ask:'Where is the lesion?',
 c:[
  ['Wernicke area in the left superior temporal gyrus', 'Causes fluent aphasia with poor comprehension; his comprehension is intact.'],
  ['The non-dominant (right) parietal lobe', 'Causes hemineglect.'],
  ['The left occipital lobe and splenium of the corpus callosum', 'Causes alexia without agraphia.'],
  ['The bilateral amygdalae', 'Klüver-Bucy syndrome.'],
  ['The angular gyrus of the dominant (left) parietal lobe', 'Correct. Gerstmann syndrome: agraphia, acalculia, finger agnosia and left-right disorientation from a lesion of the dominant inferior parietal lobule (angular gyrus), often from an MCA branch embolus. Non-dominant parietal lesions cause hemispatial neglect.'],
  ['Broca area in the left inferior frontal gyrus', 'Causes nonfluent aphasia.']
 ], a:4,
 k:'Gerstmann syndrome (dominant angular gyrus): agraphia, acalculia, finger agnosia, left-right confusion.'
},
{
 id:'ne123', s:'Neurology', d:'Physiology',
 q:'A 34-year-old man is brought to the operating room for debridement of infected wounds 3 weeks after a motorcycle collision in which he sustained a T6 burst fracture with complete spinal cord transection, leaving him with flaccid paraplegia, and 30% total body surface area partial and full-thickness burns of both legs sustained when the fuel tank ignited. Since the injury he has been immobilized in bed, has not received succinylcholine at any point, and has had no renal impairment: his creatinine is 0.9 mg/dL and his potassium measured on the morning of surgery was 4.2 mEq/L. He takes no potassium supplements, no ACE inhibitor, no potassium-sparing diuretic and no beta-blocker, and he has received no blood transfusions in the preceding week. He has no personal or family history of malignant hyperthermia, muscular dystrophy, myotonia or periodic paralysis, and no known pseudocholinesterase deficiency. For rapid-sequence induction because of a full stomach, he is given propofol followed by a standard 1.5 mg/kg dose of a depolarizing neuromuscular blocking agent; fasciculations are observed and the trachea is intubated without difficulty. Approximately 2 minutes after the dose, the monitor shows tall, narrow, peaked T waves in the precordial leads, followed within another minute by progressive widening of the QRS complex, loss of discernible P waves and a sine-wave pattern with hypotension. End-tidal carbon dioxide is stable at 36 mm Hg, the temperature is 36.6°C, there is no masseter spasm, no generalized rigidity and no dark urine, and the arterial blood gas shows a pH of 7.31 with a normal PaCO₂. A stat serum potassium drawn at that moment is 7.8 mEq/L with a normal calcium and an unchanged creatinine.',
 labs:[['Potassium (morning of surgery)','4.2 mEq/L'],['Potassium (2 minutes after dose)','7.8 mEq/L'],['Creatinine','0.9 mg/dL'],['End-tidal CO₂','36 mm Hg, stable'],['Temperature','36.6°C'],['Masseter spasm / rigidity','absent'],['Urine color','clear'],['ECG','peaked T waves then wide-complex sine wave'],['Time since spinal cord injury','3 weeks'],['Burn extent','30% TBSA, both legs']],
 ask:'What is the mechanism of the hyperkalemia?',
 c:[
  ['Denervation and burns upregulated extrajunctional (immature and α7) acetylcholine receptors across the muscle membrane, so depolarization released large amounts of potassium', 'Correct. Succinylcholine depolarizes nicotinic receptors and normally raises K⁺ by about 0.5 mEq/L. After denervation (spinal cord injury, stroke), burns, crush injury, prolonged immobilization or some myopathies, receptors spread across the whole membrane, so K⁺ efflux is massive. Risk is highest from about 24–72 h to months after the injury. Use a nondepolarizing agent (rocuronium) instead.'],
  ['Malignant hyperthermia caused rhabdomyolysis', 'MH causes hypercarbia, rigidity and fever; this is direct receptor-mediated K⁺ release.'],
  ['Metabolic alkalosis shifted potassium out of cells', 'Alkalosis shifts K⁺ into cells.'],
  ['Succinylcholine blocks the Na⁺/K⁺-ATPase', 'It does not act on the pump.'],
  ['Pseudocholinesterase deficiency prolonged the block', 'That prolongs paralysis but does not cause hyperkalemia.'],
  ['Succinylcholine causes renal potassium retention', 'The rise happens within minutes.']
 ], a:0,
 k:'Succinylcholine hyperkalemia: denervation, burns, crush, immobilization → upregulated extrajunctional AChRs; use rocuronium instead.'
},
{
 id:'ne124', s:'Neurology', d:'Pathology',
 q:'A 35-year-old woman has had a foul-smelling discharge from her left ear for 6 months despite several courses of antibiotic drops. She had many ear infections as a child and tubes placed twice. She now has hearing loss in the left ear and occasional dizziness. Otoscopy shows a retraction pocket in the upper (attic) part of the tympanic membrane filled with white, pearly debris. Weber test lateralizes to the left; Rinne is negative on the left. CT shows erosion of the ossicles and the scutum.',
 ask:'What is the lesion made of?',
 c:[
  ['Granulation tissue from fungal infection', 'Not the white pearly mass.'],
  ['Keratinizing squamous epithelium and keratin debris trapped in the middle ear', 'Correct. A cholesteatoma is a collection of keratinizing squamous epithelium in the middle ear, usually from a retraction pocket after chronic eustachian tube dysfunction. It is not a tumor or cholesterol. It erodes bone by pressure and enzymes (collagenase), causing conductive hearing loss, ossicular erosion, and complications such as labyrinthine fistula (vertigo), facial nerve palsy, meningitis or brain abscess. Treatment is surgical.'],
  ['Paraganglionic chief cells', 'That is a glomus tumor (pulsatile tinnitus).'],
  ['Schwann cells along the vestibular nerve', 'That is a vestibular schwannoma (sensorineural loss).'],
  ['Squamous cell carcinoma', 'Cholesteatoma is benign, though destructive.'],
  ['Cholesterol crystals within foam cells', 'Despite the name, it is not cholesterol.']
 ], a:1,
 k:'Cholesteatoma: trapped keratinizing squamous epithelium (attic retraction pocket); pearly mass, foul otorrhea, conductive loss, bone erosion.'
},
{
 id:'ne125', s:'Neurology', d:'Microbiology',
 q:'A 32-year-old man who emigrated from a rural district of northern India 2 years ago presents because of numb patches on his skin. He first noticed 8 months ago that a patch on the extensor surface of his right forearm felt \'dead\' when he dried himself after bathing, and two further patches have since appeared on his left thigh and right buttock. Three weeks ago he picked up a hot pan and sustained a deep burn to the ulnar border of his right hand without feeling pain at the time, and he has twice found cuts on his fingers he could not account for. He has no fever, weight loss, night sweats, cough, nasal stuffiness, epistaxis, eyebrow loss or skin nodules, and no joint pain. Several members of his extended family in India had \'skin disease\'. On examination there are three well-demarcated, asymmetric, hypopigmented plaques measuring 4 to 7 cm with raised erythematous borders and dry, anhidrotic, hairless surfaces; within each plaque there is complete loss of light touch, pinprick and temperature sensation with a sharp transition to normal sensation at the margin. The right ulnar nerve is palpably thickened and tender at the cubital tunnel with wasting of the first dorsal interosseous and a partial claw deformity of the fourth and fifth fingers, and the right great auricular nerve is visible as a thickened cord across the sternocleidomastoid; the right common peroneal nerve is also enlarged at the fibular neck. Mucous membranes are normal and the testes are not atrophic. Slit-skin smears from the earlobes, forehead and plaque margins show a bacterial index of 1+ with only rare acid-fast bacilli, and a skin biopsy shows well-formed, compact epithelioid granulomas with Langhans giant cells and dense lymphocytic cuffs infiltrating and destroying dermal nerve twigs, with very few organisms demonstrable on Fite staining.',
 labs:[['Plaques','three, asymmetric, hypopigmented, anhidrotic'],['Sensation in plaques','absent to touch, pain and temperature'],['Nerve thickening','ulnar, great auricular, common peroneal'],['Motor involvement','right interosseous wasting, partial claw hand'],['Mucosal involvement','none'],['Slit-skin smear bacterial index','1+'],['Biopsy','compact epithelioid granulomas with giant cells'],['Granuloma location','around dermal nerves'],['Fite stain','very rare bacilli'],['Lepromin test','strongly positive']],
 ask:'Which feature explains the pattern of disease?',
 c:[
  ['The bacteria spread by the blood to the dorsal root ganglia like varicella', 'Leprosy damages peripheral nerves directly.'],
  ['The organism produces a neurotoxin that blocks acetylcholine release', 'That is botulinum toxin.'],
  ['A Th2-dominant response with many organisms produces the localized lesions', 'Th2 dominance causes the lepromatous form.'],
  ['The organism prefers cooler body sites and infects Schwann cells, and a strong Th1 response limits it to a few lesions', 'Correct. Mycobacterium leprae grows best at cooler temperatures (skin, superficial nerves, nose, testes) and enters Schwann cells by binding laminin-α2. Tuberculoid leprosy (strong Th1: IFN-γ, IL-2) has few well-defined anesthetic plaques, granulomas and few bacilli. Lepromatous leprosy (Th2) has diffuse lesions, many bacilli and leonine facies. Treat with dapsone and rifampin (plus clofazimine for multibacillary).'],
  ['Damage is caused by vasculitis of the vasa nervorum', 'Granulomatous invasion of nerves causes the damage.'],
  ['The organism grows rapidly in culture at 37°C', 'M. leprae cannot be grown in standard culture.']
 ], a:3,
 k:'Leprosy: M. leprae, cool sites, Schwann cells (laminin-α2); tuberculoid (Th1, few lesions, anesthetic plaques) vs lepromatous (Th2, many bacilli).'
},
{
 id:'ne126', s:'Neurology', d:'Immunology',
 q:'A 57-year-old woman presents with 6 weeks of rapidly progressive unsteadiness. She was walking 3 miles daily 2 months ago; she now cannot stand without holding furniture and has fallen four times, and for the past week has needed two people to transfer her to a chair. Her speech has become slow, slurred and irregular in volume so that her family struggles to understand her on the telephone, and she has constant oscillopsia with vertical double vision that is worse on downgaze. She also reports nausea without vertigo. She has had no fever, headache, neck stiffness, rash, weight loss or night sweats, has taken no phenytoin, lithium or chemotherapy, drinks no alcohol, and has no family history of ataxia. On examination she is alert with normal cognition. There is severe bilateral appendicular ataxia with dysmetria and intention tremor on finger-to-nose and heel-to-shin testing in all four limbs, markedly impaired rapid alternating movements, truncal titubation, a wide-based gait that she cannot perform unaided, scanning dysarthria, and prominent downbeating nystagmus in primary gaze that increases on lateral and downgaze. Strength, tone, reflexes and all sensory modalities, including vibration and proprioception, are normal, and the plantar responses are flexor. MRI of the brain with contrast, including thin cerebellar sections, is entirely normal with no atrophy, signal change or enhancement, and MRI of the cervical spine is normal. Cerebrospinal fluid shows 14 lymphocytes/µL, a protein of 62 mg/dL, normal glucose, and cerebrospinal fluid-restricted oligoclonal bands with an elevated IgG index; cytology shows no malignant cells. Vitamin E, B12, thyroid studies, copper, HIV and syphilis serology are normal. Pelvic ultrasound shows a 5 cm complex solid and cystic left adnexal mass with internal vascularity, and serum CA-125 is 486 U/mL.',
 labs:[['CSF lymphocytes','14/µL'],['CSF protein','62 mg/dL'],['CSF oligoclonal bands','present, CSF-restricted'],['CSF cytology','no malignant cells'],['MRI brain and cervical spine','normal'],['Vitamin E, B12, copper, TSH','normal'],['HIV and syphilis serology','negative'],['Pelvic ultrasound','5 cm complex left adnexal mass'],['CA-125','486 U/mL'],['Serum antibody','anti-Yo (CDR2) positive']],
 ask:'What is the mechanism of her neurologic syndrome?',
 c:[
  ['The tumor expresses a neuronal antigen, and the immune response (especially cytotoxic T cells) attacks Purkinje cells that share it', 'Correct. Paraneoplastic cerebellar degeneration: onconeural antigens (Yo/CDR2 in ovarian and breast cancer; Hu in small cell lung cancer; Tr in Hodgkin lymphoma) trigger immunity that cross-reacts with Purkinje cells. Antibodies are markers; cytotoxic T cells cause most damage, so the deficit is often permanent. Look for and treat the cancer.'],
  ['The tumor metastasized to the cerebellum', 'MRI is normal.'],
  ['The tumor secretes a hormone that impairs cerebellar function', 'This is immune-mediated.'],
  ['Antibodies block presynaptic calcium channels', 'That is Lambert-Eaton (weakness, small cell lung cancer).'],
  ['A prion protein misfolds in the cerebellum', 'Prion disease causes dementia and myoclonus.'],
  ['Thiamine deficiency degenerates the cerebellar vermis', 'That is alcohol-related; the antibody points to paraneoplastic disease.']
 ], a:0,
 k:'Paraneoplastic cerebellar degeneration: anti-Yo (ovary, breast), anti-Hu (SCLC), anti-Tr (Hodgkin); T-cell attack on Purkinje cells.'
},
{
 id:'ne127', s:'Neurology', d:'Pathology',
 q:'A 24-year-old woman with epilepsy has taken an anticonvulsant for 4 years. At a dental visit her gums are swollen, firm and overgrow her teeth. She also has coarsening of her facial features and excess hair on her arms. In the past week she has become unsteady, with slurred speech and double vision. Exam shows horizontal nystagmus on lateral gaze and a wide-based gait. She recently started a new medication for a fungal infection.',
 labs:[['Anticonvulsant level','32 µg/mL (therapeutic 10–20)'],['Albumin','3.9 g/dL']],
 ask:'Which property of this drug best explains why a small dose increase or an inhibiting drug can cause toxicity?',
 c:[
  ['It acts by enhancing GABA-A chloride channel opening', 'Phenytoin blocks voltage-gated Na⁺ channels (inactivated state).'],
  ['Its metabolism is saturable, so elimination shifts from first-order to zero-order kinetics in the therapeutic range', 'Correct. Phenytoin follows zero-order (capacity-limited) kinetics at therapeutic levels, so small dose changes or CYP2C9 inhibition (fluconazole) cause disproportionate rises. Toxicity: nystagmus, ataxia, diplopia, sedation. Chronic effects: gingival hyperplasia (↑PDGF and fibroblast proliferation), hirsutism, coarse facies, megaloblastic anemia (folate), osteomalacia, peripheral neuropathy, teratogenicity (fetal hydantoin syndrome), SJS, DRESS.'],
  ['It is cleared unchanged by the kidney', 'Phenytoin is hepatically metabolized.'],
  ['It has a very large volume of distribution', 'This does not explain the nonlinear levels.'],
  ['It is a CYP450 inhibitor', 'It is a CYP450 inducer.'],
  ['It has a narrow therapeutic index because it is unbound in plasma', 'Phenytoin is highly protein bound.']
 ], a:1,
 k:'Phenytoin: Na⁺ channel blocker, zero-order kinetics, CYP inducer; toxicity: nystagmus, ataxia; chronic: gingival hyperplasia, hirsutism, folate deficiency, teratogen.'
},
{
 id:'ne128', s:'Neurology', d:'Anatomy',
 q:'A 63-year-old man with poorly controlled hypertension, type 2 diabetes and a 40-pack-year smoking history develops sudden dizziness with a sensation of the room tilting, slurred speech and clumsiness of both hands; his wife notes he was unsteady getting out of the car and dropped his coffee. He is seen at a local clinic, told he has an inner ear problem, and sent home with meclizine. The following morning she finds him in bed unable to move or speak, and he is brought by ambulance. On arrival he is immobile and makes no sound. His eyes are closed, but when his name is called he opens them promptly and looks toward the speaker; asked to look up, he does so, and asked to blink twice for yes and once for no, he answers a series of orientation and comprehension questions accurately, including the date, the city and whether he is in pain, and he correctly answers complex yes/no questions requiring intact language comprehension. He cannot move any limb, cannot elevate his eyebrows, smile or protrude his tongue, cannot phonate or swallow, and his secretions pool in the pharynx; he makes no horizontal eye movements to command, to pursuit or to doll\'s head maneuver, and has no facial movement to painful stimulus. Pupils are 2 mm and reactive. He localizes nothing to pain, but grimaces are absent and he blinks to indicate that he feels sharp and vibratory stimuli applied to all four limbs. Tone is increased in all limbs, reflexes are 3+ throughout and both plantar responses are extensor. His breathing is spontaneous and regular. MRI shows extensive restricted diffusion in the basis pontis bilaterally with sparing of the tegmentum, and angiography is performed urgently.',
 labs:[['Consciousness','awake, follows commands by blinking'],['Vertical eye movements','intact'],['Horizontal eye movements','absent, including doll\'s head'],['Limb movement','none, all four limbs'],['Facial and bulbar function','absent; cannot phonate or swallow'],['Sensation','reported intact by blink code'],['Reflexes','3+ with bilateral extensor plantars'],['Pupils','2 mm, reactive'],['Respiration','spontaneous and regular'],['MRI','bilateral basis pontis restricted diffusion, tegmentum spared']],
 ask:'Which artery is most likely occluded?',
 c:[
  ['The posterior inferior cerebellar artery', 'Lateral medullary syndrome.'],
  ['The artery of Percheron supplying the thalami', 'Causes coma or decreased arousal.'],
  ['The basilar artery, infarcting the ventral pons', 'Correct. Locked-in syndrome: bilateral ventral pontine infarction (basilar artery) destroys corticospinal and corticobulbar tracts, causing quadriplegia, anarthria and loss of horizontal gaze. The reticular activating system (dorsal pons/midbrain) is spared, so consciousness is preserved. Vertical eye movements and blinking (midbrain) remain for communication.'],
  ['Both anterior cerebral arteries', 'Would cause leg weakness and abulia, not this pattern.'],
  ['The middle cerebral artery', 'Causes contralateral face and arm deficits.'],
  ['The anterior spinal artery at C4', 'Would spare the face and speech.']
 ], a:2,
 k:'Locked-in syndrome: basilar artery → ventral pons; quadriplegia, anarthria, preserved consciousness, vertical eye movements and blinking.'
},
{
 id:'ne129', s:'Neurology', d:'Physiology',
 q:'A 41-year-old man presents with a 5-day history of a painful, swollen, erythematous mass on the anterolateral aspect of his right thigh, which began as a small boil and has enlarged to 6 cm with central fluctuance, surrounding induration and overlying skin that is hot and tense. He is afebrile with normal vital signs and has no diabetes, no immunosuppression and no peripheral vascular disease. Incision and drainage is planned in the emergency department. The physician infiltrates 10 mL of 1% lidocaine without epinephrine into the dermis and subcutaneous tissue circumferentially around the abscess, waits 5 minutes, and tests the site; the patient reports that he can feel the needle tip as sharp pain. A further 10 mL is infiltrated, and after another 10 minutes he still withdraws and reports sharp pain when the skin over the fluctuant area is pinched with forceps, although he reports numbness in the normal-appearing skin 3 cm beyond the margin of induration. He has no history of lidocaine allergy or methemoglobinemia, and the vial is from a newly opened, in-date bottle verified by the nurse; the same lot has produced satisfactory anesthesia in three other patients today. Earlier in the same year, the identical preparation and dose produced complete anesthesia within 3 minutes for a punch biopsy of uninflamed skin on his back. Interstitial fluid aspirated from the inflamed tissue has a measured pH of approximately 6.4, compared with 7.4 in normal subcutaneous tissue, and the tissue is edematous with increased blood flow. The pKa of lidocaine is 7.9.',
 labs:[['Abscess size','6 cm with central fluctuance'],['Temperature','36.9°C'],['Lidocaine','1%, no epinephrine, in-date'],['Total dose infiltrated','20 mL'],['Time allowed','15 minutes total'],['Anesthesia in surrounding normal skin','achieved'],['Anesthesia over inflamed tissue','not achieved'],['Abscess tissue pH','6.4'],['Normal tissue pH','7.4'],['Lidocaine pKa','7.9']],
 ask:'Why was the anesthetic less effective?',
 c:[
  ['Lidocaine is a weak acid, so it is more ionized in alkaline tissue', 'Lidocaine is a weak base.'],
  ['Pus binds lidocaine through ester bonds', 'Not the mechanism.'],
  ['Inflammation reduces the number of sodium channels', 'Not the reason.'],
  ['In acidic tissue, more lidocaine is ionized, so less of the uncharged form can cross the nerve membrane to reach its binding site inside the sodium channel', 'Correct. Local anesthetics are weak bases (pKa about 7.7–9). Only the uncharged form diffuses across the axon membrane; inside, the charged form blocks the Na⁺ channel from the cytoplasmic side (use-dependent). Infected, acidic tissue traps more drug as the charged form outside the nerve, so block is poor. Adding bicarbonate or blocking at a distant nerve helps.'],
  ['Acidic tissue speeds hepatic metabolism of lidocaine', 'Local tissue pH does not change hepatic metabolism.'],
  ['Large myelinated fibers are blocked before small fibers', 'Small myelinated and unmyelinated pain fibers are blocked first.']
 ], a:3,
 k:'Local anesthetics: weak bases; uncharged form crosses membrane, charged form blocks Na⁺ channels inside; acidic (infected) tissue → poor block.'
},
{
 id:'ne130', s:'Neurology', d:'Pharmacology',
 q:'A 29-year-old woman with focal seizures and migraine started a new anticonvulsant 3 months ago. Her seizures and headaches are better, but she has lost 5 kg, feels slowed in her thinking and has trouble finding words. Yesterday she had sudden severe right flank pain radiating to the groin with blood in her urine. CT shows a 5-mm stone in the right ureter. Two weeks ago she had an episode of eye pain and blurred vision that resolved with treatment.',
 labs:[['Sodium','139 mEq/L'],['Chloride','112 mEq/L'],['Bicarbonate','17 mEq/L'],['Urine pH','6.8'],['Urine citrate','low']],
 ask:'Which action of the drug explains the stone and the acid-base changes?',
 c:[
  ['Induction of CYP3A4 that increases oxalate production', 'Not the mechanism.'],
  ['Increased production of uric acid from cell turnover', 'That causes uric acid stones in acidic urine.'],
  ['Increased proximal reabsorption of bicarbonate', 'The opposite occurs.'],
  ['Inhibition of the thiazide-sensitive Na-Cl cotransporter', 'Thiazides lower urine calcium.'],
  ['Inhibition of xanthine oxidase', 'That lowers uric acid.'],
  ['Inhibition of carbonic anhydrase, causing a proximal-type non-anion gap acidosis with alkaline urine and low urine citrate that favor calcium phosphate stones', 'Correct. Topiramate (Na⁺ channel block, GABA-A enhancement, AMPA/kainate block) also weakly inhibits carbonic anhydrase. This causes a hyperchloremic metabolic acidosis, alkaline urine and hypocitraturia, leading to calcium phosphate stones. Other effects: cognitive slowing and word-finding problems, weight loss, paresthesias, and acute angle-closure glaucoma. Zonisamide has similar effects.']
 ], a:5,
 k:'Topiramate: weak carbonic anhydrase inhibitor → hyperchloremic acidosis, calcium phosphate stones; cognitive slowing, weight loss, angle-closure glaucoma.'
},
{
 id:'ps70', s:'Psychiatry', d:'Pharmacology',
 q:'A 52-year-old man has worried about his job, money and his children\'s health most days for over a year. He has muscle tension, trouble sleeping and irritability. He drinks 3–4 beers most nights and was treated for alcohol use disorder 5 years ago. He drives a delivery truck and does not want a drug that makes him sleepy or that he could become dependent on. His physician starts a medication and tells him it may take 2–4 weeks to help and will not relieve anxiety right away if taken only when needed.',
 ask:'What is the mechanism of the drug most likely chosen?',
 c:[
  ['Central α2-adrenergic agonism', 'Clonidine is sedating and not first-line.'],
  ['Blockade of histamine H1 receptors', 'Hydroxyzine is sedating.'],
  ['Inhibition of monoamine oxidase', 'MAOIs carry dietary and drug interaction risks.'],
  ['Increased frequency of GABA-A chloride channel opening', 'That is a benzodiazepine (sedation, dependence, risk with alcohol).'],
  ['Partial agonism at serotonin 5-HT1A receptors', 'Correct. Buspirone is a 5-HT1A partial agonist used for generalized anxiety disorder. It is not sedating, does not cause dependence or withdrawal, does not interact with alcohol, and lacks muscle-relaxant or anticonvulsant effects. Onset takes 1–2 weeks or more, so it is not useful as needed. It does not treat panic attacks well. SSRIs/SNRIs are also first-line for GAD.'],
  ['Blockade of dopamine D2 receptors', 'Antipsychotics are not first-line for GAD.']
 ], a:4,
 k:'Buspirone: 5-HT1A partial agonist for GAD; no sedation, dependence or alcohol interaction; slow onset, not as-needed.'
},
{
 id:'ps71', s:'Psychiatry', d:'Behavioral science',
 q:'A 26-year-old man walks into the emergency department asking to be started on treatment for his heroin use. He has injected heroin daily for 2 years, typically 1 to 1.5 g a day, and last used 18 hours ago; he has twice attempted abstinence on his own and each time relapsed within 48 hours because of the symptoms he is now describing. He reports severe anxiety and restlessness, diffuse aching in the large muscles of his legs and back, crampy abdominal pain with six loose stools since morning, nausea without vomiting, and repeated uncontrollable yawning. Temperature is 37.3°C, pulse 108/min, blood pressure 142/88 mm Hg and respirations 18/min. Examination shows profuse rhinorrhea, lacrimation, pupils 6 mm bilaterally and reactive, piloerection over both forearms, diaphoresis and a fine tremor; he yawns four times during a 10-minute interview and cannot sit still. Bowel sounds are hyperactive and the abdomen is soft without guarding. He is fully alert, oriented and coherent, with no hallucinations, no confusion and no asterixis. There are healed track marks in both antecubital fossae without surrounding erythema, fluctuance or lymphangitis, and no murmur is audible. He has no fever source on examination, and he states he is ready to begin a long-term medication today rather than simply be made comfortable overnight.',
 labs:[['Hours since last use','18'],['Clinical Opiate Withdrawal Scale','19 (moderate)'],['Pupils','6 mm, reactive'],['Pulse','108/min'],['Blood pressure','142/88 mm Hg'],['Piloerection','Present'],['Mental status','Clear, oriented'],['Urine opioid screen','Positive'],['HIV and hepatitis serologies','Pending'],['Bicarbonate','23 mEq/L']],
 ask:'Which statement best describes his condition and management?',
 c:[
  ['Serotonin syndrome; give cyproheptadine', 'No clonus or hyperthermia.'],
  ['Opioid withdrawal; give naltrexone to block opioid receptors', 'Naltrexone would worsen withdrawal.'],
  ['Alcohol withdrawal; give a benzodiazepine', 'Yawning, rhinorrhea and piloerection point to opioid withdrawal.'],
  ['Sympathomimetic intoxication; give a benzodiazepine', 'Piloerection, yawning and diarrhea fit opioid withdrawal.'],
  ['Opioid withdrawal: uncomfortable but rarely life threatening; treat with buprenorphine (or methadone) once withdrawal is objective, or clonidine/lofexidine for adrenergic symptoms', 'Correct. Opioid withdrawal reverses opioid effects: mydriasis, rhinorrhea, lacrimation, yawning, piloerection, diarrhea, cramps, myalgias, anxiety, tachycardia. It is caused by noradrenergic rebound in the locus coeruleus (cAMP upregulation). Buprenorphine (partial μ agonist) should start only when withdrawal is moderate, or it can precipitate withdrawal. Intoxication causes miosis, respiratory depression and sedation; treat with naloxone.'],
  ['Opioid intoxication; give naloxone', 'He has mydriasis and hyperactivity, not miosis and sedation.']
 ], a:4,
 k:'Opioid withdrawal: mydriasis, rhinorrhea, lacrimation, yawning, piloerection, diarrhea; buprenorphine/methadone or clonidine. Intoxication: miosis, respiratory depression → naloxone.'
},
{
 id:'ps72', s:'Psychiatry', d:'Behavioral science',
 q:'A 31-year-old man is brought to the emergency department by friends after he became agitated and combative at a party and then complained of crushing substernal chest pressure radiating to the left arm. He has been awake for 26 hours, is talking rapidly and pressuredly, and repeatedly tries to get off the stretcher. Temperature is 38.6°C, pulse 132/min and regular, respirations 24/min, blood pressure 182/104 mm Hg and oxygen saturation 98% on room air. The pupils are 7 mm and briskly reactive, the skin is diaphoretic, and examination of the nose shows a perforated septum with crusted blood; there are no needle tracks. He is tremulous with brisk reflexes but no clonus, no rigidity and no focal deficit. He admits to using an insufflated white powder several times during the evening and denies opioids, alcohol and prescription medication. An ECG shows sinus tachycardia with 1.5 mm horizontal ST depression in V4 through V6 and no ST elevation; the QRS is 92 ms and the QTc 430 ms. High-sensitivity troponin is mildly elevated and rises on repeat. A chest radiograph shows no widened mediastinum or pneumothorax and bedside echocardiography shows no wall motion abnormality or pericardial effusion. His friends report that he had been drinking heavily earlier in the evening as well, and he is given intravenous fluids while laboratory studies are pending.',
 labs:[['Temperature','38.6°C'],['Pulse','132/min'],['Blood pressure','182/104 mm Hg'],['Pupils','7 mm, reactive'],['Nasal septum','Perforated'],['ECG','ST depression V4–V6, no elevation'],['QRS duration','92 ms'],['QTc','430 ms'],['High-sensitivity troponin','Mildly elevated, rising'],['Chest radiograph','No widened mediastinum']],
 ask:'Which drug should be given first for his chest pain and agitation?',
 c:[
  ['Naloxone', 'This is not an opioid toxidrome.'],
  ['A benzodiazepine, to reduce central sympathetic outflow', 'Correct. Cocaine blocks reuptake of norepinephrine, dopamine and serotonin (and blocks Na⁺ channels). Toxicity: tachycardia, hypertension, hyperthermia, mydriasis, agitation, seizures, coronary vasospasm and MI, aortic dissection, stroke. Benzodiazepines are first-line for agitation, hypertension and chest pain; add nitrates or a calcium channel blocker. Avoid β-blockers acutely (unopposed α vasoconstriction is a concern).'],
  ['Haloperidol', 'Lowers seizure threshold and impairs heat dissipation.'],
  ['Propranolol', 'β-blockers alone risk unopposed α-adrenergic vasoconstriction.'],
  ['Flumazenil', 'Reverses benzodiazepines; not indicated.'],
  ['Physostigmine', 'For anticholinergic toxicity; he is sweating.']
 ], a:1,
 k:'Cocaine: blocks NE/DA/5-HT reuptake; sympathomimetic toxidrome, vasospasm/MI; benzodiazepines first, then nitrates/CCB; avoid β-blockers.'
},
{
 id:'ps73', s:'Psychiatry', d:'Behavioral science',
 q:'A 34-year-old woman is brought in by police after neighbors called about shouting from her apartment. She states with absolute conviction that her neighbors have installed cameras inside her television and have been watching and recording her for 3 weeks, and that a van outside is a surveillance unit; she cannot be dissuaded by evidence. She reports being awake continuously for 3 days and speaks rapidly and pressuredly, jumping between the cameras, the van and a plan to sue. Throughout the interview she picks at her forearms and face, describing a sensation of insects crawling beneath the skin, and her skin shows dozens of excoriations at varying stages of healing with several crusted ulcers. Temperature is 38.0°C, pulse 124/min, blood pressure 168/98 mm Hg and respirations 22/min. Pupils are 6 mm and reactive, the skin is diaphoretic, and she grinds her teeth audibly and continuously; the dentition shows extensive caries with several fractured and missing anterior teeth. She is agitated but oriented to person, place and year. She has no prior psychiatric history, no family history of psychosis and no prior hospitalization. Neurologic examination shows no focal deficit, no neck stiffness and no nystagmus. Urine drug screen is positive for amphetamines and negative for cocaine, opioids, cannabinoids and phencyclidine.',
 labs:[['Temperature','38.0°C'],['Pulse','124/min'],['Blood pressure','168/98 mm Hg'],['Pupils','6 mm, reactive'],['Days without sleep','3'],['Skin','Excoriations, formication'],['Dentition','Severe caries, fractures'],['Bruxism','Continuous'],['Urine drug screen','Amphetamines positive'],['Creatine kinase','1,240 U/L']],
 ask:'Which mechanism best explains her symptoms?',
 c:[
  ['The drug enhances GABA-A receptor activity', 'That causes sedation.'],
  ['The drug blocks NMDA receptors', 'That is PCP or ketamine.'],
  ['The drug blocks muscarinic receptors', 'Anticholinergics cause dry skin; she has other features.'],
  ['The drug enters monoamine neurons, reverses the transporters and displaces vesicular stores, releasing dopamine and norepinephrine', 'Correct. Methamphetamine is an indirect sympathomimetic: it enters via DAT/NET, disrupts VMAT2 and reverses transport, releasing monoamines (also inhibits MAO). Effects: euphoria, insomnia, anorexia, tachycardia, hypertension, hyperthermia, bruxism, formication with skin picking, paranoid psychosis. Chronic use: severe dental decay ("meth mouth"). Treat agitation with benzodiazepines; antipsychotics for psychosis.'],
  ['The drug is a μ-opioid agonist', 'Opioids cause miosis and sedation.'],
  ['The drug activates 5-HT2A receptors without monoamine release', 'That describes classic hallucinogens like LSD.']
 ], a:3,
 k:'Amphetamine/methamphetamine: reverse DAT/NET, VMAT2 disruption → monoamine release; psychosis, formication, bruxism, hyperthermia, meth mouth.'
},
{
 id:'ps74', s:'Psychiatry', d:'Behavioral science',
 q:'A 22-year-old man is brought in by police after he was found walking down the center line of a four-lane road, shouting at passing cars. He fought the officers and it took four of them to restrain him; during the struggle he sustained a deep laceration over the olecranon and a dislocated finger and appeared not to register either, continuing to push against the restraints without any sign of pain. In the department he alternates unpredictably between lying quietly with a blank stare and sudden violent thrashing, and he spits and attempts to bite. Temperature is 38.4°C, pulse 118/min, blood pressure 166/100 mm Hg and respirations 22/min. The pupils are 3 mm bilaterally and reactive. There is prominent nystagmus in both the horizontal and the vertical planes, and rotatory nystagmus is also seen. Muscle tone is markedly increased in all four limbs with brisk reflexes but no sustained clonus and no rigidity of the jaw. The skin is dry over the trunk. He is disoriented to place and time and cannot sustain attention. Blood glucose is normal, head CT shows no acute abnormality, and urine is dark red-brown with a dipstick strongly positive for blood but no red cells on microscopy. Serum creatine kinase is 8,600 U/L and the creatinine is 1.6 mg/dL.',
 labs:[['Temperature','38.4°C'],['Blood pressure','166/100 mm Hg'],['Pupils','3 mm, reactive'],['Nystagmus','Vertical, horizontal and rotatory'],['Muscle tone','Markedly increased'],['Response to pain','Markedly reduced'],['Creatine kinase','8,600 U/L'],['Creatinine','1.6 mg/dL'],['Urine dipstick blood','Large, no red cells'],['CT of the head','No acute abnormality']],
 ask:'At which receptor does the drug most likely act?',
 c:[
  ['It blocks the NMDA glutamate receptor', 'Correct. Phencyclidine (PCP) is a noncompetitive NMDA antagonist (like ketamine). Intoxication: violence, agitation, analgesia, psychosis, rotatory/vertical nystagmus, tachycardia, hypertension, hyperthermia, rhabdomyolysis, seizures. Treat with a calm setting and benzodiazepines; manage rhabdomyolysis with fluids.'],
  ['It is a GABA-B agonist', 'GHB or baclofen cause sedation.'],
  ['It blocks muscarinic receptors', 'Anticholinergics cause dry skin, flushing and urinary retention.'],
  ['It is a cannabinoid CB1 agonist', 'Cannabis causes conjunctival injection and increased appetite.'],
  ['It is a full μ-opioid agonist', 'Opioids cause miosis and sedation.'],
  ['It is a 5-HT2A agonist', 'LSD causes hallucinations without nystagmus or violence.']
 ], a:0,
 k:'PCP: NMDA antagonist; violence, analgesia, vertical/horizontal nystagmus, hyperthermia, rhabdomyolysis; benzodiazepines.'
},
{
 id:'ps75', s:'Psychiatry', d:'Pharmacology',
 q:'A 61-year-old woman is found drowsy on her sofa by her daughter, with an empty 90-tablet bottle of clonazepam beside her that had been filled 2 weeks earlier; a note is not present and she had argued with her husband that morning. She has taken clonazepam 1 mg three times daily for generalized anxiety disorder for 6 years without ever missing doses, and has had a focal epilepsy syndrome since age 9 that has been seizure free for 11 years on levetiracetam. On arrival she opens her eyes and answers simple questions when her name is called loudly, with slurred and slow speech, then drifts back to sleep; she is oriented to person and knows she is in a hospital. Blood pressure is 112/70 mm Hg, pulse 74/min and regular, respirations 12/min and unlabored, temperature 36.6°C and oxygen saturation 96% on room air. The pupils are 3 mm and reactive, the gag reflex is intact, she protects her airway and handles secretions, and there is dysmetria and an ataxic gait when assisted to stand. Capillary blood glucose is 104 mg/dL, the ECG shows sinus rhythm with a QRS of 88 ms and a QTc of 420 ms, acetaminophen and salicylate concentrations are undetectable, the ethanol level is undetectable, and arterial blood gas on room air shows a pH of 7.36 and a PCO2 of 44 mm Hg. An intern proposes giving a competitive benzodiazepine receptor antagonist to reverse her sedation and shorten her observation.',
 labs:[['Respirations','12/min, unlabored'],['Oxygen saturation','96% on room air'],['Glasgow Coma Scale','13'],['Airway protection','Intact'],['Capillary glucose','104 mg/dL'],['Arterial pH','7.36'],['PCO2','44 mm Hg'],['QRS duration','88 ms'],['Acetaminophen and salicylate','Undetectable'],['Chronic benzodiazepine use','6 years, daily']],
 ask:'Why is that drug a poor choice here?',
 c:[
  ['Flumazenil causes severe respiratory depression', 'It reverses sedation.'],
  ['Flumazenil reverses barbiturates only', 'Barbiturates act at a different site.'],
  ['The competitive benzodiazepine antagonist can precipitate seizures in a patient with a seizure disorder or chronic benzodiazepine dependence, and supportive care is usually enough', 'Correct. Flumazenil is a competitive antagonist at the benzodiazepine site of the GABA-A receptor. In chronic users or patients with seizure disorders (or co-ingestion of proconvulsants such as tricyclics), it can trigger withdrawal seizures. Isolated benzodiazepine overdose rarely causes severe respiratory depression; supportive care is standard. Combined with opioids or alcohol, respiratory depression is more dangerous.'],
  ['Flumazenil does not cross the blood-brain barrier', 'It does.'],
  ['Flumazenil is an agonist that worsens sedation', 'It is an antagonist.'],
  ['Flumazenil has a half-life much longer than benzodiazepines', 'Its half-life is short, so resedation can occur.']
 ], a:2,
 k:'Benzodiazepine overdose: supportive care; flumazenil (competitive antagonist) can precipitate seizures in chronic users or seizure disorders; short half-life.'
},
{
 id:'rn104', s:'Renal', d:'Pathology',
 q:'A 38-year-old woman has her third episode of kidney stones in 5 years. She has had two urinary tract infections. Her family history is negative for kidney disease. Her blood pressure and kidney function are normal. Intravenous urography shows small cysts in the medullary collecting ducts of both kidneys, with streaks of contrast that look like a "paintbrush" and clusters of small calcifications in the pyramids. The cortex is normal.',
 labs:[['Creatinine','0.8 mg/dL'],['Calcium','9.6 mg/dL'],['24-h urine calcium','310 mg (normal <250)'],['Urinalysis','microscopic hematuria']],
 ask:'Which description best fits her condition?',
 c:[
  ['Corticomedullary cysts with small kidneys and salt wasting', 'That is autosomal dominant tubulointerstitial kidney disease.'],
  ['A single simple cortical cyst', 'Simple cysts are common and benign but cortical.'],
  ['Autosomal recessive cysts with liver fibrosis in infancy', 'That is ARPKD.'],
  ['Acquired cysts from long-term dialysis', 'She is not on dialysis.'],
  ['Autosomal dominant cysts throughout the cortex and medulla that progress to kidney failure', 'That is ADPKD (enlarged kidneys, hypertension).'],
  ['Dilated medullary collecting ducts that predispose to stasis, nephrocalcinosis and stones, with a generally good prognosis', 'Correct. Medullary sponge kidney: cystic dilation of the papillary collecting ducts, usually sporadic. It causes urinary stasis, hypercalciuria, nephrocalcinosis, calcium stones, UTIs and hematuria; renal function is usually normal. Imaging shows the paintbrush or bouquet-of-flowers pattern.']
 ], a:5,
 k:'Medullary sponge kidney: dilated papillary collecting ducts, paintbrush on urography; stones, nephrocalcinosis, UTIs, normal renal function.'
},
{
 id:'rn105', s:'Renal', d:'Physiology',
 q:'A 45-year-old man is brought to the trauma bay after his motorcycle struck a guardrail. He was helmeted but was found unresponsive at the scene with a Glasgow Coma Scale score of 6, and he is intubated for airway protection. Non-contrast CT of the head shows a large right frontotemporal contusion with surrounding vasogenic edema, effacement of the right lateral ventricle and an 8 mm leftward midline shift, without an operable extra-axial collection. He is admitted to the neurosurgical intensive care unit, where an external ventricular drain is placed; the opening intracranial pressure is 32 mm Hg with a mean arterial pressure of 92 mm Hg, giving a cerebral perfusion pressure of 60 mm Hg. He is sedated, normothermic, ventilated to a PaCO₂ of 36 mm Hg, and the head of his bed is elevated to 30 degrees with the neck midline. Because his intracranial pressure remains above 25 mm Hg, an intravenous bolus of an agent is infused that is a small, inert six-carbon sugar alcohol: it is freely filtered at the glomerulus, is not metabolized, does not cross an intact blood-brain barrier, and is essentially not reabsorbed anywhere along the nephron. Within 20 minutes his intracranial pressure falls to 18 mm Hg and over the following hour his urine output rises from 70 mL/h to 400 mL/h of dilute urine. The nurse reports that his serum sodium and measured serum osmolality are rising while his calculated osmolality lags behind, and his central venous pressure has fallen; a repeat chemistry panel and osmolality are sent.',
 labs:[['Intracranial pressure','32 → 18 mm Hg'],['Urine output','400 mL/h'],['Urine osmolality','340 mOsm/kg'],['Serum sodium','148 mEq/L'],['Measured serum osmolality','318 mOsm/kg'],['Calculated serum osmolality','302 mOsm/kg'],['Osmolar gap','16 mOsm/kg'],['Potassium','3.4 mEq/L'],['Creatinine','1.1 mg/dL'],['Central venous pressure','3 mm Hg']],
 ask:'How does the drug increase urine output?',
 c:[
  ['It is reabsorbed and then secreted into the lumen', 'Mannitol is not reabsorbed or secreted.'],
  ['It blocks ENaC in the collecting duct', 'That is amiloride.'],
  ['It blocks the Na-K-2Cl cotransporter', 'That is a loop diuretic.'],
  ['It inhibits carbonic anhydrase', 'That is acetazolamide.'],
  ['It stays in the tubular lumen and raises tubular osmolality, holding water in the lumen and decreasing water reabsorption mainly in the proximal tubule and thin descending limb', 'Correct. Mannitol is an osmotic diuretic. It is filtered but not reabsorbed, raising tubular fluid osmolality so less water is reabsorbed (water-permeable segments). It also raises plasma osmolality, drawing water out of the brain (lowering ICP) and the eye (glaucoma). Adverse effects: hypernatremia, dehydration, and pulmonary edema in heart failure (initial volume expansion). Contraindicated in anuria.'],
  ['It blocks the V2 receptor', 'That is tolvaptan or conivaptan.']
 ], a:4,
 k:'Mannitol: filtered, not reabsorbed osmotic diuretic; ↓ICP and IOP; risk hypernatremia, pulmonary edema in HF; avoid in anuria.'
},
{
 id:'rn106', s:'Renal', d:'Immunology',
 q:'A 55-year-old man has had a purpuric rash on both legs, joint pains and fatigue for 3 months. He used injection drugs in his 20s. He now has leg swelling and foamy urine. Exam shows palpable purpura on both legs and mild peripheral neuropathy. Kidney biopsy shows a membranoproliferative pattern with intracapillary hyaline thrombi; electron microscopy shows subendothelial deposits with a microtubular substructure.',
 labs:[['Creatinine','2.1 mg/dL'],['Urine protein','3.4 g/day'],['Urine RBCs','many, some dysmorphic'],['C3','low'],['C4','very low'],['Rheumatoid factor','strongly positive'],['ALT','68 U/L'],['Cold precipitate','present at 4°C']],
 ask:'What is the most likely cause?',
 c:[
  ['Post-streptococcal immune complexes', 'Low C3 with normal C4, after strep infection.'],
  ['Anti-GBM antibodies', 'Linear IgG, normal complement.'],
  ['IgA deposits after an upper respiratory infection', 'That is IgA vasculitis; complement is normal.'],
  ['Mixed cryoglobulins (monoclonal IgM rheumatoid factor bound to polyclonal IgG) driven by chronic hepatitis C infection', 'Correct. Type II mixed cryoglobulinemia: chronic HCV drives B-cell clones that make IgM with rheumatoid factor activity; immune complexes precipitate in the cold and deposit in small vessels. Features: palpable purpura, arthralgias, weakness, neuropathy, MPGN, low C4 (more than C3), positive RF. Treat the HCV with direct-acting antivirals; rituximab for severe vasculitis.'],
  ['ANCA-associated vasculitis', 'Pauci-immune, normal complement.'],
  ['Amyloid deposition from plasma cell disease', 'No cold precipitate or low complement.']
 ], a:3,
 k:'Mixed cryoglobulinemia: HCV, IgM RF + IgG complexes; palpable purpura, arthralgia, neuropathy, MPGN, low C4, cold precipitate.'
},
{
 id:'rn107', s:'Renal', d:'Pharmacology',
 q:'A 74-year-old man is admitted with acute decompensated heart failure and severe leg edema. He is given high doses of an intravenous diuretic as a rapid bolus along with an aminoglycoside for a urinary tract infection. On day 3 he says his hearing is muffled and his ears ring. He has also had muscle cramps.',
 labs:[['Sodium','134 mEq/L'],['Potassium','3.1 mEq/L'],['Bicarbonate','33 mEq/L'],['Calcium','8.1 mg/dL'],['Magnesium','1.4 mg/dL'],['Urine calcium','high']],
 ask:'Which site of action explains both the hearing loss and the urine calcium finding?',
 c:[
  ['Antagonism of aldosterone receptors', 'Spironolactone causes hyperkalemia and gynecomastia.'],
  ['Osmotic action in the proximal tubule', 'That is mannitol.'],
  ['Inhibition of the Na-K-2Cl cotransporter in the thick ascending limb, and of a similar cotransporter in the inner ear', 'Correct. Loop diuretics (furosemide) block NKCC2 in the thick ascending limb, abolishing the lumen-positive potential that drives paracellular Ca²⁺ and Mg²⁺ reabsorption, causing hypocalcemia and hypomagnesemia ("loops lose calcium"). They also block NKCC1 in the stria vascularis, disturbing endolymph and causing ototoxicity, especially with rapid high doses and aminoglycosides. Other effects: hypokalemia, metabolic alkalosis, hyperuricemia, sulfa allergy (except ethacrynic acid).'],
  ['Inhibition of carbonic anhydrase in the proximal tubule', 'Causes acidosis.'],
  ['Inhibition of the Na-Cl cotransporter in the distal tubule', 'Thiazides lower urine calcium.'],
  ['Block of ENaC in the collecting duct', 'Amiloride causes hyperkalemia.']
 ], a:2,
 k:'Loop diuretics: NKCC2 block → lose Ca²⁺/Mg²⁺ (lumen-positive potential lost); ototoxicity (NKCC1, worse with aminoglycosides), hypokalemia, alkalosis.'
},
{
 id:'rn108', s:'Renal', d:'Physiology',
 q:'A 66-year-old man with small cell lung cancer has nausea and confusion. He is euvolemic. Fluid restriction for 3 days did not raise his sodium. A drug is started that blocks a receptor on the basolateral membrane of collecting duct principal cells. Over the next 24 hours his urine output increases and his urine becomes dilute, while sodium excretion is little changed.',
 labs:[['Serum sodium','121 mEq/L (after 24 h: 128)'],['Serum osmolality','254 mOsm/kg'],['Urine osmolality','520 mOsm/kg (after: 140)'],['Urine sodium','48 mEq/L'],['TSH, cortisol','normal']],
 ask:'How does the drug raise serum sodium?',
 c:[
  ['It is an osmotic agent filtered but not reabsorbed', 'That is mannitol or urea.'],
  ['It blocks NKCC2 to reduce medullary tonicity', 'A loop diuretic causes sodium loss too.'],
  ['It stimulates aldosterone secretion', 'Not the action.'],
  ['It blocks V1 receptors on vascular smooth muscle only', 'V1 block does not cause aquaresis.'],
  ['It inhibits ADH release from the posterior pituitary', 'Ectopic ADH comes from the tumor; the drug blocks the receptor.'],
  ['It blocks vasopressin V2 receptors, preventing cAMP-driven insertion of aquaporin-2 so free water is excreted (aquaresis)', 'Correct. Tolvaptan (oral) and conivaptan (IV, V1a/V2) are vaptans used in euvolemic or hypervolemic hyponatremia (SIADH, heart failure). They cause free-water excretion without much sodium loss. Risks: overly rapid correction (osmotic demyelination), so start in hospital; tolvaptan can cause liver injury. Tolvaptan also slows ADPKD cyst growth.']
 ], a:5,
 k:'Tolvaptan: V2 antagonist → no aquaporin-2 insertion → aquaresis; SIADH, HF hyponatremia, ADPKD; risk overcorrection, hepatotoxicity.'
},
{
 id:'rn109', s:'Renal', d:'Pharmacology',
 q:'A 43-year-old man with HIV infection is admitted with 2 weeks of dry cough, progressive dyspnea on exertion and low-grade fevers. He stopped taking antiretroviral therapy a year ago and his CD4 count on admission is 90/mm³. Chest radiography shows bilateral perihilar interstitial infiltrates, his resting oxygen saturation is 89% on room air, and induced sputum immunofluorescence is positive for Pneumocystis jirovecii. He is started on high-dose intravenous trimethoprim-sulfamethoxazole dosed at 15 mg/kg/day of the trimethoprim component, together with prednisone, and his oxygenation improves over the first several days. On hospital day 5 he reports new generalized weakness and a heavy feeling in his legs, and the nurse notes that he had difficulty rising from the bedside commode. He takes no potassium supplements and is on no ACE inhibitor, angiotensin receptor blocker, NSAID, heparin or potassium-sparing diuretic, and he has not received packed red cells. He is not hypotensive or hypovolemic; his mucous membranes are moist and his urine output has been 1.6 L/day. Physical examination shows symmetric proximal weakness and depressed deep tendon reflexes without sensory loss. A 12-lead electrocardiogram obtained for the weakness shows tall, narrow, peaked T waves in the precordial leads with a PR interval at the upper limit of normal and a QRS duration of 96 ms. His serum creatinine has risen slightly since admission, but his urine output, urinalysis and renal ultrasound are unremarkable.',
 labs:[['Potassium','6.4 mEq/L (ref 3.5-5.0)'],['Sodium','136 mEq/L (ref 136-145)'],['Bicarbonate','19 mEq/L (ref 22-28)'],['Chloride','108 mEq/L (ref 98-107)'],['Creatinine','1.5 mg/dL (0.9 on admission) (ref 0.6-1.2)'],['BUN','22 mg/dL (ref 7-20)'],['Urine K+','11 mEq/L'],['Transtubular K gradient','3.1 (ref >7 with hyperkalemia)'],['Aldosterone','24 ng/dL (ref 4-31)'],['Urine pH','5.3 (ref 4.5-8.0)']],
 ask:'What is the mechanism of the hyperkalemia?',
 c:[
  ['Trimethoprim blocks the Na⁺/K⁺-ATPase in muscle', 'Not the mechanism.'],
  ['Trimethoprim blocks epithelial sodium channels in collecting duct principal cells, like amiloride, reducing the lumen-negative potential that drives potassium secretion', 'Correct. Trimethoprim is structurally similar to amiloride and blocks ENaC, causing hyperkalemia (especially at high doses, in HIV, elderly or with ACE inhibitors) and a mild type 4-like acidosis. It also competes for tubular creatinine secretion, raising serum creatinine without lowering GFR. Pentamidine has a similar ENaC effect.'],
  ['Trimethoprim stimulates insulin secretion', 'That would lower potassium.'],
  ['Sulfamethoxazole causes hemolysis releasing potassium', 'Hemolysis can occur with G6PD deficiency, but this pattern is renal K⁺ retention.'],
  ['Trimethoprim inhibits aldosterone synthase', 'Not its mechanism.'],
  ['Trimethoprim causes acute interstitial nephritis with oliguria', 'Creatinine rise is small and urine potassium is low despite hyperkalemia.']
 ], a:1,
 k:'Trimethoprim: amiloride-like ENaC block → hyperkalemia, mild acidosis; also ↑creatinine by blocking secretion.'
},
{
 id:'rn110', s:'Renal', d:'Histology',
 q:'A 68-year-old man who worked for 30 years in a factory producing aniline-based textile dyes and who smoked two packs of cigarettes a day for 45 years presents with 6 weeks of painless gross hematuria. The bleeding occurs throughout the stream, has included small clots, and is not accompanied by dysuria, frequency, flank pain or fever. He has lost no weight. Urine cytology shows atypical urothelial cells and urine culture is sterile. CT urography shows no upper tract lesion or stone. Cystoscopy demonstrates a 3 cm frond-like papillary mass on the posterior bladder wall, and he undergoes transurethral resection of the tumor together with mapping biopsies of grossly normal mucosa. Before reviewing the tumor sections, the pathologist examines a biopsy of normal bladder wall taken from the dome of the same specimen. Under light microscopy the lining epithelium is five to six cell layers thick, resting on a basement membrane above a lamina propria containing scattered smooth muscle fascicles. The basal cells are small and cuboidal, the intermediate cells are pear-shaped, and the surface is covered by very large, often binucleate dome-shaped cells that bulge into the lumen, each spanning several underlying cells. The resident on the case notes that in a second biopsy taken while the bladder was distended with irrigation fluid, the same epithelium appeared only two to three cells thick, with the surface cells flattened and elongated rather than domed. Electron microscopy of the apical membrane of the surface cells shows a scalloped, angulated contour with rigid plaque regions separated by hinge areas, and abundant discoidal cytoplasmic vesicles lying just beneath the apical surface.',
 labs:[['Urine RBC','>50/hpf'],['Urine cytology','atypical urothelial cells'],['Urine culture','no growth'],['Creatinine','1.0 mg/dL'],['Hemoglobin','12.8 g/dL'],['Epithelial thickness (empty)','5-6 cell layers'],['Epithelial thickness (distended)','2-3 cell layers'],['Apical membrane EM','rigid plaques with hinge regions'],['Cytoplasmic vesicles','abundant, discoidal'],['Smoking history','90 pack-years']],
 ask:'Which feature allows this lining to stretch while staying impermeable to urine?',
 c:[
  ['Umbrella cells with uroplakin plaques on their apical membrane and tight junctions, which fold and unfold as the bladder fills', 'Correct. Transitional epithelium (urothelium) lines the renal pelvis, ureters, bladder and proximal urethra. Umbrella cells carry uroplakin plaques (asymmetric unit membrane) stored in fusiform vesicles that insert as the bladder stretches; tight junctions and the plaques form a barrier to urine. Urothelial carcinoma arises from it: risks include smoking, aromatic amines (dyes), cyclophosphamide, phenacetin and Schistosoma (squamous).'],
  ['Simple squamous epithelium', 'That lines vessels and alveoli.'],
  ['Simple columnar cells with microvilli', 'That lines the small intestine.'],
  ['Keratinized stratified squamous epithelium', 'That is skin.'],
  ['Pseudostratified ciliated columnar cells with goblet cells', 'That is respiratory epithelium.'],
  ['Simple cuboidal epithelium with a brush border', 'That is the proximal tubule.']
 ], a:0,
 k:'Urothelium: umbrella cells with uroplakin plaques and tight junctions; stretches and blocks urine; urothelial carcinoma risks: smoking, aromatic amines, cyclophosphamide.'
},
{
 id:'rn111', s:'Renal', d:'Physiology',
 q:'A 61-year-old woman with estrogen receptor-positive breast cancer metastatic to the thoracic spine, ribs and pelvis comes to the oncology clinic because of 2 weeks of extreme thirst and excessive urination. She drinks more than 5 liters of fluid a day, carries a water bottle everywhere, and wakes four times each night to urinate large volumes of pale urine. Her family reports that she has become slowed and forgetful over the same period, and she has had worsening constipation despite a bowel regimen and new nausea without vomiting. Her bone pain has increased and she has needed more oxycodone. She has not been started on lithium, demeclocycline, foscarnet or amphotericin, and she has received no intravenous contrast. Her last zoledronic acid infusion was 4 months ago and she missed the two scheduled since. On examination she is afebrile, blood pressure 108/66 mm Hg supine with an orthostatic drop, heart rate 104/min, mucous membranes dry, and she is lethargic but rousable and oriented to person and place only. Deep tendon reflexes are diminished and there is tenderness over the lower thoracic spine without focal neurologic deficit. Fundoscopy is normal. A water deprivation test is begun: after 6 hours of restricted intake her urine osmolality rises only from 118 to 176 mOsm/kg while serum osmolality rises, and administration of desmopressin produces no further concentration of the urine. Brain MRI shows no sellar or suprasellar lesion and a normal posterior pituitary bright spot.',
 labs:[['Calcium','14.6 mg/dL (ref 8.6-10.2)'],['Ionized calcium','1.92 mmol/L (ref 1.12-1.32)'],['Albumin','3.6 g/dL (ref 3.5-5.0)'],['Sodium','149 mEq/L (ref 136-145)'],['Serum osmolality','312 mOsm/kg (ref 275-295)'],['Urine osmolality','176 mOsm/kg (ref 300-900)'],['Intact PTH','6 pg/mL (ref 15-65)'],['PTH-related peptide','elevated'],['Creatinine','1.7 mg/dL (ref 0.6-1.2)'],['Alkaline phosphatase','386 U/L (ref 36-120)']],
 ask:'What explains her polyuria?',
 c:[
  ['Increased proximal tubule water reabsorption', 'That would reduce urine output.'],
  ['Increased aldosterone causing sodium retention', 'Not the cause of polyuria here.'],
  ['Osmotic diuresis from glucosuria', 'Glucose is normal.'],
  ['High calcium activates the calcium-sensing receptor in the thick ascending limb and collecting duct, reducing NKCC2 activity and medullary tonicity and reducing aquaporin-2 response to ADH', 'Correct. Hypercalcemia causes nephrogenic diabetes insipidus: CaSR activation in the thick ascending limb inhibits NaCl reabsorption (lower medullary gradient), and in the collecting duct it blunts ADH-driven aquaporin-2 insertion. Desmopressin does not concentrate the urine. Other causes of nephrogenic DI: lithium, hypokalemia, demeclocycline, V2 or AQP2 mutations.'],
  ['Hypercalcemia blocks ADH release from the posterior pituitary', 'Desmopressin would then work (central DI).'],
  ['Primary polydipsia suppressing ADH', 'Serum sodium and osmolality are high.']
 ], a:3,
 k:'Hypercalcemia → nephrogenic DI: CaSR in TAL (↓NKCC2, ↓gradient) and collecting duct (↓AQP2 response); no response to desmopressin.'
},
{
 id:'rn112', s:'Renal', d:'Pathology',
 q:'A 70-year-old man is admitted with 3 weeks of fevers, night sweats and fatigue and is found to have Enterococcus faecalis bacteremia with a 1.2 cm vegetation on the mitral valve. Because the isolate shows no high-level aminoglycoside resistance, he is started on ampicillin plus once-daily gentamicin for synergy, and his fevers resolve by hospital day 4. He has hypertension treated with amlodipine and a remote history of nephrolithiasis; his baseline creatinine 2 months ago was 1.0 mg/dL. He has received no iodinated contrast during this admission, no NSAIDs and no vancomycin, and his blood pressure has remained between 118/70 and 136/84 mm Hg throughout, with no episode of hypotension or sepsis-related shock recorded on the nursing flowsheet. On hospital day 8, routine laboratory studies show that his creatinine has risen progressively over the preceding 4 days while his urine output has remained normal at 1.4 to 1.8 L per day; he is not edematous, has no rash, and his temperature is 36.9°C. Gentamicin trough levels drawn on days 3 and 6 were 1.8 and 2.6 µg/mL. Urinalysis shows a specific gravity of 1.010, trace protein, no blood and no eosinophils. Urine microscopy reveals numerous muddy brown granular casts and free renal tubular epithelial cells, and the fractional excretion of sodium is 2.8%. Renal ultrasound shows normal-sized, non-obstructed kidneys with slightly increased echogenicity.',
 labs:[['Creatinine','2.6 mg/dL (1.0 baseline) (ref 0.6-1.2)'],['BUN','44 mg/dL (ref 7-20)'],['Potassium','3.2 mEq/L (ref 3.5-5.0)'],['Magnesium','1.2 mg/dL (ref 1.7-2.2)'],['Bicarbonate','21 mEq/L (ref 22-28)'],['FENa','2.8% (ref <1% prerenal)'],['Urine output','1.6 L/day'],['Gentamicin trough','2.6 µg/mL (ref <1)'],['Urine specific gravity','1.010 (ref 1.005-1.030)'],['Urine eosinophils','absent (ref absent)']],
 ask:'Which mechanism explains this kidney injury?',
 c:[
  ['The drug crystallizes in the tubules', 'That occurs with acyclovir, sulfonamides, methotrexate.'],
  ['The drug causes an allergic interstitial nephritis with eosinophils', 'Muddy brown casts point to ATN; AIN causes WBC casts and rash.'],
  ['The drug obstructs the ureters', 'Not the mechanism.'],
  ['The drug causes immune complex glomerulonephritis', 'No RBC casts or proteinuria.'],
  ['The drug constricts the afferent arteriole, causing prerenal azotemia', 'FENa is high and casts show tubular injury.'],
  ['The drug binds megalin on proximal tubule cells, is taken up by endocytosis and accumulates in lysosomes, injuring the cells and causing non-oliguric acute tubular necrosis', 'Correct. Aminoglycosides concentrate in proximal tubule cells (megalin-cubilin endocytosis), causing lysosomal phospholipidosis and cell death. Injury appears after 5–10 days, is usually non-oliguric, and causes K⁺ and Mg²⁺ wasting. Risk factors: high troughs, long courses, older age, volume depletion, other nephrotoxins (vancomycin, loop diuretics). Once-daily dosing and trough monitoring reduce risk.']
 ], a:5,
 k:'Aminoglycoside nephrotoxicity: megalin endocytosis in PCT → lysosomal injury → non-oliguric ATN at 5–10 days; K⁺/Mg²⁺ wasting; monitor troughs.'
},
{
 id:'rp114', s:'Reproductive', d:'Microbiology',
 q:'A boy is born at 38 weeks of gestation to a 27-year-old woman who works in a daycare center caring for toddlers. The mother recalls a mild febrile illness with sore throat, fatigue and myalgias at about 9 weeks of gestation that resolved without treatment; she had no rash, no lymphadenopathy noted and did not seek care. She had no known exposure to cats, undercooked meat or anyone with a rash, and her syphilis, hepatitis B, HIV and rubella screens were negative. Birth weight is 2,150 g, below the 3rd percentile, and head circumference is also below the 3rd percentile. On examination the infant is alert but small, with scattered nonblanching violaceous papules and nodules over the trunk and extremities, scleral icterus, and a liver edge palpable 4 cm below the costal margin with a spleen tip 3 cm below the left costal margin. There are no limb reduction defects, cataracts or cardiac murmur. Automated auditory brainstem response screening fails bilaterally, and dilated funduscopic examination shows peripheral chorioretinal scarring. Noncontrast head CT demonstrates dense calcifications distributed in a periventricular pattern lining the lateral ventricles, with mild ventriculomegaly and a simplified gyral pattern. A urine specimen obtained on the fourth day of life is positive by polymerase chain reaction for the responsible pathogen.',
 labs:[['Birth weight','2,150 g (<3rd percentile)'],['Head circumference','30 cm (<3rd percentile)'],['Platelets','64,000/mm3 (150,000-400,000)'],['Total bilirubin','11.8 mg/dL (conjugated 3.2)'],['ALT','128 U/L (10-40)'],['Urine PCR, day 4','Positive'],['Maternal IgG avidity','Low'],['Toxoplasma IgM','Negative'],['Syphilis (RPR)','Nonreactive'],['Auditory brainstem response','No response bilaterally at 70 dB']],
 ask:'Which organism is most likely responsible?',
 c:[
  ['Herpes simplex virus 2', 'Usually acquired at delivery, with vesicles and encephalitis.'],
  ['Parvovirus B19', 'Causes fetal anemia and hydrops.'],
  ['Rubella virus', 'Causes cataracts, PDA and deafness; mothers usually vaccinated.'],
  ['Treponema pallidum', 'Causes rhinorrhea, rash on palms and soles, bone changes.'],
  ['Cytomegalovirus, a herpesvirus that persists in a latent state and is shed in saliva and urine of young children', 'Correct. Congenital CMV is the most common congenital infection and the leading nongenetic cause of sensorineural hearing loss. Features: periventricular calcifications, microcephaly, chorioretinitis, hepatosplenomegaly, jaundice, petechiae/blueberry muffin rash (extramedullary hematopoiesis), thrombocytopenia. Diagnose by urine or saliva PCR within 3 weeks. Daycare workers are at risk. Valganciclovir improves hearing outcomes.'],
  ['Toxoplasma gondii', 'Calcifications are diffuse/scattered, with hydrocephalus; linked to cat feces or undercooked meat.']
 ], a:4,
 k:'Congenital CMV: most common congenital infection; periventricular calcifications, SNHL, microcephaly, chorioretinitis, blueberry muffin rash; urine PCR <3 weeks; valganciclovir.'
},
{
 id:'rp115', s:'Reproductive', d:'Physiology',
 q:'A 31-year-old woman with polycystic ovary syndrome is undergoing in vitro fertilization. She received gonadotropin injections for 10 days, then an hCG trigger shot; 22 eggs were retrieved. Five days later she has abdominal bloating, nausea, shortness of breath and has gained 4 kg. BP is 96/60 mm Hg and pulse 112/min. The abdomen is distended with shifting dullness. Ultrasound shows enlarged ovaries (12 cm) with many cysts, ascites and a small pleural effusion.',
 labs:[['Hematocrit','51%'],['Sodium','131 mEq/L'],['Creatinine','1.4 mg/dL'],['Albumin','2.6 g/dL']],
 ask:'Which mechanism causes her fluid shifts?',
 c:[
  ['Ruptured ectopic pregnancy causes hemoperitoneum', 'Hematocrit would fall.'],
  ['hCG stimulates many luteinized follicles to release VEGF, which increases capillary permeability and shifts fluid into the third space', 'Correct. Ovarian hyperstimulation syndrome: after gonadotropins and hCG trigger (or early pregnancy hCG), many corpora lutea release VEGF, causing capillary leak. Ascites, pleural effusion, hemoconcentration (high hematocrit), hypovolemia, oliguria, hyponatremia and thrombosis risk. Risk factors: PCOS, young age, high estradiol, many follicles. Prevention: GnRH agonist trigger instead of hCG, freezing embryos.'],
  ['hCG acts as a TSH receptor agonist causing heart failure', 'Not the mechanism.'],
  ['Estrogen increases hepatic production of albumin', 'Albumin is low, not high.'],
  ['Progesterone causes sodium retention by the kidney', 'Not the main mechanism.'],
  ['Ovarian torsion causes hemorrhage into the peritoneum', 'Torsion is a complication but not the mechanism of third-spacing.']
 ], a:1,
 k:'OHSS: hCG → many corpora lutea → VEGF → capillary leak (ascites, effusion, hemoconcentration, thrombosis); risk PCOS; GnRH agonist trigger prevents.'
},
{
 id:'rp116', s:'Reproductive', d:'Pathology',
 q:'A 33-year-old woman has had no periods for 7 months. Eight months ago she had a dilation and curettage for retained products after a miscarriage, followed by a uterine infection. Before that her cycles were regular. Pregnancy test is negative. She has cyclic pelvic cramping. Progesterone challenge produces no bleeding, and estrogen plus progesterone also produce no bleeding. Hysteroscopy shows bands of fibrous tissue joining the anterior and posterior uterine walls.',
 labs:[['FSH','6 mIU/mL'],['LH','5 mIU/mL'],['Prolactin','12 ng/mL'],['TSH','1.9 mU/L']],
 ask:'What is the cause of her amenorrhea?',
 c:[
  ['Prolactin-secreting adenoma', 'Prolactin is normal.'],
  ['Hypothalamic suppression of GnRH', 'FSH and LH are normal and hormones fail to induce bleeding.'],
  ['Destruction of the basal layer of the endometrium with intrauterine scarring', 'Correct. Asherman syndrome: intrauterine adhesions after vigorous curettage (especially postpartum or post-abortion) or infection, damaging the stratum basalis so the functional layer cannot regenerate. Hormones are normal, and estrogen-progesterone withdrawal fails (outflow/endometrial cause). Can cause infertility and recurrent miscarriage. Treat with hysteroscopic adhesiolysis.'],
  ['Postpartum pituitary necrosis', 'Would cause low FSH/LH and other deficits.'],
  ['Polycystic ovary syndrome', 'Withdrawal bleeding would occur.'],
  ['Premature ovarian insufficiency', 'FSH would be high.']
 ], a:2,
 k:'Asherman syndrome: intrauterine adhesions after D&C/infection; normal hormones, no withdrawal bleed; hysteroscopic adhesiolysis.'
},
{
 id:'rp117', s:'Reproductive', d:'Anatomy',
 q:'A 26-year-old primigravida delivers a 3,900-g infant vaginally at 41 weeks after a prolonged second stage of 3 hours. Because the fetal head was crowning against a tight perineum with a nonreassuring fetal heart tracing, the obstetrician performed a midline episiotomy and applied low forceps. After delivery of the placenta, inspection of the perineum shows that the incision extended posteriorly through the central fibromuscular mass lying between the vagina and the anal canal and into the fibers of the external anal sphincter, which are visibly separated; digital rectal examination confirms that the anal mucosa is intact and there is no communication with the rectal lumen. The laceration is repaired in layers in the operating room, and she receives a single dose of a second-generation cephalosporin and a stool softener. At her 6-week visit she reports mild perineal discomfort. Six months later she returns reporting fecal urgency, occasional involuntary passage of flatus, and staining of her underwear two or three times a month, particularly when stools are loose. On examination the perineal body appears shortened, resting anal tone is reduced, and voluntary squeeze pressure is weak. Endoanal ultrasound confirms a defect in the external anal sphincter between the 11 and 1 o\'clock positions, and anorectal manometry shows reduced squeeze pressure with preserved rectal sensation.',
 labs:[['Hemoglobin','11.6 g/dL (12.0-15.5)'],['Leukocytes','7,400/mm3 (4,500-11,000)'],['Platelets','310,000/mm3 (150,000-400,000)'],['TSH','1.7 microU/mL (0.5-5.0)'],['Glucose','88 mg/dL (60-100)'],['Albumin','4.0 g/dL (3.5-5.5)'],['Resting anal pressure','32 mm Hg (40-70)'],['Squeeze anal pressure','48 mm Hg (100-180)'],['Rectal sensory threshold','Normal'],['Stool studies','No pathogens, no fat malabsorption']],
 ask:'Which structure was cut by the midline incision and extension?',
 c:[
  ['The perineal body, where the bulbospongiosus, superficial transverse perineal muscles and external anal sphincter converge', 'Correct. The perineal body is a fibromuscular node between the vagina and anal canal that supports the pelvic floor. Midline (median) episiotomy cuts it and can extend into the external anal sphincter (third-degree) or rectal mucosa (fourth-degree), causing anal incontinence. Mediolateral episiotomy avoids the sphincter but bleeds more. Pudendal nerve (S2–S4) supplies these muscles.'],
  ['The ischioanal fossa fat', 'That lies lateral to the anal canal.'],
  ['The round ligament', 'Runs from the uterus through the inguinal canal.'],
  ['The obturator internus', 'A lateral hip muscle.'],
  ['The internal anal sphincter alone', 'The tear involved the external sphincter.'],
  ['The sacrospinous ligament', 'It is deep and posterior.']
 ], a:0,
 k:'Perineal body: central tendon of perineum; midline episiotomy → risk of 3rd/4th-degree tears and anal incontinence.'
},
{
 id:'rp118', s:'Reproductive', d:'Physiology',
 q:'A 35-year-old woman, gravida 3 para 3, delivers dichorionic twins vaginally at 38 weeks after 22 hours of labor that required an oxytocin infusion for 14 hours for arrest of dilation. The twins weigh 2,700 g and 2,550 g, and the placenta is delivered intact 8 minutes later with an apparently complete membrane ring. Ten minutes after placental delivery she has brisk vaginal bleeding with passage of several large clots; estimated cumulative blood loss reaches 1,400 mL. Her pulse rises to 124/min and blood pressure falls to 88/52 mm Hg, with cool extremities and a capillary refill of 3 seconds. Careful inspection with a retractor under adequate lighting shows no cervical, vaginal or perineal laceration, and the episiotomy repair is intact; manual exploration of the uterine cavity finds no retained placental fragments and no uterine inversion. On abdominal palpation the uterine fundus is soft, boggy and poorly contracted, and can be felt two fingerbreadths above the umbilicus and deviated to the right. Bimanual uterine massage is begun immediately, two large-bore intravenous lines are placed with crystalloid and cross-matched blood, and sequential uterotonic therapy with additional oxytocin, intramuscular methylergonovine and carboprost is administered while tranexamic acid is given.',
 labs:[['Hemoglobin','7.2 g/dL (12.0-15.5)'],['Hematocrit','22% (36-46)'],['Platelets','148,000/mm3 (150,000-400,000)'],['Fibrinogen','298 mg/dL (pregnancy 350-650)'],['Prothrombin time','13.1 s (11-15)'],['aPTT','31 s (25-40)'],['Lactate','3.4 mmol/L (0.5-2.2)'],['Pulse','124/min (60-100)'],['Blood pressure','88/52 mm Hg'],['Estimated blood loss','1,400 mL (<500 vaginal)']],
 ask:'What is the main mechanism that normally stops bleeding from the placental site?',
 c:[
  ['Retraction of the cervix', 'The cervix does not stop placental bed bleeding.'],
  ['Prolactin release', 'Prolactin drives lactation.'],
  ['Platelet plugs in the decidua alone', 'Insufficient without contraction.'],
  ['Vasoconstriction of the uterine artery by progesterone', 'Not the mechanism.'],
  ['Coagulation alone, without myometrial contraction', 'Clotting helps but contraction is the main mechanism.'],
  ['Contraction of the interlacing myometrial fibers, which compresses the spiral arteries ("living ligatures")', 'Correct. After delivery, hemostasis at the placental bed depends mainly on myometrial contraction. Uterine atony is the most common cause of postpartum hemorrhage; risks include overdistension (twins, macrosomia, polyhydramnios), prolonged labor, prolonged oxytocin exposure (receptor desensitization), chorioamnionitis and magnesium. Treat with massage and uterotonics: oxytocin, methylergonovine (avoid in hypertension), carboprost (avoid in asthma), misoprostol, plus tranexamic acid.']
 ], a:5,
 k:'Uterine atony: most common PPH cause; risks overdistension, long labor, long oxytocin, infection; myometrial contraction = living ligatures; uterotonics.'
},
{
 id:'rp119', s:'Reproductive', d:'Pathology',
 q:'A 34-year-old woman comes to the clinic because she has had no menstrual periods for 8 months. Before that, her cycles had become increasingly irregular over about 2 years, with intervals stretching from 28 to 60 days. For the past 6 months she has had several episodes a day of sudden flushing and sweating over the chest and face, drenching night sweats that wake her, vaginal dryness that makes intercourse painful, and difficulty falling back asleep. She has also noticed poorer concentration at work. She has not been pregnant, is sexually active with her husband and uses condoms, and has never taken oral contraceptives. She received ABVD chemotherapy for stage IIA Hodgkin lymphoma at age 25 and has been in remission since. Her maternal aunt went through menopause at 36, and a nephew on her mother\'s side has intellectual disability and large ears with macroorchidism. On examination her blood pressure is 118/74 mm Hg, BMI is 23 kg/m2, the thyroid is not enlarged, there is no galactorrhea, hirsutism or acanthosis nigricans, and the vaginal mucosa is thin and pale with scant secretions. A urine pregnancy test is negative. Transvaginal ultrasound shows a thin endometrial stripe of 3 mm and small ovaries with fewer than three antral follicles on each side.',
 labs:[['Beta-hCG, urine','Negative'],['FSH','68 mIU/mL (follicular 3.5-12.5)'],['LH','34 mIU/mL (follicular 2.4-12.6)'],['Estradiol','14 pg/mL (follicular 20-150)'],['Anti-mullerian hormone','0.04 ng/mL (1.0-4.0)'],['Prolactin','12 ng/mL (<25)'],['TSH','1.9 microU/mL (0.5-5.0)'],['Free T4','1.2 ng/dL (0.9-1.7)'],['Karyotype','46,XX'],['FMR1 CGG repeats','84 (normal <45)']],
 ask:'Which statement best describes her condition?',
 c:[
  ['Pituitary failure from Sheehan syndrome', 'FSH would be low.'],
  ['Hypothalamic amenorrhea from low GnRH', 'FSH would be low.'],
  ['Asherman syndrome', 'Hormones would be normal.'],
  ['PCOS with chronic anovulation', 'FSH would be normal with high LH and androgens.'],
  ['Loss of ovarian follicles before age 40 with high FSH and low estradiol; she needs hormone replacement to protect bone and heart until the usual age of menopause', 'Correct. Premature ovarian insufficiency: amenorrhea and elevated FSH (menopausal range) before 40. Causes: chemotherapy/radiation, autoimmune (with thyroid or adrenal disease), Turner syndrome mosaicism, FMR1 premutation (family history), galactosemia, idiopathic. Low estrogen risks osteoporosis and cardiovascular disease; treat with HRT until about age 51. Test FMR1 premutation and karyotype.'],
  ['Normal menopause that does not need treatment', 'At 34 this is premature and needs HRT.']
 ], a:4,
 k:'Premature ovarian insufficiency: <40, high FSH, low estradiol, low AMH; causes chemo, autoimmune, Turner, FMR1 premutation; HRT until ~51.'
},
{
 id:'rp120', s:'Reproductive', d:'Histology',
 q:'A pathologist examines a normal placenta delivered at 39 weeks after an uncomplicated pregnancy, weighing 480 g with a three-vessel cord inserted centrally and no infarct, abruption or chorioamnionitis. Low-power microscopy of multiple sections shows abundant, extensively arborized terminal chorionic villi of small caliber bathed directly in maternal blood within the intervillous space, with no intervening maternal endothelium or vessel wall. Each terminal villus contains a core of loose mesenchymal stroma housing fetal capillaries that are dilated and displaced to the periphery, where they abut the overlying covering layer to form thin vasculosyncytial membranes measuring 2 to 4 micrometers across, the site of gas exchange. At high power, the villous surface is covered by a single continuous layer of cytoplasm containing many nuclei with no visible lateral cell borders or intervening plasma membranes between them, confirmed by electron microscopy showing a single continuous cytoplasmic mass with a dense microvillous brush border facing the intervillous space; in places the nuclei of this layer aggregate into clusters of 10 or more forming protruding knots. Beneath this covering layer, only scattered, isolated cuboidal mononuclear cells with pale cytoplasm and distinct borders remain, in contrast to the continuous inner layer of such cells seen in a first-trimester placenta examined alongside for comparison. Immunohistochemistry of the outer layer is strongly positive for human chorionic gonadotropin and human placental lactogen and shows complete absence of classical major histocompatibility complex class I and class II molecules, while the scattered inner cells and the extravillous trophoblast of the basal plate express a non-classical class I molecule.',
 labs:[['Placental weight','480 g at 39 weeks'],['Outer layer','Continuous, multinucleated, no cell borders'],['Brush border','Dense microvilli facing maternal blood'],['Syncytial knots','Clusters of 10 or more nuclei'],['Inner layer at term','Scattered cuboidal mononuclear cells'],['Inner layer in first trimester','Continuous'],['Vasculosyncytial membrane','2-4 micrometers'],['hCG and hPL immunostaining','Strongly positive in outer layer'],['Classical MHC class I and II','Absent in outer layer'],['Extravillous trophoblast','Non-classical class I positive']],
 ask:'Which statement about the outer villous layer is correct?',
 c:[
  ['It is fetal endothelium in contact with maternal blood', 'Endothelium lines fetal capillaries in the core.'],
  ['It is a layer that mixes maternal and fetal blood', 'The blood does not mix.'],
  ['It is amnion epithelium', 'Amnion lines the amniotic cavity.'],
  ['It is the syncytiotrophoblast, which secretes hCG and has no MHC class I, and lies in direct contact with maternal blood', 'Correct. Chorionic villi are covered by an outer syncytiotrophoblast (multinucleated, secretes hCG and human placental lactogen, lacks MHC class I, contacts maternal blood in the intervillous space) over an inner cytotrophoblast (mitotically active, sparse late in pregnancy). The villus core contains fetal vessels. Maternal and fetal blood do not mix. Choriocarcinoma has both trophoblast types without villi.'],
  ['It is the cytotrophoblast, the outermost layer late in pregnancy', 'Cytotrophoblast is the inner layer.'],
  ['It is maternal decidua covering the villi', 'Decidua lines the uterus.']
 ], a:3,
 k:'Placental villi: outer syncytiotrophoblast (hCG, hPL, no MHC I, maternal blood contact) over cytotrophoblast; fetal vessels in core.'
},
{
 id:'rp121', s:'Reproductive', d:'Microbiology',
 q:'A 25-year-old woman, gravida 1, at 36 weeks 2 days of gestation attends a routine prenatal visit at which a combined vaginal-rectal swab is collected for universal screening, obtained by swabbing the lower vagina and then the anorectum through the anal sphincter and placed in Amies transport medium for culture in selective enrichment broth. Her pregnancy has been uncomplicated with normal fetal growth, a cephalic presentation and no gestational diabetes, and she plans a vaginal delivery at term. She has had no urinary symptoms at any point in the pregnancy, no prior urine culture positive for this organism and no previous infant affected by neonatal sepsis. She is not allergic to penicillin and has never had any reaction to an antibiotic. The culture grows a gram-positive coccus in short chains that is catalase negative, produces a narrow zone of beta-hemolysis on 5% sheep blood agar, is resistant to a 0.04-unit bacitracin disk, hydrolyzes sodium hippurate, is PYR negative, and produces a characteristic arrowhead of enhanced hemolysis where it is streaked perpendicular to a beta-lysin-producing strain of Staphylococcus aureus; latex agglutination confirms Lancefield group B antigen. She is asymptomatic and has no fever, uterine tenderness or discharge. At 39 weeks 4 days she presents in spontaneous labor at 4 cm dilation with intact membranes and a reassuring fetal heart tracing, and the obstetric team plans her intrapartum management with reference to the screening result and to the timing of prophylaxis relative to delivery.',
 labs:[['Gram stain','Gram-positive cocci in short chains'],['Catalase','Negative'],['Hemolysis','Narrow zone of beta-hemolysis'],['Bacitracin disk','Resistant'],['Hippurate hydrolysis','Positive'],['PYR','Negative'],['CAMP test','Positive (arrowhead hemolysis)'],['Lancefield grouping','Group B'],['Penicillin allergy','None'],['Presentation in labor','4 cm, membranes intact, reassuring tracing']],
 ask:'Which intervention best protects the newborn from infection with this organism?',
 c:[
  ['Cesarean delivery for all colonized women', 'Not indicated.'],
  ['A maternal GBS vaccine in the third trimester', 'Not available.'],
  ['Intravenous penicillin during labor, at least 4 hours before delivery', 'Correct. Group B Streptococcus (S. agalactiae) colonizes the GI and genital tract; it is the leading cause of early-onset neonatal sepsis, pneumonia and meningitis. Universal screening at 36–37 weeks; colonized mothers get intrapartum IV penicillin (ampicillin, or cefazolin/clindamycin/vancomycin for allergies). Antibiotics before labor do not prevent recolonization. Polysaccharide capsule (sialic acid) is the key virulence factor.'],
  ['Erythromycin eye ointment after birth', 'Prevents gonococcal conjunctivitis.'],
  ['Treating the newborn with penicillin at birth regardless of symptoms', 'Not the standard prevention.'],
  ['Oral antibiotics at 36 weeks to clear colonization', 'Recolonization occurs; intrapartum treatment is needed.']
 ], a:2,
 k:'GBS: β-hemolytic, bacitracin R, CAMP+, hippurate+; screen 36–37 wk; intrapartum IV penicillin ≥4 h before delivery.'
},
{
 id:'rp122', s:'Reproductive', d:'Pharmacology',
 q:'A 37-year-old woman, gravida 3 para 2, presents for her first prenatal visit and is found by ultrasound to be at 24 weeks 3 days of gestation; the pregnancy was unplanned and she did not realize she was pregnant because of irregular bleeding attributed to perimenopause. She has had hypertension for 9 years and chronic kidney disease with proteinuria from hypertensive nephrosclerosis, and she has taken the same antihypertensive agent for 5 years at 20 mg daily, chosen specifically because it reduced her urine protein-creatinine ratio from 1.8 to 0.6 and is renoprotective; she notes that the drug gives her an occasional dry tickling cough, as it does her brother. She has taken it continuously throughout this pregnancy and has taken no nonsteroidal anti-inflammatory drugs. Temperature is 36.8 C, pulse is 82/min, respirations are 16/min, and blood pressure is 138/86 mm Hg. Ultrasonography shows a single live fetus with an estimated weight at the 4th percentile with a head-sparing pattern, a markedly reduced amniotic fluid index of 2 cm with no measurable vertical pocket and no visible fetal bladder on repeated observation over 60 minutes, and bilaterally small, hyperechogenic kidneys with poor corticomedullary differentiation and no cystic change or obstruction; the fetal stomach is visualized and the anatomy is otherwise normal, with no diaphragmatic or abdominal wall defect. Doppler shows an elevated umbilical artery systolic-to-diastolic ratio with preserved end-diastolic flow. There is no history or evidence of ruptured membranes on speculum examination, with a negative pooling, nitrazine and fern test, and no uterine tenderness or bleeding, excluding preterm premature rupture of membranes as the cause of the fluid loss.',
 labs:[['Amniotic fluid index','2 cm (5-24)'],['Fetal bladder','Not visualized over 60 minutes'],['Fetal kidneys','Small, hyperechogenic, poor differentiation'],['Estimated fetal weight','4th percentile'],['Umbilical artery Doppler','Elevated S/D, end-diastolic flow preserved'],['Speculum examination','No pooling; nitrazine and fern negative'],['Maternal blood pressure','138/86 mm Hg'],['Maternal creatinine','1.4 mg/dL (0.6-1.2)'],['Urine protein-creatinine ratio','0.6 (was 1.8 before treatment)'],['Duration of drug exposure','Continuous through 24 weeks']],
 ask:'What is the mechanism of the fetal findings?',
 c:[
  ['The drug inhibits folate metabolism causing neural tube defects', 'That is valproate, methotrexate, trimethoprim.'],
  ['Blocking angiotensin II formation impairs fetal kidney perfusion and glomerular filtration, reducing fetal urine and thus amniotic fluid', 'Correct. ACE inhibitors and ARBs are fetotoxic, mainly in the 2nd and 3rd trimesters: the fetal kidney depends on angiotensin II to maintain efferent arteriole tone and GFR. Effects: renal tubular dysgenesis, oligohydramnios (Potter sequence: pulmonary hypoplasia, limb deformities, facial changes), skull hypoplasia, growth restriction, neonatal hypotension and anuria. Switch to labetalol, nifedipine or methyldopa.'],
  ['The drug crosses the placenta and causes fetal hypothyroidism', 'That is a thionamide or iodine effect.'],
  ['The drug blocks vitamin K causing bone defects', 'That is warfarin.'],
  ['The drug causes premature closure of the ductus arteriosus', 'That is NSAIDs.'],
  ['The drug acts on retinoic acid receptors to cause craniofacial defects', 'That is isotretinoin.']
 ], a:1,
 k:'ACE inhibitor/ARB fetopathy (2nd–3rd trimester): ↓fetal GFR → oligohydramnios, renal tubular dysgenesis, skull hypoplasia; use labetalol, nifedipine, methyldopa.'
},
{
 id:'rs104', s:'Respiratory', d:'Microbiology',
 q:'A 29-year-old previously healthy woman developed fever to 38.6°C, myalgia, headache and a dry cough 8 days ago during a documented influenza A outbreak in her workplace, and a point-of-care influenza antigen test at that time was positive. Her symptoms had largely improved by day 5, with her fever settling and her cough easing, and she had returned to work. Two days ago she deteriorated abruptly over a few hours with a second, higher fever, rigors, severe pleuritic chest pain and a cough productive of frankly bloody sputum. On arrival her temperature is 39.8°C, pulse 128/min, blood pressure 92/58 mm Hg, respiratory rate 32/min and oxygen saturation 86% on room air. Examination shows a toxic, mottled young woman with bronchial breathing and coarse crackles in both upper zones, no murmur, no rash, no needle marks and no peripheral stigmata of endocarditis, and transthoracic echocardiography shows no vegetation on any valve, with no tricuspid regurgitation. Chest CT shows multiple bilateral nodular and wedge-shaped consolidations, several containing cavities with thin walls and air-fluid levels, together with two thick-walled pneumatoceles and small bilateral effusions, with rapid progression compared with a radiograph taken 12 hours earlier. Sputum Gram stain shows abundant neutrophils with numerous gram-positive cocci in grape-like clusters, and both sputum and two sets of blood cultures grow a catalase-positive, coagulase-positive Staphylococcus aureus that is methicillin-resistant; polymerase chain reaction of the isolate detects the genes encoding a bicomponent pore-forming leukocidin. Her white cell count is 2,600/mm³ with a left shift and her procalcitonin is markedly elevated.',
 labs:[['Interval since influenza onset','8 days'],['Pattern of illness','Improvement then abrupt deterioration'],['Temperature','39.8°C'],['Oxygen saturation','86% on room air'],['White blood cells','2,600/mm³ with left shift'],['Chest CT','Cavitating nodules and pneumatoceles'],['Sputum Gram stain','Gram-positive cocci in clusters'],['Coagulase','Positive'],['Methicillin susceptibility','Resistant'],['Echocardiography','No vegetation']],
 ask:'Which factor most increased her risk of this complication?',
 c:[
  ['Damage to the respiratory epithelium and impaired mucociliary clearance from the preceding influenza infection', 'Correct. Post-influenza bacterial pneumonia is classically caused by S. aureus (also S. pneumoniae and H. influenzae). Influenza destroys ciliated cells, exposes the basement membrane, and its neuraminidase reveals receptors for bacterial adherence. PVL-positive (often MRSA) strains cause necrotizing, cavitating pneumonia with hemoptysis. Treat with vancomycin or linezolid.'],
  ['IgA deficiency', 'Leads to sinopulmonary infections, not this pattern.'],
  ['A defect in the complement membrane attack complex', 'Predisposes to Neisseria.'],
  ['Inhaled spores from bird droppings', 'Histoplasma or Cryptococcus.'],
  ['Aspiration of oral anaerobes during alcohol intoxication', 'Aspiration causes polymicrobial anaerobic infection.'],
  ['Chronic glucocorticoid therapy', 'Not her history.']
 ], a:0,
 k:'Post-influenza pneumonia: S. aureus (MRSA, PVL → necrotizing cavitating pneumonia, pneumatoceles); influenza damages ciliated epithelium.'
},
{
 id:'rs105', s:'Respiratory', d:'Pathology',
 q:'A 2-year-old boy, fully immunized including Haemophilus influenzae type b and diphtheria-containing vaccines, has had clear rhinorrhea, sneezing and a temperature to 38.0°C for 2 days. Tonight he woke at 1 am with a harsh, brassy, barking cough that his mother likens to a seal, together with a hoarse cry, and he has a high-pitched musical noise on inspiration that is present when he cries and when he is agitated but disappears when he settles quietly in her arms. Examination shows a temperature of 38.2°C, a respiratory rate of 36/min, an oxygen saturation of 98% on room air, mild suprasternal and intercostal retraction on inspiration when upset and none at rest, and no cyanosis. He is handling his secretions normally with no drooling, swallows water without difficulty, is not leaning forward or adopting a tripod posture, has a non-toxic appearance, speaks in his usual short phrases and lies flat without distress. The oropharynx is mildly erythematous with no membrane, no exudate and no unilateral swelling, the neck is supple with no tenderness over the hyoid and no bull-neck adenopathy, and the floor of the mouth is soft. Auscultation of the chest shows transmitted upper airway noise with good air entry bilaterally, no crackles, no focal consolidation and no expiratory wheeze. A frontal radiograph of the neck shows symmetric tapering of the subglottic airway producing an inverted-V configuration, and the lateral view shows a normal epiglottis and normal prevertebral soft tissues.',
 labs:[['Age','2 years'],['Prodrome','2 days of coryza'],['Cough','Barking, brassy'],['Stridor','Inspiratory, only when agitated'],['Oxygen saturation','98% on room air'],['Drooling','Absent'],['Lateral neck radiograph','Normal epiglottis'],['Frontal neck radiograph','Subglottic narrowing'],['Chest auscultation','No crackles or wheeze'],['Immunizations','Up to date']],
 ask:'Which organism and site of inflammation are most likely?',
 c:[
  ['Bordetella pertussis causing whooping cough', 'Paroxysmal cough with whoop and post-tussive vomiting.'],
  ['Staphylococcus aureus causing bacterial tracheitis', 'Toxic appearance, high fever, purulent secretions.'],
  ['Corynebacterium diphtheriae causing pseudomembranes', 'Gray pseudomembrane and bull neck.'],
  ['Parainfluenza virus causing laryngotracheobronchitis with subglottic edema', 'Correct. Croup: parainfluenza (a paramyxovirus with hemagglutinin-neuraminidase and F protein) in children aged 6 months–3 years. Barking cough, hoarseness, inspiratory stridor; steeple sign from subglottic narrowing. Treat with dexamethasone, and nebulized racemic epinephrine for stridor at rest.'],
  ['RSV causing bronchiolitis', 'Bronchiolitis causes wheezing and crackles in infants.'],
  ['Haemophilus influenzae type b causing epiglottitis', 'Epiglottitis: toxic, drooling, tripod position, thumbprint sign.']
 ], a:3,
 k:'Croup: parainfluenza, 6 mo–3 y, barking cough, stridor, steeple sign (subglottic); dexamethasone ± racemic epinephrine.'
},
{
 id:'rs106', s:'Respiratory', d:'Physiology',
 q:'A 54-year-old man with a body mass index of 39 kg/m² and a neck circumference of 45 cm has 3 years of daytime sleepiness with an Epworth score of 16, dull morning headaches, unrefreshing sleep and nocturia three times nightly. His wife reports thunderous snoring interrupted by silences of up to 40 seconds terminated by a loud choking gasp, which occur throughout the night. His blood pressure remains 158/96 mm Hg despite adherent treatment with maximum doses of an angiotensin receptor blocker, a thiazide-like diuretic and a calcium channel blocker, and secondary causes including primary aldosteronism, renal artery stenosis and pheochromocytoma have been excluded. He does not smoke, lives at sea level, has no cough or sputum, has normal spirometry with a ratio of 0.79, a normal chest radiograph and a normal awake daytime oxygen saturation of 96% on room air with a PaCO2 of 41 mm Hg. Attended in-laboratory polysomnography shows 46 events an hour in which airflow at the nose and mouth ceases for more than 10 seconds while thoracic and abdominal effort belts continue to show vigorous and increasingly paradoxical respiratory effort, each event terminated by an arousal, with oxygen saturation nadirs of 74% and 38% of total sleep time spent below 90%. Laboratory studies show a hemoglobin of 19.2 g/dL and a hematocrit of 57% with a normal white cell and platelet count, a normal serum ferritin, a serum erythropoietin of 32 mU/mL which is inappropriately high for the hematocrit, a normal arterial oxygen saturation when awake, no JAK2 V617F mutation and no splenomegaly.',
 labs:[['Apnea-hypopnea index','46 per hour'],['Respiratory effort during events','Present and increasing'],['Oxygen saturation nadir','74%'],['Time below 90% saturation','38% of sleep'],['Awake oxygen saturation','96%'],['Awake PaCO2','41 mm Hg'],['Hemoglobin','19.2 g/dL'],['Hematocrit','57%'],['Serum erythropoietin','32 mU/mL'],['JAK2 V617F','Not detected']],
 ask:'What causes his elevated hemoglobin?',
 c:[
  ['Repeated nocturnal hypoxemia increases renal erythropoietin release through stabilization of hypoxia-inducible factor', 'Correct. Obstructive sleep apnea: pharyngeal collapse during sleep with continued respiratory effort. Repeated hypoxemia and arousals cause sympathetic surges (resistant hypertension), pulmonary hypertension, arrhythmias, and secondary polycythemia (HIF stabilizes, raising EPO from peritubular interstitial cells). Treat with weight loss and CPAP.'],
  ['A JAK2 mutation causes EPO-independent red cell production', 'That is polycythemia vera; EPO would be low.'],
  ['Hypercapnia directly stimulates the bone marrow', 'Hypoxia drives EPO.'],
  ['Dehydration from nocturnal diuresis concentrates the blood', 'Relative polycythemia; EPO would not be high.'],
  ['Carbon monoxide from smoking', 'Not his history.'],
  ['An EPO-secreting renal tumor', 'Not suggested.']
 ], a:0,
 k:'OSA: airway collapse with effort; hypoxemia → HIF → EPO → secondary polycythemia; sympathetic surges → resistant HTN, pulmonary HTN; CPAP.'
},
{
 id:'rs107', s:'Respiratory', d:'Pathology',
 q:'A boy is delivered at 38 weeks and 2 days by scheduled elective cesarean section performed before the onset of labor, with no ruptured membranes beforehand, no uterine contractions at any point and no antenatal corticosteroids. His mother has gestational diabetes that has been well controlled on diet with a hemoglobin A1c of 5.4%, no hypertension, no fever, no prolonged rupture of membranes and negative group B streptococcal screening. Birth weight is 3,620 g and Apgar scores are 8 and 9. Within 40 minutes of birth he develops a respiratory rate of 78/min with mild expiratory grunting, nasal flaring and mild subcostal retraction, but he is pink on 30% oxygen by hood with an oxygen saturation of 95%, is vigorous, has a normal cry and normal tone, and has no cyanosis on crying. Examination shows a normal chest shape with good air entry bilaterally, no murmur, equal and strong pulses in all four limbs with no pre-ductal and post-ductal saturation gradient, and a temperature of 36.9°C. Capillary blood gas shows a pH of 7.32, a PaCO2 of 48 mm Hg and a base excess of −2. The white cell count, differential and C-reactive protein are normal and blood cultures remain negative. Chest radiography shows prominent perihilar vascular streaking in a sunburst pattern, fluid in the right horizontal fissure, small bilateral pleural fluid collections and mild hyperinflation with flattened diaphragms, with no diffuse ground-glass granularity, no air bronchograms, no lobar consolidation and no air leak. By 24 hours his respiratory rate has fallen to 54/min and by 48 hours he is in room air breathing comfortably at 44/min and feeding fully.',
 labs:[['Mode of delivery','Elective cesarean before labor'],['Gestational age','38 weeks 2 days'],['Respiratory rate at onset','78/min'],['Oxygen requirement','30%, saturation 95%'],['Capillary pH','7.32'],['PaCO2','48 mm Hg'],['White cell count and C-reactive protein','Normal'],['Blood cultures','Negative'],['Chest radiograph','Fluid in fissure, perihilar streaking'],['Resolution','By 48 hours in room air']],
 ask:'Which mechanism explains his condition?',
 c:[
  ['Surfactant deficiency from immature type II pneumocytes', 'That is RDS: preterm, ground-glass with air bronchograms.'],
  ['Group B streptococcal pneumonia', 'Would not resolve without treatment.'],
  ['Congenital diaphragmatic hernia', 'Bowel in the chest.'],
  ['Meconium aspiration with chemical pneumonitis', 'Meconium-stained fluid, post-term.'],
  ['Delayed clearance of fetal lung fluid because there was no labor-related catecholamine surge to activate epithelial sodium channels', 'Correct. Transient tachypnea of the newborn: before birth, lung epithelium secretes Cl⁻ and fluid; during labor, catecholamines and glucocorticoids switch it to ENaC-mediated Na⁺ absorption, clearing fluid. Cesarean without labor delays this. Self-limited in 24–72 hours. Contrast with neonatal RDS (surfactant deficiency, preterm, ground-glass and air bronchograms, worse over time).'],
  ['Persistent pulmonary hypertension of the newborn', 'Severe hypoxemia with shunting.']
 ], a:4,
 k:'TTN: retained fetal lung fluid (cesarean without labor, no catecholamine-driven ENaC activation); resolves in 24–72 h; vs RDS (preterm, surfactant).'
},
{
 id:'rs108', s:'Respiratory', d:'Microbiology',
 q:'A 49-year-old man who received a deceased-donor kidney transplant 1 year ago and is maintained on tacrolimus, mycophenolate mofetil and prednisone 10 mg daily, with trimethoprim-sulfamethoxazole prophylaxis stopped at 6 months, presents with 3 weeks of fever to 38.6°C, productive cough, night sweats, pleuritic chest pain and 6 kg of weight loss. Chest CT shows a 4 cm cavitating nodule in the right upper lobe with a thick irregular wall, two smaller satellite nodules and a small ipsilateral pleural effusion, with no mediastinal lymphadenopathy. Two days before admission he developed a progressive right-sided headache and the family noticed that his left arm and leg had become weak; examination shows a left hemiparesis of 3/5 with an extensor plantar response and no neck stiffness, and MRI of the brain with contrast shows a solitary 2.5 cm ring-enhancing lesion in the right frontal lobe with surrounding vasogenic edema and restricted diffusion centrally. Bronchoalveolar lavage shows abundant neutrophils and, on Gram stain, delicate, thin, branching filamentous gram-positive rods with a beaded appearance; a modified Kinyoun acid-fast stain performed with 1% sulfuric acid decolorization shows the filaments to be weakly acid-fast, whereas they are negative on the standard Ziehl-Neelsen method. The organism grows slowly over 5 days on buffered charcoal yeast extract and on blood agar under strictly aerobic conditions, forming chalky white, dry, adherent colonies with a musty odour, and it is catalase positive and urease positive. Fungal stains and cultures, cryptococcal antigen, Toxoplasma serology, galactomannan, and mycobacterial smears and nucleic acid amplification tests are all negative, and blood cultures are sterile.',
 labs:[['Time since transplant','12 months'],['Prophylaxis','Stopped at 6 months'],['Chest CT','Cavitating right upper lobe nodule'],['Brain MRI','Ring-enhancing frontal lesion'],['Gram stain','Branching beaded gram-positive filaments'],['Modified acid-fast stain','Weakly positive'],['Standard Ziehl-Neelsen','Negative'],['Growth conditions','Strictly aerobic, 5 days'],['Toxoplasma and fungal studies','Negative'],['Mycobacterial studies','Negative']],
 ask:'Which treatment is most appropriate?',
 c:[
  ['Metronidazole', 'For anaerobes and protozoa.'],
  ['Fluconazole', 'Antifungal; Nocardia is a bacterium.'],
  ['Amphotericin B', 'For fungi such as Aspergillus or Cryptococcus.'],
  ['Isoniazid, rifampin, pyrazinamide and ethambutol', 'Mycobacterium tuberculosis is strongly acid-fast and not branching.'],
  ['Penicillin G', 'Treats Actinomyces (anaerobic, not acid-fast).'],
  ['Trimethoprim-sulfamethoxazole', 'Correct. Nocardia: aerobic, gram-positive branching filaments, weakly acid-fast, found in soil; causes pulmonary infection and brain abscess in immunocompromised hosts (transplant, steroids). Treat with TMP-SMX (SNAP: Sulfonamides for Nocardia, Actinomyces gets Penicillin). Actinomyces israelii is anaerobic, not acid-fast, part of oral flora, causes cervicofacial abscesses with sulfur granules.']
 ], a:5,
 k:'Nocardia: aerobic, weakly acid-fast branching gram+ filaments; lung + brain abscess in immunocompromised; TMP-SMX. Actinomyces: anaerobic, not AFB, sulfur granules; penicillin.'
},
{
 id:'rs109', s:'Respiratory', d:'Physiology',
 q:'A 19-year-old woman with known asthma presents with a severe exacerbation 2 days into a viral illness, with an initial peak expiratory flow of 32% of personal best, inability to speak in full sentences, accessory muscle use and diffuse polyphonic wheeze. She receives continuous nebulized albuterol at 10 mg an hour for 2 hours together with nebulized ipratropium and 60 mg of oral prednisone, and is given no intravenous insulin, no diuretic and no sodium bicarbonate. Her wheeze and air entry improve markedly, her peak flow rises to 68% of personal best and she is now speaking in sentences. However, she reports a coarse tremor of both hands, palpitations, anxiety and generalized muscle weakness with aching in the thighs and difficulty standing from a chair, and she has one episode of palpitations she describes as a flutter. Her pulse is 128/min and regular, blood pressure 134/62 mm Hg with a wide pulse pressure, respirations 22/min and oxygen saturation 97% on 2 L of oxygen. Examination shows a fine postural tremor, warm peripheries and symmetric proximal weakness of 4/5 with normal reflexes and no sensory loss. Laboratory studies obtained before and after the treatment show that her potassium has fallen from 3.9 to 2.7 mEq/L, her magnesium is 1.9 mg/dL and unchanged, her glucose has risen from 96 to 184 mg/dL although she is not diabetic, her lactate has risen from 1.1 to 4.2 mmol/L with a mild metabolic acidosis, her phosphate has fallen to 2.0 mg/dL, and her renal function, urine output and urinary potassium excretion are unchanged, with a transtubular potassium gradient indicating minimal renal potassium loss.',
 labs:[['Potassium before treatment','3.9 mEq/L'],['Potassium after treatment','2.7 mEq/L'],['Magnesium','1.9 mg/dL, unchanged'],['Glucose','96 to 184 mg/dL'],['Lactate','1.1 to 4.2 mmol/L'],['Phosphate','2.0 mg/dL'],['Urinary potassium excretion','Low'],['Pulse','128/min'],['ECG','Flattened T waves with U waves'],['Albuterol dose','10 mg/h continuous for 2 hours']],
 ask:'What explains the fall in potassium?',
 c:[
  ['Insulin deficiency moves potassium into cells', 'Insulin deficiency moves K⁺ out of cells.'],
  ['Albuterol causes vomiting and gastric potassium loss', 'Not described.'],
  ['β2-receptor stimulation activates adenylyl cyclase and raises cAMP, which increases Na⁺/K⁺-ATPase activity and drives potassium into cells', 'Correct. β2 agonists (albuterol) shift K⁺ into cells via cAMP-PKA activation of the Na⁺/K⁺-ATPase; this is used to treat hyperkalemia. Other effects: tremor (skeletal muscle β2), tachycardia (β1 crossover and reflex), hyperglycemia, lactic acidosis. Total body K⁺ is unchanged.'],
  ['Respiratory acidosis shifts potassium into cells', 'Acidosis shifts K⁺ out of cells.'],
  ['Albuterol increases renal potassium excretion through aldosterone', 'This is a rapid shift, not renal loss.'],
  ['Albuterol blocks muscarinic receptors in muscle', 'It is a β2 agonist.']
 ], a:2,
 k:'β2 agonists: cAMP → ↑Na⁺/K⁺-ATPase → hypokalemia (shift), tremor, tachycardia, hyperglycemia, lactic acidosis; used to treat hyperkalemia.'
},
{
 id:'rs110', s:'Respiratory', d:'Pharmacology',
 q:'A 67-year-old man with severe chronic obstructive pulmonary disease has a post-bronchodilator forced expiratory volume in 1 second of 38% of predicted with a ratio of 0.46, and a chronic bronchitic phenotype with daily productive cough for at least 3 months in each of the past 3 years. Despite optimized inhaled therapy with a long-acting muscarinic antagonist, a long-acting beta-2 agonist and an inhaled corticosteroid taken with verified technique and confirmed adherence, and despite having stopped smoking 2 years ago and completed pulmonary rehabilitation and vaccination, he has had three exacerbations in the past 12 months requiring systemic corticosteroids, one of them requiring admission. His blood eosinophil count is 90/mm³, azithromycin was not chosen because of a prolonged QTc of 480 ms, and alpha-1 antitrypsin level and genotype are normal. His physician adds a once-daily oral agent indicated specifically to reduce exacerbations in severe disease with chronic bronchitis, which acts within inflammatory cells rather than on airway smooth muscle and produces no acute bronchodilation. One month later he reports nausea, loose stools four times a day, reduced appetite, mild insomnia and headache, and he has lost 3 kg, falling from a body mass index of 20.4 to 19.4 kg/m²; his mood is unchanged on screening and he reports no suicidal ideation, and he has no abdominal pain, no blood in the stool and no fever. Stool studies for Clostridioides difficile and enteric pathogens are negative, thyroid studies and a celiac screen are normal, and his spirometry is essentially unchanged.',
 labs:[['FEV1','38% of predicted'],['FEV1/FVC','0.46'],['Exacerbations in 12 months','Three'],['Blood eosinophil count','90/mm³'],['QTc','480 ms'],['Alpha-1 antitrypsin','Normal'],['Weight change on new drug','−3 kg in 1 month'],['Stool pathogen studies','Negative'],['Mood screening','Unchanged'],['Spirometry after new drug','Unchanged']],
 ask:'What is the mechanism of the added drug?',
 c:[
  ['Nonselective phosphodiesterase inhibition and adenosine antagonism', 'That is theophylline (narrow therapeutic index, arrhythmias, seizures).'],
  ['Inhibition of phosphodiesterase-4, raising cAMP in inflammatory cells and reducing inflammation', 'Correct. Roflumilast is an oral selective PDE-4 inhibitor; higher cAMP in neutrophils and other inflammatory cells reduces inflammation in chronic bronchitis-type COPD with frequent exacerbations. It is not a bronchodilator for acute symptoms. Adverse effects: diarrhea, nausea, weight loss, insomnia, psychiatric effects (depression).'],
  ['Inhibition of 5-lipoxygenase', 'That is zileuton.'],
  ['Binding of free IgE', 'That is omalizumab.'],
  ['Antagonism of leukotriene receptors', 'Montelukast; used in asthma.'],
  ['Inhibition of bacterial protein synthesis at the 50S subunit', 'Azithromycin also reduces exacerbations, but causes QT prolongation and hearing effects.']
 ], a:1,
 k:'Roflumilast: oral PDE-4 inhibitor → ↑cAMP in inflammatory cells; severe COPD with chronic bronchitis and exacerbations; diarrhea, weight loss, depression.'
},
{
 id:'rs111', s:'Respiratory', d:'Pathology',
 q:'A 6-month-old boy with a corrected age of 3 months was born at 25 weeks of gestation weighing 750 g. He received two doses of exogenous surfactant for respiratory distress syndrome and then required invasive mechanical ventilation for 6 weeks with peak inspiratory pressures up to 26 cm H2O and fractional inspired oxygen concentrations between 0.45 and 0.80, complicated by a patent ductus arteriosus treated medically and two episodes of culture-proven late-onset sepsis. He was still receiving supplemental oxygen at 36 weeks postmenstrual age and continues on 0.25 L/min of nasal oxygen at home. He now has a respiratory rate of 62/min at rest with subcostal retraction, intermittent expiratory wheeze during viral illnesses requiring two admissions, and poor weight gain despite fortified feeds at 140 kcal/kg/day, tracking along the third percentile. Examination shows an increased anteroposterior chest diameter with Harrison sulci, hyperresonant percussion, scattered crackles and wheeze, and no murmur; oxygen saturation is 93% on 0.25 L/min and falls to 86% on room air during feeding. Chest radiography shows hyperinflation with flattened diaphragms, coarse interstitial streaking most marked in the upper zones, and small cystic lucencies interspersed with areas of linear density, without lobar consolidation or effusion. Echocardiography shows a tricuspid regurgitant jet velocity of 3.4 m/s with septal flattening, suggesting pulmonary hypertension, and a closed ductus. Lung histology from a comparable infant at autopsy would show fewer, larger and simplified alveoli with reduced septation and dysmorphic capillary distribution rather than the florid airway fibrosis and squamous metaplasia described in earlier eras.',
 labs:[['Gestational age at birth','25 weeks'],['Birth weight','750 g'],['Duration of mechanical ventilation','6 weeks'],['Peak inspired oxygen fraction','0.80'],['Oxygen requirement at 36 weeks PMA','Yes'],['Current saturation on room air','86% during feeding'],['Chest radiograph','Hyperinflation, coarse streaking, small cysts'],['Tricuspid regurgitant jet velocity','3.4 m/s'],['Growth percentile','Third'],['Expected histology','Fewer, larger, simplified alveoli']],
 ask:'Which process underlies his lung disease?',
 c:[
  ['Defective cilia', 'Primary ciliary dyskinesia.'],
  ['Recurrent aspiration from a tracheoesophageal fistula', 'Causes coughing with feeds.'],
  ['Congenital pulmonary airway malformation', 'A single cystic lesion.'],
  ['Mutation of CFTR causing thick secretions', 'That is cystic fibrosis.'],
  ['Congenital absence of surfactant protein B', 'Causes lethal RDS at term.'],
  ['Arrested alveolar and vascular development in the immature lung, worsened by oxygen toxicity, ventilator injury and inflammation', 'Correct. Bronchopulmonary dysplasia: chronic lung disease of prematurity, defined by needing oxygen at 36 weeks postmenstrual age. The "new BPD" shows fewer, larger, simplified alveoli and abnormal vessels (saccular stage arrest); the old form shows fibrosis and squamous metaplasia. Free radicals (oxygen), barotrauma/volutrauma and infection contribute. Complications: pulmonary hypertension, reactive airways. Prevention: antenatal steroids, gentle ventilation.']
 ], a:5,
 k:'BPD: prematurity + O2/ventilator injury → arrested alveolarization (fewer large alveoli), abnormal vessels; O2 need at 36 wk PMA; risk of pulmonary HTN.'
},
{
 id:'rs112', s:'Respiratory', d:'Pharmacology',
 q:'A 36-year-old woman is evaluated for 14 months of progressive exertional dyspnea, now limiting her to one flight of stairs, with fatigue, two episodes of exertional presyncope and no orthopnea or paroxysmal nocturnal dyspnea. Examination shows a loud palpable pulmonary component of the second heart sound, a left parasternal heave, elevated jugular venous pressure with prominent A waves and mild ankle edema, with clear lungs. Extensive evaluation excludes other causes: pulmonary function testing shows normal spirometry and lung volumes with an isolated reduction in diffusing capacity, high-resolution CT of the chest shows no interstitial or parenchymal disease, a ventilation-perfusion scan shows no segmental mismatch excluding chronic thromboembolic disease, polysomnography is normal, HIV, hepatitis and schistosomiasis serologies are negative, autoantibody and connective tissue screens are negative, thyroid studies and liver function are normal, and there is no history of anorexigen or stimulant use and no family history. Right heart catheterization shows a mean pulmonary artery pressure of 48 mm Hg, a pulmonary capillary wedge pressure of 9 mm Hg, a cardiac index of 2.3 L/min/m² and a pulmonary vascular resistance of 11 Wood units, with no step-up in oxygen saturation; acute vasodilator challenge with inhaled nitric oxide produces a fall in mean pulmonary artery pressure of only 4 mm Hg, a negative response that excludes calcium channel blocker therapy. She is started on an oral agent of a class that targets a vasoconstrictor and mitogenic peptide pathway. Before the first dose she is enrolled in a restricted distribution program, is required to use two independent forms of contraception with monthly pregnancy testing, and has monthly transaminase monitoring arranged.',
 labs:[['Mean pulmonary artery pressure','48 mm Hg'],['Pulmonary capillary wedge pressure','9 mm Hg'],['Pulmonary vascular resistance','11 Wood units'],['Cardiac index','2.3 L/min/m²'],['Vasodilator challenge','Negative (−4 mm Hg)'],['Ventilation-perfusion scan','No mismatch'],['High-resolution CT','Normal parenchyma'],['Autoantibody screen','Negative'],['Required monitoring','Monthly transaminases'],['Contraception requirement','Two methods']],
 ask:'Which mechanism best describes the drug?',
 c:[
  ['Antagonism of endothelin-1 receptors (ETA and ETB), blocking vasoconstriction and smooth muscle proliferation', 'Correct. Bosentan is a dual endothelin receptor antagonist (ambrisentan is ETA selective). Endothelin-1 is a potent vasoconstrictor and mitogen overproduced in PAH. Adverse effects: hepatotoxicity (monitor LFTs), teratogenicity (REMS, contraception), edema, anemia. Other PAH drugs: PDE-5 inhibitors (sildenafil), soluble guanylate cyclase stimulators (riociguat), prostacyclin analogs (epoprostenol).'],
  ['Stimulation of soluble guanylate cyclase', 'That is riociguat.'],
  ['Blockade of β1 receptors', 'Not a PAH treatment.'],
  ['Blockade of L-type calcium channels', 'Only for vasodilator responders.'],
  ['Inhibition of PDE-5, increasing cGMP', 'That is sildenafil.'],
  ['Activation of prostacyclin IP receptors', 'That is epoprostenol, treprostinil.']
 ], a:0,
 k:'Bosentan: endothelin receptor antagonist for PAH; hepatotoxic (monthly LFTs), teratogenic (contraception).'
},
{
 id:'sk66', s:'Skin', d:'Immunology',
 q:'A 36-year-old woman comes to the clinic because of scarring patches on her face and scalp for a year. They began as red, scaly coin-shaped plaques on her cheeks, ears and scalp that worsened after sun exposure. Older lesions have healed with central white scarring, darker borders and patches of permanent hair loss. She has no joint pain, mouth ulcers, chest pain or swelling. On examination, there are well-demarcated plaques with adherent scale and follicular plugging on the cheeks and in the conchal bowls of both ears, and two scarred, hairless patches on the scalp. Blood counts, complement, creatinine and urinalysis are normal. Antinuclear antibodies are positive at a low titer; anti-dsDNA is negative. Skin biopsy shows interface dermatitis with vacuolar change of the basal layer, perivascular and periadnexal lymphocytes, follicular plugging and thickened basement membrane. Direct immunofluorescence shows granular IgG and C3 along the dermal-epidermal junction.',
 ask:'Which statement about her condition is most accurate?',
 c:[
  ['It is dermatomyositis, with a heliotrope rash and proximal weakness', 'She has no weakness, and the lesions are scarring plaques.'],
  ['It is rosacea triggered by sun and heat', 'Rosacea causes flushing, papules and pustules without scarring plaques.'],
  ['It is sarcoidosis with lupus pernio', 'Lupus pernio shows granulomas, not interface dermatitis.'],
  ['It is psoriasis, with neutrophils in the stratum corneum', 'Psoriasis does not cause scarring alopecia or a lupus band.'],
  ['It is discoid lupus erythematosus, a chronic cutaneous lupus that causes scarring and alopecia; most patients do not develop systemic lupus, and treatment includes sun protection, topical or intralesional steroids and hydroxychloroquine', 'Correct. Discoid lupus causes photosensitive scaly plaques with follicular plugging that heal with scarring, dyspigmentation and permanent (scarring) alopecia, often in the ears and scalp. Histology shows interface dermatitis, and immunofluorescence shows a granular "lupus band" at the junction. Only a minority (about 5–10% of those with localized disease) progress to SLE, but some SLE patients have discoid lesions. Hydroxychloroquine is the main systemic drug; smoking reduces its effect.'],
  ['It is tinea capitis, treated with griseofulvin', 'Tinea capitis causes scaly patches with broken hairs, not scarring plaques on the face and ears.'],
  ['It is a fixed drug eruption that recurs at the same sites', 'Fixed drug eruptions are dusky patches that recur with drug exposure and do not scar the scalp.']
 ], a:4,
 k:'Discoid lupus: photosensitive scaly plaques with follicular plugging → scarring, dyspigmentation, scarring alopecia (ears, scalp); interface dermatitis; minority → SLE; sun protection, steroids, hydroxychloroquine.'
},
{
 id:'sk67', s:'Skin', d:'Pathology',
 q:'A 10-year-old boy is referred for lifelong dry skin that his mother first noticed at 6 months of age and that is consistently worse from November to March and better in humid summer weather. Examination shows fine, white-gray, polygonal scales with adherent centers and free edges over the extensor surfaces of both lower legs and the backs of the arms, giving a cracked-pavement appearance, with complete sparing of the antecubital and popliteal fossae; keratotic follicular papules are present over the upper arms and thighs. Both palms show markedly exaggerated, deepened skin creases, and the soles are similarly hyperlinear. He has had flexural eczema since infancy requiring intermittent topical corticosteroids, seasonal allergic rhinitis and mild intermittent asthma. His father has similarly dry, scaly legs and used emollients throughout childhood, and a paternal uncle is similarly affected. There is no deafness, no collodion membrane at birth, no ectropion and no neurologic abnormality. A skin biopsy from the shin shows compact orthohyperkeratosis with a markedly thinned, nearly absent granular cell layer and normal-appearing keratinocytes below, without acanthosis or inflammation. His mother asks why his skin cannot hold moisture, whether the eczema and the dryness share a cause, and whether his younger sister is likely to be affected.',
 labs:[['Onset','Infancy, 6 months'],['Scale','Fine white-gray, polygonal, extensor'],['Flexural involvement','Spared'],['Palms','Hyperlinear'],['Associated atopy','Eczema, rhinitis, asthma'],['Family history','Father and paternal uncle'],['Biopsy','Compact hyperkeratosis, reduced granular layer'],['Inflammation on biopsy','Absent'],['Hearing','Normal'],['Collodion membrane at birth','Absent']],
 ask:'Which defect is most likely?',
 c:[
  ['Deficiency of tyrosinase', 'Albinism.'],
  ['Mutation of keratin 5 or 14 causing blistering', 'That is epidermolysis bullosa simplex.'],
  ['Autoantibodies against desmoglein 3', 'Pemphigus vulgaris.'],
  ['Loss-of-function mutation in filaggrin, a keratohyalin granule protein needed for the skin barrier', 'Correct. Ichthyosis vulgaris: the most common inherited ichthyosis (semidominant FLG mutation). Filaggrin aggregates keratin filaments and breaks down into natural moisturizing factors; loss causes dry scaling, a reduced granular layer, hyperlinear palms and keratosis pilaris. Strongly associated with atopic dermatitis and asthma. X-linked ichthyosis (steroid sulfatase deficiency) affects boys with dark scales and spares palms.'],
  ['Defective DNA repair of UV damage', 'Xeroderma pigmentosum.'],
  ['Th17-driven keratinocyte hyperproliferation with a thick granular layer', 'Psoriasis has a reduced granular layer but different features.']
 ], a:3,
 k:'Ichthyosis vulgaris: filaggrin loss → dry fish-like scales, reduced granular layer, hyperlinear palms; atopic association.'
},
{
 id:'sk68', s:'Skin', d:'Immunology',
 q:'A 28-year-old man has a round, dusky violet patch with a dark center on his lip and another on his penis. Each started as a burning red patch and blistered. He had the same patches in exactly the same places 6 months ago; both times he had taken an over-the-counter cold medicine and a sulfonamide antibiotic for a sinus infection a day earlier. The patches heal with brown discoloration. He has no fever or mucosal erosions elsewhere.',
 ask:'Which mechanism explains why the lesions recur in the same sites?',
 c:[
  ['IgE on mast cells releases histamine', 'That causes urticaria within minutes.'],
  ['Antibodies against hemidesmosomes', 'Bullous pemphigoid.'],
  ['Phototoxic reaction', 'Sun exposure is not needed.'],
  ['Widespread keratinocyte apoptosis with mucosal involvement', 'That is SJS/TEN.'],
  ['Resident CD8+ memory T cells in the original lesion sites are reactivated by the drug and kill keratinocytes', 'Correct. Fixed drug eruption: well-demarcated dusky patches that recur at the same sites (lips, genitals, hands) within hours of re-exposure, healing with hyperpigmentation. Intraepidermal CD8 resident memory T cells persist at the site. Common triggers: sulfonamides, NSAIDs, tetracyclines, barbiturates, pseudoephedrine. Stop the drug.'],
  ['Immune complexes deposit in vessel walls', 'That causes vasculitis or serum sickness.']
 ], a:4,
 k:'Fixed drug eruption: same-site recurrence (lips, genitals), dusky patches, hyperpigmentation; resident CD8 memory T cells; sulfonamides, NSAIDs, tetracyclines.'
},
{
 id:'sk69', s:'Skin', d:'Pathology',
 q:'A 34-year-old woman with type 1 diabetes diagnosed at age 14, with a hemoglobin A1c that has ranged from 8.4 to 9.8%, has had slowly enlarging lesions on both shins for 2 years. They began as firm red-brown papules and have coalesced into plaques 4 to 7 cm across that are now yellow-brown, shiny and depressed in the center, with prominent telangiectasias visible through the thinned surface and a raised, firm, violaceous border. One plaque on the right shin ulcerated 3 weeks ago after she knocked it against a dishwasher door, and the ulcer has not healed. The lesions are mostly painless but she dislikes their appearance and covers them. She also has background diabetic retinopathy and microalbuminuria. Pedal pulses are normal and sensation to monofilament is intact. A punch biopsy from the border shows layered palisading granulomas arranged horizontally around zones of degenerated collagen extending through the full thickness of the dermis into the subcutis, with plasma cells, scattered multinucleate giant cells and thickened, hyalinized vessel walls, and no mucin pools. She asks whether better glucose control will clear the lesions and how the ulcer should be managed. She also asks whether the plaques could be a sign that her kidneys or eyes are getting worse, and whether a biopsy was really necessary to tell this apart from a fungal infection.',
 labs:[['Hemoglobin A1c','9.2%'],['Urine albumin-creatinine ratio','86 mg/g'],['Biopsy','Palisading granulomas, degenerated collagen, plasma cells'],['Mucin on biopsy','Absent'],['Ankle-brachial index','1.08'],['Monofilament testing','Intact'],['Lesion surface','Atrophic with telangiectasias'],['Lesion border','Raised and violaceous'],['Ulceration','Right shin, after minor trauma'],['Duration','2 years']],
 ask:'What is the diagnosis?',
 c:[
  ['Sarcoidosis', 'Naked granulomas without degenerated collagen.'],
  ['Pretibial myxedema', 'Graves: waxy, nonpitting plaques with mucin.'],
  ['Necrobiosis lipoidica', 'Correct. Necrobiosis lipoidica: shiny yellow-brown atrophic plaques with telangiectasias on the shins, associated with diabetes (microangiopathy). Histology: palisading granulomas around degenerated collagen in layers through the dermis. Ulceration can occur. Treat with topical or intralesional steroids and wound care.'],
  ['Erythema nodosum', 'Tender red nodules without atrophy, septal panniculitis.'],
  ['Stasis dermatitis', 'Brown discoloration of lower legs with venous disease.'],
  ['Diabetic dermopathy', 'Small brown atrophic macules (shin spots), not large yellow plaques.']
 ], a:2,
 k:'Necrobiosis lipoidica: diabetes, yellow-brown atrophic shin plaques with telangiectasias; palisading granulomas around degenerated collagen.'
},
{
 id:'sk70', s:'Skin', d:'Microbiology',
 q:'A 26-year-old soldier returns from a 6-month deployment in rural Afghanistan with a sore on his left forearm. It began 6 weeks ago as a small itchy papule at the site of what he assumed was an insect bite sustained while sleeping in an open barracks, enlarged over 3 weeks into a nodule, then ulcerated. He reports no fever, chills, night sweats or weight loss, and the ulcer itself is painless. Examination shows a 3-cm round ulcer with a clean granulating base, no purulent discharge and a firm, raised, rolled, hyperpigmented border that feels indurated; there are two satellite papules 2 cm proximally and a palpable, nontender epitrochlear node. The nasal and oral mucosae are normal, and there is no hepatosplenomegaly or lymphadenopathy elsewhere. Three courses of oral antibiotics for presumed bacterial infection produced no change. Bacterial, mycobacterial and fungal cultures from the ulcer edge are negative. A dermal scraping from the indurated border, stained with Giemsa, shows macrophages distended by numerous small oval organisms 2 to 4 µm across, each containing a nucleus and a smaller rod-shaped kinetoplast; polymerase chain reaction identifies the species, and the infectious disease service discusses whether local or systemic therapy is needed and whether mucosal spread is a risk. He asks whether the ulcer will heal on its own, whether it can spread to his nose or throat later, and whether he should warn colleagues still deployed at the same base.',
 labs:[['Temperature','36.9°C'],['Ulcer','3 cm, painless, rolled border'],['Bacterial culture','No growth'],['Mycobacterial culture','No growth at 6 weeks'],['Fungal culture','No growth'],['Giemsa stain','Amastigotes within macrophages'],['Kinetoplast','Present'],['PCR','Species identified'],['Hepatosplenomegaly','Absent'],['Response to antibiotics','None']],
 ask:'Which vector transmitted this infection?',
 c:[
  ['The Ixodes tick', 'Lyme, babesia, anaplasma.'],
  ['The sandfly (Phlebotomus or Lutzomyia)', 'Correct. Cutaneous leishmaniasis (L. major, L. tropica in the Old World; L. mexicana, L. braziliensis in the Americas) is transmitted by sandflies. Promastigotes become amastigotes inside macrophages. Painless ulcer with rolled edges at the bite. Some species cause mucocutaneous destruction; L. donovani causes visceral disease. Treatment: sodium stibogluconate, amphotericin B, miltefosine, or local therapy.'],
  ['The reduviid (kissing) bug', 'Trypanosoma cruzi (Chagas).'],
  ['The Anopheles mosquito', 'Malaria.'],
  ['The blackfly', 'Onchocerca volvulus.'],
  ['The tsetse fly', 'Trypanosoma brucei (sleeping sickness).']
 ], a:1,
 k:'Cutaneous leishmaniasis: sandfly, painless ulcer with rolled border, amastigotes in macrophages; L. braziliensis mucocutaneous.'
}
);

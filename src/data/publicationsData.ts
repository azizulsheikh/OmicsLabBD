import { Publication } from '../types/course';

export const INITIAL_PUBLICATIONS: Publication[] = [
  {
    id: 'pub-01',
    title: 'Integrated Network Pharmacology and Molecular Dynamics Unveil the Multi-Target Mechanism of Bioactive Phytochemicals Against Triple-Negative Breast Cancer',
    authors: 'Abdul Kuddus, Sajib Ghosh, Kazi Fahim, et al.',
    journal: 'Frontiers in Pharmacology',
    year: 2025,
    status: 'Published',
    doi: '10.3389/fphar.2025.1149208',
    impactFactor: '5.6',
    abstract: 'Triple-negative breast cancer (TNBC) remains a formidable therapeutic challenge due to the absence of ER, PR, and HER2 receptors. In this study, we screened 48 bioactive metabolites from indigenous medicinal plants and identified quercetin, luteolin, and kaempferol as key polypharmacological agents. PPI network analysis revealed EGFR, AKT1, and CASP3 as central topological hubs. 100 ns molecular dynamics simulations in GROMACS confirmed thermodynamic stability with MM-PBSA binding energies below -45 kcal/mol.',
    projectDomain: 'Network Pharmacology & CADD',
    graphicalAbstractUrl: '',
    keywords: ['Triple-Negative Breast Cancer', 'Network Pharmacology', 'Molecular Dynamics', 'EGFR', 'Phytochemicals']
  },
  {
    id: 'pub-02',
    title: 'Computational Screening, Density Functional Theory (DFT), and MD Simulations of Novel Thiazole Derivatives as Potent Inhibitors of SARS-CoV-2 Main Protease (Mpro)',
    authors: 'Sajib Ghosh, Abdul Kuddus, Tanvir Ahmed, et al.',
    journal: 'Journal of Biomolecular Structure and Dynamics',
    year: 2024,
    status: 'Published',
    doi: '10.1080/07391102.2024.2189402',
    impactFactor: '4.4',
    abstract: 'SARS-CoV-2 main protease (Mpro) is an indispensable enzyme for viral polyprotein processing. Through virtual screening of synthetic thiazole libraries followed by DFT quantum-chemical calculations (B3LYP/6-311G**), compound 4e exhibited a remarkably narrow HOMO-LUMO gap (ΔE = 3.42 eV) indicative of high chemical reactivity. Molecular docking into the Catalytic Dyad (His41-Cys145) and 100 ns MD trajectory demonstrated stable hydrogen bonding and low RMSD fluctuations.',
    projectDomain: 'CADD & DFT',
    graphicalAbstractUrl: '',
    keywords: ['SARS-CoV-2', 'Mpro Inhibitors', 'DFT Quantum Chemistry', 'HOMO-LUMO', 'Molecular Docking']
  },
  {
    id: 'pub-03',
    title: 'Identification of Prognostic Immune Infiltration Biomarkers in Hepatocellular Carcinoma via Comprehensive TCGA Multi-Omics and Machine Learning Profiling',
    authors: 'Abdul Kuddus, Sajib Ghosh, Nusrat Jahan, et al.',
    journal: 'Scientific Reports (Nature Portfolio)',
    year: 2024,
    status: 'Published',
    doi: '10.1038/s41598-024-58210-9',
    impactFactor: '4.6',
    abstract: 'Hepatocellular carcinoma (HCC) exhibits profound immunological heterogeneity. We mined 374 HCC patient cohorts from TCGA and applied LASSO Cox penalized regression to construct a 5-gene risk signature. CIBERSORT deconvolution indicated that high-risk patients had significantly depleted CD8+ T cells and elevated M2 macrophages. The model achieved an AUC of 0.88 for 3-year overall survival and showed strong drug-response sensitivity to Sorafenib.',
    projectDomain: 'Cancer Bioinformatics',
    graphicalAbstractUrl: '',
    keywords: ['Hepatocellular Carcinoma', 'TCGA', 'TIMER Deconvolution', 'LASSO Regression', 'Biomarkers']
  },
  {
    id: 'pub-04',
    title: 'Microarray Meta-Analysis and Co-Expression Network Analysis (WGCNA) Identify Hub Regulators in Neuropathic Pain Induced by Sciatic Nerve Injury',
    authors: 'Sajib Ghosh, Abdul Kuddus, et al.',
    journal: 'Molecular Neurobiology (Under Review)',
    year: 2026,
    status: 'Under Review',
    impactFactor: '5.1',
    abstract: 'Neuropathic pain involves intricate neuro-immune interactions in dorsal root ganglia. We integrated four independent GEO microarray cohorts (GSE30691, GSE24982, GSE89224) using empirical Bayes meta-analysis. WGCNA clustered 1,240 differentially expressed genes into 7 functional modules, highlighting the cyan module as strongly correlated with tactile allodynia. Key chemokine and microglial activation markers were validated computationally.',
    projectDomain: 'Microarray Data Analysis',
    graphicalAbstractUrl: '',
    keywords: ['Neuropathic Pain', 'WGCNA', 'Microarray Meta-Analysis', 'GEO', 'Hub Genes']
  },
  {
    id: 'pub-05',
    title: 'Discovery of Dual JAK2/STAT3 Phosphorylation Inhibitors from South Asian Medicinal Flora: An In Silico Chemogenomic Investigation',
    authors: 'Abdul Kuddus, Sajib Ghosh, Rafiqul Islam, et al.',
    journal: 'Phytomedicine Plus (Under Review)',
    year: 2026,
    status: 'Under Review',
    impactFactor: '4.2',
    abstract: 'The JAK2/STAT3 signaling cascade is constitutively hyperactivated in myeloproliferative neoplasms and metastatic tumors. By screening 320 ethnobotanical extracts from Bangladesh and Northeast India, we mapped target selectivity against the kinase and SH2 domains. Free energy perturbation and pharmacokinetic profiling identified two diterpenoid leads with zero hERG cardiotoxicity risk.',
    projectDomain: 'CADD & Drug Discovery',
    graphicalAbstractUrl: '',
    keywords: ['JAK2/STAT3', 'Phytomedicine', 'Chemogenomics', 'SH2 Domain', 'In Silico Screening']
  },
  {
    id: 'pub-06',
    title: 'AI-Guided De Novo Molecular Generation of Small Molecule Inhibitors Targeting KRAS-G12D Mutant Oncogene in Pancreatic Adenocarcinoma',
    authors: 'Sajib Ghosh, Abdul Kuddus, Kazi Fahim, et al.',
    journal: 'Journal of Chemical Information and Modeling (Submitted)',
    year: 2026,
    status: 'Submitted',
    impactFactor: '5.8',
    abstract: 'KRAS-G12D has historically been regarded as an undruggable oncogenic driver in pancreatic ductal adenocarcinoma. We implemented a reinforcement learning molecular generative model coupled with 3D equivariant graph neural networks to design novel scaffold binders targeting the switch-II pocket. Generated candidates were filtered for synthetic accessibility (SAscore < 3.5) and validated via microsecond MD simulations.',
    projectDomain: 'AI-Driven Drug Discovery',
    graphicalAbstractUrl: '',
    keywords: ['KRAS-G12D', 'Generative AI', 'De Novo Design', 'Graph Neural Networks', 'Pancreatic Cancer']
  }
];

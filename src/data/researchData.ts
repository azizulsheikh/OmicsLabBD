import { ResearchProject } from '../types/course';

export const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    id: 'proj-1',
    code: 'Project 1',
    title: 'Computer-Aided Drug Design (CADD) & Quantum Chemical Modeling',
    slug: 'cadd',
    domain: 'Structure-Based & Ligand-Based Rational Drug Design',
    description: 'Investigating high-affinity inhibitors of emerging viral enzymes, bacterial multidrug resistance pumps, and kinase targets. Utilizing molecular docking, pharmacophore mapping, DFT electronic structure analysis, and microsecond molecular dynamics.',
    leadResearcher: 'Sajib Ghosh (B.Pharm, M.Pharm)',
    status: 'Active Discovery',
    objectives: [
      'Virtual screening of 100,000+ phytocompound and synthetic library entries against target catalytic active pockets.',
      'Density Functional Theory (DFT) modeling of frontier molecular orbitals (HOMO/LUMO), chemical hardness, and MEP.',
      '100ns to 500ns explicit solvent Molecular Dynamics (MD) simulations in GROMACS to verify dynamic binding stability.',
      'MM-PBSA free energy decomposition to pinpoint key interacting amino acid residues.'
    ],
    toolsUsed: ['AutoDock Vina', 'Schrödinger Suite', 'ORCA / Gaussian', 'GROMACS', 'PyMOL', 'Discovery Studio', 'SwissADME'],
    keyFindings: 'Identified 4 potent dual-target leads against SARS-CoV-2 Mpro and PLpro with calculated binding energies exceeding -9.8 kcal/mol, validated through quantum-mechanical DFT stability.',
    publicationsLinked: ['pub-02', 'pub-05']
  },
  {
    id: 'proj-2',
    code: 'Project 2',
    title: 'Network Pharmacology & Phytochemical Systems Biology',
    slug: 'network-pharmacology',
    domain: 'Polypharmacology of South Asian Medicinal Plants',
    description: 'Systematically deconstructing the holistic medicinal efficacy of traditional Bangladeshi and Ayurvedic herbal formulations against cancer, diabetes, and metabolic syndrome through topological network modeling.',
    leadResearcher: 'Abdul Kuddus (B.Pharm, M.Pharm)',
    status: 'Pre-Clinical Validation',
    objectives: [
      'Comprehensive database mining of phytochemical components using TCMSP, IMPPAT, and SymMap.',
      'Target prediction using SwissTargetPrediction, PharmMapper, and DisGeNET.',
      'Protein-protein interaction (PPI) network construction via STRING API and Cytoscape topological analysis.',
      'Clustering analysis with MCODE and top hub identification with CytoHubba (MCC, Degree, Betweenness).'
    ],
    toolsUsed: ['Cytoscape 3.10', 'CytoHubba', 'STRING Database', 'TCMSP', 'Metascape', 'SwissTargetPrediction'],
    keyFindings: 'Decoded the polypharmacological network of 3 indigenous Bangladeshi medicinal plants against Triple-Negative Breast Cancer, confirming EGFR, AKT1, and CASP3 as essential therapeutic axes.',
    publicationsLinked: ['pub-01', 'pub-05']
  },
  {
    id: 'proj-3',
    code: 'Project 3',
    title: 'Cancer Bioinformatics & Multi-Omics Precision Oncology',
    slug: 'cancer-bioinformatics',
    domain: 'Genomic, Epigenomic, and Transcriptomic Biomarker Discovery',
    description: 'Mining massive cohorts from The Cancer Genome Atlas (TCGA), ICGC, and GEO to uncover diagnostic biomarkers, immune checkpoint evasion patterns, and targeted drug response profiles in solid tumors.',
    leadResearcher: 'Abdul Kuddus & Sajib Ghosh',
    status: 'Computational Modeling',
    objectives: [
      'Pan-cancer differential expression and clinical survival analysis (Kaplan-Meier, univariate & multivariate Cox).',
      'Tumor microenvironment deconvolution using TIMER2.0, CIBERSORT, and ESTIMATE algorithms.',
      'Genomic alteration mapping, tumor mutational burden (TMB), and microsatellite instability (MSI).',
      'Drug sensitivity prediction against 1,000+ FDA-approved and investigational antineoplastic agents via GDSC.'
    ],
    toolsUsed: ['R Bioconductor', 'TCGA / cBioPortal', 'TIMER 2.0', 'CIBERSORTx', 'GEPIA2', 'UALCAN'],
    keyFindings: 'Constructed an externally validated 5-gene immunological risk score in Hepatocellular Carcinoma that accurately predicts both overall patient survival and Sorafenib therapeutic responsiveness.',
    publicationsLinked: ['pub-03', 'pub-06']
  },
  {
    id: 'proj-4',
    code: 'Project 4',
    title: 'Microarray Data Analysis & Transcriptomic Meta-Profiling',
    slug: 'microarray',
    domain: 'High-Throughput Expression Meta-Analysis',
    description: 'Re-analyzing and integrating historical and modern microarray datasets from the NCBI Gene Expression Omnibus (GEO) to identify conserved molecular pathways across autoimmune diseases, neurological disorders, and infections.',
    leadResearcher: 'Sajib Ghosh & IT Team',
    status: 'Data Pipeline Phase',
    objectives: [
      'Cross-platform probe ID mapping, RMA normalization, and quality control auditing.',
      'Empirical Bayes differential expression modeling via limma with stringent false discovery rate (FDR) control.',
      'Weighted Gene Co-expression Network Analysis (WGCNA) for module-trait clinical correlation.',
      'Meta-analytic integration of multi-cohort expression profiles to overcome single-study statistical power limits.'
    ],
    toolsUsed: ['R limma', 'WGCNA', 'GEOquery', 'Bioconductor', 'ClusterProfiler', 'pheatmap'],
    keyFindings: 'Identified 14 cross-study validated co-expression modules underlying sciatic nerve neuropathic pain pathology, uncovering previously unrecognized neuroinflammatory cytokine cascades.',
    publicationsLinked: ['pub-04']
  }
];

import { ResearchProject } from '../types/course';

export const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    id: 'proj-1',
    code: 'Project 01',
    title: 'Cancer Bioinformatics',
    slug: 'project-01',
    domain: 'Oncogenomics & Transcriptomic Biomarker Discovery',
    description:
      'Comprehensive multi-omics investigation of solid tumor cohorts using high-throughput transcriptomic, genomic, and clinical survival datasets to identify prognostic biomarkers and therapeutic vulnerabilities.',
    leadResearcher: 'Ruhul Kuddus Shiddiky',
    members: [
      'Sajib Ghosh',
      'Md. Mongurul karim Rupom',
      'Ismail Hossain Ashik',
      'Md Ruhul Amin Piyas',
      'Al-amin Islam Apel',
      'F M Al-Amin Kaisar'
    ],
    status: 'Active Discovery',
    objectives: [
      'Differential gene expression profiling and prognostic biomarker discovery across TCGA and GEO cancer cohorts.',
      'Kaplan-Meier survival modeling and univariate/multivariate Cox proportional hazards regression.',
      'Tumor immune microenvironment deconvolution using TIMER2.0, CIBERSORT, and ESTIMATE.',
      'Functional pathway enrichment (GO, KEGG, GSEA) and therapeutic target validation.'
    ],
    toolsUsed: ['R Bioconductor', 'TCGA / cBioPortal', 'GEPIA2', 'TIMER 2.0', 'UALCAN', 'Cytoscape'],
    keyFindings:
      'Identified key oncogenic hub genes correlated with immune infiltration and patient survival outcomes across aggressive carcinoma subtypes.',
    publicationsLinked: ['pub-04']
  },
  {
    id: 'proj-2',
    code: 'Project 02',
    title: 'Cancer Bioinformatics',
    slug: 'project-02',
    domain: 'Multi-Omics Modeling & Prognostic Risk Stratification',
    description:
      'Focused computational oncology pipeline characterizing somatic mutation landscapes, immune checkpoint regulation, and small-molecule drug sensitivity profiles in human malignancies.',
    leadResearcher: 'Ruhul Kuddus Shiddiky',
    members: [
      'Sajib Ghosh',
      'Ismail Hossain Ashik',
      'Abdul Ahad'
    ],
    status: 'Computational Modeling',
    objectives: [
      'Integrative multi-cohort screening of differentially expressed oncogenic drivers.',
      'Somatic mutation profiling, copy number variation (CNV), and promoter methylation analysis.',
      'Protein-protein interaction (PPI) network topology and core module identification.',
      'Chemotherapeutic and targeted drug sensitivity correlation via GDSC and CTRP databases.'
    ],
    toolsUsed: ['R / DESeq2', 'cBioPortal', 'STRING API', 'CytoHubba', 'GDSC', 'Survival R Package'],
    keyFindings:
      'Uncovered novel prognostic gene signatures predictive of targeted therapy responsiveness and immune checkpoint blockade efficacy.',
    publicationsLinked: []
  },
  {
    id: 'proj-3',
    code: 'Project 03',
    title: 'Systematic Pan-cancer Characterization',
    slug: 'project-03',
    domain: 'Pan-Cancer Multi-Omics & Tumor Immune Microenvironment',
    description:
      'Systematic characterization of oncogenic pathways and molecular regulators across 33+ human cancer types in The Cancer Genome Atlas (TCGA), linking genomic instability with tumor immunology.',
    leadResearcher: 'Ruhul Kuddus Shiddiky',
    members: [
      'Sajib Ghosh',
      'Tithipriya Debnath',
      'Md Ruhul Amin Piyas',
      'Farjana Yesmin Heya',
      'Md Shahriar Shuvo'
    ],
    status: 'Active Discovery',
    objectives: [
      'Pan-cancer expression profiling across 33 TCGA tumor types and GTEx normal tissue repositories.',
      'Correlation with Tumor Mutational Burden (TMB), Microsatellite Instability (MSI), and neoantigen load.',
      'Single-cell RNA-seq (scRNA-seq) validation of cell-type-specific expression in the tumor microenvironment.',
      'Pan-cancer clinical prognosis stratification (OS, DSS, DFI, PFI) and epigenetic regulation mapping.'
    ],
    toolsUsed: ['TCGA Pan-Cancer Atlas', 'GTEx', 'UCSCXenaShiny', 'TIMER 2.0', 'TISIDB', 'Seurat'],
    keyFindings:
      'Established a pan-cancer immunological and prognostic landscape demonstrating conserved biomarker utility across multiple solid tumors.',
    publicationsLinked: []
  },
  {
    id: 'proj-4',
    code: 'Project 04',
    title: 'Network Pharmacology and System Biology',
    slug: 'project-04',
    domain: 'Ethnopharmacology, Molecular Docking & Systems Pharmacology',
    description:
      'Elucidating multi-compound, multi-target, and multi-pathway mechanisms of bioactive phytocompounds and therapeutic formulations against complex human diseases using network pharmacology and molecular docking.',
    leadResearcher: 'Sajib Ghosh',
    members: [
      'Ruhul Kuddus Shiddiky',
      'Md Ruhul Amin Piyas',
      'Zakirul Islam',
      'Nusrat Jahan',
      'Tithipriya Debnath',
      'Md Shahriar Shuvo'
    ],
    status: 'Pre-Clinical Validation',
    objectives: [
      'Bioactive compound mining and ADMET pharmacokinetic filtering (oral bioavailability and drug-likeness).',
      'Target fishing and disease target intersection mapping via SwissTargetPrediction, GeneCards, and DisGeNET.',
      'Compound-Target-Pathway network construction in Cytoscape and PPI hub gene identification.',
      'Molecular docking and DFT/MD verification of core phytocompounds against top hub protein receptors.'
    ],
    toolsUsed: ['Cytoscape 3.10', 'CytoHubba', 'STRING Database', 'SwissTargetPrediction', 'AutoDock Vina', 'DAVID / Metascape'],
    keyFindings:
      'Decoded key polypharmacological signaling axes and validated high-affinity bioactive ligands targeting central inflammatory and oncogenic hub proteins.',
    publicationsLinked: ['pub-01', 'pub-05']
  },
  {
    id: 'proj-5',
    code: 'Project 05',
    title: 'Microarray Data Analysis and Cancer Bioinformatics',
    slug: 'project-05',
    domain: 'Microarray Transcriptomics, Diagnostic Biomarkers & Immune Infiltration',
    description:
      'Integrative bioinformatic re-analysis of high-throughput NCBI GEO microarray datasets and cancer transcriptomes to identify robust differentially expressed genes, co-expression networks, and diagnostic biomarkers.',
    leadResearcher: 'Sajib Ghosh',
    members: [
      'Marina Yesmin',
      'Izazul Anik',
      'Israt Jahan Ela',
      'Raihanul Huda'
    ],
    status: 'Data Pipeline Phase',
    objectives: [
      'Multi-cohort GEO microarray data retrieval, background correction, RMA normalization, and batch effect removal.',
      'Empirical Bayes differential expression modeling using R limma with strict FDR thresholds.',
      'Weighted Gene Co-expression Network Analysis (WGCNA) for clinical trait-module correlation.',
      'ROC curve diagnostic evaluation, survival validation, and regulatory miRNA/TF network construction.'
    ],
    toolsUsed: ['R limma', 'GEOquery', 'WGCNA', 'Bioconductor', 'ClusterProfiler', 'pheatmap'],
    keyFindings:
      'Identified cross-cohort conserved diagnostic gene signatures and co-expression modules driving tumor progression and treatment resistance.',
    publicationsLinked: []
  }
];

export interface ProjectAdministratorItem {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
  projects: { id: string; code: string; title: string; domain: string }[];
}

export const PROJECT_ADMINISTRATORS: ProjectAdministratorItem[] = [
  {
    id: 'proj-admin-1',
    name: 'Ruhul Kuddus Shiddiky',
    role: 'Project Administrator',
    avatarUrl: '/assets/aistudio/IMG-20261102-WA0017_d3c0a3fb.jpg',
    projects: RESEARCH_PROJECTS.filter((p) =>
      ['proj-1', 'proj-2', 'proj-3'].includes(p.id)
    ).map((p) => ({
      id: p.id,
      code: p.code,
      title: p.title,
      domain: p.domain
    }))
  },
  {
    id: 'proj-admin-2',
    name: 'Sajib Ghosh',
    role: 'Project Administrator',
    avatarUrl: '/assets/aistudio/IMG-20261102-WA0015_43bd25fe.jpg',
    projects: RESEARCH_PROJECTS.filter((p) =>
      ['proj-4', 'proj-5'].includes(p.id)
    ).map((p) => ({
      id: p.id,
      code: p.code,
      title: p.title,
      domain: p.domain
    }))
  }
];

export interface UniqueProjectMemberItem {
  id: string;
  name: string;
  avatarUrl?: string;
  department?: string;
  institution?: string;
  email?: string;
  researchAreas: string[];
  projects: { id: string; code: string; title: string }[];
  batch: string;
}

const MEMBER_PROFILE_OVERRIDES: Record<
  string,
  {
    avatarUrl?: string;
    department?: string;
    institution?: string;
    email?: string;
    batch?: string;
    researchAreas?: string[];
    extraResearchAreas?: string[];
  }
> = {
  'F M Al-Amin Kaisar': {
    department: 'Pharmacy',
    institution: 'University of Rajshahi',
    email: 'kaisar.ru@gmail.com',
    batch: 'Batch 01',
    researchAreas: ['Cancer Bioinformatics']
  },
  'Md Ruhul Amin Piyas': {
    avatarUrl: 'https://drive.google.com/thumbnail?id=1Ij5ZCNY2fKFbMptRup6B4FUDhNGlB9Mx&sz=w400',
    department: 'Pharmacy',
    institution: 'University of Rajshahi',
    email: 'ruhulaminpiyas@gmail.com',
    batch: 'Batch 01',
    extraResearchAreas: ['Cancer']
  },
  'Md Shahriar Shuvo': {
    avatarUrl: 'https://drive.google.com/thumbnail?id=1ckJfPZbF1ZWpASEpVBRj9d-tGpnB6grC&sz=w400',
    department: 'Pharmacy',
    institution: 'University of Rajshahi',
    email: 'shuvoshahriar558@gmail.com',
    batch: 'Batch 01',
    researchAreas: ['Drug Discovery', 'Network Pharmacology', 'Pan-Cancer', 'Public Health']
  },
  'Tithipriya Debnath': {
    avatarUrl: 'https://drive.google.com/thumbnail?id=1EvFD41_6IEmkbZFlWTEMnHkhS140HRo0&sz=w400',
    department: 'Biochemistry and Molecular Biology',
    institution: 'University of Rajshahi',
    email: 'tithi1638@gmail.com',
    batch: 'First batch (Batch 01)',
    researchAreas: ['Bioinformatics']
  },
  'Marina Yesmin': {
    avatarUrl: 'https://drive.google.com/thumbnail?id=1dQeN7dJNTueho-JcFPZRFublcxHjwunB&sz=w400',
    department: 'Pharmacy',
    institution: 'Manarat International University',
    email: 'marina.yesmin05@gmail.com',
    batch: 'Advanced CADD Drug Discovery',
    researchAreas: ['Bioinformatics', 'Phytochemical research']
  },
  'Farjana Yesmin Heya': {
    avatarUrl: 'https://drive.google.com/thumbnail?id=1lTW06o03ZAydwNTlDYQDqDQQSaD_DcTR&sz=w400',
    department: 'Pharmacy',
    institution: 'University of Rajshahi',
    batch: 'Batch-01',
    researchAreas: ['Pan-cancer characterization', 'Network pharmacology']
  },
  'Md. Mongurul karim Rupom': {
    avatarUrl: 'https://drive.google.com/thumbnail?id=1a8Mabzdh17mf1c5Uj4cpm7Gmi4SHpn-_&sz=w400',
    department: 'Department of Pharmacy',
    institution: 'University of Rajshahi',
    batch: 'Batch-02',
    researchAreas: ['Cancer Bioinformatics', 'Drug Discovery']
  }
};

export const UNIQUE_PROJECT_MEMBERS: UniqueProjectMemberItem[] = (() => {
  const memberMap = new Map<string, UniqueProjectMemberItem>();

  for (const proj of RESEARCH_PROJECTS) {
    for (const memberName of proj.members) {
      const existing = memberMap.get(memberName);
      if (existing) {
        if (!existing.researchAreas.includes(proj.domain)) {
          existing.researchAreas.push(proj.domain);
        }
        existing.projects.push({
          id: proj.id,
          code: proj.code,
          title: proj.title
        });
      } else {
        memberMap.set(memberName, {
          id: `member-${memberMap.size + 1}`,
          name: memberName,
          researchAreas: [proj.domain],
          projects: [
            {
              id: proj.id,
              code: proj.code,
              title: proj.title
            }
          ],
          batch: 'To be updated'
        });
      }
    }
  }

  return Array.from(memberMap.values()).map((member) => {
    const override = MEMBER_PROFILE_OVERRIDES[member.name];
    if (!override) return member;
    let combinedAreas = override.researchAreas ?? member.researchAreas;
    if (override.extraResearchAreas && override.extraResearchAreas.length > 0) {
      combinedAreas = Array.from(
        new Set([...override.extraResearchAreas, ...combinedAreas])
      );
    }
    return {
      ...member,
      avatarUrl: override.avatarUrl ?? member.avatarUrl,
      department: override.department ?? member.department,
      institution: override.institution ?? member.institution,
      email: override.email ?? member.email,
      batch: override.batch ?? member.batch,
      researchAreas: combinedAreas
    };
  });
})();

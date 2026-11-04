import { Course, Publication } from '../types/course';

const STORAGE_KEY = 'omicslab_bd_courses_cache_v2';

// Fallback initial dataset matching OmicsLab-bd curriculum & Admin specification
const FALLBACK_COURSES: Course[] = [
  {
    id: 'omics-101',
    title: 'Comprehensive Bioinformatics & Computational Genomics',
    thumbnailUrl: '',
    thumbnailFileName: 'bioinformatics_genomics_banner.png',
    level: 'Beginner to Intermediate',
    duration: '16 hours',
    totalClasses: 16,
    totalSeats: 35,
    startingDate: '2026-11-25',
    lastDateOfRegistration: '2026-11-20',
    deadline: '2026-11-20',
    courseFee: 95,
    currentPrice: 95,
    originalPrice: 180,
    instructors: 'Abdul Kuddus (B.Pharm, M.Pharm)',
    instructor: 'Abdul Kuddus (B.Pharm, M.Pharm)',
    mode: 'Online Live',
    category: 'Bioinformatics',
    status: 'Ongoing',
    featured: true,
    scheduleFileName: 'Omics101_Class_Schedule.pdf',
    syllabusFileName: 'Omics101_Complete_Syllabus.pdf',
    whyThisCourse:
      'Master biological databases (NCBI, UniProt, Ensembl), pairwise and multiple sequence alignment (BLAST, Clustal Omega), phylogenetic tree construction, Python for biocomputing, and functional annotation pipelines.',
    forWhomThisCourse:
      'Undergraduate and postgraduate students, researchers, and faculty in Pharmacy, Biotechnology, Biochemistry, Microbiology, and Genetic Engineering seeking hands-on genomic analysis skills.',
    fullDescription:
      'Master biological databases (NCBI, UniProt, Ensembl), pairwise and multiple sequence alignment (BLAST, Clustal Omega), phylogenetic tree construction, Python for biocomputing, and functional annotation pipelines.',
    rating: 4.95,
    reviewsCount: 240,
    studentsCount: 580,
    prerequisites: [
      'Foundational knowledge of molecular biology & genetics',
      'Basic computer literacy'
    ],
    syllabus: [
      {
        title: 'Module 1: Biological Databases & Sequence Retrieval',
        lecturesCount: 4,
        duration: '4 hours',
        topics: [
          'NCBI, EMBL, DDBJ structure',
          'UniProt & PDB curation',
          'FASTA/GenBank format parsing in BioPython',
          'Query automation'
        ]
      },
      {
        title: 'Module 2: Sequence Alignment & Phylogenetics',
        lecturesCount: 4,
        duration: '4 hours',
        topics: [
          'Global (Needleman-Wunsch) vs Local (Smith-Waterman)',
          'BLAST algorithms (blastn, blastp, blastx)',
          'Phylogenetic tree inference (Neighbor-Joining, Maximum Likelihood)',
          'MEGA software labs'
        ]
      },
      {
        title: 'Module 3: Structural Bioinformatics & Protein Modeling',
        lecturesCount: 4,
        duration: '4 hours',
        topics: [
          'AlphaFold2 structure prediction',
          'Homology modeling with SWISS-MODEL',
          'Ramachandran plot validation',
          'PyMOL visualization'
        ]
      },
      {
        title: 'Module 4: Functional Genomics & Enrichment',
        lecturesCount: 4,
        duration: '4 hours',
        topics: [
          'Gene Ontology (GO) annotation',
          'KEGG pathway enrichment',
          'DAVID & Metascape pipeline',
          'Manuscript figure generation'
        ]
      }
    ]
  },
  {
    id: 'omics-102',
    title: 'Computer-Aided Drug Design (CADD) & DFT Calculations',
    thumbnailUrl: '',
    thumbnailFileName: 'cadd_dft_training_cover.png',
    level: 'Intermediate to Advanced',
    duration: '18 hours',
    totalClasses: 18,
    totalSeats: 30,
    startingDate: '2026-12-02',
    lastDateOfRegistration: '2026-11-28',
    deadline: '2026-11-28',
    courseFee: 120,
    currentPrice: 120,
    originalPrice: 220,
    instructors: 'Sajib Ghosh (B.Pharm, M.Pharm)',
    instructor: 'Sajib Ghosh (B.Pharm, M.Pharm)',
    mode: 'Online Live',
    category: 'CADD & DFT',
    status: 'Upcoming',
    featured: true,
    scheduleFileName: 'CADD_DFT_Cohort_Schedule.pdf',
    syllabusFileName: 'CADD_DFT_Detailed_Syllabus.pdf',
    whyThisCourse:
      'End-to-end small molecule rational drug design: molecular docking (AutoDock Vina, Schrödinger Glide workflows), ADMET pharmacokinetics, DFT electronic descriptors (Gaussian/ORCA), and Molecular Dynamics simulation analysis.',
    forWhomThisCourse:
      'B.Pharm, M.Pharm, Medicinal Chemistry, Biochemistry, and Computational Chemistry scholars aiming to publish high-impact Q1/Q2 in-silico drug discovery papers.',
    fullDescription:
      'End-to-end small molecule rational drug design: molecular docking (AutoDock Vina, Schrödinger Glide workflows), ADMET pharmacokinetics, DFT electronic descriptors (Gaussian/ORCA), and Molecular Dynamics simulation analysis.',
    rating: 4.98,
    reviewsCount: 310,
    studentsCount: 720,
    prerequisites: [
      'Basic understanding of organic chemistry & medicinal chemistry',
      'Introductory biochemistry'
    ],
    syllabus: [
      {
        title: 'Module 1: Ligand Preparation & Pharmacophore Modeling',
        lecturesCount: 4,
        duration: '4.5 hours',
        topics: [
          'PubChem & Zinc15 virtual screening',
          'Energy minimization (MMFF94, OPLS)',
          'Lipinski Rule of 5 & pkCSM ADMET',
          '3D Pharmacophore generation'
        ]
      },
      {
        title: 'Module 2: Macromolecular Docking & Scoring',
        lecturesCount: 5,
        duration: '5 hours',
        topics: [
          'Grid generation & receptor pocket definition',
          'Rigid vs flexible docking with AutoDock Vina',
          'Non-covalent interaction fingerprinting',
          'Discovery Studio 2D/3D interaction maps'
        ]
      },
      {
        title: 'Module 3: Density Functional Theory (DFT) Quantum Chemistry',
        lecturesCount: 4,
        duration: '4.5 hours',
        topics: [
          'HOMO-LUMO energy gap calculation',
          'Molecular Electrostatic Potential (MEP) surfaces',
          'Global chemical reactivity descriptors',
          'ORCA/Gaussian output interpretation'
        ]
      },
      {
        title: 'Module 4: Molecular Dynamics (MD) Simulation Essentials',
        lecturesCount: 4,
        "duration": "4 hours",
        topics: [
          'GROMACS 100ns trajectory analysis',
          'RMSD, RMSF, Rg, and SASA plots',
          'MM-PBSA/GBSA binding free energy',
          'Publication-ready results writeup'
        ]
      }
    ]
  },
  {
    id: 'omics-103',
    title: 'Network Pharmacology & Systems Biology for Herbal Medicine',
    thumbnailUrl: '',
    thumbnailFileName: 'network_pharmacology_banner.png',
    level: 'All Levels',
    duration: '14 hours',
    totalClasses: 14,
    totalSeats: 40,
    startingDate: '2026-11-18',
    lastDateOfRegistration: '2026-11-15',
    deadline: '2026-11-15',
    courseFee: 105,
    currentPrice: 105,
    originalPrice: 190,
    instructors: 'Abdul Kuddus (B.Pharm, M.Pharm)',
    instructor: 'Abdul Kuddus (B.Pharm, M.Pharm)',
    mode: 'Online Live',
    category: 'Network Pharmacology',
    status: 'Ongoing',
    featured: true,
    scheduleFileName: 'Network_Pharm_Schedule.pdf',
    syllabusFileName: 'Network_Pharm_Syllabus.pdf',
    whyThisCourse:
      'Decipher multi-component, multi-target mechanisms of medicinal phytocompounds against complex human diseases using TCMSP, SwissTargetPrediction, Cytoscape network topological analysis, and molecular verification.',
    forWhomThisCourse:
      'Natural product researchers, pharmacognosy scholars, pharmacology students, and systems biology enthusiasts investigating traditional and herbal therapeutics.',
    fullDescription:
      'Decipher multi-component, multi-target mechanisms of medicinal phytocompounds against complex human diseases using TCMSP, SwissTargetPrediction, Cytoscape network topological analysis, and molecular verification.',
    rating: 4.91,
    reviewsCount: 178,
    studentsCount: 450,
    prerequisites: ['Basic pharmacology & biochemistry background'],
    syllabus: [
      {
        title: 'Module 1: Phytochemical Data Mining & Target Fishing',
        lecturesCount: 4,
        duration: '3.5 hours',
        topics: [
          'TCMSP, IMPPAT & SymMap compound extraction',
          'OB & DL oral bioavailability screening',
          'SwissTargetPrediction & SEA target identification',
          'GeneCards & DisGeNET disease target mapping'
        ]
      },
      {
        title: 'Module 2: Network Construction & Cytoscape Analysis',
        lecturesCount: 4,
        duration: '4 hours',
        topics: [
          'Venn diagram intersection analysis',
          'Herb-Compound-Target-Disease network assembly',
          'CytoHubba top hub gene screening',
          'MCODE molecular cluster detection'
        ]
      },
      {
        title: 'Module 3: Protein-Protein Interaction (PPI) Networks',
        lecturesCount: 3,
        duration: '3.5 hours',
        topics: [
          'STRING database API mapping',
          'Degree, Betweenness, Closeness centrality',
          'Survival & expression verification in GEPIA2'
        ]
      },
      {
        title: 'Module 4: Molecular Docking Validation',
        lecturesCount: 3,
        duration: '3 hours',
        topics: [
          'Validating core active ingredients on key hub proteins',
          'Binding affinity scoring',
          'Final capstone paper draft'
        ]
      }
    ]
  },
  {
    id: 'omics-104',
    title: 'Cancer Bioinformatics & Multi-Omics Precision Oncology',
    thumbnailUrl: '',
    thumbnailFileName: 'cancer_bioinformatics_cover.png',
    level: 'Intermediate',
    duration: '15 hours',
    totalClasses: 15,
    totalSeats: 25,
    startingDate: '2026-12-10',
    lastDateOfRegistration: '2026-12-05',
    deadline: '2026-12-05',
    courseFee: 115,
    currentPrice: 115,
    originalPrice: 210,
    instructors: 'Sajib Ghosh (B.Pharm, M.Pharm)',
    instructor: 'Sajib Ghosh (B.Pharm, M.Pharm)',
    mode: 'Online Live',
    category: 'Cancer Bioinformatics',
    status: 'Upcoming',
    featured: false,
    scheduleFileName: 'Cancer_Bio_Schedule.pdf',
    syllabusFileName: 'Cancer_Bio_Syllabus.pdf',
    whyThisCourse:
      'Harness TCGA (The Cancer Genome Atlas), cBioPortal, and GEO data to identify prognostic biomarkers, somatic mutations, tumor immune infiltration (TIMER, CIBERSORT), and drug sensitivity correlations.',
    forWhomThisCourse:
      'Oncology researchers, molecular biologists, clinical bioinformaticians, and graduate students working on cancer biomarker discovery and immunology.',
    fullDescription:
      'Harness TCGA (The Cancer Genome Atlas), cBioPortal, and GEO data to identify prognostic biomarkers, somatic mutations, tumor immune infiltration (TIMER, CIBERSORT), and drug sensitivity correlations.',
    rating: 4.94,
    reviewsCount: 162,
    studentsCount: 390,
    prerequisites: ['Introductory genetics & oncology concepts'],
    syllabus: [
      {
        title: 'Module 1: TCGA Pan-Cancer Data Mining',
        lecturesCount: 4,
        duration: '4 hours',
        topics: [
          'TCGA clinical and RNA-seq counts retrieval',
          'Survival analysis (Kaplan-Meier, Cox regression)',
          'cBioPortal oncoprint visualization',
          'Tumor stage correlation'
        ]
      },
      {
        title: 'Module 2: Tumor Microenvironment & Immune Infiltration',
        lecturesCount: 4,
        duration: '4 hours',
        topics: [
          'TIMER2.0, ESTIMATE & CIBERSORT algorithms',
          'Immune checkpoint gene correlations',
          'Tumor mutational burden (TMB) calculation',
          'Neoantigen profiling'
        ]
      },
      {
        title: 'Module 3: Biomarker Validation & Drug Response',
        lecturesCount: 4,
        duration: '4 hours',
        topics: [
          'GDSC & CTRP drug sensitivity databases',
          'IC50 prediction with pRRophetic in R',
          'Translational medicine report'
        ]
      }
    ]
  },
  {
    id: 'omics-105',
    title: 'Bulk & Single-Cell RNA-Seq Data Analysis with R & Bioconductor',
    thumbnailUrl: '',
    thumbnailFileName: 'rnaseq_bioconductor_banner.png',
    level: 'Advanced',
    duration: '16 hours',
    totalClasses: 16,
    totalSeats: 30,
    startingDate: '2026-09-20',
    lastDateOfRegistration: '2026-09-15',
    deadline: '2026-09-15',
    courseFee: 125,
    currentPrice: 125,
    originalPrice: 230,
    instructors: 'Kazi Fahim, Lead Bioinformatics IT',
    instructor: 'Kazi Fahim, Lead Bioinformatics IT',
    mode: 'Online Live',
    category: 'RNA-Seq Analysis',
    status: 'Completed',
    featured: false,
    scheduleFileName: 'RNASeq_Schedule.pdf',
    syllabusFileName: 'RNASeq_Syllabus.pdf',
    whyThisCourse:
      'Hands-on FASTQ quality control (FastQC), alignment with STAR/Hisat2, differential expression analysis with DESeq2/edgeR, volcano plots, PCA, and an introduction to Seurat for scRNA-seq clustering.',
    forWhomThisCourse:
      'Transcriptomics researchers, R programmers, next-generation sequencing (NGS) analysts, and thesis students handling bulk or single-cell RNA-seq datasets.',
    fullDescription:
      'Hands-on FASTQ quality control (FastQC), alignment with STAR/Hisat2, differential expression analysis with DESeq2/edgeR, volcano plots, PCA, and an introduction to Seurat for scRNA-seq clustering.',
    rating: 4.97,
    reviewsCount: 215,
    studentsCount: 510,
    prerequisites: [
      'Basic R programming language familiarity',
      'Linux command line basics'
    ],
    syllabus: [
      {
        title: 'Module 1: Raw Sequencing QC & Alignment',
        lecturesCount: 4,
        duration: '4 hours',
        topics: [
          'FastQC & Trimmomatic',
          'Reference genome indexing',
          'Hisat2 & featureCounts',
          'Generating count matrix'
        ]
      },
      {
        title: 'Module 2: DESeq2 Differential Expression',
        lecturesCount: 4,
        duration: '4 hours',
        topics: [
          'Size factor normalization & dispersion estimation',
          'Wald test for DEG discovery',
          'Volcano plots & heatmap visualization',
          'Batch effect correction with ComBat'
        ]
      },
      {
        title: 'Module 3: Single-Cell RNA-Seq Introduction',
        lecturesCount: 4,
        duration: '4 hours',
        topics: [
          '10x Genomics data structure',
          'Seurat object initialization & filtering',
          'UMAP/t-SNE cell clustering',
          'Marker gene discovery'
        ]
      }
    ]
  },
  {
    id: 'omics-106',
    title: 'AI-Driven Drug Discovery & Deep Learning in Molecular Design',
    thumbnailUrl: '',
    thumbnailFileName: 'ai_drug_discovery_banner.png',
    level: 'Intermediate',
    duration: '12 hours',
    totalClasses: 12,
    totalSeats: 35,
    startingDate: '2026-08-15',
    lastDateOfRegistration: '2026-08-10',
    deadline: '2026-08-10',
    courseFee: 90,
    currentPrice: 90,
    originalPrice: 170,
    instructors: 'Abdul Kuddus & Sajib Ghosh',
    instructor: 'Abdul Kuddus & Sajib Ghosh',
    mode: 'Online Live',
    category: 'AI-Driven Drug Discovery',
    status: 'Completed',
    featured: false,
    scheduleFileName: 'AI_Drug_Discovery_Schedule.pdf',
    syllabusFileName: 'AI_Drug_Discovery_Syllabus.pdf',
    whyThisCourse:
      'Explore QSAR machine learning models, SMILES molecular featurization with RDKit, Graph Neural Networks (GNNs) for bioactivity prediction, and generative AI for de-novo small molecule design.',
    forWhomThisCourse:
      'Computational chemists, pharmacy students, bioinformaticians, and AI/ML enthusiasts looking to apply Python, RDKit, and deep learning to drug discovery.',
    fullDescription:
      'Explore QSAR machine learning models, SMILES molecular featurization with RDKit, Graph Neural Networks (GNNs) for bioactivity prediction, and generative AI for de-novo small molecule design.',
    rating: 4.89,
    reviewsCount: 130,
    studentsCount: 380,
    prerequisites: ['Basic genetics', 'Basic spreadsheet or Python skills'],
    syllabus: [
      {
        title: 'Module 1: Cheminformatics & RDKit Featurization',
        lecturesCount: 4,
        duration: '4 hours',
        topics: [
          'SMILES & SMARTS molecular representation',
          'Morgan fingerprints & MACCS keys',
          'ChEMBL bioactivity curation in Python'
        ]
      },
      {
        title: 'Module 2: QSAR Machine Learning Models',
        lecturesCount: 4,
        duration: '4 hours',
        topics: [
          'Random Forest & XGBoost pIC50 regression',
          'ROC-AUC & R2 model validation',
          'SHAP molecular feature importance'
        ]
      },
      {
        title: 'Module 3: Deep Generative Models for Ligands',
        lecturesCount: 4,
        duration: '4 hours',
        topics: [
          'Graph Neural Networks (GNN) for ADMET',
          'De-novo ligand generation & docking verification',
          'Manuscript preparation'
        ]
      }
    ]
  }
];

function getLocalCache(): Course[] {
  try {
    const cached = localStorage.getItem(STORAGE_KEY);
    if (cached) {
      return JSON.parse(cached);
    }
  } catch (e) {
    // Ignore storage errors
  }
  return FALLBACK_COURSES;
}

function setLocalCache(courses: Course[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
  } catch (e) {
    // Ignore
  }
}

export const CourseAPI = {
  async getCourses(): Promise<Course[]> {
    try {
      const res = await fetch('/api/courses');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setLocalCache(data);
          return data;
        }
      }
    } catch (err) {
      console.warn('API fetch failed, reading from local fallback cache:', err);
    }
    return getLocalCache();
  },

  async getCourseById(id: string): Promise<Course | null> {
    try {
      const res = await fetch(`/api/courses/${encodeURIComponent(id)}`);
      if (res.ok) {
        return await res.json();
      }
    } catch (err) {
      console.warn('API single course fetch failed, checking cache:', err);
    }
    const courses = getLocalCache();
    return courses.find((c) => c.id === id) || null;
  },

  async createCourse(course: Omit<Course, 'id'> & { id?: string }): Promise<Course> {
    const payload = {
      ...course,
      id: course.id || `omics-${Date.now().toString(36)}`,
      status: course.status || 'Upcoming'
    };

    try {
      const res = await fetch('/api/courses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const created = await res.json();
        const existing = getLocalCache();
        setLocalCache([created, ...existing]);
        return created;
      }
    } catch (err) {
      console.warn('API create failed, saving to local cache:', err);
    }

    // Client fallback
    const newCourse = payload as Course;
    const existing = getLocalCache();
    setLocalCache([newCourse, ...existing]);
    return newCourse;
  },

  async updateCourse(id: string, updates: Partial<Course>): Promise<Course> {
    try {
      const res = await fetch(`/api/courses/${encodeURIComponent(id)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      if (res.ok) {
        const updated = await res.json();
        const existing = getLocalCache();
        const index = existing.findIndex((c) => c.id === id);
        if (index !== -1) {
          existing[index] = updated;
          setLocalCache(existing);
        }
        return updated;
      }
    } catch (err) {
      console.warn('API update failed, updating local cache:', err);
    }

    const existing = getLocalCache();
    const index = existing.findIndex((c) => c.id === id);
    if (index !== -1) {
      const updated = { ...existing[index], ...updates };
      existing[index] = updated;
      setLocalCache(existing);
      return updated;
    }
    throw new Error('Course not found');
  },

  async deleteCourse(id: string): Promise<boolean> {
    try {
      const res = await fetch(`/api/courses/${encodeURIComponent(id)}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        const existing = getLocalCache();
        setLocalCache(existing.filter((c) => c.id !== id));
        return true;
      }
    } catch (err) {
      console.warn('API delete failed, updating local cache:', err);
    }

    const existing = getLocalCache();
    setLocalCache(existing.filter((c) => c.id !== id));
    return true;
  },

  resetDefaults(): Course[] {
    setLocalCache(FALLBACK_COURSES);
    return FALLBACK_COURSES;
  }
};

export interface AdminStudentRecord {
  id: string;
  name: string;
  email: string;
  phone?: string;
  courseId?: string;
  courseTitle: string;
  status: 'Enroll' | 'Current' | 'Alumni';
  paymentMethod?: string;
  joinedDate: string;
}

export interface AdminResearcherRecord {
  id: string;
  name: string;
  project: string;
  role: string;
  status: 'Current' | 'Completed';
}

export interface DatabaseStatusInfo {
  engine: 'mysql' | 'json-local';
  connected: boolean;
  host: string;
  database: string;
  error?: string | null;
  counts: {
    courses: number;
    students: number;
    publications: number;
    researchers: number;
  };
}

export const StudentAPI = {
  async getStudents(): Promise<AdminStudentRecord[]> {
    try {
      const res = await fetch('/api/students');
      if (res.ok) {
        return await res.json();
      }
    } catch (err) {
      console.warn('Failed to fetch students from API:', err);
    }
    return [];
  },

  async createStudent(student: Omit<AdminStudentRecord, 'id'>): Promise<AdminStudentRecord | null> {
    try {
      const res = await fetch('/api/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(student)
      });
      if (res.ok) {
        return await res.json();
      }
    } catch (err) {
      console.warn('Failed to create student via API:', err);
    }
    return null;
  },

  async enrollStudent(payload: {
    fullName: string;
    email: string;
    phone?: string;
    courseId: string;
    courseTitle: string;
    paymentMethod: string;
  }): Promise<AdminStudentRecord | null> {
    try {
      const res = await fetch('/api/enrollments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        return await res.json();
      }
    } catch (err) {
      console.warn('Failed to enroll student via API:', err);
    }
    return null;
  },

  async updateStudent(id: string, updates: Partial<AdminStudentRecord>): Promise<AdminStudentRecord | null> {
    try {
      const res = await fetch(`/api/students/${encodeURIComponent(id)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      if (res.ok) {
        return await res.json();
      }
    } catch (err) {
      console.warn('Failed to update student via API:', err);
    }
    return null;
  },

  async deleteStudent(id: string): Promise<boolean> {
    try {
      const res = await fetch(`/api/students/${encodeURIComponent(id)}`, {
        method: 'DELETE'
      });
      return res.ok;
    } catch (err) {
      console.warn('Failed to delete student via API:', err);
      return false;
    }
  }
};

export const PublicationAPI = {
  async getPublications(): Promise<Publication[]> {
    try {
      const res = await fetch('/api/publications');
      if (res.ok) {
        return await res.json();
      }
    } catch (err) {
      console.warn('Failed to fetch publications from API:', err);
    }
    return [];
  },

  async updatePublication(id: string, updates: Partial<Publication>): Promise<Publication | null> {
    try {
      const res = await fetch(`/api/publications/${encodeURIComponent(id)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      if (res.ok) {
        return await res.json();
      }
    } catch (err) {
      console.warn('Failed to update publication via API:', err);
    }
    return null;
  }
};

export const ResearcherAPI = {
  async getResearchers(): Promise<AdminResearcherRecord[]> {
    try {
      const res = await fetch('/api/researchers');
      if (res.ok) {
        return await res.json();
      }
    } catch (err) {
      console.warn('Failed to fetch researchers from API:', err);
    }
    return [];
  },

  async updateResearcher(id: string, updates: Partial<AdminResearcherRecord>): Promise<AdminResearcherRecord | null> {
    try {
      const res = await fetch(`/api/researchers/${encodeURIComponent(id)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      if (res.ok) {
        return await res.json();
      }
    } catch (err) {
      console.warn('Failed to update researcher via API:', err);
    }
    return null;
  }
};

export const DatabaseAPI = {
  async getStatus(): Promise<DatabaseStatusInfo | null> {
    try {
      const res = await fetch('/api/db-status');
      if (res.ok) {
        return await res.json();
      }
    } catch (err) {
      console.warn('Failed to fetch DB status:', err);
    }
    return null;
  }
};


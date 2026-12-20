import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  deleteDoc,
  query,
  where
} from 'firebase/firestore';
import {
  db,
  auth,
  googleProvider,
  signInWithPopup,
  signOut,
  isFirebaseUserAdmin,
  handleFirestoreError,
  OperationType
} from '../firebase';
import { Course, Publication } from '../types/course';
import { INITIAL_PUBLICATIONS } from '../data/publicationsData';
import firebaseConfig from '../../firebase-applet-config.json';

const STORAGE_KEY = 'omicslab_bd_courses_cache_v5';
const LEGACY_CACHE_KEYS = [
  'omicslab_bd_courses_cache_v5',
  'omicslab_bd_courses_cache_v4',
  'omicslab_bd_courses_cache_v3'
];

export const FALLBACK_COURSES: Course[] = [
  {
    id: 'advanced-cadd-quantum-computatio-mxrerxl8',
    title: 'Batch 04: Advanced CADD & Quantum Computation',
    thumbnailUrl: '/assets/aistudio/image-3760fb79.png',
    thumbnailFileName: 'image-3760fb79.png',
    level: 'Intermediate to Advanced',
    duration: '6 Days (Practical Hands-on)',
    totalClasses: 6,
    totalSeats: 30,
    startingDate: '2026-12-18',
    lastDateOfRegistration: '',
    deadline: '',
    courseFee: 2490,
    studentFee: 2490,
    professionalFee: 2990,
    currentPrice: 2490,
    originalPrice: 2990,
    instructors: 'Ruhul Kuddus Shiddiky & Sajib Ghosh',
    instructor: 'Ruhul Kuddus Shiddiky & Sajib Ghosh',
    mode: 'Online Live',
    category: 'CADD & DFT',
    status: 'Ongoing',
    featured: true,
    scheduleFileName: 'Course_Module_4th_Batch.pdf',
    scheduleFileUrl: '/assets/aistudio/Course_Module_4th_Batch_177f9c5c.pdf',
    syllabusFileName: 'Course_Module_4th_Batch.pdf',
    syllabusFileUrl: '/assets/aistudio/Course_Module_4th_Batch_177f9c5c.pdf',
    whyThisCourse:
      'A 6-day practical hands-on journey from phytochemical selection to molecular interactions and computational drug discovery: integrated CADD & DFT workflows, phytochemical curation, PASS prediction, protein preparation & homology modelling, molecular docking strategies, Gaussian/GaussView DFT calculations (HOMO-LUMO & MEP), MD simulation analysis (RMSD, RMSF, SASA, Rg, PCA, MM/GBSA & MM/PBSA), and scientific manuscript preparation.\n\nRegistration Form: https://forms.gle/3ZVNA7cBuM6jUoj98',
    forWhomThisCourse:
      'Undergraduate and postgraduate students, researchers, and faculty in Pharmacy, Biochemistry, Biotechnology, Chemistry, and Life Sciences seeking hands-on CADD, DFT, and MD research workflows.\n\nRegister here: https://forms.gle/3ZVNA7cBuM6jUoj98',
    fullDescription:
      'A 6-day practical hands-on journey from phytochemical selection to molecular interactions and computational drug discovery.',
    rating: 4.9,
    reviewsCount: 30,
    studentsCount: 30,
    prerequisites: [
      'Foundational understanding of chemistry & biology',
      'Personal laptop or desktop computer'
    ],
    syllabus: [
      {
        title: 'Class 1: Introduction to Bioinformatics and CADD',
        lecturesCount: 1,
        duration: 'Live Session',
        topics: [
          'Concept and Scope: bioinformatics in biomedical & pharmaceutical research; protein & ligand foundations; CADD workflow stages',
          'Molecular Docking & Protein-Ligand Interactions: binding pockets, docking poses, scoring functions, 2D diagrams & 3D visualization',
          'ADMET, DFT and MD Introduction: pharmacokinetic properties, Density Functional Theory basics, and Molecular Dynamics stability'
        ]
      },
      {
        title: 'Class 2: Phytochemical Selection, Retrieval and PASS Prediction',
        lecturesCount: 1,
        duration: 'Live Session',
        topics: [
          'Literature-based phytochemical retrieval & compound verification (PubChem IDs, formula, SMILES)',
          "Natural-product databases: TCMSP, IMPPAT, BMPPD, and Dr. Duke's Phytochemical & Ethnobotanical Databases",
          'In silico PASS prediction: interpreting Pa and Pi activity scores and prioritizing leads'
        ]
      },
      {
        title: 'Class 3: Protein Selection, Retrieval and Standardization',
        lecturesCount: 1,
        duration: 'Live Session',
        topics: [
          'Protein target selection & retrieval from RCSB PDB; chain, resolution, and binding-site assessment',
          'Protein preparation and standardization: chain selection, hydrogen addition, and binding-site preparation',
          'Homology modelling: sequence retrieval, template alignment, model refinement, and structural validation'
        ]
      },
      {
        title: 'Class 4: Molecular Docking and Post-Docking Analysis',
        lecturesCount: 1,
        duration: 'Live Session',
        topics: [
          'Blind docking, site-specific docking, redocking, ensemble docking, and batch compound screening',
          'Post-docking analysis: hydrogen bonds, hydrophobic, pi-pi, and pi-cation interactions',
          'Generating publication-quality 2D interaction diagrams and 3D protein-ligand binding figures'
        ]
      },
      {
        title: 'Class 5: DFT Calculation and Result Interpretation',
        lecturesCount: 1,
        duration: 'Live Session',
        topics: [
          'Quantum chemistry & DFT fundamentals: functionals, basis sets, and geometry optimization',
          'Hands-on Gaussian and GaussView input preparation, charge, multiplicity, and execution',
          'Extracting HOMO, LUMO, HOMO-LUMO energy gap, and Molecular Electrostatic Potential (MEP) maps'
        ]
      },
      {
        title: 'Class 6: MD Simulation and Manuscript Preparation',
        lecturesCount: 1,
        duration: 'Live Session',
        topics: [
          'MD trajectory analysis: RMSD, RMSF, SASA, radius of gyration (Rg), PCA, MM/GBSA, and MM/PBSA',
          'Literature organization and manuscript sections: Introduction, Methods, Results, Discussion, Conclusion',
          'Scientific figure/table preparation and interactive Q&A session'
        ]
      }
    ]
  },
  {
    id: 'ai-driven-next-generation-vaccin-mxrev7m4',
    title: 'Batch 05: Python Based Next Gen Vaccine Design',
    thumbnailUrl: '/assets/aistudio/image-398985c6.png',
    thumbnailFileName: 'image-398985c6.png',
    level: 'Intermediate',
    duration: 'Live Online Cohort',
    totalClasses: 5,
    totalSeats: 25,
    startingDate: '2027-01-11',
    lastDateOfRegistration: '',
    deadline: '',
    courseFee: 2990,
    studentFee: 2990,
    professionalFee: 3490,
    currentPrice: 2990,
    originalPrice: 3490,
    instructors: 'Pritom Kundu',
    instructor: 'Pritom Kundu',
    mode: 'Online Live',
    category: 'AI & Vaccine Design',
    status: 'Ongoing',
    featured: true,
    scheduleFileName: '',
    scheduleFileUrl: '',
    syllabusFileName: '',
    syllabusFileUrl: '',
    whyThisCourse:
      'Python-Based Vaccine Design: Design Vaccines with Python & AI (5th Batch • Starts 11 Jan 2027). Instructed by Pritom Kundu (B.Pharm, University of Rajshahi; MSc in Drug Design & Discovery, University of Salford, Manchester, UK). Hands-on training combining Python programming and AI workflows for next-generation computational vaccine design.\n\nRegistration Form: https://forms.gle/vWSA1xtxeZcmHD2E7',
    forWhomThisCourse:
      'Students, researchers, and life science graduates in Pharmacy, Biotechnology, Biochemistry, Microbiology, and Bioinformatics interested in Python-based computational vaccinology and AI.\n\nRegister here: https://forms.gle/vWSA1xtxeZcmHD2E7',
    fullDescription:
      'Design Vaccines with Python & AI — 5th Batch live online training led by Pritom Kundu.',
    rating: 4.9,
    reviewsCount: 15,
    studentsCount: 14,
    prerequisites: [
      'Foundational knowledge of biology or immunology',
      'Personal computer with internet access'
    ],
    syllabus: [
      {
        title: 'Module 1: Python Foundations for Computational Vaccinology',
        lecturesCount: 2,
        duration: 'Live Sessions',
        topics: [
          'Python setup and biological sequence handling',
          'Antigen sequence retrieval and screening workflows'
        ]
      },
      {
        title: 'Module 2: Epitope Prediction & Multi-Epitope Vaccine Construction',
        lecturesCount: 3,
        duration: 'Live Sessions',
        topics: [
          'B-cell and T-cell epitope prediction & filtering',
          'Antigenicity, allergenicity, and toxicity assessment',
          'Vaccine construct assembly and physicochemical profiling'
        ]
      },
      {
        title: 'Module 3: AI-Driven Structural Analysis & Manuscript Readiness',
        lecturesCount: 3,
        duration: 'Live Sessions',
        topics: [
          'AI-assisted structural modelling and receptor docking',
          'Immune simulation interpretation',
          'Organizing results and figures for publication'
        ]
      }
    ]
  },
  {
    id: 'hypothetical-protein-annotation-mxretkj3',
    title: 'Batch 06: Hypothetical Protein Annotation',
    thumbnailUrl: '/assets/aistudio/image-72294af6.png',
    thumbnailFileName: 'image-72294af6.png',
    level: 'Intermediate',
    duration: '5 Days (8 Hours Total)',
    totalClasses: 5,
    totalSeats: 30,
    startingDate: '2026-12-24',
    lastDateOfRegistration: '',
    deadline: '',
    courseFee: 1490,
    studentFee: 1490,
    professionalFee: 1990,
    currentPrice: 1490,
    originalPrice: 1990,
    instructors: 'Ruhul Kuddus Shiddiky & Sajib Ghosh',
    instructor: 'Ruhul Kuddus Shiddiky & Sajib Ghosh',
    mode: 'Online Live',
    category: 'Protein Annotation & Docking',
    status: 'Ongoing',
    featured: true,
    scheduleFileName: '6th_Batch_Hypothetical_Protein_Annotation_Course_Module_Updated.pdf',
    scheduleFileUrl: '/assets/aistudio/6th_Batch_Hypothetical_Protein_Annotation_Course_Module_Updated_c9fa551a.pdf',
    syllabusFileName: '6th_Batch_Hypothetical_Protein_Annotation_Course_Module_Updated.pdf',
    syllabusFileUrl: '/assets/aistudio/6th_Batch_Hypothetical_Protein_Annotation_Course_Module_Updated_c9fa551a.pdf',
    whyThisCourse:
      'Next Generation Hypothetical Protein Annotation & Molecular Docking (5-Day Practical Hands-on Course | 8 Hours Total): From protein sequence analysis to functional interpretation and 3D structural characterisation, covering NCBI Protein, ExPASy ProtParam, CELLO/DeepTMHMM/SignalP, CDD/InterPro/SMART, BLASTp/PSI-BLAST, Clustal Omega & MEGA phylogenetics, PSIPRED/SOPMA, SWISS-MODEL/AlphaFold/ColabFold, SAVES/ProSA/GalaxyRefine, CASTp, AutoDock Vina/PyRx docking, GROMACS MD concepts, and scientific manuscript writing.\n\nRegistration Form: https://forms.gle/BwjwX2uf8iw3cHVk6',
    forWhomThisCourse:
      'Students, thesis researchers, and faculty in Pharmacy, Biochemistry, Biotechnology, Microbiology, and Bioinformatics seeking end-to-end hypothetical protein annotation and publication skills.\n\nRegister here: https://forms.gle/BwjwX2uf8iw3cHVk6',
    fullDescription:
      '5-Day Practical Hands-on Course (8 Hours Total): From protein sequence analysis to functional interpretation and 3D structural characterisation.',
    rating: 4.9,
    reviewsCount: 20,
    studentsCount: 30,
    prerequisites: [
      'Basic molecular biology & protein concepts',
      'Personal laptop or desktop computer'
    ],
    syllabus: [
      {
        title: 'Class 1: Sequence Retrieval and Initial Characterisation',
        lecturesCount: 1,
        duration: '2 hours',
        topics: [
          'Protein sequence retrieval from NCBI Protein in FASTA format',
          'Physicochemical property analysis via ExPASy ProtParam (pI, instability index, aliphatic index, GRAVY)',
          'Subcellular localisation, topology & signal peptide prediction (CELLO, DeepTMHMM, SignalP, BUSCA/Hum-mPLoc)'
        ]
      },
      {
        title: 'Class 2: Functional Annotation and Homology Searching',
        lecturesCount: 1,
        duration: '2 hours',
        topics: [
          'Conserved-domain, family & motif analysis (NCBI CDD, InterPro, SMART, GenomeNet)',
          'Sequence homology analysis via NCBI BLASTp & PSI-BLAST against nr and UniProt/Swiss-Prot',
          'Distinguishing computational evidence from experimentally confirmed protein functions'
        ]
      },
      {
        title: 'Class 3: Sequence Alignment, Phylogeny and Secondary Structure',
        lecturesCount: 1,
        duration: '2 hours',
        topics: [
          'Multiple sequence alignment (MSA) with Clustal Omega',
          'Phylogenetic tree construction and bootstrap assessment in MEGA',
          'Secondary structure prediction and comparison using PSIPRED and SOPMA'
        ]
      },
      {
        title: 'Class 4: 3D Structure Modelling, Validation and Research Reporting',
        lecturesCount: 1,
        duration: '2 hours',
        topics: [
          'Tertiary (3D) structure prediction via SWISS-MODEL, HHpred, Phyre2, I-TASSER, and AlphaFold / ColabFold',
          'Structure refinement & quality assessment (GalaxyRefine, SAVES/PROCHECK/ERRAT/Verify3D, ProSA-web)',
          'Functional-site interpretation using ProFunc, CATH-Gene3D, CASTp 3.0, and UCSF Chimera'
        ]
      },
      {
        title: 'Class 5: Molecular Docking, Molecular Dynamics and Manuscript Development',
        lecturesCount: 1,
        duration: 'Live Session',
        topics: [
          'Molecular docking and protein-ligand interaction analysis (AutoDock Vina / PyRx, PyMOL, UCSF Chimera, Discovery Studio)',
          'MD simulation concepts & GROMACS trajectory analysis (RMSD, RMSF, SASA, Rg, DCCM, MM-PBSA/MM-GBSA)',
          'Scientific manuscript writing, preparation, journal selection, and figure formatting'
        ]
      }
    ]
  },
  {
    id: 'batch-03-bioinformatics-systems-biology',
    title: 'Batch 03: Advanced Network Pharmacology and System Biology',
    thumbnailUrl: '',
    thumbnailFileName: '',
    level: 'Intermediate',
    duration: 'Completed Cohort',
    totalClasses: 12,
    totalSeats: 29,
    startingDate: '',
    lastDateOfRegistration: '',
    deadline: '',
    courseFee: 2000,
    studentFee: 2000,
    professionalFee: 3500,
    currentPrice: 2000,
    originalPrice: 3500,
    instructors: 'Ruhul Kuddus Shiddiky & Sajib Ghosh',
    instructor: 'Ruhul Kuddus Shiddiky & Sajib Ghosh',
    mode: 'Online Live',
    category: 'Systems Biology',
    status: 'Completed',
    featured: true,
    scheduleFileName: '',
    scheduleFileUrl: '',
    syllabusFileName: '',
    syllabusFileUrl: '',
    whyThisCourse:
      'Completed OmicsLab-BD Batch 03 cohort archive with 29 verified participants from Bangladeshi universities and institutes, focusing on bioinformatics workflows, systems biology, and research project mentorship.',
    forWhomThisCourse:
      'Cohort archive for Batch 03 participants in Pharmacy, Biotechnology, Biochemistry, Microbiology, and Genetic Engineering.',
    fullDescription: 'Completed OmicsLab-BD Batch 03 training cohort archive (29 participants).',
    rating: 4.9,
    reviewsCount: 29,
    studentsCount: 29,
    prerequisites: ['Foundational life sciences background'],
    syllabus: [
      {
        title: 'Completed Cohort Overview: Bioinformatics & Systems Biology',
        lecturesCount: 12,
        duration: 'Cohort Archive',
        topics: [
          'Biological databases, sequence retrieval, and annotation',
          'Systems biology & network pharmacology analysis',
          'Research manuscript structuring and project evaluation'
        ]
      }
    ]
  },
  {
    id: 'batch-02-cadd-network-pharmacology',
    title: 'Batch 02: Advanced CADD Drug Design and DFT Calculation',
    thumbnailUrl: '',
    thumbnailFileName: '',
    level: 'All Levels',
    duration: 'Completed Cohort',
    totalClasses: 12,
    totalSeats: 38,
    startingDate: '',
    lastDateOfRegistration: '',
    deadline: '',
    courseFee: 3000,
    studentFee: 3000,
    professionalFee: 3500,
    currentPrice: 3000,
    originalPrice: 3500,
    instructors: 'Ruhul Kuddus Shiddiky & Sajib Ghosh',
    instructor: 'Ruhul Kuddus Shiddiky & Sajib Ghosh',
    mode: 'Online Live',
    category: 'CADD & Network Pharmacology',
    status: 'Completed',
    featured: true,
    scheduleFileName: '',
    scheduleFileUrl: '',
    syllabusFileName: '',
    syllabusFileUrl: '',
    whyThisCourse:
      'Completed OmicsLab-BD Batch 02 cohort archive with 38 verified participants across university students and faculty, covering computer-aided drug design, docking, and network pharmacology.',
    forWhomThisCourse: 'Cohort archive for Batch 02 participants across Pharmacy and Life Science disciplines.',
    fullDescription: 'Completed OmicsLab-BD Batch 02 training cohort archive (38 participants).',
    rating: 4.9,
    reviewsCount: 38,
    studentsCount: 38,
    prerequisites: ['Foundational life sciences background'],
    syllabus: [
      {
        title: 'Completed Cohort Overview: CADD & Network Pharmacology',
        lecturesCount: 12,
        duration: 'Cohort Archive',
        topics: [
          'Phytochemical screening and ADMET profiling',
          'Target intersection and PPI network construction',
          'Molecular docking and interaction visualization'
        ]
      }
    ]
  },
  {
    id: 'batch-01-bioinformatics-cadd',
    title: 'Batch 01: Advanced CADD Drug Design and DFT Calculation',
    thumbnailUrl: '',
    thumbnailFileName: '',
    level: 'Beginner to Intermediate',
    duration: 'Completed Cohort',
    totalClasses: 12,
    totalSeats: 31,
    startingDate: '',
    lastDateOfRegistration: '',
    deadline: '',
    courseFee: 2000,
    studentFee: 2000,
    professionalFee: 3500,
    currentPrice: 2000,
    originalPrice: 3500,
    instructors: 'Ruhul Kuddus Shiddiky & Sajib Ghosh',
    instructor: 'Ruhul Kuddus Shiddiky & Sajib Ghosh',
    mode: 'Online Live',
    category: 'Bioinformatics',
    status: 'Completed',
    featured: true,
    scheduleFileName: '',
    scheduleFileUrl: '',
    syllabusFileName: '',
    syllabusFileUrl: '',
    whyThisCourse:
      'Founding OmicsLab-BD Batch 01 cohort archive with 31 verified participants introducing hands-on bioinformatics, computational drug discovery, and collaborative research project training.',
    forWhomThisCourse: 'Cohort archive for Batch 01 participants who pioneered the OmicsLab-BD research community.',
    fullDescription: 'Completed OmicsLab-BD Batch 01 training cohort archive (31 participants).',
    rating: 4.9,
    reviewsCount: 31,
    studentsCount: 31,
    prerequisites: ['Foundational life sciences background'],
    syllabus: [
      {
        title: 'Completed Cohort Overview: Bioinformatics & Drug Discovery',
        lecturesCount: 12,
        duration: 'Cohort Archive',
        topics: [
          'Foundations of bioinformatics databases and sequence analysis',
          'Protein-ligand docking fundamentals',
          'Transition to collaborative research projects'
        ]
      }
    ]
  }
];

export interface AdminStudentRecord {
  id: string;
  userId?: string;
  name: string;
  email: string;
  phone?: string;
  courseId?: string;
  courseTitle: string;
  status: 'Enroll' | 'Current' | 'Alumni';
  paymentMethod?: string;
  senderNumber?: string;
  transactionId?: string;
  joinedDate: string;
}

export interface AdminResearcherRecord {
  id: string;
  name: string;
  project: string;
  role: string;
  status: 'Current' | 'Completed';
}

export const FALLBACK_STUDENTS: AdminStudentRecord[] = [
  { id: 'stu-1', userId: 'seed-stu-1', name: 'Md Shahriar Shuvo', email: 'shuvoshahriar558@gmail.com', phone: '', courseId: 'batch-01-bioinformatics-cadd', courseTitle: 'Batch 01: Advanced CADD Drug Design and DFT Calculation', status: 'Alumni', paymentMethod: 'bKash', senderNumber: '', transactionId: '', joinedDate: '2026-01-15' },
  { id: 'stu-2', userId: 'seed-stu-2', name: 'Tithipriya Debnath', email: 'tithi1638@gmail.com', phone: '', courseId: 'batch-01-bioinformatics-cadd', courseTitle: 'Batch 01: Advanced CADD Drug Design and DFT Calculation', status: 'Alumni', paymentMethod: 'bKash', senderNumber: '', transactionId: '', joinedDate: '2026-01-15' },
  { id: 'stu-3', userId: 'seed-stu-3', name: 'F M Al-Amin Kaisar', email: 'kaisar.ru@gmail.com', phone: '', courseId: 'batch-01-bioinformatics-cadd', courseTitle: 'Batch 01: Advanced CADD Drug Design and DFT Calculation', status: 'Alumni', paymentMethod: 'bKash', senderNumber: '', transactionId: '', joinedDate: '2026-01-15' },
  { id: 'stu-4', userId: 'seed-stu-4', name: 'Md Ruhul Amin Piyas', email: 'ruhulaminpiyas@gmail.com', phone: '', courseId: 'batch-01-bioinformatics-cadd', courseTitle: 'Batch 01: Advanced CADD Drug Design and DFT Calculation', status: 'Alumni', paymentMethod: 'bKash', senderNumber: '', transactionId: '', joinedDate: '2026-01-15' },
  { id: 'stu-5', userId: 'seed-stu-5', name: 'Marina Yesmin', email: 'marina.yesmin05@gmail.com', phone: '', courseId: 'advanced-cadd-quantum-computatio-mxrerxl8', courseTitle: 'Batch 04: Advanced CADD & Quantum Computation', status: 'Current', paymentMethod: 'bKash', senderNumber: '', transactionId: '', joinedDate: '2026-06-01' }
];

export const FALLBACK_RESEARCHERS: AdminResearcherRecord[] = [
  { id: 'res-1', name: 'Ruhul Kuddus Shiddiky', project: 'Project 01: Cancer Bioinformatics', role: 'Project Administrator', status: 'Current' },
  { id: 'res-2', name: 'Sajib Ghosh', project: 'Project 01: Cancer Bioinformatics', role: 'Project Member', status: 'Current' },
  { id: 'res-3', name: 'Md. Mongurul karim Rupom', project: 'Project 01: Cancer Bioinformatics', role: 'Project Member', status: 'Current' },
  { id: 'res-4', name: 'Ismail Hossain Ashik', project: 'Project 01: Cancer Bioinformatics', role: 'Project Member', status: 'Current' },
  { id: 'res-5', name: 'Md Ruhul Amin Piyas', project: 'Project 01: Cancer Bioinformatics', role: 'Project Member', status: 'Current' },
  { id: 'res-6', name: 'Al-amin Islam Apel', project: 'Project 01: Cancer Bioinformatics', role: 'Project Member', status: 'Current' },
  { id: 'res-7', name: 'F M Al-Amin Kaisar', project: 'Project 01: Cancer Bioinformatics', role: 'Project Member', status: 'Current' },
  { id: 'res-8', name: 'Ruhul Kuddus Shiddiky', project: 'Project 02: Cancer Bioinformatics', role: 'Project Administrator', status: 'Current' },
  { id: 'res-9', name: 'Sajib Ghosh', project: 'Project 02: Cancer Bioinformatics', role: 'Project Member', status: 'Current' },
  { id: 'res-10', name: 'Ismail Hossain Ashik', project: 'Project 02: Cancer Bioinformatics', role: 'Project Member', status: 'Current' },
  { id: 'res-11', name: 'Abdul Ahad', project: 'Project 02: Cancer Bioinformatics', role: 'Project Member', status: 'Current' },
  { id: 'res-12', name: 'Ruhul Kuddus Shiddiky', project: 'Project 03: Systematic Pan-cancer Characterization', role: 'Project Administrator', status: 'Current' },
  { id: 'res-13', name: 'Sajib Ghosh', project: 'Project 03: Systematic Pan-cancer Characterization', role: 'Project Member', status: 'Current' },
  { id: 'res-14', name: 'Tithipriya Debnath', project: 'Project 03: Systematic Pan-cancer Characterization', role: 'Project Member', status: 'Current' },
  { id: 'res-15', name: 'Md Ruhul Amin Piyas', project: 'Project 03: Systematic Pan-cancer Characterization', role: 'Project Member', status: 'Current' },
  { id: 'res-16', name: 'Farjana Yesmin Heya', project: 'Project 03: Systematic Pan-cancer Characterization', role: 'Project Member', status: 'Current' },
  { id: 'res-17', name: 'Md Shahriar Shuvo', project: 'Project 03: Systematic Pan-cancer Characterization', role: 'Project Member', status: 'Current' },
  { id: 'res-18', name: 'Sajib Ghosh', project: 'Project 04: Network Pharmacology and System Biology', role: 'Project Administrator', status: 'Current' },
  { id: 'res-19', name: 'Ruhul Kuddus Shiddiky', project: 'Project 04: Network Pharmacology and System Biology', role: 'Project Member', status: 'Current' },
  { id: 'res-20', name: 'Md Ruhul Amin Piyas', project: 'Project 04: Network Pharmacology and System Biology', role: 'Project Member', status: 'Current' },
  { id: 'res-21', name: 'Zakirul Islam', project: 'Project 04: Network Pharmacology and System Biology', role: 'Project Member', status: 'Current' },
  { id: 'res-22', name: 'Nusrat Jahan', project: 'Project 04: Network Pharmacology and System Biology', role: 'Project Member', status: 'Current' },
  { id: 'res-23', name: 'Tithipriya Debnath', project: 'Project 04: Network Pharmacology and System Biology', role: 'Project Member', status: 'Current' },
  { id: 'res-24', name: 'Md Shahriar Shuvo', project: 'Project 04: Network Pharmacology and System Biology', role: 'Project Member', status: 'Current' },
  { id: 'res-25', name: 'Sajib Ghosh', project: 'Project 05: Microarray Data Analysis and Cancer Bioinformatics', role: 'Project Administrator', status: 'Current' },
  { id: 'res-26', name: 'Marina Yesmin', project: 'Project 05: Microarray Data Analysis and Cancer Bioinformatics', role: 'Project Member', status: 'Current' },
  { id: 'res-27', name: 'Izazul Anik', project: 'Project 05: Microarray Data Analysis and Cancer Bioinformatics', role: 'Project Member', status: 'Current' },
  { id: 'res-28', name: 'Israt Jahan Ela', project: 'Project 05: Microarray Data Analysis and Cancer Bioinformatics', role: 'Project Member', status: 'Current' },
  { id: 'res-29', name: 'Raihanul Huda', project: 'Project 05: Microarray Data Analysis and Cancer Bioinformatics', role: 'Project Member', status: 'Current' }
];

function sanitizeId(id: string): string {
  const cleaned = (id || '')
    .replace(/[^a-zA-Z0-9_-]/g, '-')
    .replace(/-+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 120);
  return cleaned || `id-${Date.now().toString(36)}`;
}

function normalizeInstructorName(value?: string): string {
  const cleaned = String(value || '').trim();
  if (!cleaned) return 'OmicsLab-BD Faculty';
  return cleaned.replace(/\bAbdul Kuddus\b/gi, 'Ruhul Kuddus Shiddiky');
}

function harvestCachedMedia(): Map<string, Partial<Course>> {
  const map = new Map<string, Partial<Course>>();
  try {
    for (const key of LEGACY_CACHE_KEYS) {
      const raw = localStorage.getItem(key);
      if (!raw) continue;
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) continue;
      for (const item of parsed) {
        if (!item || typeof item !== 'object' || !item.id) continue;
        const prev = map.get(item.id) || {};
        map.set(item.id, {
          thumbnailUrl: prev.thumbnailUrl || item.thumbnailUrl || '',
          thumbnailFileName: prev.thumbnailFileName || item.thumbnailFileName || '',
          scheduleFileUrl: prev.scheduleFileUrl || item.scheduleFileUrl || '',
          syllabusFileUrl: prev.syllabusFileUrl || item.syllabusFileUrl || ''
        });
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return map;
}

const CANONICAL_BATCH_MAP = new Map<string, Course>(
  FALLBACK_COURSES.map((c) => [c.id, c])
);

function normalizeCoursePricing(c: Course, mediaMap?: Map<string, Partial<Course>>): Course {
  const canonical = CANONICAL_BATCH_MAP.get(c.id);
  const cachedMedia = mediaMap?.get(c.id);

  const normalizedInstructors = canonical
    ? canonical.instructors || canonical.instructor
    : normalizeInstructorName(c.instructors || c.instructor);

  const hasExplicitTiers = typeof c.studentFee === 'number' || typeof c.professionalFee === 'number';
  const rawBaseFee = Number(c.courseFee ?? c.currentPrice) || 0;

  let studentFee = hasExplicitTiers
    ? Number(c.studentFee ?? rawBaseFee) || 3000
    : rawBaseFee >= 500
    ? rawBaseFee
    : 3000;
  let professionalFee = hasExplicitTiers
    ? Number(c.professionalFee ?? studentFee + 500) || 3500
    : 3500;

  let startingDate = c.startingDate || '';
  let status = c.status;

  if (canonical) {
    studentFee = canonical.studentFee ?? studentFee;
    professionalFee = canonical.professionalFee ?? professionalFee;
    startingDate = canonical.startingDate || startingDate;
    status = canonical.status;
  }

  const fullTitle = `${canonical?.title || ''} ${c.title || ''} ${c.id || ''}`;
  const batchMatch = fullTitle.match(/Batch\s*0?([1-6])/i);
  const batchKey = batchMatch
    ? (batchMatch[1].length === 1 ? '0' + batchMatch[1] : batchMatch[1])
    : '';

  const BATCH_STABLE_POSTERS: Record<string, string> = {
    '04': '/assets/aistudio/image-3760fb79.png',
    '05': '/assets/aistudio/image-398985c6.png',
    '06': '/assets/aistudio/image-72294af6.png',
  };

  const BATCH_FALLBACK_POSTERS: Record<string, string> = {
    '01': 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=1200&q=80&auto=format&fit=crop',
    '02': 'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=1200&q=80&auto=format&fit=crop',
    '03': 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=1200&q=80&auto=format&fit=crop',
  };

  // FORCE Ongoing for Batch 04, Batch 05, Batch 06 regardless of Firestore/API source so no course shows Upcoming
  if (
    ['04', '05', '06'].includes(batchKey) ||
    /Batch\s*0?[456]/i.test(fullTitle) ||
    ['advanced-cadd-quantum-computatio-mxrerxl8', 'ai-driven-next-generation-vaccin-mxrev7m4', 'hypothetical-protein-annotation-mxretkj3'].includes(c.id)
  ) {
    status = 'Ongoing';
  } else if (
    ['01', '02', '03'].includes(batchKey) ||
    /Batch\s*0?[123]/i.test(fullTitle) ||
    c.id.startsWith('batch-0')
  ) {
    status = 'Completed';
  }

  const resolvedThumbnail =
    (batchKey && BATCH_STABLE_POSTERS[batchKey])
      ? BATCH_STABLE_POSTERS[batchKey]
      : (c.thumbnailUrl ||
         cachedMedia?.thumbnailUrl ||
         canonical?.thumbnailUrl ||
         (batchKey ? BATCH_FALLBACK_POSTERS[batchKey] : '') ||
         'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=1200&q=80&auto=format&fit=crop');

  return {
    ...c,
    title: canonical ? canonical.title : c.title,
    thumbnailUrl: resolvedThumbnail,
    thumbnailFileName: (batchKey && BATCH_STABLE_POSTERS[batchKey]) ? `image-${batchKey}.png` : (c.thumbnailFileName || cachedMedia?.thumbnailFileName || canonical?.thumbnailFileName || ''),
    scheduleFileName: c.scheduleFileName || canonical?.scheduleFileName || '',
    scheduleFileUrl: c.scheduleFileUrl || cachedMedia?.scheduleFileUrl || canonical?.scheduleFileUrl || '',
    syllabusFileName: c.syllabusFileName || canonical?.syllabusFileName || '',
    syllabusFileUrl: c.syllabusFileUrl || cachedMedia?.syllabusFileUrl || canonical?.syllabusFileUrl || '',
    totalClasses: canonical ? canonical.totalClasses : c.totalClasses,
    totalSeats: (canonical?.title || c.title).includes('Batch 04') || (canonical?.title || c.title).includes('Batch 05') || (canonical?.title || c.title).includes('Batch 06') ? 25 : (canonical ? canonical.totalSeats : c.totalSeats),
    lastDateOfRegistration: (canonical?.title || c.title).includes('Batch 05') ? '2027-01-10' : ((canonical?.title || c.title).includes('Batch 04') || (canonical?.title || c.title).includes('Batch 06')) ? '2026-12-24' : c.lastDateOfRegistration,
    deadline: (canonical?.title || c.title).includes('Batch 05') ? '2027-01-10' : ((canonical?.title || c.title).includes('Batch 04') || (canonical?.title || c.title).includes('Batch 06')) ? '2026-12-24' : c.deadline,
    startingDate,
    status,
    instructors: normalizedInstructors,
    instructor: normalizedInstructors,
    whyThisCourse: canonical ? canonical.whyThisCourse : c.whyThisCourse,
    forWhomThisCourse: canonical ? canonical.forWhomThisCourse : c.forWhomThisCourse,
    syllabus: canonical ? canonical.syllabus : c.syllabus,
    studentFee,
    professionalFee,
    courseFee: studentFee,
    currentPrice: studentFee,
    originalPrice: Math.max(professionalFee, Number(c.originalPrice) >= 500 ? Number(c.originalPrice) : professionalFee)
  };
}

function reconcileCourseList(inputList: Course[]): Course[] {
  const mediaMap = harvestCachedMedia();
  const byId = new Map<string, Course>();

  for (const item of inputList) {
    if (!item || !item.id) continue;
    byId.set(item.id, normalizeCoursePricing(item, mediaMap));
  }

  // Ensure all canonical Batch 01-06 courses always exist in ordered display
  const orderedCanonical = FALLBACK_COURSES.map((canonical) => {
    const found = byId.get(canonical.id);
    return found ? found : normalizeCoursePricing(canonical, mediaMap);
  });

  const extraCourses = Array.from(byId.values()).filter((c) => !CANONICAL_BATCH_MAP.has(c.id));
  return [...orderedCanonical, ...extraCourses];
}

function sanitizeCoursePayload(c: Course): Record<string, unknown> {
  const validId = sanitizeId(c.id);
  const studentFee = Math.min(
    1000000,
    Math.max(0, Number(c.studentFee ?? c.courseFee ?? c.currentPrice) || 3000)
  );
  const professionalFee = Math.min(
    1000000,
    Math.max(0, Number(c.professionalFee) || (studentFee === 3000 ? 3500 : Math.round(studentFee + 500)))
  );
  const status = ['Upcoming', 'Ongoing', 'Completed'].includes(c.status) ? c.status : 'Ongoing';
  return {
    id: validId,
    title: String(c.title || 'Untitled Course').slice(0, 300),
    thumbnailUrl: String(c.thumbnailUrl || '').slice(0, 900000),
    thumbnailFileName: String(c.thumbnailFileName || '').slice(0, 255),
    level: String(c.level || 'All Levels').slice(0, 100),
    duration: String(c.duration || '16 hours').slice(0, 100),
    totalClasses: Math.min(500, Math.max(0, Number(c.totalClasses) || 16)),
    totalSeats: Math.min(10000, Math.max(0, Number(c.totalSeats) || 30)),
    startingDate: String(c.startingDate || '').slice(0, 50),
    lastDateOfRegistration: String(c.lastDateOfRegistration || c.deadline || '').slice(0, 50),
    deadline: String(c.deadline || c.lastDateOfRegistration || '').slice(0, 50),
    courseFee: studentFee,
    studentFee,
    professionalFee,
    currentPrice: studentFee,
    originalPrice: Math.min(1000000, Math.max(professionalFee, Number(c.originalPrice) || Math.round(professionalFee * 1.25))),
    instructors: String(c.instructors || c.instructor || 'OmicsLab-BD Faculty').slice(0, 300),
    instructor: String(c.instructor || c.instructors || 'OmicsLab-BD Faculty').slice(0, 300),
    mode: String(c.mode || 'Online Live').slice(0, 100),
    category: String(c.category || 'Bioinformatics').slice(0, 100),
    status,
    featured: Boolean(c.featured),
    scheduleFileName: String(c.scheduleFileName || '').slice(0, 255),
    scheduleFileUrl: String(c.scheduleFileUrl || '').slice(0, 900000),
    syllabusFileName: String(c.syllabusFileName || '').slice(0, 255),
    syllabusFileUrl: String(c.syllabusFileUrl || '').slice(0, 900000),
    whyThisCourse: String(c.whyThisCourse || c.fullDescription || '').slice(0, 5000),
    forWhomThisCourse: String(c.forWhomThisCourse || '').slice(0, 5000),
    fullDescription: String(c.fullDescription || c.whyThisCourse || '').slice(0, 5000),
    rating: Math.min(5, Math.max(0, Number(c.rating) || 4.9)),
    reviewsCount: Math.min(1000000, Math.max(0, Number(c.reviewsCount) || 15)),
    studentsCount: Math.min(1000000, Math.max(0, Number(c.studentsCount) || 30)),
    prerequisites: Array.isArray(c.prerequisites)
      ? c.prerequisites.slice(0, 20).map((p) => String(p).slice(0, 500))
      : [],
    syllabus: Array.isArray(c.syllabus) ? c.syllabus.slice(0, 25) : []
  };
}

function sanitizeStudentPayload(s: AdminStudentRecord): AdminStudentRecord {
  const validId = sanitizeId(s.id);
  const status = ['Enroll', 'Current', 'Alumni'].includes(s.status) ? s.status : 'Enroll';
  return {
    id: validId,
    userId: String(s.userId || auth.currentUser?.uid || `uid-${validId}`).slice(0, 128),
    name: String(s.name || 'Student').slice(0, 200),
    email: String(s.email || 'student@omicslab-bd.org').slice(0, 254),
    phone: String(s.phone || '').slice(0, 60),
    courseId: String(s.courseId || '').slice(0, 128),
    courseTitle: String(s.courseTitle || 'Bioinformatics Cohort').slice(0, 300),
    status,
    paymentMethod: String(s.paymentMethod || 'bKash').slice(0, 50),
    senderNumber: String(s.senderNumber || '').slice(0, 60),
    transactionId: String(s.transactionId || '').slice(0, 100),
    joinedDate: String(s.joinedDate || new Date().toISOString().slice(0, 10)).slice(0, 40)
  };
}

function sanitizePublicationPayload(p: Publication): Record<string, unknown> {
  const validId = sanitizeId(p.id);
  const status = ['Published', 'Under Review', 'Submitted'].includes(p.status)
    ? p.status
    : 'Published';
  return {
    id: validId,
    title: String(p.title || 'Untitled Manuscript').slice(0, 500),
    authors: String(p.authors || 'OmicsLab-BD Research Group').slice(0, 500),
    journal: String(p.journal || 'Journal of Biomolecular Structure and Dynamics').slice(0, 300),
    year: Math.min(2100, Math.max(1900, Number(p.year) || new Date().getFullYear())),
    status,
    doi: String(p.doi || '').slice(0, 150),
    impactFactor: String(p.impactFactor || '').slice(0, 50),
    abstract: String(p.abstract || '').slice(0, 8000),
    projectDomain: String(p.projectDomain || '').slice(0, 150),
    graphicalAbstractUrl: String(p.graphicalAbstractUrl || '').slice(0, 900000),
    keywords: Array.isArray(p.keywords)
      ? p.keywords.slice(0, 15).map((k) => String(k).slice(0, 100))
      : []
  };
}

function sanitizeResearcherPayload(r: AdminResearcherRecord): AdminResearcherRecord {
  const validId = sanitizeId(r.id);
  const status = ['Current', 'Completed'].includes(r.status) ? r.status : 'Current';
  return {
    id: validId,
    name: String(r.name || 'Researcher').slice(0, 200),
    project: String(r.project || 'Project 1 (CADD)').slice(0, 250),
    role: String(r.role || 'Research Fellow').slice(0, 200),
    status
  };
}

function getLocalCache(): Course[] {
  try {
    const cached = localStorage.getItem(STORAGE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return reconcileCourseList(parsed);
      }
    }
  } catch {
    // Ignore storage errors
  }
  return reconcileCourseList(FALLBACK_COURSES);
}

function setLocalCache(courses: Course[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
  } catch {
    // Ignore
  }
}

const ADMIN_TOKEN_KEY = 'omicslab_admin_token_v1';
const ADMIN_NAME_KEY = 'omicslab_admin_name_v1';

export const AdminAuthAPI = {
  getToken(): string | null {
    try {
      return localStorage.getItem(ADMIN_TOKEN_KEY);
    } catch {
      return null;
    }
  },

  getSavedAdminName(): string {
    if (auth.currentUser?.displayName) {
      return auth.currentUser.displayName;
    }
    try {
      return localStorage.getItem(ADMIN_NAME_KEY) || 'Ruhul Kuddus Shiddiky';
    } catch {
      return 'Ruhul Kuddus Shiddiky';
    }
  },

  setSavedAdminName(name: string) {
    try {
      localStorage.setItem(ADMIN_NAME_KEY, name);
    } catch {}
  },

  getAdminHeaders(includeJson = true): Record<string, string> {
    const headers: Record<string, string> = {};
    if (includeJson) {
      headers['Content-Type'] = 'application/json';
    }
    const token = this.getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
  },

  async loginWithGoogle(): Promise<{
    success: boolean;
    name?: string;
    email?: string;
    error?: string;
  }> {
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      const user = cred.user;
      if (!isFirebaseUserAdmin(user)) {
        await signOut(auth);
        return {
          success: false,
          error: `Account "${user.email}" is not authorized as an Administrator. Please sign in with azizulsheikh2003@gmail.com or omicslabbd@gmail.com.`
        };
      }
      const displayName = user.displayName || 'Ruhul Kuddus Shiddiky';
      try {
        localStorage.setItem(ADMIN_TOKEN_KEY, `firebase-admin-${user.uid}`);
        localStorage.setItem(ADMIN_NAME_KEY, displayName);
      } catch {}

      // Seed initial Firestore collections if empty now that verified Admin is signed in
      await DatabaseAPI.seedFirestoreIfEmpty();

      return {
        success: true,
        name: displayName,
        email: user.email || ''
      };
    } catch (err: any) {
      return {
        success: false,
        error: err?.message || 'Google Sign-In was cancelled or failed.'
      };
    }
  },

  async login(email: string, password: string): Promise<{ success: boolean; name?: string; error?: string }> {
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (res.ok && data.token) {
        try {
          localStorage.setItem(ADMIN_TOKEN_KEY, data.token);
          if (data.admin?.name) {
            localStorage.setItem(ADMIN_NAME_KEY, data.admin.name);
          }
        } catch {}
        return { success: true, name: data.admin?.name || 'Ruhul Kuddus Shiddiky' };
      }
      return { success: false, error: data.error || 'Invalid credentials' };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Network error during login' };
    }
  },

  async verify(): Promise<boolean> {
    if (isFirebaseUserAdmin(auth.currentUser)) {
      return true;
    }
    const token = this.getToken();
    if (!token) return false;
    if (token.startsWith('firebase-admin-')) {
      return isFirebaseUserAdmin(auth.currentUser);
    }
    try {
      const res = await fetch('/api/admin/verify', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        return Boolean(data.authenticated);
      }
      return false;
    } catch {
      return false;
    }
  },

  async logout() {
    try {
      localStorage.removeItem(ADMIN_TOKEN_KEY);
      if (auth.currentUser) {
        await signOut(auth);
      }
    } catch {}
  }
};

export const CourseAPI = {
  async getCourses(): Promise<Course[]> {
    // 1. Primary: Read from Firebase Firestore
    try {
      const snap = await getDocs(collection(db, 'courses'));
      if (!snap.empty) {
        const list = reconcileCourseList(snap.docs.map((d) => d.data() as Course));
        setLocalCache(list);
        return list;
      }
    } catch (err) {
      console.warn('Firestore courses fetch fallback:', err);
    }

    // 2. Secondary: Express API / Local cache
    try {
      const res = await fetch('/api/courses');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          const normalized = reconcileCourseList(data as Course[]);
          setLocalCache(normalized);
          return normalized;
        }
      }
    } catch {
      // Ignore
    }
    return getLocalCache();
  },

  async getCourseById(id: string): Promise<Course | null> {
    const mediaMap = harvestCachedMedia();
    try {
      const snap = await getDoc(doc(db, 'courses', sanitizeId(id)));
      if (snap.exists()) {
        return normalizeCoursePricing(snap.data() as Course, mediaMap);
      }
    } catch {
      // Ignore
    }
    const courses = getLocalCache();
    return courses.find((c) => c.id === id) || null;
  },

  async createCourse(course: Omit<Course, 'id'> & { id?: string }): Promise<Course> {
    const generatedId = sanitizeId(
      course.id ||
        `${(course.title || 'omics')
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .slice(0, 32)}-${Date.now().toString(36)}`
    );
    const fullCourse = sanitizeCoursePayload({
      ...(course as Course),
      id: generatedId,
      status: course.status || 'Upcoming'
    }) as unknown as Course;

    if (isFirebaseUserAdmin(auth.currentUser)) {
      try {
        await setDoc(doc(db, 'courses', fullCourse.id), fullCourse);
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `courses/${fullCourse.id}`);
      }
    }

    try {
      await fetch('/api/courses', {
        method: 'POST',
        headers: AdminAuthAPI.getAdminHeaders(true),
        body: JSON.stringify(fullCourse)
      });
    } catch {
      // Ignore local API error when deployed statically
    }

    const existing = getLocalCache().filter((c) => c.id !== fullCourse.id);
    setLocalCache([fullCourse, ...existing]);
    return fullCourse;
  },

  async updateCourse(id: string, updates: Partial<Course>): Promise<Course> {
    const existingList = await this.getCourses();
    const current = existingList.find((c) => c.id === id) || FALLBACK_COURSES[0];
    const merged = sanitizeCoursePayload({
      ...current,
      ...updates,
      id: sanitizeId(id)
    }) as unknown as Course;

    if (isFirebaseUserAdmin(auth.currentUser)) {
      try {
        await setDoc(doc(db, 'courses', merged.id), merged);
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `courses/${merged.id}`);
      }
    }

    try {
      await fetch(`/api/courses/${encodeURIComponent(id)}`, {
        method: 'PUT',
        headers: AdminAuthAPI.getAdminHeaders(true),
        body: JSON.stringify(merged)
      });
    } catch {}

    const updatedCache = existingList.map((c) => (c.id === id ? merged : c));
    setLocalCache(updatedCache);
    return merged;
  },

  async deleteCourse(id: string): Promise<boolean> {
    const cleanId = sanitizeId(id);
    if (isFirebaseUserAdmin(auth.currentUser)) {
      try {
        await deleteDoc(doc(db, 'courses', cleanId));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `courses/${cleanId}`);
      }
    }

    try {
      await fetch(`/api/courses/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: AdminAuthAPI.getAdminHeaders(false)
      });
    } catch {}

    const existing = getLocalCache();
    setLocalCache(existing.filter((c) => c.id !== id));
    return true;
  },

  resetDefaults(): Course[] {
    setLocalCache(FALLBACK_COURSES);
    return FALLBACK_COURSES;
  }
};

export interface DatabaseStatusInfo {
  engine: 'firebase-firestore' | 'mysql' | 'json-local';
  connected: boolean;
  host: string;
  database: string;
  projectId?: string;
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
    // 1. Primary: Read from Firestore if signed in as verified Admin
    if (isFirebaseUserAdmin(auth.currentUser)) {
      try {
        const snap = await getDocs(collection(db, 'students'));
        if (!snap.empty) {
          return snap.docs.map((d) => d.data() as AdminStudentRecord);
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, 'students');
      }
    }

    // 2. Fallback to Express API
    try {
      const res = await fetch('/api/students', {
        headers: AdminAuthAPI.getAdminHeaders(false)
      });
      if (res.ok) {
        return await res.json();
      }
    } catch {
      // Ignore
    }
    return FALLBACK_STUDENTS;
  },

  async getMyEnrollments(): Promise<AdminStudentRecord[]> {
    const currentUser = auth.currentUser;
    if (!currentUser) return [];
    try {
      const q = query(collection(db, 'students'), where('userId', '==', currentUser.uid));
      const snap = await getDocs(q);
      return snap.docs.map((d) => d.data() as AdminStudentRecord);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'students');
    }
  },

  async lookupEnrollment(queryStr: string): Promise<AdminStudentRecord[]> {
    const results: AdminStudentRecord[] = [];
    // If user is signed in with Firebase Auth, check their own Firestore records first
    if (auth.currentUser) {
      try {
        const own = await this.getMyEnrollments();
        const qLower = queryStr.trim().toLowerCase();
        for (const item of own) {
          if (
            !qLower ||
            item.email.toLowerCase().includes(qLower) ||
            (item.phone && item.phone.toLowerCase().includes(qLower)) ||
            (item.transactionId && item.transactionId.toLowerCase().includes(qLower))
          ) {
            results.push(item);
          }
        }
      } catch {}
    }

    try {
      const res = await fetch(`/api/students/lookup?q=${encodeURIComponent(queryStr)}`);
      if (res.ok) {
        const apiMatches: AdminStudentRecord[] = await res.json();
        for (const m of apiMatches) {
          if (!results.some((r) => r.id === m.id)) {
            results.push(m);
          }
        }
      }
    } catch {}
    return results;
  },

  async createStudent(student: Omit<AdminStudentRecord, 'id'>): Promise<AdminStudentRecord | null> {
    const newId = sanitizeId(`stu-${Date.now().toString(36)}`);
    const record = sanitizeStudentPayload({
      ...student,
      id: newId,
      userId: student.userId || auth.currentUser?.uid || `admin-created-${newId}`
    });

    if (isFirebaseUserAdmin(auth.currentUser)) {
      try {
        await setDoc(doc(db, 'students', record.id), record);
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `students/${record.id}`);
      }
    }

    try {
      const res = await fetch('/api/students', {
        method: 'POST',
        headers: AdminAuthAPI.getAdminHeaders(true),
        body: JSON.stringify(record)
      });
      if (res.ok) {
        return await res.json();
      }
    } catch {}
    return record;
  },

  async enrollStudent(payload: {
    fullName: string;
    email: string;
    phone?: string;
    courseId: string;
    courseTitle: string;
    paymentMethod: string;
    senderNumber?: string;
    transactionId?: string;
  }): Promise<AdminStudentRecord | null> {
    const newId = sanitizeId(`stu-${Date.now().toString(36)}`);
    const currentUser = auth.currentUser;
    const record = sanitizeStudentPayload({
      id: newId,
      userId: currentUser?.uid || `guest-${newId}`,
      name: payload.fullName,
      email: payload.email,
      phone: payload.phone || '',
      courseId: payload.courseId,
      courseTitle: payload.courseTitle,
      status: 'Enroll',
      paymentMethod: payload.paymentMethod || 'bKash',
      senderNumber: payload.senderNumber || payload.phone || '',
      transactionId: payload.transactionId || '',
      joinedDate: new Date().toISOString().slice(0, 10)
    });

    // If user is authenticated with Firebase Auth, write directly to Firestore /students/{id}
    if (currentUser && currentUser.emailVerified) {
      try {
        await setDoc(doc(db, 'students', record.id), record);
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `students/${record.id}`);
      }
    }

    try {
      const res = await fetch('/api/enrollments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        return await res.json();
      }
    } catch {}
    return record;
  },

  async updateStudent(id: string, updates: Partial<AdminStudentRecord>): Promise<AdminStudentRecord | null> {
    const cleanId = sanitizeId(id);
    if (isFirebaseUserAdmin(auth.currentUser)) {
      try {
        const snap = await getDoc(doc(db, 'students', cleanId));
        const existingData = snap.exists()
          ? (snap.data() as AdminStudentRecord)
          : FALLBACK_STUDENTS.find((s) => s.id === cleanId);
        const merged = sanitizeStudentPayload({
          ...(existingData || {
            id: cleanId,
            userId: `uid-${cleanId}`,
            name: updates.name || 'Student',
            email: updates.email || 'student@omicslab-bd.org',
            courseTitle: updates.courseTitle || 'Bioinformatics Cohort',
            status: updates.status || 'Enroll',
            joinedDate: updates.joinedDate || new Date().toISOString().slice(0, 10)
          }),
          ...updates,
          id: cleanId
        });
        await setDoc(doc(db, 'students', cleanId), merged);
        try {
          await fetch(`/api/students/${encodeURIComponent(id)}`, {
            method: 'PUT',
            headers: AdminAuthAPI.getAdminHeaders(true),
            body: JSON.stringify(merged)
          });
        } catch {}
        return merged;
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `students/${cleanId}`);
      }
    }

    try {
      const res = await fetch(`/api/students/${encodeURIComponent(id)}`, {
        method: 'PUT',
        headers: AdminAuthAPI.getAdminHeaders(true),
        body: JSON.stringify(updates)
      });
      if (res.ok) {
        return await res.json();
      }
    } catch {}
    return null;
  },

  async deleteStudent(id: string): Promise<boolean> {
    const cleanId = sanitizeId(id);
    if (isFirebaseUserAdmin(auth.currentUser)) {
      try {
        await deleteDoc(doc(db, 'students', cleanId));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `students/${cleanId}`);
      }
    }

    try {
      const res = await fetch(`/api/students/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: AdminAuthAPI.getAdminHeaders(false)
      });
      return res.ok;
    } catch {
      return isFirebaseUserAdmin(auth.currentUser);
    }
  }
};

export const PublicationAPI = {
  async getPublications(): Promise<Publication[]> {
    try {
      const snap = await getDocs(collection(db, 'publications'));
      if (!snap.empty) {
        return snap.docs.map((d) => { const p = d.data() as Publication; const c = INITIAL_PUBLICATIONS.find((x: any) => x.doi === p.doi || x.journal === p.journal); return { ...p, impactFactor: c?.impactFactor || p.impactFactor }; });
      }
    } catch {
      // Ignore
    }

    try {
      const res = await fetch('/api/publications'); const mergeIF = (pubs:any[]) => pubs.map((p:any)=>{const c=INITIAL_PUBLICATIONS.find((x:any)=>x.doi===p.doi||x.journal===p.journal); return {...p, impactFactor:c?.impactFactor||p.impactFactor};});
      if (res.ok) {
        return mergeIF(await res.json());
      }
    } catch {}
    return INITIAL_PUBLICATIONS;
  },

  async createPublication(pub: Partial<Publication> & { title: string }): Promise<Publication | null> {
    const newId = sanitizeId(pub.id || `pub-${Date.now().toString(36)}`);
    const fullPub = sanitizePublicationPayload({
      ...(pub as Publication),
      id: newId,
      title: pub.title,
      authors: pub.authors || 'OmicsLab-BD Research Group',
      journal: pub.journal || 'Journal of Biomolecular Structure and Dynamics',
      year: Number(pub.year) || new Date().getFullYear(),
      status: pub.status || 'Published',
      abstract: pub.abstract || '',
      keywords: pub.keywords || ['Bioinformatics']
    }) as unknown as Publication;

    if (isFirebaseUserAdmin(auth.currentUser)) {
      try {
        await setDoc(doc(db, 'publications', fullPub.id), fullPub);
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `publications/${fullPub.id}`);
      }
    }

    try {
      await fetch('/api/publications', {
        method: 'POST',
        headers: AdminAuthAPI.getAdminHeaders(true),
        body: JSON.stringify(fullPub)
      });
    } catch {}
    return fullPub;
  },

  async updatePublication(id: string, updates: Partial<Publication>): Promise<Publication | null> {
    const cleanId = sanitizeId(id);
    const list = await this.getPublications();
    const existing = list.find((p) => p.id === id) || INITIAL_PUBLICATIONS[0];
    const merged = sanitizePublicationPayload({
      ...existing,
      ...updates,
      id: cleanId
    }) as unknown as Publication;

    if (isFirebaseUserAdmin(auth.currentUser)) {
      try {
        await setDoc(doc(db, 'publications', cleanId), merged);
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `publications/${cleanId}`);
      }
    }

    try {
      await fetch(`/api/publications/${encodeURIComponent(id)}`, {
        method: 'PUT',
        headers: AdminAuthAPI.getAdminHeaders(true),
        body: JSON.stringify(merged)
      });
    } catch {}
    return merged;
  },

  async deletePublication(id: string): Promise<boolean> {
    const cleanId = sanitizeId(id);
    if (isFirebaseUserAdmin(auth.currentUser)) {
      try {
        await deleteDoc(doc(db, 'publications', cleanId));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `publications/${cleanId}`);
      }
    }

    try {
      const res = await fetch(`/api/publications/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: AdminAuthAPI.getAdminHeaders(false)
      });
      return res.ok;
    } catch {
      return isFirebaseUserAdmin(auth.currentUser);
    }
  }
};

export const ResearcherAPI = {
  async getResearchers(): Promise<AdminResearcherRecord[]> {
    try {
      const snap = await getDocs(collection(db, 'researchers'));
      if (!snap.empty) {
        return snap.docs.map((d) => d.data() as AdminResearcherRecord);
      }
    } catch {}

    try {
      const res = await fetch('/api/researchers');
      if (res.ok) {
        return await res.json();
      }
    } catch {}
    return FALLBACK_RESEARCHERS;
  },

  async createResearcher(researcher: Omit<AdminResearcherRecord, 'id'>): Promise<AdminResearcherRecord | null> {
    const newId = sanitizeId(`res-${Date.now().toString(36)}`);
    const record = sanitizeResearcherPayload({
      ...researcher,
      id: newId
    });

    if (isFirebaseUserAdmin(auth.currentUser)) {
      try {
        await setDoc(doc(db, 'researchers', record.id), record);
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `researchers/${record.id}`);
      }
    }

    try {
      await fetch('/api/researchers', {
        method: 'POST',
        headers: AdminAuthAPI.getAdminHeaders(true),
        body: JSON.stringify(record)
      });
    } catch {}
    return record;
  },

  async updateResearcher(id: string, updates: Partial<AdminResearcherRecord>): Promise<AdminResearcherRecord | null> {
    const cleanId = sanitizeId(id);
    const list = await this.getResearchers();
    const existing = list.find((r) => r.id === id) || FALLBACK_RESEARCHERS[0];
    const merged = sanitizeResearcherPayload({
      ...existing,
      ...updates,
      id: cleanId
    });

    if (isFirebaseUserAdmin(auth.currentUser)) {
      try {
        await setDoc(doc(db, 'researchers', cleanId), merged);
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `researchers/${cleanId}`);
      }
    }

    try {
      await fetch(`/api/researchers/${encodeURIComponent(id)}`, {
        method: 'PUT',
        headers: AdminAuthAPI.getAdminHeaders(true),
        body: JSON.stringify(merged)
      });
    } catch {}
    return merged;
  },

  async deleteResearcher(id: string): Promise<boolean> {
    const cleanId = sanitizeId(id);
    if (isFirebaseUserAdmin(auth.currentUser)) {
      try {
        await deleteDoc(doc(db, 'researchers', cleanId));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `researchers/${cleanId}`);
      }
    }

    try {
      const res = await fetch(`/api/researchers/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: AdminAuthAPI.getAdminHeaders(false)
      });
      return res.ok;
    } catch {
      return isFirebaseUserAdmin(auth.currentUser);
    }
  }
};

export const DatabaseAPI = {
  async seedFirestoreIfEmpty(): Promise<void> {
    if (!isFirebaseUserAdmin(auth.currentUser)) return;

    try {
      const coursesSnap = await getDocs(collection(db, 'courses'));
      if (coursesSnap.empty) {
        for (const c of FALLBACK_COURSES) {
          const sanitized = sanitizeCoursePayload(c);
          await setDoc(doc(db, 'courses', String(sanitized.id)), sanitized);
        }
      } else {
        const mediaMap = harvestCachedMedia();
        for (const docSnap of coursesSnap.docs) {
          const data = docSnap.data() as Course;
          const normalized = normalizeCoursePricing(data, mediaMap);
          const needsUpdate =
            typeof data.studentFee !== 'number' ||
            typeof data.professionalFee !== 'number' ||
            data.studentFee !== normalized.studentFee ||
            data.professionalFee !== normalized.professionalFee ||
            data.status !== normalized.status ||
            (data.startingDate || '') !== (normalized.startingDate || '') ||
            (data.instructors || data.instructor || '') !== (normalized.instructors || '');
          if (needsUpdate) {
            const sanitized = sanitizeCoursePayload(normalized);
            await setDoc(doc(db, 'courses', String(sanitized.id)), sanitized);
          }
        }
      }

      const pubsSnap = await getDocs(collection(db, 'publications'));
      if (pubsSnap.empty) {
        for (const p of INITIAL_PUBLICATIONS) {
          const sanitized = sanitizePublicationPayload(p);
          await setDoc(doc(db, 'publications', String(sanitized.id)), sanitized);
        }
      }

      const resSnap = await getDocs(collection(db, 'researchers'));
      if (resSnap.empty) {
        for (const r of FALLBACK_RESEARCHERS) {
          const sanitized = sanitizeResearcherPayload(r);
          await setDoc(doc(db, 'researchers', sanitized.id), sanitized);
        }
      }

      const stuSnap = await getDocs(collection(db, 'students'));
      if (stuSnap.empty) {
        for (const s of FALLBACK_STUDENTS) {
          const sanitized = sanitizeStudentPayload(s);
          await setDoc(doc(db, 'students', sanitized.id), sanitized);
        }
      }
    } catch (err) {
      console.warn('Firestore initial seed skipped:', err);
    }
  },

  async getStatus(): Promise<DatabaseStatusInfo> {
    const [courses, publications, researchers] = await Promise.all([
      CourseAPI.getCourses(),
      PublicationAPI.getPublications(),
      ResearcherAPI.getResearchers()
    ]);

    return {
      engine: 'firebase-firestore',
      connected: true,
      host: `${firebaseConfig.projectId}.firebaseapp.com`,
      database: firebaseConfig.firestoreDatabaseId,
      projectId: firebaseConfig.projectId,
      error: null,
      counts: {
        courses: courses.length,
        students: FALLBACK_STUDENTS.length,
        publications: publications.length,
        researchers: researchers.length
      }
    };
  },

  getSqlDownloadUrl(): string {
    const token = AdminAuthAPI.getToken();
    return token ? `/api/database/schema.sql?token=${encodeURIComponent(token)}` : '/api/database/schema.sql';
  }
};

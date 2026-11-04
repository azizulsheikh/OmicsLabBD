import { TeamMember } from '../types/course';

export const ADMIN_MEMBERS: TeamMember[] = [
  {
    id: 'admin-1',
    name: 'Abdul Kuddus',
    role: 'Founder & Lead Research Director',
    category: 'Founder',
    credentials: 'B.Pharm, M.Pharm',
    affiliation: 'Department of Pharmacy & OmicsLab-bd Research Hub',
    bio: 'Pioneering computational pharmacologist and bioinformatician in Bangladesh with extensive peer-reviewed publications spanning network pharmacology, computational oncogenomics, and ethnobotanical drug discovery. Passionate about empowering South Asian researchers with high-throughput bio-computing skills.',
    speech: 'Our mission at OmicsLab-bd is simple yet transformative: to bridge the gap between biological curiosity and dry-lab computational discovery. We empower aspiring scientists with hands-on computational workflows, reproducible pipelines, and real research mentoring from data to breakthrough discovery.',
    researchFocus: ['Network Pharmacology', 'Cancer Bioinformatics', 'Transcriptomics', 'Phytochemistry'],
    publicationsCount: 28,
    email: 'abdul.kuddus@omicslab-bd.org'
  },
  {
    id: 'admin-2',
    name: 'Sajib Ghosh',
    role: 'Co-Founder & Head of CADD Investigations',
    category: 'Co-Founder',
    credentials: 'B.Pharm, M.Pharm',
    affiliation: 'Department of Pharmacy & OmicsLab-bd Rational Design Division',
    bio: 'Specialist in structure-based rational drug design, quantum-chemical Density Functional Theory (DFT) calculations, and microsecond molecular dynamics (MD) simulations. Guided over 600 students into published researchers in high-impact international journals.',
    speech: 'Modern pharmacology cannot progress without computational precision. At OmicsLab-bd, our learners do not just listen to dry lectures—they dock molecules, run quantum calculations, and write scientific manuscripts that get accepted in PubMed and Web of Science indexed journals.',
    researchFocus: ['Computer-Aided Drug Design (CADD)', 'DFT Quantum Chemistry', 'Molecular Dynamics (GROMACS)', 'Pharmacophore Modeling'],
    publicationsCount: 22,
    email: 'sajib.ghosh@omicslab-bd.org'
  },
  {
    id: 'admin-3',
    name: 'Kazi Fahim',
    role: 'IT Infrastructure & HPC Bio-Cloud Lead',
    category: 'IT',
    credentials: 'B.Sc. in Computer Science & Engineering',
    affiliation: 'OmicsLab-bd High-Performance Computing & Cloud Platforms',
    bio: 'Systems architect specializing in bioinformatics pipelines, Linux cluster administration, containerized cloud workflows (Docker, Nextflow), and high-throughput server infrastructure for automated virtual screening.',
    speech: 'We build high-availability computing clusters that allow our students to run complex DFT jobs, GROMACS simulations, and RNA-Seq alignments without requiring thousands of dollars in personal hardware.',
    researchFocus: ['Bioinformatics Cloud Workflows', 'Nextflow / Snakemake', 'High Performance Computing (HPC)', 'Data Security'],
    publicationsCount: 8,
    email: 'it@omicslab-bd.org'
  }
];

export const INSTRUCTORS: TeamMember[] = [
  {
    id: 'inst-1',
    name: 'Abdul Kuddus',
    role: 'Lead Instructor in Network Pharmacology & Genomics',
    category: 'Instructors',
    credentials: 'B.Pharm, M.Pharm',
    affiliation: 'OmicsLab-bd Lead Faculty',
    bio: 'Conducts interactive cohorts in Cytoscape network topological algorithms, PPI hub gene verification, and functional enrichment pipelines.',
    researchFocus: ['Cytoscape', 'STRING API', 'GEPIA2 Analysis', 'Enrichment Analysis'],
    publicationsCount: 28,
    email: 'abdul.kuddus@omicslab-bd.org'
  },
  {
    id: 'inst-2',
    name: 'Sajib Ghosh',
    role: 'Lead Instructor in CADD, Molecular Docking & DFT',
    category: 'Instructors',
    credentials: 'B.Pharm, M.Pharm',
    affiliation: 'OmicsLab-bd Lead Faculty',
    bio: 'Leads intensive training workshops on AutoDock Vina, PyMOL 3D visualization, Gaussian/ORCA quantum mechanics, and GROMACS trajectory parsing.',
    researchFocus: ['AutoDock Vina', 'ORCA DFT', 'GROMACS', 'pkCSM ADMET'],
    publicationsCount: 22,
    email: 'sajib.ghosh@omicslab-bd.org'
  },
  {
    id: 'inst-3',
    name: 'Dr. Tanvir Ahmed, Ph.D.',
    role: 'Senior Adjunct Instructor in Structural Biology',
    category: 'Instructors',
    credentials: 'Ph.D. in Computational Biophysics',
    affiliation: 'Visiting Research Fellow',
    bio: 'Expert in cryo-EM structure refinement and AlphaFold multimer prediction, guiding advanced cohorts in protein-protein docking.',
    researchFocus: ['AlphaFold2', 'Cryo-EM Modeling', 'Free Energy Perturbation'],
    publicationsCount: 19,
    email: 'tanvir.ahmed@omicslab-bd.org'
  },
  {
    id: 'inst-4',
    name: 'Nusrat Jahan',
    role: 'Instructor in Cancer Biostatistics & R Programming',
    category: 'Instructors',
    credentials: 'M.Sc. in Applied Statistics & Bioinformatics',
    affiliation: 'Faculty of Science, OmicsLab-bd',
    bio: 'Specialist in Bioconductor packages, Kaplan-Meier survival curves, Cox hazard ratios, and ggplot2 scientific visualization.',
    researchFocus: ['R Bioconductor', 'TCGA Pan-Cancer', 'Survival Modeling', 'Machine Learning'],
    publicationsCount: 11,
    email: 'nusrat.jahan@omicslab-bd.org'
  }
];

export const STUDENTS_SHOWCASE = [
  {
    id: 'std-1',
    name: 'Arifur Rahman',
    degree: 'B.Pharm Student, University of Dhaka',
    cohort: 'CADD & DFT Cohort 2025',
    achievement: 'Co-authored a PubMed-indexed Q1 paper in Frontiers in Pharmacology on natural anti-diabetic compounds.',
    quote: 'Before joining OmicsLab-bd, molecular docking and DFT seemed like black boxes. Under Sajib Sir’s mentorship, I successfully ran my first 100ns MD simulation and published my first paper!',
    avatarInitial: 'A'
  },
  {
    id: 'std-2',
    name: 'Sumaiya Binte Faruk',
    degree: 'Biotechnology Graduate, BRAC University',
    cohort: 'Bioinformatics & RNA-Seq Cohort 2025',
    achievement: 'Secured a funded Master’s Fellowship in Germany following capstone presentation.',
    quote: 'The rigorous real-world capstone on TCGA liver cancer survival analysis was the centerpiece of my statement of purpose. OmicsLab-bd changed the trajectory of my academic journey.',
    avatarInitial: 'S'
  },
  {
    id: 'std-3',
    name: 'Mehedi Hasan',
    degree: 'Medical Student, Chittagong Medical College',
    cohort: 'Network Pharmacology Cohort 2025',
    achievement: 'Presented findings at the 2025 International Conference on Translational Medicine.',
    quote: 'Abdul Kuddus Sir’s step-by-step guidance on Cytoscape CytoHubba and PPI network clustering gave our research group the exact technical edge we needed.',
    avatarInitial: 'M'
  },
  {
    id: 'std-4',
    name: 'Farhana Yeasmin',
    degree: 'Lecturer in Pharmacy, Jahangirnagar University',
    cohort: 'Cancer Bioinformatics Cohort 2024',
    achievement: 'Published 2 articles in Scientific Reports and Journal of Biomolecular Structure.',
    quote: 'OmicsLab-bd provides authentic mentorship. The instructors care deeply about academic integrity, correct statistical parameters, and reproducibility.',
    avatarInitial: 'F'
  }
];

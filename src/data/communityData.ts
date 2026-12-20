import { TeamMember } from '../types/course';

export const ADMIN_MEMBERS: TeamMember[] = [
  {
    id: 'admin-1',
    name: 'Ruhul Kuddus Shiddiky',
    role: 'Founder & Lead Research Director',
    category: 'Founder',
    credentials: 'B.Pharm (1st Class 3rd), M.Pharm, University of Rajshahi',
    affiliation: 'Department of Pharmacy, University of Rajshahi & OmicsLab-BD',
    bio: 'Founder & Lead Research Director at OmicsLab-BD with 4 published papers in Q1/Q2 international journals spanning network pharmacology, molecular biology, transcriptomics, AI-driven drug discovery, and cancer bioinformatics.',
    speech: 'Our mission at OmicsLab-BD is simple yet transformative: to bridge the gap between biological curiosity and dry-lab computational discovery. We empower aspiring scientists with hands-on computational workflows, reproducible pipelines, and real research mentoring from data to breakthrough discovery.',
    researchFocus: ['Molecular Biology', 'Transcriptomics & Bioinformatics', 'AI-Driven Drug Discovery', 'Network Pharmacology', 'Cancer Bioinformatics'],
    publicationsCount: 4,
    email: 'omicslabbd@gmail.com',
    avatarUrl: '/assets/aistudio/IMG-20261102-WA0017_d3c0a3fb.jpg'
  },
  {
    id: 'admin-2',
    name: 'Sajib Ghosh',
    role: 'Co-Founder & Head of CADD Investigations',
    category: 'Co-Founder',
    credentials: 'B.Pharm (1st Class 2nd), M.Pharm, University of Rajshahi',
    affiliation: 'Department of Pharmacy, University of Rajshahi & OmicsLab-BD',
    bio: 'Co-Founder and specialist in molecular pharmacology, cancer biology, RNA-Seq, bioinformatics, computer-aided drug design (CADD), and molecular dynamics simulations with 2 peer-reviewed publications.',
    speech: 'Modern pharmacology cannot progress without computational precision. At OmicsLab-BD, our learners do not just listen to dry lectures—they dock molecules, run quantum calculations, and prepare rigorous scientific manuscripts.',
    researchFocus: ['Molecular Pharmacology', 'Cancer Biology', 'RNA-Seq', 'Bioinformatics', 'CADD & Molecular Dynamics'],
    publicationsCount: 2,
    email: 'omicslabbd@gmail.com',
    avatarUrl: '/assets/aistudio/IMG-20261102-WA0015_43bd25fe.jpg'
  }
];

export const INSTRUCTORS: TeamMember[] = [
  {
    id: 'inst-1',
    name: 'Ruhul Kuddus Shiddiky',
    role: 'Founder & Trainer',
    category: 'Instructors',
    credentials: 'B.Pharm, M.Pharm, University of Rajshahi',
    affiliation: 'University of Rajshahi',
    bio: 'Founder & Trainer at OmicsLab-BD. 4 published papers in Q1/Q2 journals.',
    researchFocus: ['4 Published Papers (Q1/Q2)', 'Network Pharmacology', 'Cancer Bioinformatics', 'Genomics'],
    publicationsCount: 4,
    avatarUrl: '/assets/aistudio/IMG-20261102-WA0017_d3c0a3fb.jpg',
    links: [
      {
        label: 'Portfolio',
        url: 'https://sites.google.com/view/abdul-kuddus/publications/published'
      },
      {
        label: 'LinkedIn',
        url: 'https://www.linkedin.com/in/abdul-kuddus-ru'
      }
    ]
  },
  {
    id: 'inst-2',
    name: 'Sajib Ghosh',
    role: 'Co-founder & Trainer',
    category: 'Instructors',
    credentials: 'Department of Pharmacy, University of Rajshahi',
    affiliation: 'Department of Pharmacy, University of Rajshahi',
    bio: 'Co-founder & Trainer at OmicsLab-BD. 2 publications across molecular pharmacology, cancer biology, RNA-Seq, and bioinformatics.',
    researchFocus: ['Molecular Pharmacology', 'Cancer Biology', 'RNA-Seq', 'Bioinformatics', '2 Publications'],
    publicationsCount: 2,
    avatarUrl: '/assets/aistudio/IMG-20261102-WA0015_43bd25fe.jpg',
    links: [
      {
        label: 'Google Scholar',
        url: 'https://scholar.google.com/citations?user=jxS2aV4AAAAJ&hl=en'
      }
    ]
  },
  {
    id: 'inst-3',
    name: 'Pritom Kundu',
    role: 'Trainer',
    category: 'Instructors',
    credentials: 'B.Pharm, University of Rajshahi; MSc in Drug Design & Discovery, University of Salford, Manchester, UK',
    affiliation: 'University of Salford, Manchester, UK & University of Rajshahi',
    bio: 'Instructor for Python Based Next Gen Vaccine Design. Published: 02, Under Review: 03.',
    researchFocus: ['Python Based Next Gen Vaccine Design', 'Published: 02', 'Under Review: 03'],
    publicationsCount: 2,
    avatarUrl: '/assets/aistudio/pritom-small_87369256.jpg'
  }
];

export { COMMUNITY_STUDENTS } from './studentsData';


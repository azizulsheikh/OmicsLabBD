-- ============================================================================
-- OmicsLab-bd MySQL / MariaDB Database Schema & Initial Seed Data
-- Compatible with cPanel MySQL Databases & phpMyAdmin (MySQL 5.7+ / 8.0+ / MariaDB 10.3+)
-- ============================================================================

SET NAMES utf8mb4;
SET time_zone = '+00:00';
SET foreign_key_checks = 0;

-- ----------------------------------------------------------------------------
-- 1. TABLE: courses
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `courses` (
  `id` VARCHAR(100) NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `thumbnail_url` LONGTEXT DEFAULT NULL,
  `thumbnail_file_name` VARCHAR(255) DEFAULT NULL,
  `level` VARCHAR(100) DEFAULT 'All Levels',
  `duration` VARCHAR(100) DEFAULT '16 hours',
  `total_classes` INT DEFAULT 16,
  `total_seats` INT DEFAULT 30,
  `starting_date` VARCHAR(50) DEFAULT NULL,
  `last_date_of_registration` VARCHAR(50) DEFAULT NULL,
  `deadline` VARCHAR(50) DEFAULT NULL,
  `course_fee` DECIMAL(10, 2) DEFAULT 95.00,
  `current_price` DECIMAL(10, 2) DEFAULT 95.00,
  `original_price` DECIMAL(10, 2) DEFAULT 180.00,
  `instructors` VARCHAR(255) DEFAULT NULL,
  `instructor` VARCHAR(255) DEFAULT NULL,
  `mode` VARCHAR(100) DEFAULT 'Online Live',
  `category` VARCHAR(100) DEFAULT 'Bioinformatics',
  `status` ENUM('Upcoming', 'Ongoing', 'Completed') DEFAULT 'Upcoming',
  `featured` TINYINT(1) DEFAULT 0,
  `schedule_file_name` VARCHAR(255) DEFAULT NULL,
  `schedule_file_url` LONGTEXT DEFAULT NULL,
  `syllabus_file_name` VARCHAR(255) DEFAULT NULL,
  `syllabus_file_url` LONGTEXT DEFAULT NULL,
  `why_this_course` TEXT DEFAULT NULL,
  `for_whom_this_course` TEXT DEFAULT NULL,
  `full_description` TEXT DEFAULT NULL,
  `rating` DECIMAL(3, 2) DEFAULT 4.90,
  `reviews_count` INT DEFAULT 15,
  `students_count` INT DEFAULT 30,
  `prerequisites_json` LONGTEXT DEFAULT NULL,
  `syllabus_json` LONGTEXT DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 2. TABLE: students
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `students` (
  `id` VARCHAR(100) NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(60) DEFAULT NULL,
  `course_id` VARCHAR(100) DEFAULT NULL,
  `course_title` VARCHAR(255) NOT NULL,
  `status` ENUM('Enroll', 'Current', 'Alumni') DEFAULT 'Enroll',
  `payment_method` VARCHAR(50) DEFAULT 'card',
  `joined_date` VARCHAR(50) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 3. TABLE: publications
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `publications` (
  `id` VARCHAR(100) NOT NULL,
  `title` TEXT NOT NULL,
  `authors` VARCHAR(500) NOT NULL,
  `journal` VARCHAR(255) NOT NULL,
  `year` INT NOT NULL,
  `status` ENUM('Published', 'Under Review', 'Submitted') DEFAULT 'Published',
  `doi` VARCHAR(150) DEFAULT NULL,
  `impact_factor` VARCHAR(50) DEFAULT NULL,
  `abstract` TEXT NOT NULL,
  `project_domain` VARCHAR(150) DEFAULT NULL,
  `graphical_abstract_url` LONGTEXT DEFAULT NULL,
  `keywords_json` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 4. TABLE: researchers
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `researchers` (
  `id` VARCHAR(100) NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `project` VARCHAR(255) NOT NULL,
  `role` VARCHAR(255) NOT NULL,
  `status` ENUM('Current', 'Completed') DEFAULT 'Current',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- INITIAL SEED DATA: courses
-- ----------------------------------------------------------------------------
INSERT IGNORE INTO `courses` (
  `id`, `title`, `thumbnail_url`, `thumbnail_file_name`, `level`, `duration`,
  `total_classes`, `total_seats`, `starting_date`, `last_date_of_registration`, `deadline`,
  `course_fee`, `current_price`, `original_price`, `instructors`, `instructor`,
  `mode`, `category`, `status`, `featured`, `schedule_file_name`, `syllabus_file_name`,
  `why_this_course`, `for_whom_this_course`, `full_description`, `rating`, `reviews_count`, `students_count`,
  `prerequisites_json`, `syllabus_json`
) VALUES
(
  'omics-101',
  'Comprehensive Bioinformatics & Computational Genomics',
  '',
  'bioinformatics_genomics_banner.png',
  'Beginner to Intermediate',
  '16 hours',
  16, 35, '2026-11-25', '2026-11-20', '2026-11-20',
  95.00, 95.00, 180.00,
  'Abdul Kuddus (B.Pharm, M.Pharm)',
  'Abdul Kuddus (B.Pharm, M.Pharm)',
  'Online Live',
  'Bioinformatics',
  'Ongoing',
  1,
  'Omics101_Class_Schedule.pdf',
  'Omics101_Complete_Syllabus.pdf',
  'Master biological databases (NCBI, UniProt, Ensembl), pairwise and multiple sequence alignment (BLAST, Clustal Omega), phylogenetic tree construction, Python for biocomputing, and functional annotation pipelines.',
  'Undergraduate and postgraduate students, researchers, and faculty in Pharmacy, Biotechnology, Biochemistry, Microbiology, and Genetic Engineering seeking hands-on genomic analysis skills.',
  'Master biological databases (NCBI, UniProt, Ensembl), pairwise and multiple sequence alignment (BLAST, Clustal Omega), phylogenetic tree construction, Python for biocomputing, and functional annotation pipelines.',
  4.95, 240, 580,
  '["Foundational knowledge of molecular biology & genetics","Basic computer literacy"]',
  '[{"title":"Module 1: Biological Databases & Sequence Retrieval","lecturesCount":4,"duration":"4 hours","topics":["NCBI, EMBL, DDBJ structure","UniProt & PDB curation","FASTA/GenBank format parsing in BioPython","Query automation"]},{"title":"Module 2: Sequence Alignment & Phylogenetics","lecturesCount":4,"duration":"4 hours","topics":["Global (Needleman-Wunsch) vs Local (Smith-Waterman)","BLAST algorithms (blastn, blastp, blastx)","Phylogenetic tree inference (Neighbor-Joining, Maximum Likelihood)","MEGA software labs"]}]'
),
(
  'omics-102',
  'Computer-Aided Drug Design (CADD) & DFT Calculations',
  '',
  'cadd_dft_training_cover.png',
  'Intermediate to Advanced',
  '18 hours',
  18, 30, '2026-12-02', '2026-11-28', '2026-11-28',
  120.00, 120.00, 220.00,
  'Sajib Ghosh (B.Pharm, M.Pharm)',
  'Sajib Ghosh (B.Pharm, M.Pharm)',
  'Online Live',
  'CADD & DFT',
  'Upcoming',
  1,
  'CADD_DFT_Cohort_Schedule.pdf',
  'CADD_DFT_Detailed_Syllabus.pdf',
  'End-to-end small molecule rational drug design: molecular docking (AutoDock Vina, Schrödinger Glide workflows), ADMET pharmacokinetics, DFT electronic descriptors (Gaussian/ORCA), and Molecular Dynamics simulation analysis.',
  'B.Pharm, M.Pharm, Medicinal Chemistry, Biochemistry, and Computational Chemistry scholars aiming to publish high-impact Q1/Q2 in-silico drug discovery papers.',
  'End-to-end small molecule rational drug design: molecular docking (AutoDock Vina, Schrödinger Glide workflows), ADMET pharmacokinetics, DFT electronic descriptors (Gaussian/ORCA), and Molecular Dynamics simulation analysis.',
  4.98, 310, 720,
  '["Basic understanding of organic chemistry & medicinal chemistry","Introductory biochemistry"]',
  '[{"title":"Module 1: Ligand Preparation & Pharmacophore Modeling","lecturesCount":4,"duration":"4.5 hours","topics":["PubChem & Zinc15 virtual screening","Energy minimization (MMFF94, OPLS)","Lipinski Rule of 5 & pkCSM ADMET","3D Pharmacophore generation"]},{"title":"Module 2: Macromolecular Docking & Scoring","lecturesCount":5,"duration":"5 hours","topics":["Grid generation & receptor pocket definition","Rigid vs flexible docking with AutoDock Vina","Non-covalent interaction fingerprinting","Discovery Studio 2D/3D interaction maps"]}]'
),
(
  'omics-103',
  'Network Pharmacology & Systems Biology for Herbal Medicine',
  '',
  'network_pharmacology_banner.png',
  'All Levels',
  '14 hours',
  14, 40, '2026-11-18', '2026-11-15', '2026-11-15',
  105.00, 105.00, 190.00,
  'Abdul Kuddus (B.Pharm, M.Pharm)',
  'Abdul Kuddus (B.Pharm, M.Pharm)',
  'Online Live',
  'Network Pharmacology',
  'Ongoing',
  1,
  'Network_Pharm_Schedule.pdf',
  'Network_Pharm_Syllabus.pdf',
  'Decipher multi-component, multi-target mechanisms of medicinal phytocompounds against complex human diseases using TCMSP, SwissTargetPrediction, Cytoscape network topological analysis, and molecular verification.',
  'Natural product researchers, pharmacognosy scholars, pharmacology students, and systems biology enthusiasts investigating traditional and herbal therapeutics.',
  'Decipher multi-component, multi-target mechanisms of medicinal phytocompounds against complex human diseases using TCMSP, SwissTargetPrediction, Cytoscape network topological analysis, and molecular verification.',
  4.91, 178, 450,
  '["Basic pharmacology & biochemistry background"]',
  '[{"title":"Module 1: Phytochemical Data Mining & Target Fishing","lecturesCount":4,"duration":"3.5 hours","topics":["TCMSP, IMPPAT & SymMap compound extraction","OB & DL oral bioavailability screening","SwissTargetPrediction & SEA target identification","GeneCards & DisGeNET disease target mapping"]}]'
),
(
  'omics-104',
  'Cancer Bioinformatics & Multi-Omics Precision Oncology',
  '',
  'cancer_bioinformatics_cover.png',
  'Intermediate',
  '15 hours',
  15, 25, '2026-12-10', '2026-12-05', '2026-12-05',
  115.00, 115.00, 210.00,
  'Sajib Ghosh (B.Pharm, M.Pharm)',
  'Sajib Ghosh (B.Pharm, M.Pharm)',
  'Online Live',
  'Cancer Bioinformatics',
  'Upcoming',
  0,
  'Cancer_Bio_Schedule.pdf',
  'Cancer_Bio_Syllabus.pdf',
  'Harness TCGA (The Cancer Genome Atlas), cBioPortal, and GEO data to identify prognostic biomarkers, somatic mutations, tumor immune infiltration (TIMER, CIBERSORT), and drug sensitivity correlations.',
  'Oncology researchers, molecular biologists, clinical bioinformaticians, and graduate students working on cancer biomarker discovery and immunology.',
  'Harness TCGA (The Cancer Genome Atlas), cBioPortal, and GEO data to identify prognostic biomarkers, somatic mutations, tumor immune infiltration (TIMER, CIBERSORT), and drug sensitivity correlations.',
  4.94, 162, 390,
  '["Introductory genetics & oncology concepts"]',
  '[{"title":"Module 1: TCGA Pan-Cancer Data Mining","lecturesCount":4,"duration":"4 hours","topics":["TCGA clinical and RNA-seq counts retrieval","Survival analysis (Kaplan-Meier, Cox regression)","cBioPortal oncoprint visualization","Tumor stage correlation"]}]'
),
(
  'omics-105',
  'Bulk & Single-Cell RNA-Seq Data Analysis with R & Bioconductor',
  '',
  'rnaseq_bioconductor_banner.png',
  'Advanced',
  '16 hours',
  16, 30, '2026-09-20', '2026-09-15', '2026-09-15',
  125.00, 125.00, 230.00,
  'Kazi Fahim, Lead Bioinformatics IT',
  'Kazi Fahim, Lead Bioinformatics IT',
  'Online Live',
  'RNA-Seq Analysis',
  'Completed',
  0,
  'RNASeq_Schedule.pdf',
  'RNASeq_Syllabus.pdf',
  'Hands-on FASTQ quality control (FastQC), alignment with STAR/Hisat2, differential expression analysis with DESeq2/edgeR, volcano plots, PCA, and an introduction to Seurat for scRNA-seq clustering.',
  'Transcriptomics researchers, R programmers, next-generation sequencing (NGS) analysts, and thesis students handling bulk or single-cell RNA-seq datasets.',
  'Hands-on FASTQ quality control (FastQC), alignment with STAR/Hisat2, differential expression analysis with DESeq2/edgeR, volcano plots, PCA, and an introduction to Seurat for scRNA-seq clustering.',
  4.97, 215, 510,
  '["Basic R programming language familiarity","Linux command line basics"]',
  '[{"title":"Module 1: Raw Sequencing QC & Alignment","lecturesCount":4,"duration":"4 hours","topics":["FastQC & Trimmomatic","Reference genome indexing","Hisat2 & featureCounts","Generating count matrix"]}]'
),
(
  'omics-106',
  'AI-Driven Drug Discovery & Deep Learning in Molecular Design',
  '',
  'ai_drug_discovery_banner.png',
  'Intermediate',
  '12 hours',
  12, 35, '2026-08-15', '2026-08-10', '2026-08-10',
  90.00, 90.00, 170.00,
  'Abdul Kuddus & Sajib Ghosh',
  'Abdul Kuddus & Sajib Ghosh',
  'Online Live',
  'AI-Driven Drug Discovery',
  'Completed',
  0,
  'AI_Drug_Discovery_Schedule.pdf',
  'AI_Drug_Discovery_Syllabus.pdf',
  'Explore QSAR machine learning models, SMILES molecular featurization with RDKit, Graph Neural Networks (GNNs) for bioactivity prediction, and generative AI for de-novo small molecule design.',
  'Computational chemists, pharmacy students, bioinformaticians, and AI/ML enthusiasts looking to apply Python, RDKit, and deep learning to drug discovery.',
  'Explore QSAR machine learning models, SMILES molecular featurization with RDKit, Graph Neural Networks (GNNs) for bioactivity prediction, and generative AI for de-novo small molecule design.',
  4.89, 130, 380,
  '["Basic genetics","Basic spreadsheet or Python skills"]',
  '[{"title":"Module 1: Cheminformatics & RDKit Featurization","lecturesCount":4,"duration":"4 hours","topics":["SMILES & SMARTS molecular representation","Morgan fingerprints & MACCS keys","ChEMBL bioactivity curation in Python"]}]'
);

-- ----------------------------------------------------------------------------
-- INITIAL SEED DATA: students
-- ----------------------------------------------------------------------------
INSERT IGNORE INTO `students` (`id`, `name`, `email`, `phone`, `course_id`, `course_title`, `status`, `payment_method`, `joined_date`) VALUES
('stu-1', 'Nusrat Jahan', 'nusrat.j@du.ac.bd', '+880 1711-000101', 'omics-101', 'Comprehensive Bioinformatics & Computational Genomics', 'Current', 'card', '2026-10-05'),
('stu-2', 'Tanvir Ahmed', 'tanvir.pharm@ju.ac.bd', '+880 1711-000102', 'omics-102', 'Computer-Aided Drug Design (CADD) & DFT Calculations', 'Enroll', 'card', '2026-10-18'),
('stu-3', 'Farhana Yasmin', 'farhana.bmb@sust.edu', '+880 1711-000103', 'omics-103', 'Network Pharmacology & Systems Biology for Herbal Medicine', 'Current', 'transfer', '2026-09-28'),
('stu-4', 'Mahmudul Hasan', 'm.hasan@bracu.ac.bd', '+880 1711-000104', 'omics-105', 'Bulk & Single-Cell RNA-Seq Data Analysis with R & Bioconductor', 'Alumni', 'card', '2026-07-12'),
('stu-5', 'Sadia Islam', 'sadia.gen@cu.ac.bd', '+880 1711-000105', 'omics-104', 'Cancer Bioinformatics & Multi-Omics Precision Oncology', 'Enroll', 'card', '2026-10-22'),
('stu-6', 'Rakibul Islam', 'rakib.pharm@nsu.edu', '+880 1711-000106', 'omics-106', 'AI-Driven Drug Discovery & Deep Learning in Molecular Design', 'Alumni', 'transfer', '2026-06-15');

-- ----------------------------------------------------------------------------
-- INITIAL SEED DATA: publications
-- ----------------------------------------------------------------------------
INSERT IGNORE INTO `publications` (`id`, `title`, `authors`, `journal`, `year`, `status`, `doi`, `impact_factor`, `abstract`, `project_domain`, `graphical_abstract_url`, `keywords_json`) VALUES
('pub-01', 'Integrated Network Pharmacology and Molecular Dynamics Unveil the Multi-Target Mechanism of Bioactive Phytochemicals Against Triple-Negative Breast Cancer', 'Abdul Kuddus, Sajib Ghosh, Kazi Fahim, et al.', 'Frontiers in Pharmacology', 2025, 'Published', '10.3389/fphar.2025.1149208', '5.6', 'Triple-negative breast cancer (TNBC) remains a formidable therapeutic challenge due to the absence of ER, PR, and HER2 receptors. In this study, we screened 48 bioactive metabolites from indigenous medicinal plants and identified quercetin, luteolin, and kaempferol as key polypharmacological agents.', 'Network Pharmacology & CADD', '', '["Triple-Negative Breast Cancer","Network Pharmacology","Molecular Dynamics","EGFR","Phytochemicals"]'),
('pub-02', 'Computational Screening, Density Functional Theory (DFT), and MD Simulations of Novel Thiazole Derivatives as Potent Inhibitors of SARS-CoV-2 Main Protease (Mpro)', 'Sajib Ghosh, Abdul Kuddus, Tanvir Ahmed, et al.', 'Journal of Biomolecular Structure and Dynamics', 2024, 'Published', '10.1080/07391102.2024.2189402', '4.4', 'SARS-CoV-2 main protease (Mpro) is an indispensable enzyme for viral polyprotein processing. Through virtual screening of synthetic thiazole libraries followed by DFT quantum-chemical calculations (B3LYP/6-311G**), compound 4e exhibited a remarkably narrow HOMO-LUMO gap.', 'CADD & DFT', '', '["SARS-CoV-2","Mpro Inhibitors","DFT Quantum Chemistry","HOMO-LUMO","Molecular Docking"]'),
('pub-03', 'Identification of Prognostic Immune Infiltration Biomarkers in Hepatocellular Carcinoma via Comprehensive TCGA Multi-Omics and Machine Learning Profiling', 'Abdul Kuddus, Sajib Ghosh, Nusrat Jahan, et al.', 'Scientific Reports (Nature Portfolio)', 2024, 'Published', '10.1038/s41598-024-58210-9', '4.6', 'Hepatocellular carcinoma (HCC) exhibits profound immunological heterogeneity. We mined 374 HCC patient cohorts from TCGA and applied LASSO Cox penalized regression to construct a 5-gene risk signature.', 'Cancer Bioinformatics', '', '["Hepatocellular Carcinoma","TCGA","TIMER Deconvolution","LASSO Regression","Biomarkers"]'),
('pub-04', 'Microarray Meta-Analysis and Co-Expression Network Analysis (WGCNA) Identify Hub Regulators in Neuropathic Pain Induced by Sciatic Nerve Injury', 'Sajib Ghosh, Abdul Kuddus, et al.', 'Molecular Neurobiology (Under Review)', 2026, 'Under Review', '', '5.1', 'Neuropathic pain involves intricate neuro-immune interactions in dorsal root ganglia. We integrated four independent GEO microarray cohorts (GSE30691, GSE24982, GSE89224) using empirical Bayes meta-analysis.', 'Microarray Data Analysis', '', '["Neuropathic Pain","WGCNA","Microarray Meta-Analysis","GEO","Hub Genes"]'),
('pub-05', 'Discovery of Dual JAK2/STAT3 Phosphorylation Inhibitors from South Asian Medicinal Flora: An In Silico Chemogenomic Investigation', 'Abdul Kuddus, Sajib Ghosh, Rafiqul Islam, et al.', 'Phytomedicine Plus (Under Review)', 2026, 'Under Review', '', '4.2', 'The JAK2/STAT3 signaling cascade is constitutively hyperactivated in myeloproliferative neoplasms and metastatic tumors. By screening 320 ethnobotanical extracts from Bangladesh and Northeast India, we mapped target selectivity against the kinase and SH2 domains.', 'CADD & Drug Discovery', '', '["JAK2/STAT3","Phytomedicine","Chemogenomics","SH2 Domain","In Silico Screening"]'),
('pub-06', 'AI-Guided De Novo Molecular Generation of Small Molecule Inhibitors Targeting KRAS-G12D Mutant Oncogene in Pancreatic Adenocarcinoma', 'Sajib Ghosh, Abdul Kuddus, Kazi Fahim, et al.', 'Journal of Chemical Information and Modeling (Submitted)', 2026, 'Submitted', '', '5.8', 'KRAS-G12D has historically been regarded as an undruggable oncogenic driver in pancreatic ductal adenocarcinoma. We implemented a reinforcement learning molecular generative model coupled with 3D equivariant graph neural networks.', 'AI-Driven Drug Discovery', '', '["KRAS-G12D","Generative AI","De Novo Design","Graph Neural Networks","Pancreatic Cancer"]');

-- ----------------------------------------------------------------------------
-- INITIAL SEED DATA: researchers
-- ----------------------------------------------------------------------------
INSERT IGNORE INTO `researchers` (`id`, `name`, `project`, `role`, `status`) VALUES
('res-1', 'Abdul Kuddus', 'Project 1 (CADD)', 'Principal Investigator', 'Current'),
('res-2', 'Sajib Ghosh', 'Project 2 (Network Pharmacology)', 'Co-Principal Investigator', 'Current'),
('res-3', 'Kazi Fahim', 'Project 3 (Cancer Bioinformatics)', 'Lead Bioinformatics Scientist', 'Current'),
('res-4', 'Dr. Rafiqul Islam', 'Project 4 (Microarray Data Analysis)', 'Senior Research Fellow', 'Current'),
('res-5', 'Tasnim Zara', 'Project 1 (CADD)', 'Research Associate', 'Current'),
('res-6', 'Mehedi Hasan', 'Project 2 (Network Pharmacology)', 'Computational Chemist', 'Current'),
('res-7', 'Arifur Rahman', 'Project 3 (Cancer Bioinformatics)', 'Oncology Genomics Fellow', 'Completed'),
('res-8', 'Sumaiya Akter', 'Project 4 (Microarray Data Analysis)', 'Biostatistics Fellow', 'Completed'),
('res-9', 'Imran Hossain', 'Project 1 (CADD)', 'DFT Simulation Specialist', 'Completed'),
('res-10', 'Nadia Sultana', 'Project 2 (Network Pharmacology)', 'Phytochemistry Analyst', 'Completed');

SET foreign_key_checks = 1;

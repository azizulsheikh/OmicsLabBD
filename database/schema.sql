-- ============================================================================
-- OmicsLab-BD MySQL / MariaDB Database Schema & Initial Seed Data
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
  `course_fee` DECIMAL(10, 2) DEFAULT 3000.00,
  `current_price` DECIMAL(10, 2) DEFAULT 3000.00,
  `original_price` DECIMAL(10, 2) DEFAULT 3500.00,
  `instructors` VARCHAR(255) DEFAULT NULL,
  `instructor` VARCHAR(255) DEFAULT NULL,
  `mode` VARCHAR(100) DEFAULT 'Online Live',
  `category` VARCHAR(100) DEFAULT 'Bioinformatics',
  `status` ENUM('Upcoming', 'Ongoing', 'Completed') DEFAULT 'Ongoing',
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
  `payment_method` VARCHAR(50) DEFAULT 'bKash',
  `sender_number` VARCHAR(60) DEFAULT NULL,
  `transaction_id` VARCHAR(100) DEFAULT NULL,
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
-- INITIAL SEED DATA: courses (Batch 01 - Batch 06)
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
  'advanced-cadd-quantum-computatio-mxrerxl8',
  'Batch 04: Advanced CADD & Quantum Computation',
  '/assets/aistudio/image-3760fb79.png', 'image-3760fb79.png', 'Intermediate to Advanced', '6 Days (Practical Hands-on)',
  6, 30, '2026-12-18', '', '',
  2490.00, 2490.00, 2990.00,
  'Ruhul Kuddus Shiddiky & Sajib Ghosh',
  'Ruhul Kuddus Shiddiky & Sajib Ghosh',
  'Online Live', 'CADD & DFT', 'Ongoing', 1,
  'Course_Module_4th_Batch.pdf', 'Course_Module_4th_Batch.pdf',
  'A 6-day practical hands-on journey from phytochemical selection to molecular interactions and computational drug discovery. Registration Form: https://forms.gle/3ZVNA7cBuM6jUoj98',
  'Undergraduate and postgraduate students, researchers, and faculty in Pharmacy, Biochemistry, Biotechnology, Chemistry, and Life Sciences. Register here: https://forms.gle/3ZVNA7cBuM6jUoj98',
  'A 6-day practical hands-on journey from phytochemical selection to molecular interactions and computational drug discovery.',
  4.90, 30, 30,
  '["Foundational understanding of chemistry & biology","Personal laptop or desktop computer"]',
  '[{"title":"Class 1: Introduction to Bioinformatics and CADD","lecturesCount":1,"duration":"Live Session","topics":["Concept and Scope","Molecular Docking & Protein-Ligand Interactions","ADMET, DFT and MD Introduction"]}]'
),
(
  'ai-driven-next-generation-vaccin-mxrev7m4',
  'Batch 05: AI-Driven Next Generation Vaccine Design',
  '/assets/aistudio/image-398985c6.png', 'image-398985c6.png', 'Intermediate', 'Live Online Cohort',
  8, 14, '2027-01-11', '', '',
  2990.00, 2990.00, 3490.00,
  'Pritom Kundu',
  'Pritom Kundu',
  'Online Live', 'AI & Vaccine Design', 'Ongoing', 1,
  '', '',
  'Python-Based Vaccine Design: Design Vaccines with Python & AI (5th Batch • Starts 11 Jan 2027). Instructed by Pritom Kundu. Registration Form: https://forms.gle/vWSA1xtxeZcmHD2E7',
  'Students, researchers, and life science graduates interested in Python-based computational vaccinology and AI. Register here: https://forms.gle/vWSA1xtxeZcmHD2E7',
  'Design Vaccines with Python & AI — 5th Batch live online training led by Pritom Kundu.',
  4.90, 15, 14,
  '["Foundational knowledge of biology or immunology","Personal computer with internet access"]',
  '[{"title":"Module 1: Python Foundations for Computational Vaccinology","lecturesCount":2,"duration":"Live Sessions","topics":["Python setup and biological sequence handling","Antigen sequence retrieval and screening workflows"]}]'
),
(
  'hypothetical-protein-annotation-mxretkj3',
  'Batch 06: Hypothetical Protein Annotation',
  '/assets/aistudio/image-72294af6.png', 'image-72294af6.png', 'Intermediate', '5 Days (8 Hours Total)',
  5, 30, '2026-12-24', '', '',
  1490.00, 1490.00, 1990.00,
  'Ruhul Kuddus Shiddiky & Sajib Ghosh',
  'Ruhul Kuddus Shiddiky & Sajib Ghosh',
  'Online Live', 'Protein Annotation & Docking', 'Ongoing', 1,
  '6th_Batch_Hypothetical_Protein_Annotation_Course_Module_Updated.pdf',
  '6th_Batch_Hypothetical_Protein_Annotation_Course_Module_Updated.pdf',
  'Next Generation Hypothetical Protein Annotation & Molecular Docking (5-Day Practical Hands-on Course | 8 Hours Total). Registration Form: https://forms.gle/BwjwX2uf8iw3cHVk6',
  'Students, thesis researchers, and faculty in Pharmacy, Biochemistry, Biotechnology, Microbiology, and Bioinformatics. Register here: https://forms.gle/BwjwX2uf8iw3cHVk6',
  '5-Day Practical Hands-on Course (8 Hours Total): From protein sequence analysis to functional interpretation and 3D structural characterisation.',
  4.90, 20, 30,
  '["Basic molecular biology & protein concepts","Personal laptop or desktop computer"]',
  '[{"title":"Class 1: Sequence Retrieval and Initial Characterisation","lecturesCount":1,"duration":"2 hours","topics":["NCBI Protein retrieval","ExPASy ProtParam analysis","Subcellular localisation, topology & signal peptide prediction"]}]'
),
(
  'batch-03-bioinformatics-systems-biology',
  'Batch 03: Bioinformatics & Systems Biology',
  '', '', 'Intermediate', 'Completed Cohort',
  12, 29, '', '', '',
  2000.00, 2000.00, 3500.00,
  'Ruhul Kuddus Shiddiky & Sajib Ghosh',
  'Ruhul Kuddus Shiddiky & Sajib Ghosh',
  'Online Live', 'Systems Biology', 'Completed', 1,
  '', '',
  'Completed OmicsLab-BD Batch 03 cohort archive with 29 verified participants from Bangladeshi universities and institutes.',
  'Cohort archive for Batch 03 participants in Pharmacy, Biotechnology, Biochemistry, Microbiology, and Genetic Engineering.',
  'Completed OmicsLab-BD Batch 03 training cohort archive (29 participants).',
  4.90, 29, 29,
  '["Foundational life sciences background"]',
  '[{"title":"Completed Cohort Overview: Bioinformatics & Systems Biology","lecturesCount":12,"duration":"Cohort Archive","topics":["Biological databases & annotation","Systems biology & network pharmacology"]}]'
),
(
  'batch-02-cadd-network-pharmacology',
  'Batch 02: CADD & Network Pharmacology',
  '', '', 'All Levels', 'Completed Cohort',
  12, 38, '', '', '',
  3000.00, 3000.00, 3500.00,
  'Ruhul Kuddus Shiddiky & Sajib Ghosh',
  'Ruhul Kuddus Shiddiky & Sajib Ghosh',
  'Online Live', 'CADD & Network Pharmacology', 'Completed', 1,
  '', '',
  'Completed OmicsLab-BD Batch 02 cohort archive with 38 verified participants across university students and faculty.',
  'Cohort archive for Batch 02 participants across Pharmacy and Life Science disciplines.',
  'Completed OmicsLab-BD Batch 02 training cohort archive (38 participants).',
  4.90, 38, 38,
  '["Foundational life sciences background"]',
  '[{"title":"Completed Cohort Overview: CADD & Network Pharmacology","lecturesCount":12,"duration":"Cohort Archive","topics":["Phytochemical screening and ADMET","Molecular docking and interaction visualization"]}]'
),
(
  'batch-01-bioinformatics-cadd',
  'Batch 01: Bioinformatics & Computational Drug Discovery',
  '', '', 'Beginner to Intermediate', 'Completed Cohort',
  12, 31, '', '', '',
  2000.00, 2000.00, 3500.00,
  'Ruhul Kuddus Shiddiky & Sajib Ghosh',
  'Ruhul Kuddus Shiddiky & Sajib Ghosh',
  'Online Live', 'Bioinformatics', 'Completed', 1,
  '', '',
  'Founding OmicsLab-BD Batch 01 cohort archive with 31 verified participants introducing hands-on bioinformatics and computational drug discovery.',
  'Cohort archive for Batch 01 participants who pioneered the OmicsLab-BD research community.',
  'Completed OmicsLab-BD Batch 01 training cohort archive (31 participants).',
  4.90, 31, 31,
  '["Foundational life sciences background"]',
  '[{"title":"Completed Cohort Overview: Bioinformatics & Drug Discovery","lecturesCount":12,"duration":"Cohort Archive","topics":["Biological databases and sequence analysis","Protein-ligand docking fundamentals"]}]'
);

-- ----------------------------------------------------------------------------
-- INITIAL SEED DATA: students
-- ----------------------------------------------------------------------------
INSERT IGNORE INTO `students` (`id`, `name`, `email`, `phone`, `course_id`, `course_title`, `status`, `payment_method`, `joined_date`) VALUES
('stu-1', 'Md Shahriar Shuvo', 'shuvoshahriar558@gmail.com', '', 'batch-01-bioinformatics-cadd', 'Batch 01: Bioinformatics & Computational Drug Discovery', 'Alumni', 'bKash', '2026-01-15'),
('stu-2', 'Tithipriya Debnath', 'tithi1638@gmail.com', '', 'batch-01-bioinformatics-cadd', 'Batch 01: Bioinformatics & Computational Drug Discovery', 'Alumni', 'bKash', '2026-01-15'),
('stu-3', 'F M Al-Amin Kaisar', 'kaisar.ru@gmail.com', '', 'batch-01-bioinformatics-cadd', 'Batch 01: Bioinformatics & Computational Drug Discovery', 'Alumni', 'bKash', '2026-01-15'),
('stu-4', 'Md Ruhul Amin Piyas', 'ruhulaminpiyas@gmail.com', '', 'batch-01-bioinformatics-cadd', 'Batch 01: Bioinformatics & Computational Drug Discovery', 'Alumni', 'bKash', '2026-01-15'),
('stu-5', 'Marina Yesmin', 'marina.yesmin05@gmail.com', '', 'advanced-cadd-quantum-computatio-mxrerxl8', 'Batch 04: Advanced CADD & Quantum Computation', 'Current', 'bKash', '2026-06-01');

-- ----------------------------------------------------------------------------
-- INITIAL SEED DATA: publications (5 verified 2026 articles)
-- ----------------------------------------------------------------------------
INSERT IGNORE INTO `publications` (`id`, `title`, `authors`, `journal`, `year`, `status`, `doi`, `impact_factor`, `abstract`, `project_domain`, `graphical_abstract_url`, `keywords_json`) VALUES
('pub-01', 'Network pharmacology and molecular docking-based investigation of flavonoids against diabetes-associated inflammation: Mechanistic insights into a multi-target therapeutic approach', 'Abdul Kuddus, Md. Ekramul Islam, Mst. Shahnaj Parvin, Sanjay Dutta, Md. Fazle Rabbi Shakil Ahmed', 'Computational Biology and Chemistry', 2026, 'Published', '10.1016/j.compbiolchem.2026.109454', '', 'A network pharmacology and molecular docking investigation evaluating multi-target anti-inflammatory mechanisms of bioactive flavonoids against diabetes-associated inflammatory pathways, identifying key hub targets and ligand-receptor binding interactions.', 'Network Pharmacology & CADD', '', '["Network Pharmacology","Molecular Docking","Flavonoids","Diabetes-Associated Inflammation","Multi-Target Therapeutics"]'),
('pub-02', 'Phytochemical analysis and biological activities of Aegle marmelos unripe fruit: An integrated in vitro, in vivo and in silico study', 'Ayesha Tasnim Sinthi, Md. Ekramul Islam, Md. Sayedul Islam Shakib, Mst. Shahnaj Parvin, Abdul Kuddus', 'Journal of Ethnopharmacology', 2026, 'Published', '10.1016/j.jep.2026.122351', '', 'An integrated phytochemical, in vitro, in vivo, and in silico evaluation of Aegle marmelos unripe fruit extracts characterizing bioactive phytoconstituents, pharmacological activities, and computational target interactions.', 'Phytochemistry & In Silico Pharmacology', '', '["Aegle marmelos","Phytochemical Analysis","In Silico Study","Ethnopharmacology","Biological Activities"]'),
('pub-03', 'Comprehensive Analysis of Pithecellobium dulce as a Natural Source of α-Amylase Inhibitors: Experimental and Computational Approaches', 'Nur Mohammad Rasel, Afruz Dilshad Arney, Mst. Shahnaj Parvin, Abdul Kuddus, Jaytirmoy Barmon, Md. Ekramul Islam', 'Journal of Food Biochemistry', 2026, 'Published', '10.1155/jfbc/1537762', '', 'Combined experimental α-amylase inhibition assays and computational molecular modeling investigating Pithecellobium dulce phytochemicals as natural enzyme inhibitors with relevance to glycemic control.', 'Enzymology & Molecular Modeling', '', '["Pithecellobium dulce","α-Amylase Inhibitors","Computational Approaches","Natural Products","Molecular Docking"]'),
('pub-04', 'Investigation of Risk Factors Related to Stroke in the Bangladeshi Population: A Cross-Sectional Study', 'Murshadul Alam Murad, Abdul Kuddus, Sakib Al Hasan, Md. Ismail Hossain Ashik, Sajib Ghosh, Sharmin Sultana, Safia Rashid Priya, Md. Akon Bin Kawsar, Rayhan Uddin, Mohitosh Biswas', 'Health Science Reports', 2026, 'Published', '10.1002/hsr2.72643', '', 'A cross-sectional clinical epidemiological study evaluating sociodemographic and clinical risk factors associated with stroke incidence and outcomes in the Bangladeshi population.', 'Clinical Epidemiology & Biostatistics', '', '["Stroke Risk Factors","Bangladeshi Population","Cross-Sectional Study","Clinical Epidemiology","Public Health"]'),
('pub-05', 'Evaluation of Membrane-Stabilizing and Clot-Lysing Activities of the Chloroform Fraction of Curcuma wallichii Rhizomes: An in vitro Model With Molecular Docking', 'Md. Sabbir Hossain, Sajib Ghosh, Md. Abu Bakar Siddique Jami, Md. Sakib Al Hasan, Joy Sarker, Md. Golam Sadik, A. H. M. Khurshid Alam', 'Natural Product Communications', 2026, 'Published', '10.1177/1934578X261443392', '', 'In vitro evaluation of membrane-stabilizing and thrombolytic clot-lysing activities of the chloroform fraction of Curcuma wallichii rhizomes, supported by molecular docking analyses of active constituents.', 'Natural Product Pharmacology & Docking', '', '["Curcuma wallichii","Membrane Stabilization","Thrombolytic Activity","Molecular Docking","Natural Products"]');

-- ----------------------------------------------------------------------------
-- INITIAL SEED DATA: researchers
-- ----------------------------------------------------------------------------
INSERT IGNORE INTO `researchers` (`id`, `name`, `project`, `role`, `status`) VALUES
('res-1', 'Ruhul Kuddus Shiddiky', 'Project 01: Cancer Bioinformatics', 'Project Administrator', 'Current'),
('res-2', 'Sajib Ghosh', 'Project 01: Cancer Bioinformatics', 'Project Member', 'Current'),
('res-3', 'Md. Mongurul karim Rupom', 'Project 01: Cancer Bioinformatics', 'Project Member', 'Current'),
('res-4', 'Ismail Hossain Ashik', 'Project 01: Cancer Bioinformatics', 'Project Member', 'Current'),
('res-5', 'Md Ruhul Amin Piyas', 'Project 01: Cancer Bioinformatics', 'Project Member', 'Current'),
('res-6', 'Al-amin Islam Apel', 'Project 01: Cancer Bioinformatics', 'Project Member', 'Current'),
('res-7', 'F M Al-Amin Kaisar', 'Project 01: Cancer Bioinformatics', 'Project Member', 'Current'),
('res-8', 'Ruhul Kuddus Shiddiky', 'Project 02: Cancer Bioinformatics', 'Project Administrator', 'Current'),
('res-12', 'Ruhul Kuddus Shiddiky', 'Project 03: Systematic Pan-cancer Characterization', 'Project Administrator', 'Current'),
('res-18', 'Sajib Ghosh', 'Project 04: Network Pharmacology and System Biology', 'Project Administrator', 'Current'),
('res-25', 'Sajib Ghosh', 'Project 05: Microarray Data Analysis and Cancer Bioinformatics', 'Project Administrator', 'Current');

SET foreign_key_checks = 1;

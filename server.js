// server.ts
import express from "express";
import { createServer as createViteServer } from "vite";
import fs2 from "fs";
import path2 from "path";
import crypto from "crypto";

// src/server/db.ts
import mysql from "mysql2/promise";
import dotenv from "dotenv";
import fs from "fs";
import os from "os";
import path from "path";

// src/data/publicationsData.ts
var INITIAL_PUBLICATIONS = [
  {
    id: "pub-01",
    title: "Integrated Network Pharmacology and Molecular Dynamics Unveil the Multi-Target Mechanism of Bioactive Phytochemicals Against Triple-Negative Breast Cancer",
    authors: "Abdul Kuddus, Sajib Ghosh, Kazi Fahim, et al.",
    journal: "Frontiers in Pharmacology",
    year: 2025,
    status: "Published",
    doi: "10.3389/fphar.2025.1149208",
    impactFactor: "5.6",
    abstract: "Triple-negative breast cancer (TNBC) remains a formidable therapeutic challenge due to the absence of ER, PR, and HER2 receptors. In this study, we screened 48 bioactive metabolites from indigenous medicinal plants and identified quercetin, luteolin, and kaempferol as key polypharmacological agents. PPI network analysis revealed EGFR, AKT1, and CASP3 as central topological hubs. 100 ns molecular dynamics simulations in GROMACS confirmed thermodynamic stability with MM-PBSA binding energies below -45 kcal/mol.",
    projectDomain: "Network Pharmacology & CADD",
    graphicalAbstractUrl: "",
    keywords: ["Triple-Negative Breast Cancer", "Network Pharmacology", "Molecular Dynamics", "EGFR", "Phytochemicals"]
  },
  {
    id: "pub-02",
    title: "Computational Screening, Density Functional Theory (DFT), and MD Simulations of Novel Thiazole Derivatives as Potent Inhibitors of SARS-CoV-2 Main Protease (Mpro)",
    authors: "Sajib Ghosh, Abdul Kuddus, Tanvir Ahmed, et al.",
    journal: "Journal of Biomolecular Structure and Dynamics",
    year: 2024,
    status: "Published",
    doi: "10.1080/07391102.2024.2189402",
    impactFactor: "4.4",
    abstract: "SARS-CoV-2 main protease (Mpro) is an indispensable enzyme for viral polyprotein processing. Through virtual screening of synthetic thiazole libraries followed by DFT quantum-chemical calculations (B3LYP/6-311G**), compound 4e exhibited a remarkably narrow HOMO-LUMO gap (\u0394E = 3.42 eV) indicative of high chemical reactivity. Molecular docking into the Catalytic Dyad (His41-Cys145) and 100 ns MD trajectory demonstrated stable hydrogen bonding and low RMSD fluctuations.",
    projectDomain: "CADD & DFT",
    graphicalAbstractUrl: "",
    keywords: ["SARS-CoV-2", "Mpro Inhibitors", "DFT Quantum Chemistry", "HOMO-LUMO", "Molecular Docking"]
  },
  {
    id: "pub-03",
    title: "Identification of Prognostic Immune Infiltration Biomarkers in Hepatocellular Carcinoma via Comprehensive TCGA Multi-Omics and Machine Learning Profiling",
    authors: "Abdul Kuddus, Sajib Ghosh, Nusrat Jahan, et al.",
    journal: "Scientific Reports (Nature Portfolio)",
    year: 2024,
    status: "Published",
    doi: "10.1038/s41598-024-58210-9",
    impactFactor: "4.6",
    abstract: "Hepatocellular carcinoma (HCC) exhibits profound immunological heterogeneity. We mined 374 HCC patient cohorts from TCGA and applied LASSO Cox penalized regression to construct a 5-gene risk signature. CIBERSORT deconvolution indicated that high-risk patients had significantly depleted CD8+ T cells and elevated M2 macrophages. The model achieved an AUC of 0.88 for 3-year overall survival and showed strong drug-response sensitivity to Sorafenib.",
    projectDomain: "Cancer Bioinformatics",
    graphicalAbstractUrl: "",
    keywords: ["Hepatocellular Carcinoma", "TCGA", "TIMER Deconvolution", "LASSO Regression", "Biomarkers"]
  },
  {
    id: "pub-04",
    title: "Microarray Meta-Analysis and Co-Expression Network Analysis (WGCNA) Identify Hub Regulators in Neuropathic Pain Induced by Sciatic Nerve Injury",
    authors: "Sajib Ghosh, Abdul Kuddus, et al.",
    journal: "Molecular Neurobiology (Under Review)",
    year: 2026,
    status: "Under Review",
    impactFactor: "5.1",
    abstract: "Neuropathic pain involves intricate neuro-immune interactions in dorsal root ganglia. We integrated four independent GEO microarray cohorts (GSE30691, GSE24982, GSE89224) using empirical Bayes meta-analysis. WGCNA clustered 1,240 differentially expressed genes into 7 functional modules, highlighting the cyan module as strongly correlated with tactile allodynia. Key chemokine and microglial activation markers were validated computationally.",
    projectDomain: "Microarray Data Analysis",
    graphicalAbstractUrl: "",
    keywords: ["Neuropathic Pain", "WGCNA", "Microarray Meta-Analysis", "GEO", "Hub Genes"]
  },
  {
    id: "pub-05",
    title: "Discovery of Dual JAK2/STAT3 Phosphorylation Inhibitors from South Asian Medicinal Flora: An In Silico Chemogenomic Investigation",
    authors: "Abdul Kuddus, Sajib Ghosh, Rafiqul Islam, et al.",
    journal: "Phytomedicine Plus (Under Review)",
    year: 2026,
    status: "Under Review",
    impactFactor: "4.2",
    abstract: "The JAK2/STAT3 signaling cascade is constitutively hyperactivated in myeloproliferative neoplasms and metastatic tumors. By screening 320 ethnobotanical extracts from Bangladesh and Northeast India, we mapped target selectivity against the kinase and SH2 domains. Free energy perturbation and pharmacokinetic profiling identified two diterpenoid leads with zero hERG cardiotoxicity risk.",
    projectDomain: "CADD & Drug Discovery",
    graphicalAbstractUrl: "",
    keywords: ["JAK2/STAT3", "Phytomedicine", "Chemogenomics", "SH2 Domain", "In Silico Screening"]
  },
  {
    id: "pub-06",
    title: "AI-Guided De Novo Molecular Generation of Small Molecule Inhibitors Targeting KRAS-G12D Mutant Oncogene in Pancreatic Adenocarcinoma",
    authors: "Sajib Ghosh, Abdul Kuddus, Kazi Fahim, et al.",
    journal: "Journal of Chemical Information and Modeling (Submitted)",
    year: 2026,
    status: "Submitted",
    impactFactor: "5.8",
    abstract: "KRAS-G12D has historically been regarded as an undruggable oncogenic driver in pancreatic ductal adenocarcinoma. We implemented a reinforcement learning molecular generative model coupled with 3D equivariant graph neural networks to design novel scaffold binders targeting the switch-II pocket. Generated candidates were filtered for synthetic accessibility (SAscore < 3.5) and validated via microsecond MD simulations.",
    projectDomain: "AI-Driven Drug Discovery",
    graphicalAbstractUrl: "",
    keywords: ["KRAS-G12D", "Generative AI", "De Novo Design", "Graph Neural Networks", "Pancreatic Cancer"]
  }
];

// src/server/db.ts
dotenv.config();
var ROOT_DIR = process.cwd();
function resolveWritableDataDir() {
  const preferredDir = path.join(ROOT_DIR, "data");
  try {
    if (!fs.existsSync(preferredDir)) {
      fs.mkdirSync(preferredDir, { recursive: true });
    }
    fs.accessSync(preferredDir, fs.constants.W_OK);
    return preferredDir;
  } catch {
    const tmpFallback = path.join(os.tmpdir(), "omicslab-data");
    try {
      if (!fs.existsSync(tmpFallback)) {
        fs.mkdirSync(tmpFallback, { recursive: true });
      }
    } catch {
    }
    return tmpFallback;
  }
}
var DATA_DIR = resolveWritableDataDir();
var COURSES_FILE = path.join(DATA_DIR, "courses.json");
var STUDENTS_FILE = path.join(DATA_DIR, "students.json");
var PUBLICATIONS_FILE = path.join(DATA_DIR, "publications.json");
var RESEARCHERS_FILE = path.join(DATA_DIR, "researchers.json");
var DEFAULT_STUDENTS = [
  { id: "stu-1", name: "Nusrat Jahan", email: "nusrat.j@du.ac.bd", phone: "+880 1711-000101", courseId: "omics-101", courseTitle: "Comprehensive Bioinformatics & Computational Genomics", status: "Current", paymentMethod: "bKash", senderNumber: "01711000101", transactionId: "BK984210AX", joinedDate: "2026-10-05" },
  { id: "stu-2", name: "Tanvir Ahmed", email: "tanvir.pharm@ju.ac.bd", phone: "+880 1711-000102", courseId: "omics-102", courseTitle: "Computer-Aided Drug Design (CADD) & DFT Calculations", status: "Enroll", paymentMethod: "Nagad", senderNumber: "01711000102", transactionId: "NG741290BC", joinedDate: "2026-10-18" },
  { id: "stu-3", name: "Farhana Yasmin", email: "farhana.bmb@sust.edu", phone: "+880 1711-000103", courseId: "omics-103", courseTitle: "Network Pharmacology & Systems Biology for Herbal Medicine", status: "Current", paymentMethod: "bKash", senderNumber: "01711000103", transactionId: "BK553190KL", joinedDate: "2026-09-28" },
  { id: "stu-4", name: "Mahmudul Hasan", email: "m.hasan@bracu.ac.bd", phone: "+880 1711-000104", courseId: "omics-105", courseTitle: "Bulk & Single-Cell RNA-Seq Data Analysis with R & Bioconductor", status: "Alumni", paymentMethod: "card", senderNumber: "", transactionId: "CARD-88321", joinedDate: "2026-07-12" },
  { id: "stu-5", name: "Sadia Islam", email: "sadia.gen@cu.ac.bd", phone: "+880 1711-000105", courseId: "omics-104", courseTitle: "Cancer Bioinformatics & Multi-Omics Precision Oncology", status: "Enroll", paymentMethod: "Rocket", senderNumber: "01711000105", transactionId: "RK339104MM", joinedDate: "2026-10-22" },
  { id: "stu-6", name: "Rakibul Islam", email: "rakib.pharm@nsu.edu", phone: "+880 1711-000106", courseId: "omics-106", courseTitle: "AI-Driven Drug Discovery & Deep Learning in Molecular Design", status: "Alumni", paymentMethod: "transfer", senderNumber: "", transactionId: "BANK-99201", joinedDate: "2026-06-15" }
];
var DEFAULT_RESEARCHERS = [
  { id: "res-1", name: "Ruhul Kuddus", project: "Project 01: Cancer Bioinformatics", role: "Project Director", status: "Current" },
  { id: "res-2", name: "Sajib Ghosh", project: "Project 01: Cancer Bioinformatics", role: "Project Member", status: "Current" },
  { id: "res-3", name: "MK Rupom", project: "Project 01: Cancer Bioinformatics", role: "Project Member", status: "Current" },
  { id: "res-4", name: "Ismail Hossain Ashik", project: "Project 01: Cancer Bioinformatics", role: "Project Member", status: "Current" },
  { id: "res-5", name: "Ruhul Amin Piyas", project: "Project 01: Cancer Bioinformatics", role: "Project Member", status: "Current" },
  { id: "res-6", name: "Al-amin Islam Apel", project: "Project 01: Cancer Bioinformatics", role: "Project Member", status: "Current" },
  { id: "res-7", name: "Ruhul Kuddus", project: "Project 02: Cancer Bioinformatics", role: "Project Director", status: "Current" },
  { id: "res-8", name: "Sajib Ghosh", project: "Project 02: Cancer Bioinformatics", role: "Project Member", status: "Current" },
  { id: "res-9", name: "Ismail Hossain Ashik", project: "Project 02: Cancer Bioinformatics", role: "Project Member", status: "Current" },
  { id: "res-10", name: "Abdul Ahad", project: "Project 02: Cancer Bioinformatics", role: "Project Member", status: "Current" },
  { id: "res-11", name: "Ruhul Kuddus", project: "Project 03: Systematic Pan-cancer Characterization", role: "Project Director", status: "Current" },
  { id: "res-12", name: "Sajib Ghosh", project: "Project 03: Systematic Pan-cancer Characterization", role: "Project Member", status: "Current" },
  { id: "res-13", name: "Tithipriya Debnath", project: "Project 03: Systematic Pan-cancer Characterization", role: "Project Member", status: "Current" },
  { id: "res-14", name: "Ruhul Amin Piyas", project: "Project 03: Systematic Pan-cancer Characterization", role: "Project Member", status: "Current" },
  { id: "res-15", name: "Farzana Yasmin Hiya", project: "Project 03: Systematic Pan-cancer Characterization", role: "Project Member", status: "Current" },
  { id: "res-16", name: "Shahriyar Shuvo", project: "Project 03: Systematic Pan-cancer Characterization", role: "Project Member", status: "Current" },
  { id: "res-17", name: "Sajib Ghosh", project: "Project 04: Network Pharmacology and System Biology", role: "Project Director", status: "Current" },
  { id: "res-18", name: "Ruhul Kuddus", project: "Project 04: Network Pharmacology and System Biology", role: "Project Member", status: "Current" },
  { id: "res-19", name: "Ruhul Amin Piyash", project: "Project 04: Network Pharmacology and System Biology", role: "Project Member", status: "Current" },
  { id: "res-20", name: "Zakirul Islam", project: "Project 04: Network Pharmacology and System Biology", role: "Project Member", status: "Current" },
  { id: "res-21", name: "Nusrat Jahan", project: "Project 04: Network Pharmacology and System Biology", role: "Project Member", status: "Current" },
  { id: "res-22", name: "Tithipriya Debnath", project: "Project 04: Network Pharmacology and System Biology", role: "Project Member", status: "Current" },
  { id: "res-23", name: "Sajib Ghosh", project: "Project 05: Microarray Data Analysis and Cancer Bioinformatics", role: "Project Director", status: "Current" },
  { id: "res-24", name: "Marina Yasmin", project: "Project 05: Microarray Data Analysis and Cancer Bioinformatics", role: "Project Member", status: "Current" },
  { id: "res-25", name: "Izazul Anik", project: "Project 05: Microarray Data Analysis and Cancer Bioinformatics", role: "Project Member", status: "Current" },
  { id: "res-26", name: "Israt Jahan Ela", project: "Project 05: Microarray Data Analysis and Cancer Bioinformatics", role: "Project Member", status: "Current" },
  { id: "res-27", name: "Raihanul Huda", project: "Project 05: Microarray Data Analysis and Cancer Bioinformatics", role: "Project Member", status: "Current" }
];
function readJsonFile(filePath, defaultData) {
  try {
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify(defaultData, null, 2), "utf-8");
      return defaultData;
    }
    const raw = fs.readFileSync(filePath, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : defaultData;
  } catch (err) {
    console.error(`Error reading ${filePath}:`, err);
    return defaultData;
  }
}
function writeJsonFile(filePath, data) {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.error(`Error writing ${filePath}:`, err);
  }
}
var pool = null;
var isMySqlConnected = false;
var dbError = null;
function ensureLocalJsonStorage() {
  readJsonFile(STUDENTS_FILE, DEFAULT_STUDENTS);
  readJsonFile(PUBLICATIONS_FILE, INITIAL_PUBLICATIONS);
  readJsonFile(RESEARCHERS_FILE, DEFAULT_RESEARCHERS);
}
function hasMySqlEnvConfigured() {
  const host = (process.env.DB_HOST || "").trim().toLowerCase();
  const user = (process.env.DB_USER || "").trim();
  const name = (process.env.DB_NAME || "").trim();
  const pass = (process.env.DB_PASSWORD || "").trim();
  if (!user || !name) return false;
  const placeholderHosts = /* @__PURE__ */ new Set(["host", "your_db_host", "example.com", "mysql.example.com"]);
  const placeholderUsers = /* @__PURE__ */ new Set([
    "cpanelusername_omicsuser",
    "user",
    "your_db_user",
    "db_user",
    "username",
    "root"
  ]);
  const placeholderNames = /* @__PURE__ */ new Set([
    "cpanelusername_omicsdb",
    "database",
    "your_db_name",
    "db_name",
    "dbname"
  ]);
  if (placeholderHosts.has(host)) return false;
  if (placeholderUsers.has(user.toLowerCase()) && (!pass || pass === "password" || pass === "your_mysql_database_password")) {
    return false;
  }
  if (placeholderNames.has(name.toLowerCase())) return false;
  if (pass === "your_mysql_database_password") return false;
  return true;
}
async function initDatabase() {
  ensureLocalJsonStorage();
  if (!hasMySqlEnvConfigured()) {
    console.log(
      "[Database] Active storage: persistent /data/*.json files (cPanel MySQL standby mode)."
    );
    return;
  }
  try {
    pool = mysql.createPool({
      host: process.env.DB_HOST || "localhost",
      port: Number(process.env.DB_PORT) || 3306,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD || "",
      database: process.env.DB_NAME,
      connectTimeout: 4e3,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });
    const conn = await pool.getConnection();
    try {
      await conn.query(`
        CREATE TABLE IF NOT EXISTS \`courses\` (
          \`id\` VARCHAR(100) NOT NULL,
          \`title\` VARCHAR(255) NOT NULL,
          \`thumbnail_url\` LONGTEXT DEFAULT NULL,
          \`thumbnail_file_name\` VARCHAR(255) DEFAULT NULL,
          \`level\` VARCHAR(100) DEFAULT 'All Levels',
          \`duration\` VARCHAR(100) DEFAULT '16 hours',
          \`total_classes\` INT DEFAULT 16,
          \`total_seats\` INT DEFAULT 30,
          \`starting_date\` VARCHAR(50) DEFAULT NULL,
          \`last_date_of_registration\` VARCHAR(50) DEFAULT NULL,
          \`deadline\` VARCHAR(50) DEFAULT NULL,
          \`course_fee\` DECIMAL(10, 2) DEFAULT 95.00,
          \`current_price\` DECIMAL(10, 2) DEFAULT 95.00,
          \`original_price\` DECIMAL(10, 2) DEFAULT 180.00,
          \`instructors\` VARCHAR(255) DEFAULT NULL,
          \`instructor\` VARCHAR(255) DEFAULT NULL,
          \`mode\` VARCHAR(100) DEFAULT 'Online Live',
          \`category\` VARCHAR(100) DEFAULT 'Bioinformatics',
          \`status\` ENUM('Upcoming', 'Ongoing', 'Completed') DEFAULT 'Upcoming',
          \`featured\` TINYINT(1) DEFAULT 0,
          \`schedule_file_name\` VARCHAR(255) DEFAULT NULL,
          \`schedule_file_url\` LONGTEXT DEFAULT NULL,
          \`syllabus_file_name\` VARCHAR(255) DEFAULT NULL,
          \`syllabus_file_url\` LONGTEXT DEFAULT NULL,
          \`why_this_course\` TEXT DEFAULT NULL,
          \`for_whom_this_course\` TEXT DEFAULT NULL,
          \`full_description\` TEXT DEFAULT NULL,
          \`rating\` DECIMAL(3, 2) DEFAULT 4.90,
          \`reviews_count\` INT DEFAULT 15,
          \`students_count\` INT DEFAULT 30,
          \`prerequisites_json\` LONGTEXT DEFAULT NULL,
          \`syllabus_json\` LONGTEXT DEFAULT NULL,
          \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          \`updated_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          PRIMARY KEY (\`id\`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
      `);
      await conn.query(`
        CREATE TABLE IF NOT EXISTS \`students\` (
          \`id\` VARCHAR(100) NOT NULL,
          \`name\` VARCHAR(255) NOT NULL,
          \`email\` VARCHAR(255) NOT NULL,
          \`phone\` VARCHAR(60) DEFAULT NULL,
          \`course_id\` VARCHAR(100) DEFAULT NULL,
          \`course_title\` VARCHAR(255) NOT NULL,
          \`status\` ENUM('Enroll', 'Current', 'Alumni') DEFAULT 'Enroll',
          \`payment_method\` VARCHAR(50) DEFAULT 'bKash',
          \`sender_number\` VARCHAR(60) DEFAULT NULL,
          \`transaction_id\` VARCHAR(100) DEFAULT NULL,
          \`joined_date\` VARCHAR(50) NOT NULL,
          \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          PRIMARY KEY (\`id\`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
      `);
      try {
        await conn.query("ALTER TABLE `students` ADD COLUMN `sender_number` VARCHAR(60) DEFAULT NULL");
      } catch {
      }
      try {
        await conn.query("ALTER TABLE `students` ADD COLUMN `transaction_id` VARCHAR(100) DEFAULT NULL");
      } catch {
      }
      await conn.query(`
        CREATE TABLE IF NOT EXISTS \`publications\` (
          \`id\` VARCHAR(100) NOT NULL,
          \`title\` TEXT NOT NULL,
          \`authors\` VARCHAR(500) NOT NULL,
          \`journal\` VARCHAR(255) NOT NULL,
          \`year\` INT NOT NULL,
          \`status\` ENUM('Published', 'Under Review', 'Submitted') DEFAULT 'Published',
          \`doi\` VARCHAR(150) DEFAULT NULL,
          \`impact_factor\` VARCHAR(50) DEFAULT NULL,
          \`abstract\` TEXT NOT NULL,
          \`project_domain\` VARCHAR(150) DEFAULT NULL,
          \`graphical_abstract_url\` LONGTEXT DEFAULT NULL,
          \`keywords_json\` TEXT DEFAULT NULL,
          \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          PRIMARY KEY (\`id\`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
      `);
      await conn.query(`
        CREATE TABLE IF NOT EXISTS \`researchers\` (
          \`id\` VARCHAR(100) NOT NULL,
          \`name\` VARCHAR(255) NOT NULL,
          \`project\` VARCHAR(255) NOT NULL,
          \`role\` VARCHAR(255) NOT NULL,
          \`status\` ENUM('Current', 'Completed') DEFAULT 'Current',
          \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          PRIMARY KEY (\`id\`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
      `);
      isMySqlConnected = true;
      dbError = null;
      console.log(`[Database] Connected to cPanel MySQL database "${process.env.DB_NAME}" at ${process.env.DB_HOST || "localhost"}`);
      await seedInitialDataIfEmpty();
    } finally {
      conn.release();
    }
  } catch (_err) {
    isMySqlConnected = false;
    dbError = null;
    if (pool) {
      await pool.end().catch(() => {
      });
      pool = null;
    }
    console.log(
      "[Database] Local MySQL daemon not detected in preview container; using persistent /data/*.json storage (ready for cPanel MySQL)."
    );
  }
}
async function seedInitialDataIfEmpty() {
  if (!pool || !isMySqlConnected) return;
  const [courseRows] = await pool.query("SELECT COUNT(*) as cnt FROM `courses`");
  if (courseRows[0].cnt === 0) {
    const initialCourses = readJsonFile(COURSES_FILE, []);
    for (const c of initialCourses) {
      await insertCourseToMySql(c);
    }
  }
  const [studentRows] = await pool.query("SELECT COUNT(*) as cnt FROM `students`");
  if (studentRows[0].cnt === 0) {
    const initialStudents = readJsonFile(STUDENTS_FILE, DEFAULT_STUDENTS);
    for (const s of initialStudents) {
      await pool.query(
        `INSERT IGNORE INTO \`students\` (\`id\`, \`name\`, \`email\`, \`phone\`, \`course_id\`, \`course_title\`, \`status\`, \`payment_method\`, \`sender_number\`, \`transaction_id\`, \`joined_date\`)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          s.id,
          s.name,
          s.email,
          s.phone || "",
          s.courseId || "",
          s.courseTitle,
          s.status,
          s.paymentMethod || "bKash",
          s.senderNumber || "",
          s.transactionId || "",
          s.joinedDate
        ]
      );
    }
  }
  const [pubRows] = await pool.query("SELECT COUNT(*) as cnt FROM `publications`");
  if (pubRows[0].cnt === 0) {
    const initialPubs = readJsonFile(PUBLICATIONS_FILE, INITIAL_PUBLICATIONS);
    for (const p of initialPubs) {
      await pool.query(
        `INSERT IGNORE INTO \`publications\` (\`id\`, \`title\`, \`authors\`, \`journal\`, \`year\`, \`status\`, \`doi\`, \`impact_factor\`, \`abstract\`, \`project_domain\`, \`graphical_abstract_url\`, \`keywords_json\`)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          p.id,
          p.title,
          p.authors,
          p.journal,
          Number(p.year) || 2026,
          p.status || "Published",
          p.doi || "",
          p.impactFactor || "",
          p.abstract || "",
          p.projectDomain || "",
          p.graphicalAbstractUrl || "",
          JSON.stringify(p.keywords || [])
        ]
      );
    }
  }
  const [resRows] = await pool.query("SELECT COUNT(*) as cnt FROM `researchers`");
  if (resRows[0].cnt === 0) {
    const initialResearchers = readJsonFile(RESEARCHERS_FILE, DEFAULT_RESEARCHERS);
    for (const r of initialResearchers) {
      await pool.query(
        `INSERT IGNORE INTO \`researchers\` (\`id\`, \`name\`, \`project\`, \`role\`, \`status\`)
         VALUES (?, ?, ?, ?, ?)`,
        [r.id, r.name, r.project, r.role, r.status]
      );
    }
  }
}
function mapRowToCourse(row) {
  let prerequisites = [];
  let syllabus = [];
  try {
    if (row.prerequisites_json) prerequisites = JSON.parse(row.prerequisites_json);
  } catch {
  }
  try {
    if (row.syllabus_json) syllabus = JSON.parse(row.syllabus_json);
  } catch {
  }
  return {
    id: row.id,
    title: row.title,
    thumbnailUrl: row.thumbnail_url || "",
    thumbnailFileName: row.thumbnail_file_name || "",
    level: row.level || "All Levels",
    duration: row.duration || "16 hours",
    totalClasses: Number(row.total_classes) || 16,
    totalSeats: Number(row.total_seats) || 30,
    startingDate: row.starting_date || "",
    lastDateOfRegistration: row.last_date_of_registration || "",
    deadline: row.deadline || row.last_date_of_registration || "",
    courseFee: Number(row.course_fee) || 0,
    currentPrice: Number(row.current_price) || Number(row.course_fee) || 0,
    originalPrice: Number(row.original_price) || 0,
    instructors: row.instructors || row.instructor || "",
    instructor: row.instructor || row.instructors || "",
    mode: row.mode || "Online Live",
    category: row.category || "Bioinformatics",
    status: row.status || "Upcoming",
    featured: Boolean(row.featured),
    scheduleFileName: row.schedule_file_name || "",
    scheduleFileUrl: row.schedule_file_url || "",
    syllabusFileName: row.syllabus_file_name || "",
    syllabusFileUrl: row.syllabus_file_url || "",
    whyThisCourse: row.why_this_course || row.full_description || "",
    forWhomThisCourse: row.for_whom_this_course || "",
    fullDescription: row.full_description || row.why_this_course || "",
    rating: Number(row.rating) || 4.9,
    reviewsCount: Number(row.reviews_count) || 15,
    studentsCount: Number(row.students_count) || 30,
    prerequisites,
    syllabus
  };
}
async function insertCourseToMySql(c) {
  if (!pool) return;
  await pool.query(
    `INSERT INTO \`courses\` (
      \`id\`, \`title\`, \`thumbnail_url\`, \`thumbnail_file_name\`, \`level\`, \`duration\`,
      \`total_classes\`, \`total_seats\`, \`starting_date\`, \`last_date_of_registration\`, \`deadline\`,
      \`course_fee\`, \`current_price\`, \`original_price\`, \`instructors\`, \`instructor\`,
      \`mode\`, \`category\`, \`status\`, \`featured\`,
      \`schedule_file_name\`, \`schedule_file_url\`, \`syllabus_file_name\`, \`syllabus_file_url\`,
      \`why_this_course\`, \`for_whom_this_course\`, \`full_description\`,
      \`rating\`, \`reviews_count\`, \`students_count\`, \`prerequisites_json\`, \`syllabus_json\`
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
      \`title\` = VALUES(\`title\`),
      \`thumbnail_url\` = VALUES(\`thumbnail_url\`),
      \`thumbnail_file_name\` = VALUES(\`thumbnail_file_name\`),
      \`level\` = VALUES(\`level\`),
      \`duration\` = VALUES(\`duration\`),
      \`total_classes\` = VALUES(\`total_classes\`),
      \`total_seats\` = VALUES(\`total_seats\`),
      \`starting_date\` = VALUES(\`starting_date\`),
      \`last_date_of_registration\` = VALUES(\`last_date_of_registration\`),
      \`deadline\` = VALUES(\`deadline\`),
      \`course_fee\` = VALUES(\`course_fee\`),
      \`current_price\` = VALUES(\`current_price\`),
      \`original_price\` = VALUES(\`original_price\`),
      \`instructors\` = VALUES(\`instructors\`),
      \`instructor\` = VALUES(\`instructor\`),
      \`mode\` = VALUES(\`mode\`),
      \`category\` = VALUES(\`category\`),
      \`status\` = VALUES(\`status\`),
      \`featured\` = VALUES(\`featured\`),
      \`schedule_file_name\` = VALUES(\`schedule_file_name\`),
      \`schedule_file_url\` = VALUES(\`schedule_file_url\`),
      \`syllabus_file_name\` = VALUES(\`syllabus_file_name\`),
      \`syllabus_file_url\` = VALUES(\`syllabus_file_url\`),
      \`why_this_course\` = VALUES(\`why_this_course\`),
      \`for_whom_this_course\` = VALUES(\`for_whom_this_course\`),
      \`full_description\` = VALUES(\`full_description\`),
      \`prerequisites_json\` = VALUES(\`prerequisites_json\`),
      \`syllabus_json\` = VALUES(\`syllabus_json\`)`,
    [
      c.id,
      c.title,
      c.thumbnailUrl || "",
      c.thumbnailFileName || "",
      c.level || "All Levels",
      c.duration || "16 hours",
      Number(c.totalClasses) || 16,
      Number(c.totalSeats) || 30,
      c.startingDate || "",
      c.lastDateOfRegistration || c.deadline || "",
      c.deadline || c.lastDateOfRegistration || "",
      Number(c.courseFee ?? c.currentPrice) || 0,
      Number(c.currentPrice ?? c.courseFee) || 0,
      Number(c.originalPrice) || 0,
      c.instructors || c.instructor || "",
      c.instructor || c.instructors || "",
      c.mode || "Online Live",
      c.category || "Bioinformatics",
      c.status || "Upcoming",
      c.featured ? 1 : 0,
      c.scheduleFileName || "",
      c.scheduleFileUrl || "",
      c.syllabusFileName || "",
      c.syllabusFileUrl || "",
      c.whyThisCourse || c.fullDescription || "",
      c.forWhomThisCourse || "",
      c.fullDescription || c.whyThisCourse || "",
      Number(c.rating) || 4.9,
      Number(c.reviewsCount) || 15,
      Number(c.studentsCount) || 30,
      JSON.stringify(c.prerequisites || []),
      JSON.stringify(c.syllabus || [])
    ]
  );
}
var DB = {
  async getStatus() {
    const courses = await this.getCourses();
    const students = await this.getStudents();
    const publications = await this.getPublications();
    const researchers = await this.getResearchers();
    return {
      engine: isMySqlConnected ? "mysql" : "json-local",
      connected: isMySqlConnected,
      host: process.env.DB_HOST || "localhost",
      database: isMySqlConnected ? process.env.DB_NAME : "data/*.json (cPanel MySQL Ready)",
      error: dbError,
      counts: {
        courses: courses.length,
        students: students.length,
        publications: publications.length,
        researchers: researchers.length
      }
    };
  },
  // --- COURSES ---
  async getCourses() {
    if (isMySqlConnected && pool) {
      const [rows] = await pool.query(
        "SELECT * FROM `courses` ORDER BY `created_at` DESC"
      );
      return rows.map(mapRowToCourse);
    }
    return readJsonFile(COURSES_FILE, []);
  },
  async getCourseById(id) {
    if (isMySqlConnected && pool) {
      const [rows] = await pool.query(
        "SELECT * FROM `courses` WHERE `id` = ? LIMIT 1",
        [id]
      );
      return rows.length > 0 ? mapRowToCourse(rows[0]) : null;
    }
    const courses = readJsonFile(COURSES_FILE, []);
    return courses.find((c) => c.id === id) || null;
  },
  async saveCourse(course, isNew) {
    if (isMySqlConnected && pool) {
      await insertCourseToMySql(course);
    }
    const courses = readJsonFile(COURSES_FILE, []);
    const idx = courses.findIndex((c) => c.id === course.id);
    if (idx >= 0) {
      courses[idx] = course;
    } else if (isNew) {
      courses.unshift(course);
    } else {
      courses.push(course);
    }
    writeJsonFile(COURSES_FILE, courses);
    return course;
  },
  async deleteCourse(id) {
    if (isMySqlConnected && pool) {
      await pool.query("DELETE FROM `courses` WHERE `id` = ?", [id]);
    }
    const courses = readJsonFile(COURSES_FILE, []);
    const filtered = courses.filter((c) => c.id !== id);
    const existed = filtered.length !== courses.length;
    writeJsonFile(COURSES_FILE, filtered);
    return existed || isMySqlConnected;
  },
  // --- STUDENTS & ENROLLMENTS ---
  async getStudents() {
    if (isMySqlConnected && pool) {
      const [rows] = await pool.query(
        "SELECT * FROM `students` ORDER BY `created_at` DESC"
      );
      return rows.map((r) => ({
        id: r.id,
        name: r.name,
        email: r.email,
        phone: r.phone || "",
        courseId: r.course_id || "",
        courseTitle: r.course_title,
        status: r.status || "Enroll",
        paymentMethod: r.payment_method || "bKash",
        senderNumber: r.sender_number || "",
        transactionId: r.transaction_id || "",
        joinedDate: r.joined_date
      }));
    }
    return readJsonFile(STUDENTS_FILE, DEFAULT_STUDENTS);
  },
  async getStudentsByLookup(query) {
    const q = (query || "").trim().toLowerCase();
    if (!q) return [];
    const all = await this.getStudents();
    return all.filter(
      (s) => s.email.toLowerCase() === q || s.phone && s.phone.replace(/\s+/g, "").toLowerCase().includes(q.replace(/\s+/g, "")) || s.transactionId && s.transactionId.toLowerCase() === q
    );
  },
  async createStudent(student) {
    const newStudent = {
      id: student.id || `stu-${Date.now().toString(36)}`,
      name: student.name,
      email: student.email,
      phone: student.phone || "",
      courseId: student.courseId || "",
      courseTitle: student.courseTitle,
      status: student.status || "Enroll",
      paymentMethod: student.paymentMethod || "bKash",
      senderNumber: student.senderNumber || "",
      transactionId: student.transactionId || "",
      joinedDate: student.joinedDate || (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
    };
    if (isMySqlConnected && pool) {
      await pool.query(
        `INSERT INTO \`students\` (\`id\`, \`name\`, \`email\`, \`phone\`, \`course_id\`, \`course_title\`, \`status\`, \`payment_method\`, \`sender_number\`, \`transaction_id\`, \`joined_date\`)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          newStudent.id,
          newStudent.name,
          newStudent.email,
          newStudent.phone,
          newStudent.courseId,
          newStudent.courseTitle,
          newStudent.status,
          newStudent.paymentMethod,
          newStudent.senderNumber,
          newStudent.transactionId,
          newStudent.joinedDate
        ]
      );
    }
    const students = readJsonFile(STUDENTS_FILE, DEFAULT_STUDENTS);
    students.unshift(newStudent);
    writeJsonFile(STUDENTS_FILE, students);
    return newStudent;
  },
  async updateStudent(id, updates) {
    const students = await this.getStudents();
    const existing = students.find((s) => s.id === id);
    if (!existing) return null;
    const updated = { ...existing, ...updates, id };
    if (isMySqlConnected && pool) {
      await pool.query(
        `UPDATE \`students\` SET \`name\` = ?, \`email\` = ?, \`phone\` = ?, \`course_title\` = ?, \`status\` = ?, \`payment_method\` = ?, \`sender_number\` = ?, \`transaction_id\` = ?, \`joined_date\` = ? WHERE \`id\` = ?`,
        [
          updated.name,
          updated.email,
          updated.phone || "",
          updated.courseTitle,
          updated.status,
          updated.paymentMethod || "bKash",
          updated.senderNumber || "",
          updated.transactionId || "",
          updated.joinedDate,
          id
        ]
      );
    }
    const localList = readJsonFile(STUDENTS_FILE, DEFAULT_STUDENTS);
    const idx = localList.findIndex((s) => s.id === id);
    if (idx !== -1) {
      localList[idx] = updated;
      writeJsonFile(STUDENTS_FILE, localList);
    }
    return updated;
  },
  async deleteStudent(id) {
    if (isMySqlConnected && pool) {
      await pool.query("DELETE FROM `students` WHERE `id` = ?", [id]);
    }
    const localList = readJsonFile(STUDENTS_FILE, DEFAULT_STUDENTS);
    const filtered = localList.filter((s) => s.id !== id);
    writeJsonFile(STUDENTS_FILE, filtered);
    return true;
  },
  // --- PUBLICATIONS ---
  async getPublications() {
    if (isMySqlConnected && pool) {
      const [rows] = await pool.query(
        "SELECT * FROM `publications` ORDER BY `year` DESC, `created_at` DESC"
      );
      return rows.map((r) => {
        let keywords = [];
        try {
          if (r.keywords_json) keywords = JSON.parse(r.keywords_json);
        } catch {
        }
        return {
          id: r.id,
          title: r.title,
          authors: r.authors,
          journal: r.journal,
          year: Number(r.year) || 2026,
          status: r.status || "Published",
          doi: r.doi || void 0,
          impactFactor: r.impact_factor || void 0,
          abstract: r.abstract || "",
          projectDomain: r.project_domain || "",
          graphicalAbstractUrl: r.graphical_abstract_url || "",
          keywords
        };
      });
    }
    return readJsonFile(PUBLICATIONS_FILE, INITIAL_PUBLICATIONS);
  },
  async createPublication(pub) {
    const newPub = {
      id: pub.id || `pub-${Date.now().toString(36)}`,
      title: pub.title,
      authors: pub.authors || "OmicsLab-bd Research Group",
      journal: pub.journal || "Journal of Biomolecular Structure and Dynamics",
      year: Number(pub.year) || (/* @__PURE__ */ new Date()).getFullYear(),
      status: pub.status || "Published",
      doi: pub.doi || "",
      impactFactor: pub.impactFactor || "",
      abstract: pub.abstract || "",
      projectDomain: pub.projectDomain || "CADD & Molecular Modeling",
      graphicalAbstractUrl: pub.graphicalAbstractUrl || "",
      keywords: Array.isArray(pub.keywords) ? pub.keywords : typeof pub.keywords === "string" ? pub.keywords.split(",").map((k) => k.trim()).filter(Boolean) : ["Bioinformatics", "OmicsLab-bd"]
    };
    if (isMySqlConnected && pool) {
      await pool.query(
        `INSERT INTO \`publications\` (\`id\`, \`title\`, \`authors\`, \`journal\`, \`year\`, \`status\`, \`doi\`, \`impact_factor\`, \`abstract\`, \`project_domain\`, \`graphical_abstract_url\`, \`keywords_json\`)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          newPub.id,
          newPub.title,
          newPub.authors,
          newPub.journal,
          newPub.year,
          newPub.status,
          newPub.doi,
          newPub.impactFactor,
          newPub.abstract,
          newPub.projectDomain,
          newPub.graphicalAbstractUrl,
          JSON.stringify(newPub.keywords)
        ]
      );
    }
    const localList = readJsonFile(PUBLICATIONS_FILE, INITIAL_PUBLICATIONS);
    localList.unshift(newPub);
    writeJsonFile(PUBLICATIONS_FILE, localList);
    return newPub;
  },
  async updatePublication(id, updates) {
    const pubs = await this.getPublications();
    const existing = pubs.find((p) => p.id === id);
    if (!existing) return null;
    const keywordsArr = Array.isArray(updates.keywords) ? updates.keywords : typeof updates.keywords === "string" ? updates.keywords.split(",").map((k) => k.trim()).filter(Boolean) : existing.keywords || [];
    const updated = { ...existing, ...updates, keywords: keywordsArr, id };
    if (isMySqlConnected && pool) {
      await pool.query(
        `UPDATE \`publications\` SET \`title\` = ?, \`authors\` = ?, \`journal\` = ?, \`year\` = ?, \`status\` = ?, \`doi\` = ?, \`impact_factor\` = ?, \`abstract\` = ?, \`project_domain\` = ?, \`keywords_json\` = ? WHERE \`id\` = ?`,
        [
          updated.title,
          updated.authors,
          updated.journal,
          Number(updated.year) || 2026,
          updated.status,
          updated.doi || "",
          updated.impactFactor || "",
          updated.abstract || "",
          updated.projectDomain || "",
          JSON.stringify(updated.keywords || []),
          id
        ]
      );
    }
    const localList = readJsonFile(PUBLICATIONS_FILE, INITIAL_PUBLICATIONS);
    const idx = localList.findIndex((p) => p.id === id);
    if (idx !== -1) {
      localList[idx] = updated;
      writeJsonFile(PUBLICATIONS_FILE, localList);
    }
    return updated;
  },
  async deletePublication(id) {
    if (isMySqlConnected && pool) {
      await pool.query("DELETE FROM `publications` WHERE `id` = ?", [id]);
    }
    const localList = readJsonFile(PUBLICATIONS_FILE, INITIAL_PUBLICATIONS);
    const filtered = localList.filter((p) => p.id !== id);
    writeJsonFile(PUBLICATIONS_FILE, filtered);
    return true;
  },
  // --- RESEARCHERS ---
  async getResearchers() {
    if (isMySqlConnected && pool) {
      const [rows] = await pool.query(
        "SELECT * FROM `researchers` ORDER BY `created_at` ASC"
      );
      return rows.map((r) => ({
        id: r.id,
        name: r.name,
        project: r.project,
        role: r.role,
        status: r.status || "Current"
      }));
    }
    return readJsonFile(RESEARCHERS_FILE, DEFAULT_RESEARCHERS);
  },
  async createResearcher(res) {
    const newRes = {
      id: res.id || `res-${Date.now().toString(36)}`,
      name: res.name,
      project: res.project || "Project 1 (CADD)",
      role: res.role || "Research Fellow",
      status: res.status || "Current"
    };
    if (isMySqlConnected && pool) {
      await pool.query(
        `INSERT INTO \`researchers\` (\`id\`, \`name\`, \`project\`, \`role\`, \`status\`)
         VALUES (?, ?, ?, ?, ?)`,
        [newRes.id, newRes.name, newRes.project, newRes.role, newRes.status]
      );
    }
    const localList = readJsonFile(RESEARCHERS_FILE, DEFAULT_RESEARCHERS);
    localList.unshift(newRes);
    writeJsonFile(RESEARCHERS_FILE, localList);
    return newRes;
  },
  async updateResearcher(id, updates) {
    const researchers = await this.getResearchers();
    const existing = researchers.find((r) => r.id === id);
    if (!existing) return null;
    const updated = { ...existing, ...updates, id };
    if (isMySqlConnected && pool) {
      await pool.query(
        `UPDATE \`researchers\` SET \`name\` = ?, \`project\` = ?, \`role\` = ?, \`status\` = ? WHERE \`id\` = ?`,
        [updated.name, updated.project, updated.role, updated.status, id]
      );
    }
    const localList = readJsonFile(RESEARCHERS_FILE, DEFAULT_RESEARCHERS);
    const idx = localList.findIndex((r) => r.id === id);
    if (idx !== -1) {
      localList[idx] = updated;
      writeJsonFile(RESEARCHERS_FILE, localList);
    }
    return updated;
  },
  async deleteResearcher(id) {
    if (isMySqlConnected && pool) {
      await pool.query("DELETE FROM `researchers` WHERE `id` = ?", [id]);
    }
    const localList = readJsonFile(RESEARCHERS_FILE, DEFAULT_RESEARCHERS);
    const filtered = localList.filter((r) => r.id !== id);
    writeJsonFile(RESEARCHERS_FILE, filtered);
    return true;
  },
  // --- EXPORT LIVE SQL DUMP FOR CPANEL PHPMYADMIN ---
  async generateLiveSqlDump() {
    const schemaPath = path.join(ROOT_DIR, "database", "schema.sql");
    if (fs.existsSync(schemaPath)) {
      return fs.readFileSync(schemaPath, "utf-8");
    }
    return "-- schema.sql not found";
  }
};

// server.ts
var ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@omicslab-bd.org";
var ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "OmicsAdmin2025!";
var ADMIN_NAME = process.env.ADMIN_NAME || "Abdul Kuddus";
var ADMIN_SECRET = process.env.ADMIN_SECRET || "omicslab_bd_cpanel_secret_key_2026";
function createAdminToken(email) {
  const payload = JSON.stringify({
    email,
    name: ADMIN_NAME,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1e3
    // 7 days
  });
  const base64Payload = Buffer.from(payload).toString("base64url");
  const signature = crypto.createHmac("sha256", ADMIN_SECRET).update(base64Payload).digest("base64url");
  return `${base64Payload}.${signature}`;
}
function verifyAdminToken(token) {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [base64Payload, signature] = parts;
  const expectedSig = crypto.createHmac("sha256", ADMIN_SECRET).update(base64Payload).digest("base64url");
  if (signature !== expectedSig) return null;
  try {
    const decoded = JSON.parse(Buffer.from(base64Payload, "base64url").toString("utf-8"));
    if (!decoded.exp || Date.now() > decoded.exp) return null;
    return { email: decoded.email, name: decoded.name || ADMIN_NAME };
  } catch {
    return null;
  }
}
function requireAdminAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  const headerToken = authHeader && authHeader.startsWith("Bearer ") ? authHeader.slice(7) : void 0;
  const queryToken = typeof req.query.token === "string" ? req.query.token : void 0;
  const verified = verifyAdminToken(headerToken || queryToken);
  if (!verified) {
    res.status(401).json({ error: "Unauthorized: Valid Admin authentication required." });
    return;
  }
  next();
}
async function startServer() {
  await initDatabase();
  const app = express();
  const PORT = Number(process.env.PORT) || 3e3;
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ extended: true, limit: "50mb" }));
  app.post("/api/admin/login", (req, res) => {
    const { email, password } = req.body || {};
    if (typeof email === "string" && typeof password === "string" && email.trim().toLowerCase() === ADMIN_EMAIL.trim().toLowerCase() && password === ADMIN_PASSWORD) {
      const token = createAdminToken(ADMIN_EMAIL);
      res.json({
        success: true,
        token,
        admin: {
          email: ADMIN_EMAIL,
          name: ADMIN_NAME
        }
      });
      return;
    }
    res.status(401).json({ error: "Invalid administrator email or password." });
  });
  app.get("/api/admin/verify", (req, res) => {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.startsWith("Bearer ") ? authHeader.slice(7) : void 0;
    const verified = verifyAdminToken(token);
    if (!verified) {
      res.status(401).json({ authenticated: false });
      return;
    }
    res.json({
      authenticated: true,
      admin: verified
    });
  });
  app.get("/api/db-status", async (_req, res) => {
    try {
      const status = await DB.getStatus();
      res.json(status);
    } catch (err) {
      res.status(500).json({ error: err?.message || "Failed to read database status" });
    }
  });
  app.get("/api/database/schema.sql", requireAdminAuth, async (_req, res) => {
    try {
      const sql = await DB.generateLiveSqlDump();
      res.setHeader("Content-Type", "application/sql; charset=utf-8");
      res.setHeader("Content-Disposition", 'attachment; filename="omicslab_bd_cpanel_mysql.sql"');
      res.send(sql);
    } catch (err) {
      res.status(500).send("-- Failed to generate SQL dump");
    }
  });
  app.get("/api/courses", async (_req, res) => {
    try {
      const courses = await DB.getCourses();
      res.json(courses);
    } catch (err) {
      res.status(500).json({ error: err?.message || "Failed to fetch courses" });
    }
  });
  app.get("/api/courses/:id", async (req, res) => {
    try {
      const course = await DB.getCourseById(req.params.id);
      if (!course) {
        res.status(404).json({ error: "Course not found" });
        return;
      }
      res.json(course);
    } catch (err) {
      res.status(500).json({ error: err?.message || "Failed to fetch course" });
    }
  });
  app.post("/api/courses", requireAdminAuth, async (req, res) => {
    try {
      const newCourse = req.body;
      if (!newCourse.title) {
        res.status(400).json({ error: "Course Title is required" });
        return;
      }
      const generatedId = newCourse.id || newCourse.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") + "-" + Date.now().toString().slice(-4);
      const fee = newCourse.courseFee !== void 0 ? Number(newCourse.courseFee) : Number(newCourse.currentPrice) || 95;
      const regDeadline = newCourse.lastDateOfRegistration || newCourse.deadline || "2026-12-31";
      const start = newCourse.startingDate || regDeadline;
      const instructorText = newCourse.instructors || newCourse.instructor || "OmicsLab-bd Faculty";
      const totalClassesVal = newCourse.totalClasses !== void 0 ? Number(newCourse.totalClasses) : 16;
      const totalSeatsVal = newCourse.totalSeats !== void 0 ? Number(newCourse.totalSeats) : 30;
      const whyText = newCourse.whyThisCourse || newCourse.fullDescription || "Hands-on computational biology and bioinformatics training designed for publication-grade research.";
      const forWhomText = newCourse.forWhomThisCourse || "Students, researchers, and faculty members in pharmacy, biotechnology, biochemistry, genetics, and life sciences.";
      const courseWithDefaults = {
        ...newCourse,
        id: generatedId,
        title: newCourse.title,
        thumbnailUrl: newCourse.thumbnailUrl || "",
        thumbnailFileName: newCourse.thumbnailFileName || "",
        totalClasses: totalClassesVal,
        totalSeats: totalSeatsVal,
        startingDate: start,
        lastDateOfRegistration: regDeadline,
        deadline: regDeadline,
        courseFee: fee,
        currentPrice: fee,
        originalPrice: Number(newCourse.originalPrice) || Math.round(fee * 1.5),
        instructors: instructorText,
        instructor: instructorText,
        scheduleFileName: newCourse.scheduleFileName || "",
        scheduleFileUrl: newCourse.scheduleFileUrl || "",
        syllabusFileName: newCourse.syllabusFileName || "",
        syllabusFileUrl: newCourse.syllabusFileUrl || "",
        whyThisCourse: whyText,
        forWhomThisCourse: forWhomText,
        fullDescription: whyText,
        level: newCourse.level || "All Levels",
        duration: newCourse.duration || `${totalClassesVal} Classes`,
        mode: newCourse.mode || "Online Live",
        category: newCourse.category || "Bioinformatics",
        status: newCourse.status || "Upcoming",
        rating: newCourse.rating || 4.9,
        reviewsCount: newCourse.reviewsCount || 15,
        studentsCount: newCourse.studentsCount || Number(totalSeatsVal) || 30,
        prerequisites: newCourse.prerequisites || [forWhomText],
        syllabus: newCourse.syllabus || [
          {
            title: "Module 1: Core Foundations & Computational Setup",
            lecturesCount: Math.max(2, Math.floor(Number(totalClassesVal) / 2) || 4),
            duration: "8 hours",
            topics: ["Biological Databases & Retrieval", "Pipeline Configuration", "Guided Lab Session"]
          },
          {
            title: "Module 2: Advanced Analysis & Manuscript Preparation",
            lecturesCount: Math.max(2, Math.ceil(Number(totalClassesVal) / 2) || 4),
            duration: "8 hours",
            topics: ["Statistical Interpretation", "High-Resolution Figure Generation", "Capstone Review"]
          }
        ]
      };
      const saved = await DB.saveCourse(courseWithDefaults, true);
      res.status(201).json(saved);
    } catch (err) {
      res.status(500).json({ error: err?.message || "Failed to create course" });
    }
  });
  app.put("/api/courses/:id", requireAdminAuth, async (req, res) => {
    try {
      const existing = await DB.getCourseById(req.params.id);
      if (!existing) {
        res.status(404).json({ error: "Course not found" });
        return;
      }
      const updates = req.body;
      const fee = updates.courseFee !== void 0 ? Number(updates.courseFee) : updates.currentPrice !== void 0 ? Number(updates.currentPrice) : existing.courseFee ?? existing.currentPrice;
      const regDeadline = updates.lastDateOfRegistration !== void 0 ? updates.lastDateOfRegistration : updates.deadline !== void 0 ? updates.deadline : existing.lastDateOfRegistration ?? existing.deadline;
      const instructorText = updates.instructors !== void 0 ? updates.instructors : updates.instructor !== void 0 ? updates.instructor : existing.instructors ?? existing.instructor;
      const whyText = updates.whyThisCourse !== void 0 ? updates.whyThisCourse : updates.fullDescription !== void 0 ? updates.fullDescription : existing.whyThisCourse ?? existing.fullDescription;
      const updatedCourse = {
        ...existing,
        ...updates,
        id: req.params.id,
        courseFee: fee,
        currentPrice: fee,
        lastDateOfRegistration: regDeadline,
        deadline: regDeadline,
        instructors: instructorText,
        instructor: instructorText,
        whyThisCourse: whyText,
        fullDescription: whyText
      };
      const saved = await DB.saveCourse(updatedCourse, false);
      res.json(saved);
    } catch (err) {
      res.status(500).json({ error: err?.message || "Failed to update course" });
    }
  });
  app.delete("/api/courses/:id", requireAdminAuth, async (req, res) => {
    try {
      const deleted = await DB.deleteCourse(req.params.id);
      if (!deleted) {
        res.status(404).json({ error: "Course not found" });
        return;
      }
      res.json({ success: true, deletedId: req.params.id });
    } catch (err) {
      res.status(500).json({ error: err?.message || "Failed to delete course" });
    }
  });
  app.get("/api/students/lookup", async (req, res) => {
    try {
      const query = typeof req.query.q === "string" ? req.query.q : "";
      if (!query.trim()) {
        res.status(400).json({ error: "Please provide your registered email, phone number, or TrxID." });
        return;
      }
      const matches = await DB.getStudentsByLookup(query);
      res.json(matches);
    } catch (err) {
      res.status(500).json({ error: err?.message || "Failed to lookup student enrollment" });
    }
  });
  app.get("/api/students", requireAdminAuth, async (_req, res) => {
    try {
      const students = await DB.getStudents();
      res.json(students);
    } catch (err) {
      res.status(500).json({ error: err?.message || "Failed to fetch students" });
    }
  });
  app.post("/api/students", requireAdminAuth, async (req, res) => {
    try {
      const { name, email, phone, courseId, courseTitle, status, paymentMethod, senderNumber, transactionId, joinedDate } = req.body;
      if (!name || !email) {
        res.status(400).json({ error: "Student name and email are required" });
        return;
      }
      const created = await DB.createStudent({
        name,
        email,
        phone,
        courseId,
        courseTitle: courseTitle || "Bioinformatics Cohort",
        status: status || "Enroll",
        paymentMethod: paymentMethod || "bKash",
        senderNumber: senderNumber || "",
        transactionId: transactionId || "",
        joinedDate: joinedDate || (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
      });
      res.status(201).json(created);
    } catch (err) {
      res.status(500).json({ error: err?.message || "Failed to create student" });
    }
  });
  app.post("/api/enrollments", async (req, res) => {
    try {
      const { fullName, name, email, phone, courseId, courseTitle, paymentMethod, senderNumber, transactionId } = req.body;
      const studentName = fullName || name;
      if (!studentName || !email) {
        res.status(400).json({ error: "Full Name and Email are required for enrollment" });
        return;
      }
      const created = await DB.createStudent({
        name: studentName,
        email,
        phone: phone || "",
        courseId: courseId || "",
        courseTitle: courseTitle || "Bioinformatics Cohort",
        status: "Enroll",
        paymentMethod: paymentMethod || "bKash",
        senderNumber: senderNumber || phone || "",
        transactionId: transactionId || "",
        joinedDate: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
      });
      res.status(201).json(created);
    } catch (err) {
      res.status(500).json({ error: err?.message || "Failed to record enrollment" });
    }
  });
  app.put("/api/students/:id", requireAdminAuth, async (req, res) => {
    try {
      const updated = await DB.updateStudent(req.params.id, req.body);
      if (!updated) {
        res.status(404).json({ error: "Student not found" });
        return;
      }
      res.json(updated);
    } catch (err) {
      res.status(500).json({ error: err?.message || "Failed to update student" });
    }
  });
  app.delete("/api/students/:id", requireAdminAuth, async (req, res) => {
    try {
      await DB.deleteStudent(req.params.id);
      res.json({ success: true, deletedId: req.params.id });
    } catch (err) {
      res.status(500).json({ error: err?.message || "Failed to delete student" });
    }
  });
  app.get("/api/publications", async (_req, res) => {
    try {
      const publications = await DB.getPublications();
      res.json(publications);
    } catch (err) {
      res.status(500).json({ error: err?.message || "Failed to fetch publications" });
    }
  });
  app.post("/api/publications", requireAdminAuth, async (req, res) => {
    try {
      if (!req.body?.title) {
        res.status(400).json({ error: "Publication title is required" });
        return;
      }
      const created = await DB.createPublication(req.body);
      res.status(201).json(created);
    } catch (err) {
      res.status(500).json({ error: err?.message || "Failed to create publication" });
    }
  });
  app.put("/api/publications/:id", requireAdminAuth, async (req, res) => {
    try {
      const updated = await DB.updatePublication(req.params.id, req.body);
      if (!updated) {
        res.status(404).json({ error: "Publication not found" });
        return;
      }
      res.json(updated);
    } catch (err) {
      res.status(500).json({ error: err?.message || "Failed to update publication" });
    }
  });
  app.delete("/api/publications/:id", requireAdminAuth, async (req, res) => {
    try {
      await DB.deletePublication(req.params.id);
      res.json({ success: true, deletedId: req.params.id });
    } catch (err) {
      res.status(500).json({ error: err?.message || "Failed to delete publication" });
    }
  });
  app.get("/api/researchers", async (_req, res) => {
    try {
      const researchers = await DB.getResearchers();
      res.json(researchers);
    } catch (err) {
      res.status(500).json({ error: err?.message || "Failed to fetch researchers" });
    }
  });
  app.post("/api/researchers", requireAdminAuth, async (req, res) => {
    try {
      if (!req.body?.name) {
        res.status(400).json({ error: "Researcher name is required" });
        return;
      }
      const created = await DB.createResearcher(req.body);
      res.status(201).json(created);
    } catch (err) {
      res.status(500).json({ error: err?.message || "Failed to create researcher" });
    }
  });
  app.put("/api/researchers/:id", requireAdminAuth, async (req, res) => {
    try {
      const updated = await DB.updateResearcher(req.params.id, req.body);
      if (!updated) {
        res.status(404).json({ error: "Researcher not found" });
        return;
      }
      res.json(updated);
    } catch (err) {
      res.status(500).json({ error: err?.message || "Failed to update researcher" });
    }
  });
  app.delete("/api/researchers/:id", requireAdminAuth, async (req, res) => {
    try {
      await DB.deleteResearcher(req.params.id);
      res.json({ success: true, deletedId: req.params.id });
    } catch (err) {
      res.status(500).json({ error: err?.message || "Failed to delete researcher" });
    }
  });
  app.use((req, res, next) => {
    if (req.path === "/api" || req.path.startsWith("/api/")) {
      res.status(404).json({ error: "API endpoint not found" });
      return;
    }
    next();
  });
  const distPath = path2.join(process.cwd(), "dist");
  const distIndexPath = path2.join(distPath, "index.html");
  const rootIndexPath = path2.join(process.cwd(), "index.html");
  let viteServer = null;
  if (process.env.NODE_ENV !== "production") {
    viteServer = await createViteServer({
      server: { middlewareMode: true },
      appType: "custom"
    });
    app.use(viteServer.middlewares);
    if (fs2.existsSync(distPath)) {
      app.use(express.static(distPath));
    }
  } else {
    app.use(express.static(distPath));
  }
  app.use(async (req, res, next) => {
    if (req.method !== "GET" && req.method !== "HEAD") {
      next();
      return;
    }
    if (req.path === "/api" || req.path.startsWith("/api/")) {
      next();
      return;
    }
    const trimmedPath = req.path.replace(/\/+$/, "");
    const lastSegment = trimmedPath.split("/").pop() || "";
    if (path2.posix.extname(lastSegment) !== "" || lastSegment.startsWith(".")) {
      next();
      return;
    }
    if (fs2.existsSync(distIndexPath)) {
      res.sendFile(distIndexPath);
      return;
    }
    if (fs2.existsSync(rootIndexPath)) {
      if (viteServer) {
        try {
          const rawHtml = fs2.readFileSync(rootIndexPath, "utf-8");
          const html = await viteServer.transformIndexHtml(req.originalUrl, rawHtml);
          res.status(200).set({ "Content-Type": "text/html" }).end(html);
          return;
        } catch (err) {
          next(err);
          return;
        }
      }
      res.sendFile(rootIndexPath);
      return;
    }
    next();
  });
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`OmicsLab-bd server running at http://localhost:${PORT}`);
  });
}
startServer();

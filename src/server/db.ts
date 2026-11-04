import mysql, { Pool, RowDataPacket } from 'mysql2/promise';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { INITIAL_PUBLICATIONS } from '../data/publicationsData';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../..');
const DATA_DIR = path.join(ROOT_DIR, 'data');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const COURSES_FILE = path.join(DATA_DIR, 'courses.json');
const STUDENTS_FILE = path.join(DATA_DIR, 'students.json');
const PUBLICATIONS_FILE = path.join(DATA_DIR, 'publications.json');
const RESEARCHERS_FILE = path.join(DATA_DIR, 'researchers.json');

export interface StudentRecord {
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

export interface ResearcherRecord {
  id: string;
  name: string;
  project: string;
  role: string;
  status: 'Current' | 'Completed';
}

const DEFAULT_STUDENTS: StudentRecord[] = [
  { id: 'stu-1', name: 'Nusrat Jahan', email: 'nusrat.j@du.ac.bd', phone: '+880 1711-000101', courseId: 'omics-101', courseTitle: 'Comprehensive Bioinformatics & Computational Genomics', status: 'Current', paymentMethod: 'card', joinedDate: '2026-10-05' },
  { id: 'stu-2', name: 'Tanvir Ahmed', email: 'tanvir.pharm@ju.ac.bd', phone: '+880 1711-000102', courseId: 'omics-102', courseTitle: 'Computer-Aided Drug Design (CADD) & DFT Calculations', status: 'Enroll', paymentMethod: 'card', joinedDate: '2026-10-18' },
  { id: 'stu-3', name: 'Farhana Yasmin', email: 'farhana.bmb@sust.edu', phone: '+880 1711-000103', courseId: 'omics-103', courseTitle: 'Network Pharmacology & Systems Biology for Herbal Medicine', status: 'Current', paymentMethod: 'transfer', joinedDate: '2026-09-28' },
  { id: 'stu-4', name: 'Mahmudul Hasan', email: 'm.hasan@bracu.ac.bd', phone: '+880 1711-000104', courseId: 'omics-105', courseTitle: 'Bulk & Single-Cell RNA-Seq Data Analysis with R & Bioconductor', status: 'Alumni', paymentMethod: 'card', joinedDate: '2026-07-12' },
  { id: 'stu-5', name: 'Sadia Islam', email: 'sadia.gen@cu.ac.bd', phone: '+880 1711-000105', courseId: 'omics-104', courseTitle: 'Cancer Bioinformatics & Multi-Omics Precision Oncology', status: 'Enroll', paymentMethod: 'card', joinedDate: '2026-10-22' },
  { id: 'stu-6', name: 'Rakibul Islam', email: 'rakib.pharm@nsu.edu', phone: '+880 1711-000106', courseId: 'omics-106', courseTitle: 'AI-Driven Drug Discovery & Deep Learning in Molecular Design', status: 'Alumni', paymentMethod: 'transfer', joinedDate: '2026-06-15' }
];

const DEFAULT_RESEARCHERS: ResearcherRecord[] = [
  { id: 'res-1', name: 'Abdul Kuddus', project: 'Project 1 (CADD)', role: 'Principal Investigator', status: 'Current' },
  { id: 'res-2', name: 'Sajib Ghosh', project: 'Project 2 (Network Pharmacology)', role: 'Co-Principal Investigator', status: 'Current' },
  { id: 'res-3', name: 'Kazi Fahim', project: 'Project 3 (Cancer Bioinformatics)', role: 'Lead Bioinformatics Scientist', status: 'Current' },
  { id: 'res-4', name: 'Dr. Rafiqul Islam', project: 'Project 4 (Microarray Data Analysis)', role: 'Senior Research Fellow', status: 'Current' },
  { id: 'res-5', name: 'Tasnim Zara', project: 'Project 1 (CADD)', role: 'Research Associate', status: 'Current' },
  { id: 'res-6', name: 'Mehedi Hasan', project: 'Project 2 (Network Pharmacology)', role: 'Computational Chemist', status: 'Current' },
  { id: 'res-7', name: 'Arifur Rahman', project: 'Project 3 (Cancer Bioinformatics)', role: 'Oncology Genomics Fellow', status: 'Completed' },
  { id: 'res-8', name: 'Sumaiya Akter', project: 'Project 4 (Microarray Data Analysis)', role: 'Biostatistics Fellow', status: 'Completed' },
  { id: 'res-9', name: 'Imran Hossain', project: 'Project 1 (CADD)', role: 'DFT Simulation Specialist', status: 'Completed' },
  { id: 'res-10', name: 'Nadia Sultana', project: 'Project 2 (Network Pharmacology)', role: 'Phytochemistry Analyst', status: 'Completed' }
];

// JSON File Helpers (Fallback when MySQL credentials are not yet configured)
function readJsonFile<T>(filePath: string, defaultData: T[]): T[] {
  try {
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify(defaultData, null, 2), 'utf-8');
      return defaultData;
    }
    const raw = fs.readFileSync(filePath, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : defaultData;
  } catch (err) {
    console.error(`Error reading ${filePath}:`, err);
    return defaultData;
  }
}

function writeJsonFile<T>(filePath: string, data: T[]) {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error(`Error writing ${filePath}:`, err);
  }
}

let pool: Pool | null = null;
let isMySqlConnected = false;
let dbError: string | null = null;

function hasMySqlEnvConfigured(): boolean {
  const user = process.env.DB_USER;
  const name = process.env.DB_NAME;
  if (!user || !name) return false;
  if (user === 'cpanelusername_omicsuser' || name === 'cpanelusername_omicsdb') return false;
  return true;
}

export async function initDatabase(): Promise<void> {
  if (!hasMySqlEnvConfigured()) {
    console.log(
      '[Database] MySQL env variables (DB_USER, DB_NAME) not set yet. Running with persistent JSON storage in /data/ and ready for cPanel MySQL.'
    );
    // Ensure local JSON files exist
    readJsonFile(STUDENTS_FILE, DEFAULT_STUDENTS);
    readJsonFile(PUBLICATIONS_FILE, INITIAL_PUBLICATIONS);
    readJsonFile(RESEARCHERS_FILE, DEFAULT_RESEARCHERS);
    return;
  }

  try {
    pool = mysql.createPool({
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT) || 3306,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });

    const conn = await pool.getConnection();
    try {
      // Create tables if they do not exist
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
          \`payment_method\` VARCHAR(50) DEFAULT 'card',
          \`joined_date\` VARCHAR(50) NOT NULL,
          \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          PRIMARY KEY (\`id\`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
      `);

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
      console.log(`[Database] Connected to cPanel MySQL database "${process.env.DB_NAME}" at ${process.env.DB_HOST || 'localhost'}`);

      // Seed initial data if tables are empty
      await seedInitialDataIfEmpty();
    } finally {
      conn.release();
    }
  } catch (err: any) {
    isMySqlConnected = false;
    dbError = err?.message || 'Failed to connect to MySQL';
    console.error('[Database] MySQL connection failed, falling back to /data/*.json storage:', dbError);
  }
}

async function seedInitialDataIfEmpty() {
  if (!pool || !isMySqlConnected) return;

  // 1. Seed courses
  const [courseRows] = await pool.query<RowDataPacket[]>('SELECT COUNT(*) as cnt FROM `courses`');
  if (courseRows[0].cnt === 0) {
    const initialCourses = readJsonFile<any>(COURSES_FILE, []);
    for (const c of initialCourses) {
      await insertCourseToMySql(c);
    }
  }

  // 2. Seed students
  const [studentRows] = await pool.query<RowDataPacket[]>('SELECT COUNT(*) as cnt FROM `students`');
  if (studentRows[0].cnt === 0) {
    const initialStudents = readJsonFile<StudentRecord>(STUDENTS_FILE, DEFAULT_STUDENTS);
    for (const s of initialStudents) {
      await pool.query(
        `INSERT IGNORE INTO \`students\` (\`id\`, \`name\`, \`email\`, \`phone\`, \`course_id\`, \`course_title\`, \`status\`, \`payment_method\`, \`joined_date\`)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [s.id, s.name, s.email, s.phone || '', s.courseId || '', s.courseTitle, s.status, s.paymentMethod || 'card', s.joinedDate]
      );
    }
  }

  // 3. Seed publications
  const [pubRows] = await pool.query<RowDataPacket[]>('SELECT COUNT(*) as cnt FROM `publications`');
  if (pubRows[0].cnt === 0) {
    const initialPubs = readJsonFile<any>(PUBLICATIONS_FILE, INITIAL_PUBLICATIONS);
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
          p.status || 'Published',
          p.doi || '',
          p.impactFactor || '',
          p.abstract || '',
          p.projectDomain || '',
          p.graphicalAbstractUrl || '',
          JSON.stringify(p.keywords || [])
        ]
      );
    }
  }

  // 4. Seed researchers
  const [resRows] = await pool.query<RowDataPacket[]>('SELECT COUNT(*) as cnt FROM `researchers`');
  if (resRows[0].cnt === 0) {
    const initialResearchers = readJsonFile<ResearcherRecord>(RESEARCHERS_FILE, DEFAULT_RESEARCHERS);
    for (const r of initialResearchers) {
      await pool.query(
        `INSERT IGNORE INTO \`researchers\` (\`id\`, \`name\`, \`project\`, \`role\`, \`status\`)
         VALUES (?, ?, ?, ?, ?)`,
        [r.id, r.name, r.project, r.role, r.status]
      );
    }
  }
}

function mapRowToCourse(row: any) {
  let prerequisites: string[] = [];
  let syllabus: any[] = [];
  try {
    if (row.prerequisites_json) prerequisites = JSON.parse(row.prerequisites_json);
  } catch {}
  try {
    if (row.syllabus_json) syllabus = JSON.parse(row.syllabus_json);
  } catch {}

  return {
    id: row.id,
    title: row.title,
    thumbnailUrl: row.thumbnail_url || '',
    thumbnailFileName: row.thumbnail_file_name || '',
    level: row.level || 'All Levels',
    duration: row.duration || '16 hours',
    totalClasses: Number(row.total_classes) || 16,
    totalSeats: Number(row.total_seats) || 30,
    startingDate: row.starting_date || '',
    lastDateOfRegistration: row.last_date_of_registration || '',
    deadline: row.deadline || row.last_date_of_registration || '',
    courseFee: Number(row.course_fee) || 0,
    currentPrice: Number(row.current_price) || Number(row.course_fee) || 0,
    originalPrice: Number(row.original_price) || 0,
    instructors: row.instructors || row.instructor || '',
    instructor: row.instructor || row.instructors || '',
    mode: row.mode || 'Online Live',
    category: row.category || 'Bioinformatics',
    status: row.status || 'Upcoming',
    featured: Boolean(row.featured),
    scheduleFileName: row.schedule_file_name || '',
    scheduleFileUrl: row.schedule_file_url || '',
    syllabusFileName: row.syllabus_file_name || '',
    syllabusFileUrl: row.syllabus_file_url || '',
    whyThisCourse: row.why_this_course || row.full_description || '',
    forWhomThisCourse: row.for_whom_this_course || '',
    fullDescription: row.full_description || row.why_this_course || '',
    rating: Number(row.rating) || 4.9,
    reviewsCount: Number(row.reviews_count) || 15,
    studentsCount: Number(row.students_count) || 30,
    prerequisites,
    syllabus
  };
}

async function insertCourseToMySql(c: any) {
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
      c.thumbnailUrl || '',
      c.thumbnailFileName || '',
      c.level || 'All Levels',
      c.duration || '16 hours',
      Number(c.totalClasses) || 16,
      Number(c.totalSeats) || 30,
      c.startingDate || '',
      c.lastDateOfRegistration || c.deadline || '',
      c.deadline || c.lastDateOfRegistration || '',
      Number(c.courseFee ?? c.currentPrice) || 0,
      Number(c.currentPrice ?? c.courseFee) || 0,
      Number(c.originalPrice) || 0,
      c.instructors || c.instructor || '',
      c.instructor || c.instructors || '',
      c.mode || 'Online Live',
      c.category || 'Bioinformatics',
      c.status || 'Upcoming',
      c.featured ? 1 : 0,
      c.scheduleFileName || '',
      c.scheduleFileUrl || '',
      c.syllabusFileName || '',
      c.syllabusFileUrl || '',
      c.whyThisCourse || c.fullDescription || '',
      c.forWhomThisCourse || '',
      c.fullDescription || c.whyThisCourse || '',
      Number(c.rating) || 4.9,
      Number(c.reviewsCount) || 15,
      Number(c.studentsCount) || 30,
      JSON.stringify(c.prerequisites || []),
      JSON.stringify(c.syllabus || [])
    ]
  );
}

// ============================================================================
// DATABASE REPOSITORY API (MySQL with automatic JSON fallback)
// ============================================================================
export const DB = {
  async getStatus() {
    const courses = await this.getCourses();
    const students = await this.getStudents();
    const publications = await this.getPublications();
    const researchers = await this.getResearchers();

    return {
      engine: isMySqlConnected ? 'mysql' : 'json-local',
      connected: isMySqlConnected,
      host: process.env.DB_HOST || 'localhost',
      database: isMySqlConnected ? process.env.DB_NAME : 'data/*.json (cPanel MySQL Ready)',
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
  async getCourses(): Promise<any[]> {
    if (isMySqlConnected && pool) {
      const [rows] = await pool.query<RowDataPacket[]>(
        'SELECT * FROM `courses` ORDER BY `created_at` DESC'
      );
      return rows.map(mapRowToCourse);
    }
    return readJsonFile<any>(COURSES_FILE, []);
  },

  async getCourseById(id: string): Promise<any | null> {
    if (isMySqlConnected && pool) {
      const [rows] = await pool.query<RowDataPacket[]>(
        'SELECT * FROM `courses` WHERE `id` = ? LIMIT 1',
        [id]
      );
      return rows.length > 0 ? mapRowToCourse(rows[0]) : null;
    }
    const courses = readJsonFile<any>(COURSES_FILE, []);
    return courses.find((c) => c.id === id) || null;
  },

  async saveCourse(course: any, isNew: boolean): Promise<any> {
    if (isMySqlConnected && pool) {
      await insertCourseToMySql(course);
    }
    // Also keep JSON synced
    const courses = readJsonFile<any>(COURSES_FILE, []);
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

  async deleteCourse(id: string): Promise<boolean> {
    if (isMySqlConnected && pool) {
      await pool.query('DELETE FROM `courses` WHERE `id` = ?', [id]);
    }
    const courses = readJsonFile<any>(COURSES_FILE, []);
    const filtered = courses.filter((c) => c.id !== id);
    const existed = filtered.length !== courses.length;
    writeJsonFile(COURSES_FILE, filtered);
    return existed || isMySqlConnected;
  },

  // --- STUDENTS & ENROLLMENTS ---
  async getStudents(): Promise<StudentRecord[]> {
    if (isMySqlConnected && pool) {
      const [rows] = await pool.query<RowDataPacket[]>(
        'SELECT * FROM `students` ORDER BY `created_at` DESC'
      );
      return rows.map((r) => ({
        id: r.id,
        name: r.name,
        email: r.email,
        phone: r.phone || '',
        courseId: r.course_id || '',
        courseTitle: r.course_title,
        status: r.status || 'Enroll',
        paymentMethod: r.payment_method || 'card',
        joinedDate: r.joined_date
      }));
    }
    return readJsonFile<StudentRecord>(STUDENTS_FILE, DEFAULT_STUDENTS);
  },

  async createStudent(student: Omit<StudentRecord, 'id'> & { id?: string }): Promise<StudentRecord> {
    const newStudent: StudentRecord = {
      id: student.id || `stu-${Date.now().toString(36)}`,
      name: student.name,
      email: student.email,
      phone: student.phone || '',
      courseId: student.courseId || '',
      courseTitle: student.courseTitle,
      status: student.status || 'Enroll',
      paymentMethod: student.paymentMethod || 'card',
      joinedDate: student.joinedDate || new Date().toISOString().slice(0, 10)
    };

    if (isMySqlConnected && pool) {
      await pool.query(
        `INSERT INTO \`students\` (\`id\`, \`name\`, \`email\`, \`phone\`, \`course_id\`, \`course_title\`, \`status\`, \`payment_method\`, \`joined_date\`)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          newStudent.id,
          newStudent.name,
          newStudent.email,
          newStudent.phone,
          newStudent.courseId,
          newStudent.courseTitle,
          newStudent.status,
          newStudent.paymentMethod,
          newStudent.joinedDate
        ]
      );
    }

    const students = readJsonFile<StudentRecord>(STUDENTS_FILE, DEFAULT_STUDENTS);
    students.unshift(newStudent);
    writeJsonFile(STUDENTS_FILE, students);
    return newStudent;
  },

  async updateStudent(id: string, updates: Partial<StudentRecord>): Promise<StudentRecord | null> {
    const students = await this.getStudents();
    const existing = students.find((s) => s.id === id);
    if (!existing) return null;

    const updated: StudentRecord = { ...existing, ...updates, id };

    if (isMySqlConnected && pool) {
      await pool.query(
        `UPDATE \`students\` SET \`name\` = ?, \`email\` = ?, \`phone\` = ?, \`course_title\` = ?, \`status\` = ?, \`joined_date\` = ? WHERE \`id\` = ?`,
        [updated.name, updated.email, updated.phone || '', updated.courseTitle, updated.status, updated.joinedDate, id]
      );
    }

    const localList = readJsonFile<StudentRecord>(STUDENTS_FILE, DEFAULT_STUDENTS);
    const idx = localList.findIndex((s) => s.id === id);
    if (idx !== -1) {
      localList[idx] = updated;
      writeJsonFile(STUDENTS_FILE, localList);
    }
    return updated;
  },

  async deleteStudent(id: string): Promise<boolean> {
    if (isMySqlConnected && pool) {
      await pool.query('DELETE FROM `students` WHERE `id` = ?', [id]);
    }
    const localList = readJsonFile<StudentRecord>(STUDENTS_FILE, DEFAULT_STUDENTS);
    const filtered = localList.filter((s) => s.id !== id);
    writeJsonFile(STUDENTS_FILE, filtered);
    return true;
  },

  // --- PUBLICATIONS ---
  async getPublications(): Promise<any[]> {
    if (isMySqlConnected && pool) {
      const [rows] = await pool.query<RowDataPacket[]>(
        'SELECT * FROM `publications` ORDER BY `year` DESC, `created_at` DESC'
      );
      return rows.map((r) => {
        let keywords: string[] = [];
        try {
          if (r.keywords_json) keywords = JSON.parse(r.keywords_json);
        } catch {}
        return {
          id: r.id,
          title: r.title,
          authors: r.authors,
          journal: r.journal,
          year: Number(r.year) || 2026,
          status: r.status || 'Published',
          doi: r.doi || undefined,
          impactFactor: r.impact_factor || undefined,
          abstract: r.abstract || '',
          projectDomain: r.project_domain || '',
          graphicalAbstractUrl: r.graphical_abstract_url || '',
          keywords
        };
      });
    }
    return readJsonFile<any>(PUBLICATIONS_FILE, INITIAL_PUBLICATIONS);
  },

  async updatePublication(id: string, updates: any): Promise<any | null> {
    const pubs = await this.getPublications();
    const existing = pubs.find((p) => p.id === id);
    if (!existing) return null;

    const updated = { ...existing, ...updates, id };
    if (isMySqlConnected && pool) {
      await pool.query(
        `UPDATE \`publications\` SET \`title\` = ?, \`authors\` = ?, \`journal\` = ?, \`year\` = ?, \`status\` = ?, \`doi\` = ?, \`impact_factor\` = ?, \`abstract\` = ? WHERE \`id\` = ?`,
        [
          updated.title,
          updated.authors,
          updated.journal,
          Number(updated.year) || 2026,
          updated.status,
          updated.doi || '',
          updated.impactFactor || '',
          updated.abstract || '',
          id
        ]
      );
    }

    const localList = readJsonFile<any>(PUBLICATIONS_FILE, INITIAL_PUBLICATIONS);
    const idx = localList.findIndex((p) => p.id === id);
    if (idx !== -1) {
      localList[idx] = updated;
      writeJsonFile(PUBLICATIONS_FILE, localList);
    }
    return updated;
  },

  // --- RESEARCHERS ---
  async getResearchers(): Promise<ResearcherRecord[]> {
    if (isMySqlConnected && pool) {
      const [rows] = await pool.query<RowDataPacket[]>(
        'SELECT * FROM `researchers` ORDER BY `created_at` ASC'
      );
      return rows.map((r) => ({
        id: r.id,
        name: r.name,
        project: r.project,
        role: r.role,
        status: r.status || 'Current'
      }));
    }
    return readJsonFile<ResearcherRecord>(RESEARCHERS_FILE, DEFAULT_RESEARCHERS);
  },

  async updateResearcher(id: string, updates: Partial<ResearcherRecord>): Promise<ResearcherRecord | null> {
    const researchers = await this.getResearchers();
    const existing = researchers.find((r) => r.id === id);
    if (!existing) return null;

    const updated: ResearcherRecord = { ...existing, ...updates, id };
    if (isMySqlConnected && pool) {
      await pool.query(
        `UPDATE \`researchers\` SET \`name\` = ?, \`project\` = ?, \`role\` = ?, \`status\` = ? WHERE \`id\` = ?`,
        [updated.name, updated.project, updated.role, updated.status, id]
      );
    }

    const localList = readJsonFile<ResearcherRecord>(RESEARCHERS_FILE, DEFAULT_RESEARCHERS);
    const idx = localList.findIndex((r) => r.id === id);
    if (idx !== -1) {
      localList[idx] = updated;
      writeJsonFile(RESEARCHERS_FILE, localList);
    }
    return updated;
  },

  // --- EXPORT LIVE SQL DUMP FOR CPANEL PHPMYADMIN ---
  async generateLiveSqlDump(): Promise<string> {
    const schemaPath = path.join(ROOT_DIR, 'database', 'schema.sql');
    if (fs.existsSync(schemaPath)) {
      return fs.readFileSync(schemaPath, 'utf-8');
    }
    return '-- schema.sql not found';
  }
};

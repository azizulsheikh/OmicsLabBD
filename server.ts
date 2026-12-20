import express, { Request, Response, NextFunction } from 'express';
import { createServer as createViteServer } from 'vite';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { initDatabase, DB } from './src/server/db';

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@omicslab-bd.org';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'OmicsAdmin2025!';
const ADMIN_NAME = process.env.ADMIN_NAME || 'Ruhul Kuddus Shiddiky';
const ADMIN_SECRET = process.env.ADMIN_SECRET || 'omicslab_bd_cpanel_secret_key_2026';

function createAdminToken(email: string): string {
  const payload = JSON.stringify({
    email,
    name: ADMIN_NAME,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000 // 7 days
  });
  const base64Payload = Buffer.from(payload).toString('base64url');
  const signature = crypto
    .createHmac('sha256', ADMIN_SECRET)
    .update(base64Payload)
    .digest('base64url');
  return `${base64Payload}.${signature}`;
}

function verifyAdminToken(token?: string): { email: string; name: string } | null {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [base64Payload, signature] = parts;
  const expectedSig = crypto
    .createHmac('sha256', ADMIN_SECRET)
    .update(base64Payload)
    .digest('base64url');
  if (signature !== expectedSig) return null;
  try {
    const decoded = JSON.parse(Buffer.from(base64Payload, 'base64url').toString('utf-8'));
    if (!decoded.exp || Date.now() > decoded.exp) return null;
    return { email: decoded.email, name: decoded.name || ADMIN_NAME };
  } catch {
    return null;
  }
}

function requireAdminAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  const headerToken = authHeader && authHeader.startsWith('Bearer ') ? authHeader.slice(7) : undefined;
  const queryToken = typeof req.query.token === 'string' ? req.query.token : undefined;
  const verified = verifyAdminToken(headerToken || queryToken);
  if (!verified) {
    res.status(401).json({ error: 'Unauthorized: Valid Admin authentication required.' });
    return;
  }
  next();
}

async function startServer() {
  // Initialize MySQL connection pool (or automatic JSON storage fallback)
  await initDatabase();

  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  // Support base64/DataURL uploads for thumbnails, schedules, and syllabi
  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ extended: true, limit: '50mb' }));

  // ==========================================
  // 0. ADMIN PANEL AUTHENTICATION (/api/admin/*)
  // ==========================================
  app.post('/api/admin/login', (req: Request, res: Response) => {
    const { email, password } = req.body || {};
    if (
      typeof email === 'string' &&
      typeof password === 'string' &&
      email.trim().toLowerCase() === ADMIN_EMAIL.trim().toLowerCase() &&
      password === ADMIN_PASSWORD
    ) {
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
    res.status(401).json({ error: 'Invalid administrator email or password.' });
  });

  app.get('/api/admin/verify', (req: Request, res: Response) => {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.startsWith('Bearer ') ? authHeader.slice(7) : undefined;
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

  // ==========================================
  // 1. DATABASE STATUS & SQL SCHEMA EXPORT
  // ==========================================
  app.get('/api/db-status', async (_req: Request, res: Response) => {
    try {
      const status = await DB.getStatus();
      res.json(status);
    } catch (err: any) {
      res.status(500).json({ error: err?.message || 'Failed to read database status' });
    }
  });

  app.get('/api/database/schema.sql', requireAdminAuth, async (_req: Request, res: Response) => {
    try {
      const sql = await DB.generateLiveSqlDump();
      res.setHeader('Content-Type', 'application/sql; charset=utf-8');
      res.setHeader('Content-Disposition', 'attachment; filename="omicslab_bd_cpanel_mysql.sql"');
      res.send(sql);
    } catch (err: any) {
      res.status(500).send('-- Failed to generate SQL dump');
    }
  });

  // ==========================================
  // 2. REST API ROUTES: COURSES (/api/courses)
  // ==========================================

  // GET /api/courses - Retrieve all courses
  app.get('/api/courses', async (_req: Request, res: Response) => {
    try {
      const courses = await DB.getCourses();
      res.json(courses);
    } catch (err: any) {
      res.status(500).json({ error: err?.message || 'Failed to fetch courses' });
    }
  });

  // GET /api/courses/:id - Retrieve a single course by ID
  app.get('/api/courses/:id', async (req: Request, res: Response) => {
    try {
      const course = await DB.getCourseById(req.params.id);
      if (!course) {
        res.status(404).json({ error: 'Course not found' });
        return;
      }
      res.json(course);
    } catch (err: any) {
      res.status(500).json({ error: err?.message || 'Failed to fetch course' });
    }
  });

  // POST /api/courses - Create a new course (Admin Protected)
  app.post('/api/courses', requireAdminAuth, async (req: Request, res: Response) => {
    try {
      const newCourse = req.body;

      if (!newCourse.title) {
        res.status(400).json({ error: 'Course Title is required' });
        return;
      }

      const generatedId =
        newCourse.id ||
        newCourse.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '') +
          '-' +
          Date.now().toString().slice(-4);

      const fee =
        newCourse.courseFee !== undefined
          ? Number(newCourse.courseFee)
          : Number(newCourse.currentPrice) || 95;
      const regDeadline =
        newCourse.lastDateOfRegistration || newCourse.deadline || '2026-12-31';
      const start = newCourse.startingDate || regDeadline;
      const instructorText =
        newCourse.instructors || newCourse.instructor || 'OmicsLab-BD Faculty';
      const totalClassesVal =
        newCourse.totalClasses !== undefined ? Number(newCourse.totalClasses) : 16;
      const totalSeatsVal =
        newCourse.totalSeats !== undefined ? Number(newCourse.totalSeats) : 30;
      const whyText =
        newCourse.whyThisCourse ||
        newCourse.fullDescription ||
        'Hands-on computational biology and bioinformatics training designed for publication-grade research.';
      const forWhomText =
        newCourse.forWhomThisCourse ||
        'Students, researchers, and faculty members in pharmacy, biotechnology, biochemistry, genetics, and life sciences.';

      const courseWithDefaults = {
        ...newCourse,
        id: generatedId,
        title: newCourse.title,
        thumbnailUrl: newCourse.thumbnailUrl || '',
        thumbnailFileName: newCourse.thumbnailFileName || '',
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
        scheduleFileName: newCourse.scheduleFileName || '',
        scheduleFileUrl: newCourse.scheduleFileUrl || '',
        syllabusFileName: newCourse.syllabusFileName || '',
        syllabusFileUrl: newCourse.syllabusFileUrl || '',
        whyThisCourse: whyText,
        forWhomThisCourse: forWhomText,
        fullDescription: whyText,
        level: newCourse.level || 'All Levels',
        duration: newCourse.duration || `${totalClassesVal} Classes`,
        mode: newCourse.mode || 'Online Live',
        category: newCourse.category || 'Bioinformatics',
        status: newCourse.status || 'Upcoming',
        rating: newCourse.rating || 4.9,
        reviewsCount: newCourse.reviewsCount || 15,
        studentsCount: newCourse.studentsCount || Number(totalSeatsVal) || 30,
        prerequisites: newCourse.prerequisites || [forWhomText],
        syllabus: newCourse.syllabus || [
          {
            title: 'Module 1: Core Foundations & Computational Setup',
            lecturesCount: Math.max(2, Math.floor(Number(totalClassesVal) / 2) || 4),
            duration: '8 hours',
            topics: ['Biological Databases & Retrieval', 'Pipeline Configuration', 'Guided Lab Session']
          },
          {
            title: 'Module 2: Advanced Analysis & Manuscript Preparation',
            lecturesCount: Math.max(2, Math.ceil(Number(totalClassesVal) / 2) || 4),
            duration: '8 hours',
            topics: ['Statistical Interpretation', 'High-Resolution Figure Generation', 'Capstone Review']
          }
        ]
      };

      const saved = await DB.saveCourse(courseWithDefaults, true);
      res.status(201).json(saved);
    } catch (err: any) {
      res.status(500).json({ error: err?.message || 'Failed to create course' });
    }
  });

  // PUT /api/courses/:id - Update an existing course (Admin Protected)
  app.put('/api/courses/:id', requireAdminAuth, async (req: Request, res: Response) => {
    try {
      const existing = await DB.getCourseById(req.params.id);
      if (!existing) {
        res.status(404).json({ error: 'Course not found' });
        return;
      }

      const updates = req.body;
      const fee =
        updates.courseFee !== undefined
          ? Number(updates.courseFee)
          : updates.currentPrice !== undefined
          ? Number(updates.currentPrice)
          : existing.courseFee ?? existing.currentPrice;

      const regDeadline =
        updates.lastDateOfRegistration !== undefined
          ? updates.lastDateOfRegistration
          : updates.deadline !== undefined
          ? updates.deadline
          : existing.lastDateOfRegistration ?? existing.deadline;

      const instructorText =
        updates.instructors !== undefined
          ? updates.instructors
          : updates.instructor !== undefined
          ? updates.instructor
          : existing.instructors ?? existing.instructor;

      const whyText =
        updates.whyThisCourse !== undefined
          ? updates.whyThisCourse
          : updates.fullDescription !== undefined
          ? updates.fullDescription
          : existing.whyThisCourse ?? existing.fullDescription;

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
    } catch (err: any) {
      res.status(500).json({ error: err?.message || 'Failed to update course' });
    }
  });

  // DELETE /api/courses/:id - Delete a course (Admin Protected)
  app.delete('/api/courses/:id', requireAdminAuth, async (req: Request, res: Response) => {
    try {
      const deleted = await DB.deleteCourse(req.params.id);
      if (!deleted) {
        res.status(404).json({ error: 'Course not found' });
        return;
      }
      res.json({ success: true, deletedId: req.params.id });
    } catch (err: any) {
      res.status(500).json({ error: err?.message || 'Failed to delete course' });
    }
  });

  // ==========================================
  // 3. REST API ROUTES: STUDENTS & ENROLLMENTS
  // ==========================================

  // Public Student Portal Lookup by Email, Phone, or Transaction ID
  app.get('/api/students/lookup', async (req: Request, res: Response) => {
    try {
      const query = typeof req.query.q === 'string' ? req.query.q : '';
      if (!query.trim()) {
        res.status(400).json({ error: 'Please provide your registered email, phone number, or TrxID.' });
        return;
      }
      const matches = await DB.getStudentsByLookup(query);
      res.json(matches);
    } catch (err: any) {
      res.status(500).json({ error: err?.message || 'Failed to lookup student enrollment' });
    }
  });

  app.get('/api/students', requireAdminAuth, async (_req: Request, res: Response) => {
    try {
      const students = await DB.getStudents();
      res.json(students);
    } catch (err: any) {
      res.status(500).json({ error: err?.message || 'Failed to fetch students' });
    }
  });

  app.post('/api/students', requireAdminAuth, async (req: Request, res: Response) => {
    try {
      const { name, email, phone, courseId, courseTitle, status, paymentMethod, senderNumber, transactionId, joinedDate } = req.body;
      if (!name || !email) {
        res.status(400).json({ error: 'Student name and email are required' });
        return;
      }
      const created = await DB.createStudent({
        name,
        email,
        phone,
        courseId,
        courseTitle: courseTitle || 'Bioinformatics Cohort',
        status: status || 'Enroll',
        paymentMethod: paymentMethod || 'bKash',
        senderNumber: senderNumber || '',
        transactionId: transactionId || '',
        joinedDate: joinedDate || new Date().toISOString().slice(0, 10)
      });
      res.status(201).json(created);
    } catch (err: any) {
      res.status(500).json({ error: err?.message || 'Failed to create student' });
    }
  });

  // Public Enrollment endpoint triggered from EnrollModal or Student Portal
  app.post('/api/enrollments', async (req: Request, res: Response) => {
    try {
      const { fullName, name, email, phone, courseId, courseTitle, paymentMethod, senderNumber, transactionId } = req.body;
      const studentName = fullName || name;
      if (!studentName || !email) {
        res.status(400).json({ error: 'Full Name and Email are required for enrollment' });
        return;
      }
      const created = await DB.createStudent({
        name: studentName,
        email,
        phone: phone || '',
        courseId: courseId || '',
        courseTitle: courseTitle || 'Bioinformatics Cohort',
        status: 'Enroll',
        paymentMethod: paymentMethod || 'bKash',
        senderNumber: senderNumber || phone || '',
        transactionId: transactionId || '',
        joinedDate: new Date().toISOString().slice(0, 10)
      });
      res.status(201).json(created);
    } catch (err: any) {
      res.status(500).json({ error: err?.message || 'Failed to record enrollment' });
    }
  });

  app.put('/api/students/:id', requireAdminAuth, async (req: Request, res: Response) => {
    try {
      const updated = await DB.updateStudent(req.params.id, req.body);
      if (!updated) {
        res.status(404).json({ error: 'Student not found' });
        return;
      }
      res.json(updated);
    } catch (err: any) {
      res.status(500).json({ error: err?.message || 'Failed to update student' });
    }
  });

  app.delete('/api/students/:id', requireAdminAuth, async (req: Request, res: Response) => {
    try {
      await DB.deleteStudent(req.params.id);
      res.json({ success: true, deletedId: req.params.id });
    } catch (err: any) {
      res.status(500).json({ error: err?.message || 'Failed to delete student' });
    }
  });

  // ==========================================
  // 4. REST API ROUTES: PUBLICATIONS
  // ==========================================

  app.get('/api/publications', async (_req: Request, res: Response) => {
    try {
      const publications = await DB.getPublications();
      res.json(publications);
    } catch (err: any) {
      res.status(500).json({ error: err?.message || 'Failed to fetch publications' });
    }
  });

  app.post('/api/publications', requireAdminAuth, async (req: Request, res: Response) => {
    try {
      if (!req.body?.title) {
        res.status(400).json({ error: 'Publication title is required' });
        return;
      }
      const created = await DB.createPublication(req.body);
      res.status(201).json(created);
    } catch (err: any) {
      res.status(500).json({ error: err?.message || 'Failed to create publication' });
    }
  });

  app.put('/api/publications/:id', requireAdminAuth, async (req: Request, res: Response) => {
    try {
      const updated = await DB.updatePublication(req.params.id, req.body);
      if (!updated) {
        res.status(404).json({ error: 'Publication not found' });
        return;
      }
      res.json(updated);
    } catch (err: any) {
      res.status(500).json({ error: err?.message || 'Failed to update publication' });
    }
  });

  app.delete('/api/publications/:id', requireAdminAuth, async (req: Request, res: Response) => {
    try {
      await DB.deletePublication(req.params.id);
      res.json({ success: true, deletedId: req.params.id });
    } catch (err: any) {
      res.status(500).json({ error: err?.message || 'Failed to delete publication' });
    }
  });

  // ==========================================
  // 5. REST API ROUTES: RESEARCH TEAM
  // ==========================================

  app.get('/api/researchers', async (_req: Request, res: Response) => {
    try {
      const researchers = await DB.getResearchers();
      res.json(researchers);
    } catch (err: any) {
      res.status(500).json({ error: err?.message || 'Failed to fetch researchers' });
    }
  });

  app.post('/api/researchers', requireAdminAuth, async (req: Request, res: Response) => {
    try {
      if (!req.body?.name) {
        res.status(400).json({ error: 'Researcher name is required' });
        return;
      }
      const created = await DB.createResearcher(req.body);
      res.status(201).json(created);
    } catch (err: any) {
      res.status(500).json({ error: err?.message || 'Failed to create researcher' });
    }
  });

  app.put('/api/researchers/:id', requireAdminAuth, async (req: Request, res: Response) => {
    try {
      const updated = await DB.updateResearcher(req.params.id, req.body);
      if (!updated) {
        res.status(404).json({ error: 'Researcher not found' });
        return;
      }
      res.json(updated);
    } catch (err: any) {
      res.status(500).json({ error: err?.message || 'Failed to update researcher' });
    }
  });

  app.delete('/api/researchers/:id', requireAdminAuth, async (req: Request, res: Response) => {
    try {
      await DB.deleteResearcher(req.params.id);
      res.json({ success: true, deletedId: req.params.id });
    } catch (err: any) {
      res.status(500).json({ error: err?.message || 'Failed to delete researcher' });
    }
  });

  // ==========================================
  // 6. API 404 GUARD (Prevent /api/* falling through to SPA HTML)
  // ==========================================
  app.use((req: Request, res: Response, next: NextFunction) => {
    if (req.path === '/api' || req.path.startsWith('/api/')) {
      res.status(404).json({ error: 'API endpoint not found' });
      return;
    }
    next();
  });

  // ==========================================
  // 7. VITE MIDDLEWARE / STATIC ASSETS & SPA FALLBACK
  // ==========================================
  const distPath = path.join(process.cwd(), 'dist');
  const distIndexPath = path.join(distPath, 'index.html');
  const rootIndexPath = path.join(process.cwd(), 'index.html');
  let viteServer: Awaited<ReturnType<typeof createViteServer>> | null = null;

  if (process.env.NODE_ENV !== 'production') {
    viteServer = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(viteServer.middlewares);
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
    }
  } else {
    app.use(express.static(distPath));
  }

  // Unconditional SPA fallback for GET/HEAD client routes regardless of NODE_ENV
  app.use(async (req: Request, res: Response, next: NextFunction) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }
    if (req.path === '/api' || req.path.startsWith('/api/')) {
      next();
      return;
    }
    const trimmedPath = req.path.replace(/\/+$/, '');
    const lastSegment = trimmedPath.split('/').pop() || '';
    if (path.posix.extname(lastSegment) !== '' || lastSegment.startsWith('.')) {
      next();
      return;
    }
    if (fs.existsSync(distIndexPath)) {
      res.sendFile(distIndexPath);
      return;
    }
    if (fs.existsSync(rootIndexPath)) {
      if (viteServer) {
        try {
          const rawHtml = fs.readFileSync(rootIndexPath, 'utf-8');
          const html = await viteServer.transformIndexHtml(req.originalUrl, rawHtml);
          res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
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

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`OmicsLab-BD server running at http://localhost:${PORT}`);
  });
}

startServer();


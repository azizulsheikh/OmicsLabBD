import React, { useState, useRef, useEffect } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  ArrowRight,
  ArrowLeft,
  Calendar,
  Upload,
  X,
  Check,
  AlertCircle,
  Menu,
  Users,
  BookOpen,
  FileText,
  FlaskConical,
  LayoutDashboard,
  Download,
  Lock,
  LogOut,
  ShieldCheck
} from 'lucide-react';
import { Course, CourseStatus, Publication, PublicationStatus } from '../types/course';
import { CourseThumbnail } from './CourseThumbnail';
import { INITIAL_PUBLICATIONS } from '../data/publicationsData';
import {
  StudentAPI,
  PublicationAPI,
  ResearcherAPI,
  AdminAuthAPI,
  DatabaseAPI,
  AdminStudentRecord,
  AdminResearcherRecord
} from '../services/api';
import { auth, onAuthStateChanged, isFirebaseUserAdmin } from '../firebase';

export type AdminSection = 'dashboard' | 'courses' | 'students' | 'publications' | 'research-team';

const INITIAL_ADMIN_STUDENTS: AdminStudentRecord[] = [
  { id: 'stu-1', name: 'Md Shahriar Shuvo', email: 'shuvoshahriar558@gmail.com', phone: '', courseTitle: 'Batch 01: Computer-Aided Drug Design (CADD) & Network Pharmacology', status: 'Alumni', paymentMethod: 'bKash', senderNumber: '', transactionId: '', joinedDate: '2026-01-15' },
  { id: 'stu-2', name: 'Tithipriya Debnath', email: 'tithi1638@gmail.com', phone: '', courseTitle: 'Batch 01: Computer-Aided Drug Design (CADD) & Network Pharmacology', status: 'Alumni', paymentMethod: 'bKash', senderNumber: '', transactionId: '', joinedDate: '2026-01-15' },
  { id: 'stu-3', name: 'F M Al-Amin Kaisar', email: 'kaisar.ru@gmail.com', phone: '', courseTitle: 'Batch 01: Computer-Aided Drug Design (CADD) & Network Pharmacology', status: 'Alumni', paymentMethod: 'bKash', senderNumber: '', transactionId: '', joinedDate: '2026-01-15' },
  { id: 'stu-4', name: 'Md Ruhul Amin Piyas', email: 'ruhulaminpiyas@gmail.com', phone: '', courseTitle: 'Batch 01: Computer-Aided Drug Design (CADD) & Network Pharmacology', status: 'Alumni', paymentMethod: 'bKash', senderNumber: '', transactionId: '', joinedDate: '2026-01-15' },
  { id: 'stu-5', name: 'Marina Yesmin', email: 'marinayasmin165@gmail.com', phone: '', courseTitle: 'Batch 04: Advanced CADD & Quantum Computation', status: 'Current', paymentMethod: 'bKash', senderNumber: '', transactionId: '', joinedDate: '2026-10-01' }
];

const INITIAL_ADMIN_RESEARCHERS: AdminResearcherRecord[] = [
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

interface AdminPanelProps {
  courses: Course[];
  publications?: Publication[];
  onPublicationsChange?: (pubs: Publication[]) => void;
  activeSection?: AdminSection;
  onNavigateSection?: (section: AdminSection) => void;
  onAddCourse: (course: Omit<Course, 'id'>) => Promise<void>;
  onUpdateCourse: (id: string, updates: Partial<Course>) => Promise<void>;
  onDeleteCourse: (id: string) => Promise<void>;
  onResetDefaults: () => void;
  onExitAdmin: () => void;
  onPreviewCourse: (course: Course) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  courses,
  publications: externalPublications,
  onPublicationsChange,
  activeSection: externalSection,
  onNavigateSection,
  onAddCourse,
  onUpdateCourse,
  onDeleteCourse,
  onExitAdmin,
  onPreviewCourse
}) => {
  // Admin Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(Boolean(AdminAuthAPI.getToken()));
  const [isCheckingAuth, setIsCheckingAuth] = useState<boolean>(true);
  const [loginEmail, setLoginEmail] = useState<string>('admin@omicslab-bd.org');
  const [loginPassword, setLoginPassword] = useState<string>('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState<boolean>(false);

  const [internalSection, setInternalSection] = useState<AdminSection>('dashboard');
  const currentSection = externalSection || internalSection;

  const handleSectionChange = (sec: AdminSection) => {
    setInternalSection(sec);
    if (onNavigateSection) {
      onNavigateSection(sec);
    }
    setMobileMenuOpen(false);
  };

  // Logged-in Administrator Name (dynamically bound)
  const [adminName, setAdminName] = useState<string>(() => AdminAuthAPI.getSavedAdminName());
  const [isEditingAdminName, setIsEditingAdminName] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const [studentsList, setStudentsList] = useState<AdminStudentRecord[]>(INITIAL_ADMIN_STUDENTS);
  const [researchersList, setResearchersList] = useState<AdminResearcherRecord[]>(INITIAL_ADMIN_RESEARCHERS);
  const [publicationsList, setPublicationsList] = useState<Publication[]>(
    externalPublications && externalPublications.length > 0 ? externalPublications : INITIAL_PUBLICATIONS
  );

  // Sync publicationsList with parent App.tsx
  const updatePublicationsState = (updater: (prev: Publication[]) => Publication[]) => {
    setPublicationsList((prev) => {
      const next = updater(prev);
      if (onPublicationsChange) {
        onPublicationsChange(next);
      }
      return next;
    });
  };

  // Verify Admin Token & Firebase Auth State & Load Database Records on mount
  const loadAllAdminRecords = async () => {
    const [dbStudents, dbPubs, dbResearchers] = await Promise.all([
      StudentAPI.getStudents(),
      PublicationAPI.getPublications(),
      ResearcherAPI.getResearchers()
    ]);

    if (dbStudents && dbStudents.length > 0) {
      setStudentsList(dbStudents);
    }
    if (dbPubs && dbPubs.length > 0) {
      setPublicationsList(dbPubs);
      if (onPublicationsChange) onPublicationsChange(dbPubs);
    }
    if (dbResearchers && dbResearchers.length > 0) {
      setResearchersList(dbResearchers);
    }
  };

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (isFirebaseUserAdmin(user)) {
        if (user?.displayName) setAdminName(user.displayName);
        setIsAuthenticated(true);
        setIsCheckingAuth(false);
        await DatabaseAPI.seedFirestoreIfEmpty();
        await loadAllAdminRecords();
      }
    });

    async function initAdmin() {
      setIsCheckingAuth(true);
      const valid = await AdminAuthAPI.verify();
      setIsAuthenticated(valid);
      setIsCheckingAuth(false);

      if (valid) {
        if (isFirebaseUserAdmin(auth.currentUser)) {
          await DatabaseAPI.seedFirestoreIfEmpty();
        }
        await loadAllAdminRecords();
      }
    }
    initAdmin();
    return () => unsub();
  }, []);

  const handleGoogleAdminLogin = async () => {
    setLoginError(null);
    setIsLoggingIn(true);
    try {
      const result = await AdminAuthAPI.loginWithGoogle();
      if (result.success) {
        if (result.name) setAdminName(result.name);
        setIsAuthenticated(true);
        await loadAllAdminRecords();
      } else {
        setLoginError(result.error || 'Google Sign-In failed');
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setIsLoggingIn(true);
    try {
      const result = await AdminAuthAPI.login(loginEmail, loginPassword);
      if (result.success) {
        if (result.name) setAdminName(result.name);
        setIsAuthenticated(true);
        await loadAllAdminRecords();
      } else {
        setLoginError(result.error || 'Invalid administrator credentials');
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleAdminLogout = async () => {
    await AdminAuthAPI.logout();
    setIsAuthenticated(false);
    setLoginPassword('');
  };

  // Course Add / Edit Modal state
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);
  const [deleteConfirmCourse, setDeleteConfirmCourse] = useState<Course | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Student Add / Edit Modal state
  const [isStudentModalOpen, setIsStudentModalOpen] = useState<boolean>(false);
  const [editingStudentId, setEditingStudentId] = useState<string | null>(null);
  const [studentForm, setStudentForm] = useState({
    name: '',
    email: '',
    phone: '',
    courseTitle: '',
    status: 'Enroll' as 'Enroll' | 'Current' | 'Alumni',
    paymentMethod: 'bKash',
    senderNumber: '',
    transactionId: '',
    joinedDate: new Date().toISOString().slice(0, 10)
  });

  // Publication Add / Edit Modal state
  const [isPublicationModalOpen, setIsPublicationModalOpen] = useState<boolean>(false);
  const [editingPublicationId, setEditingPublicationId] = useState<string | null>(null);
  const [publicationForm, setPublicationForm] = useState({
    title: '',
    authors: '',
    journal: '',
    year: String(new Date().getFullYear()),
    status: 'Published' as PublicationStatus,
    projectDomain: 'Project 1: Computer-Aided Drug Design (CADD)',
    doi: '',
    impactFactor: '',
    abstract: '',
    keywords: ''
  });

  // Researcher Add / Edit Modal state
  const [isResearcherModalOpen, setIsResearcherModalOpen] = useState<boolean>(false);
  const [editingResearcherId, setEditingResearcherId] = useState<string | null>(null);
  const [researcherForm, setResearcherForm] = useState({
    name: '',
    project: 'Project 01: Cancer Bioinformatics',
    role: 'Project Member',
    status: 'Current' as 'Current' | 'Completed'
  });

  // Prevent background page scrolling while any modal dialog is open
  useEffect(() => {
    if (
      isModalOpen ||
      deleteConfirmCourse ||
      isStudentModalOpen ||
      isPublicationModalOpen ||
      isResearcherModalOpen
    ) {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }
  }, [isModalOpen, deleteConfirmCourse, isStudentModalOpen, isPublicationModalOpen, isResearcherModalOpen]);

  // Refs for Date Pickers & File Upload Inputs
  const startingDateInputRef = useRef<HTMLInputElement>(null);
  const regDateInputRef = useRef<HTMLInputElement>(null);
  const scheduleFileInputRef = useRef<HTMLInputElement>(null);
  const syllabusFileInputRef = useRef<HTMLInputElement>(null);
  const thumbnailFileInputRef = useRef<HTMLInputElement>(null);

  // Modal Form State matching Section 4.2
  const emptyForm = {
    title: '',
    totalClasses: '',
    totalSeats: '',
    startingDate: '',
    lastDateOfRegistration: '',
    courseFee: '3000',
    studentFee: '3000',
    professionalFee: '3500',
    instructors: '',
    scheduleFileName: '',
    scheduleFileUrl: '',
    syllabusFileName: '',
    syllabusFileUrl: '',
    whyThisCourse: '',
    forWhomThisCourse: '',
    thumbnailUrl: '',
    thumbnailFileName: '',
    status: 'Upcoming' as CourseStatus,
    category: 'Bioinformatics'
  };

  const [formData, setFormData] = useState(emptyForm);

  const showToast = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 4000);
  };

  // KPI Counters for Courses (dynamically calculated from courses prop)
  const totalCoursesCount = courses.length;
  const upcomingCoursesCount = courses.filter((c) => c.status === 'Upcoming').length;
  const ongoingCoursesCount = courses.filter((c) => c.status === 'Ongoing').length;
  const completedCoursesCount = courses.filter((c) => c.status === 'Completed').length;

  // KPI Counters for Students (dynamically calculated from live studentsList)
  const studentCounts = {
    enroll: studentsList.filter((s) => s.status === 'Enroll').length,
    current: studentsList.filter((s) => s.status === 'Current').length,
    alumni: studentsList.filter((s) => s.status === 'Alumni').length
  };
  const totalStudentsCount = studentsList.length;

  // KPI Counters for Researchers
  const currentResearchersCount = researchersList.filter((r) => r.status === 'Current').length;
  const completedResearchersCount = researchersList.filter((r) => r.status === 'Completed').length;
  const totalResearchersCount = currentResearchersCount + completedResearchersCount;


  // Open Modal in Add Mode (4.1)
  const handleOpenAddModal = () => {
    setEditingCourseId(null);
    setFormData(emptyForm);
    setIsModalOpen(true);
  };

  // Open Modal in Edit Mode (4.1)
  const handleOpenEditModal = (course: Course) => {
    const sFee = course.studentFee ?? (course.courseFee && course.courseFee >= 500 ? course.courseFee : 3000);
    const pFee = course.professionalFee ?? 3500;
    setEditingCourseId(course.id);
    setFormData({
      title: course.title || '',
      totalClasses: String(course.totalClasses ?? 16),
      totalSeats: String(course.totalSeats ?? 30),
      startingDate: course.startingDate || course.deadline || '',
      lastDateOfRegistration: course.lastDateOfRegistration || course.deadline || '',
      courseFee: String(sFee),
      studentFee: String(sFee),
      professionalFee: String(pFee),
      instructors: course.instructors || course.instructor || '',
      scheduleFileName: course.scheduleFileName || '',
      scheduleFileUrl: course.scheduleFileUrl || '',
      syllabusFileName: course.syllabusFileName || '',
      syllabusFileUrl: course.syllabusFileUrl || '',
      whyThisCourse: course.whyThisCourse || course.fullDescription || '',
      forWhomThisCourse:
        course.forWhomThisCourse ||
        (course.prerequisites && course.prerequisites.length > 0
          ? course.prerequisites.join(', ')
          : ''),
      thumbnailUrl: course.thumbnailUrl || '',
      thumbnailFileName: course.thumbnailFileName || '',
      status: course.status || 'Upcoming',
      category: course.category || 'Bioinformatics'
    });
    setIsModalOpen(true);
  };

  // File Upload Handlers (Row 5 & Row 7)
  const handleScheduleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setFormData((prev) => ({
        ...prev,
        scheduleFileName: file.name,
        scheduleFileUrl: typeof reader.result === 'string' ? reader.result : ''
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleSyllabusUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setFormData((prev) => ({
        ...prev,
        syllabusFileName: file.name,
        syllabusFileUrl: typeof reader.result === 'string' ? reader.result : ''
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleThumbnailUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setFormData((prev) => ({
        ...prev,
        thumbnailFileName: file.name,
        thumbnailUrl: typeof reader.result === 'string' ? reader.result : ''
      }));
    };
    reader.readAsDataURL(file);
  };

  // Save Course Handler (Modal Footer)
  const handleSaveCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      showToast('error', 'Please enter a Course Title.');
      return;
    }

    const classesNum = Number(formData.totalClasses) || 16;
    const seatsNum = Number(formData.totalSeats) || 30;
    const studentFeeNum = Number(formData.studentFee || formData.courseFee) || 3000;
    const professionalFeeNum = Number(formData.professionalFee) || 3500;
    const startStr = formData.startingDate || '2026-12-01';
    const regStr = formData.lastDateOfRegistration || startStr;
    const instructorStr = formData.instructors.trim() || adminName;
    const whyStr =
      formData.whyThisCourse.trim() ||
      'Hands-on computational training in bioinformatics and in-silico drug discovery.';
    const forWhomStr =
      formData.forWhomThisCourse.trim() ||
      'Undergraduate, postgraduate, and doctoral researchers in life sciences.';

    const payload: Omit<Course, 'id'> = {
      title: formData.title.trim(),
      totalClasses: classesNum,
      totalSeats: seatsNum,
      startingDate: startStr,
      lastDateOfRegistration: regStr,
      deadline: regStr,
      courseFee: studentFeeNum,
      studentFee: studentFeeNum,
      professionalFee: professionalFeeNum,
      currentPrice: studentFeeNum,
      originalPrice: Math.max(professionalFeeNum, Math.round(professionalFeeNum * 1.25)),
      instructors: instructorStr,
      instructor: instructorStr,
      scheduleFileName: formData.scheduleFileName,
      scheduleFileUrl: formData.scheduleFileUrl,
      syllabusFileName: formData.syllabusFileName,
      syllabusFileUrl: formData.syllabusFileUrl,
      whyThisCourse: whyStr,
      forWhomThisCourse: forWhomStr,
      fullDescription: whyStr,
      thumbnailUrl: formData.thumbnailUrl,
      thumbnailFileName: formData.thumbnailFileName,
      status: formData.status,
      category: formData.category || 'Bioinformatics',
      level: 'All Levels',
      duration: `${classesNum} Classes`,
      mode: 'Online Live',
      prerequisites: [forWhomStr]
    };

    setIsSubmitting(true);
    try {
      if (editingCourseId) {
        await onUpdateCourse(editingCourseId, payload);
        showToast('success', 'Course updated successfully.');
      } else {
        await onAddCourse(payload);
        showToast('success', 'New course added successfully.');
      }
      setIsModalOpen(false);
    } catch (err) {
      showToast('error', 'Failed to save course. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Confirm Delete Course Handler
  const handleConfirmDelete = async () => {
    if (!deleteConfirmCourse) return;
    try {
      await onDeleteCourse(deleteConfirmCourse.id);
      setDeleteConfirmCourse(null);
      showToast('success', 'Course removed from catalog.');
    } catch (err) {
      showToast('error', 'Could not delete course.');
    }
  };

  const formatDateDisplay = (dateStr?: string) => {
    if (!dateStr) return 'TBA';
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return dateStr;
      return d.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    } catch {
      return dateStr;
    }
  };

  const getStatusBadgeClasses = (status: CourseStatus) => {
    switch (status) {
      case 'Upcoming':
        return 'bg-blue-600 text-white';
      case 'Ongoing':
        return 'bg-emerald-600 text-white';
      case 'Completed':
        return 'bg-slate-700 text-white';
      default:
        return 'bg-slate-700 text-white';
    }
  };

  // Navigation items for Top Navbar (Section 2)
  const navItems: { label: string; section: AdminSection; path: string }[] = [
    { label: 'Courses', section: 'courses', path: '/admin/courses' },
    { label: 'Students', section: 'students', path: '/admin/students' },
    { label: 'Publications', section: 'publications', path: '/admin/publications' },
    { label: 'Research Team', section: 'research-team', path: '/admin/research-team' }
  ];

  // Reusable Courses Management Section (Section 3.3)
  const renderCoursesManagementSection = () => (
    <section className="mb-12">
      {/* Section Header Bar (3.3) */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        {/* Left: Section title badge/heading: Courses */}
        <div className="inline-flex items-center px-5 py-2 rounded-xl bg-white border border-slate-200 shadow-2xs">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
            Courses
          </h2>
        </div>

        {/* Right: Primary action button (pill style with plus icon): + Add new course */}
        <button
          onClick={handleOpenAddModal}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-green-600 hover:bg-green-700 active:bg-green-800 text-white text-sm font-bold shadow-xs hover:shadow transition-all cursor-pointer whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Add new course</span>
        </button>
      </div>

      {/* Course Cards Grid (3-Column Layout) (3.3) */}
      {courses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => {
            const start = course.startingDate || course.deadline;
            const seats = course.totalSeats ?? 30;
            const classes = course.totalClasses ?? 16;
            const studentFee = course.studentFee ?? (course.courseFee && course.courseFee >= 500 ? course.courseFee : 3000);
            const professionalFee = course.professionalFee ?? 3500;

            return (
              <div
                key={course.id}
                className="flex flex-col justify-between bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-all overflow-hidden"
              >
                {/* Upper Area: Course thumbnail/preview, course title, starting date, seats, and status badge */}
                <div>
                  <div
                    className="relative cursor-pointer"
                    onClick={() => onPreviewCourse(course)}
                  >
                    <CourseThumbnail
                      url={course.thumbnailUrl}
                      title={course.title}
                      category={course.category}
                      level={course.level}
                      className="h-44"
                    />
                    <div className="absolute top-3 left-3 z-20">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold shadow-xs ${getStatusBadgeClasses(
                          course.status
                        )}`}
                      >
                        {course.status}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3 z-20 flex flex-col items-end gap-1">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-extrabold bg-white/95 text-green-700 shadow-xs border border-slate-200 tabular-nums">
                        {`Student: ৳${studentFee}`}
                      </span>
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-extrabold bg-white/95 text-blue-800 shadow-xs border border-slate-200 tabular-nums">
                        {`Professional: ৳${professionalFee}`}
                      </span>
                    </div>
                  </div>

                  <div className="p-5">
                    <h3
                      onClick={() => onPreviewCourse(course)}
                      className="text-base font-bold text-slate-900 hover:text-blue-600 transition-colors cursor-pointer line-clamp-2 mb-3 min-h-[2.75rem]"
                      title={course.title}
                    >
                      {course.title}
                    </h3>

                    <div className="grid grid-cols-2 gap-2.5 text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                      <div>
                        <span className="text-[11px] text-slate-400 block">Starting Date</span>
                        <span className="font-bold text-slate-800 tabular-nums">
                          {formatDateDisplay(start)}
                        </span>
                      </div>
                      <div className="border-l border-slate-200 pl-2.5">
                        <span className="text-[11px] text-slate-400 block">Seats & Classes</span>
                        <span className="font-bold text-slate-800 tabular-nums">
                          {`${seats} Seats · ${classes} Cls`}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 text-xs text-slate-500 flex items-center justify-between">
                      <span className="truncate">
                        <strong className="text-slate-700">{'Instructors: '}</strong>
                        <span>{course.instructors || course.instructor}</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom Action Bar: Divided footer inside the card containing two circular icon buttons side-by-side */}
                <div className="border-t border-slate-200 bg-slate-50/70 grid grid-cols-2 divide-x divide-slate-200">
                  {/* 1. Edit Button (Left): Circular button with Pencil Icon (✎) and label Edit underneath */}
                  <div className="py-3.5 flex flex-col items-center justify-center">
                    <button
                      type="button"
                      onClick={() => handleOpenEditModal(course)}
                      className="group flex flex-col items-center justify-center gap-1 focus:outline-none cursor-pointer"
                      title={`Edit ${course.title}`}
                    >
                      <span className="w-10 h-10 rounded-full bg-white border border-slate-300 group-hover:border-blue-500 group-hover:bg-blue-50 text-slate-700 group-hover:text-blue-600 flex items-center justify-center shadow-2xs transition-all">
                        <Pencil className="w-4 h-4" />
                      </span>
                      <span className="text-xs font-bold text-slate-700 group-hover:text-blue-600 transition-colors">
                        Edit
                      </span>
                    </button>
                  </div>

                  {/* 2. Delete Button (Right): Circular button with Trash Bin Icon (🗑) and label Delete underneath */}
                  <div className="py-3.5 flex flex-col items-center justify-center">
                    <button
                      type="button"
                      onClick={() => setDeleteConfirmCourse(course)}
                      className="group flex flex-col items-center justify-center gap-1 focus:outline-none cursor-pointer"
                      title={`Delete ${course.title}`}
                    >
                      <span className="w-10 h-10 rounded-full bg-white border border-slate-300 group-hover:border-red-500 group-hover:bg-red-50 text-slate-700 group-hover:text-red-600 flex items-center justify-center shadow-2xs transition-all">
                        <Trash2 className="w-4 h-4" />
                      </span>
                      <span className="text-xs font-bold text-slate-700 group-hover:text-red-600 transition-colors">
                        Delete
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <p className="text-sm text-slate-500 mb-4">No courses currently in the catalog.</p>
          <button
            onClick={handleOpenAddModal}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-green-600 hover:bg-green-700 text-white text-xs font-bold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add new course</span>
          </button>
        </div>
      )}
    </section>
  );

  // Student CRUD Handlers
  const handleOpenAddStudent = () => {
    setEditingStudentId(null);
    setStudentForm({
      name: '',
      email: '',
      phone: '',
      courseTitle: courses[0]?.title || 'Batch 04: Advanced CADD & Quantum Computation',
      status: 'Enroll',
      paymentMethod: 'bKash',
      senderNumber: '',
      transactionId: '',
      joinedDate: new Date().toISOString().slice(0, 10)
    });
    setIsStudentModalOpen(true);
  };

  const handleOpenEditStudent = (stu: AdminStudentRecord) => {
    setEditingStudentId(stu.id);
    setStudentForm({
      name: stu.name,
      email: stu.email,
      phone: stu.phone || '',
      courseTitle: stu.courseTitle,
      status: stu.status,
      paymentMethod: stu.paymentMethod || 'bKash',
      senderNumber: stu.senderNumber || '',
      transactionId: stu.transactionId || '',
      joinedDate: stu.joinedDate
    });
    setIsStudentModalOpen(true);
  };

  const handleSaveStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentForm.name.trim() || !studentForm.email.trim()) {
      showToast('error', 'Student Name and Email are required.');
      return;
    }

    if (editingStudentId) {
      const updated = await StudentAPI.updateStudent(editingStudentId, studentForm);
      const record: AdminStudentRecord = updated || { id: editingStudentId, ...studentForm };
      setStudentsList((prev) => prev.map((s) => (s.id === editingStudentId ? record : s)));
      showToast('success', 'Student record updated.');
    } else {
      const created = await StudentAPI.createStudent(studentForm);
      const record: AdminStudentRecord = created || { id: `stu-${Date.now()}`, ...studentForm };
      setStudentsList((prev) => [record, ...prev]);
      showToast('success', 'New student enrollment added.');
    }
    setIsStudentModalOpen(false);
  };

  const handleDeleteStudent = async (id: string, name: string) => {
    await StudentAPI.deleteStudent(id);
    setStudentsList((prev) => prev.filter((s) => s.id !== id));
    showToast('success', `Removed ${name} from student records.`);
  };

  // Publication CRUD Handlers
  const handleOpenAddPublication = () => {
    setEditingPublicationId(null);
    setPublicationForm({
      title: '',
      authors: 'OmicsLab-BD Research Group',
      journal: 'Journal of Biomolecular Structure and Dynamics',
      year: String(new Date().getFullYear()),
      status: 'Published',
      projectDomain: 'Project 1: Computer-Aided Drug Design (CADD)',
      doi: '',
      impactFactor: '',
      abstract: '',
      keywords: 'Molecular Docking, DFT, MD Simulation, Bioinformatics'
    });
    setIsPublicationModalOpen(true);
  };

  const handleOpenEditPublication = (pub: Publication) => {
    setEditingPublicationId(pub.id);
    setPublicationForm({
      title: pub.title,
      authors: pub.authors,
      journal: pub.journal,
      year: String(pub.year),
      status: pub.status,
      projectDomain: pub.projectDomain || 'Project 1: Computer-Aided Drug Design (CADD)',
      doi: pub.doi || '',
      impactFactor: pub.impactFactor || '',
      abstract: pub.abstract || '',
      keywords: (pub.keywords || []).join(', ')
    });
    setIsPublicationModalOpen(true);
  };

  const handleSavePublication = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!publicationForm.title.trim()) {
      showToast('error', 'Publication Title is required.');
      return;
    }

    const keywordsArr = publicationForm.keywords
      .split(',')
      .map((k) => k.trim())
      .filter(Boolean);

    const payload = {
      title: publicationForm.title.trim(),
      authors: publicationForm.authors.trim() || 'OmicsLab-BD Research Group',
      journal: publicationForm.journal.trim() || 'Scientific Reports',
      year: Number(publicationForm.year) || new Date().getFullYear(),
      status: publicationForm.status,
      projectDomain: publicationForm.projectDomain.trim() || 'Bioinformatics',
      doi: publicationForm.doi.trim(),
      impactFactor: publicationForm.impactFactor.trim(),
      abstract: publicationForm.abstract.trim(),
      keywords: keywordsArr.length > 0 ? keywordsArr : ['Bioinformatics', 'OmicsLab-BD']
    };

    if (editingPublicationId) {
      const updated = await PublicationAPI.updatePublication(editingPublicationId, payload);
      const record: Publication = updated || { id: editingPublicationId, ...payload };
      updatePublicationsState((prev) =>
        prev.map((p) => (p.id === editingPublicationId ? record : p))
      );
      showToast('success', 'Publication updated.');
    } else {
      const created = await PublicationAPI.createPublication(payload);
      const record: Publication = created || { id: `pub-${Date.now()}`, ...payload };
      updatePublicationsState((prev) => [record, ...prev]);
      showToast('success', 'New publication added and published to live catalog.');
    }
    setIsPublicationModalOpen(false);
  };

  const handleDeletePublication = async (id: string, title: string) => {
    await PublicationAPI.deletePublication(id);
    updatePublicationsState((prev) => prev.filter((p) => p.id !== id));
    showToast('success', `Removed publication "${title.slice(0, 35)}...".`);
  };

  // Researcher CRUD Handlers
  const handleOpenAddResearcher = () => {
    setEditingResearcherId(null);
    setResearcherForm({
      name: '',
      project: 'Project 01: Cancer Bioinformatics',
      role: 'Project Member',
      status: 'Current'
    });
    setIsResearcherModalOpen(true);
  };

  const handleOpenEditResearcher = (res: AdminResearcherRecord) => {
    setEditingResearcherId(res.id);
    setResearcherForm({
      name: res.name,
      project: res.project,
      role: res.role,
      status: res.status
    });
    setIsResearcherModalOpen(true);
  };

  const handleSaveResearcher = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!researcherForm.name.trim()) {
      showToast('error', 'Researcher Name is required.');
      return;
    }

    if (editingResearcherId) {
      const updated = await ResearcherAPI.updateResearcher(editingResearcherId, researcherForm);
      const record: AdminResearcherRecord = updated || { id: editingResearcherId, ...researcherForm };
      setResearchersList((prev) => prev.map((r) => (r.id === editingResearcherId ? record : r)));
      showToast('success', 'Researcher profile updated.');
    } else {
      const created = await ResearcherAPI.createResearcher(researcherForm);
      const record: AdminResearcherRecord = created || { id: `res-${Date.now()}`, ...researcherForm };
      setResearchersList((prev) => [record, ...prev]);
      showToast('success', 'New researcher added to team.');
    }
    setIsResearcherModalOpen(false);
  };

  const handleDeleteResearcher = async (id: string, name: string) => {
    await ResearcherAPI.deleteResearcher(id);
    setResearchersList((prev) => prev.filter((r) => r.id !== id));
    showToast('success', `Removed ${name} from Research Team.`);
  };

  // ================= ADMIN AUTHENTICATION GATE =================
  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="text-center text-white space-y-2">
          <div className="w-10 h-10 rounded-full border-2 border-green-500 border-t-transparent animate-spin mx-auto" />
          <p className="text-xs text-slate-400 font-semibold">Verifying Admin Session...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col justify-center items-center p-4">
        <div className="bg-white rounded-3xl max-w-md w-full p-7 sm:p-9 shadow-2xl border border-slate-200">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-200 bg-white shrink-0">
                <img
                  src="/assets/aistudio/a695d13e-f81c-4e9d-b540-4fac69933d35_e74163d0.png"
                  alt="OmicsLab-BD"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="text-lg font-extrabold tracking-tight text-slate-900 block leading-none">
                  OmicsLab-<span className="text-green-600">BD</span>
                </span>
                <span className="text-[11px] font-semibold text-slate-500">
                  Protected Admin Console
                </span>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-[11px] font-bold border border-blue-200">
              <Lock className="w-3 h-3" />
              <span>Admin Auth</span>
            </span>
          </div>

          <h1 className="text-xl font-extrabold text-slate-900 mb-1">
            Administrator Sign In
          </h1>
          <p className="text-xs text-slate-500 mb-5">
            Sign in with your authorized Google account (Firebase Auth) or administrator credentials to manage Courses, Student Enrollments, Publications, and Research Team records in Firebase Firestore.
          </p>

          {loginError && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          {/* Primary Firebase Google Admin Sign-In */}
          <button
            type="button"
            onClick={handleGoogleAdminLogin}
            disabled={isLoggingIn}
            className="w-full py-3 px-4 mb-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs sm:text-sm shadow-xs flex items-center justify-center gap-2.5 transition-all cursor-pointer disabled:opacity-50"
          >
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <span>Sign In with Google (Firebase Admin)</span>
          </button>

          <div className="relative flex py-2 items-center mb-4">
            <div className="grow border-t border-slate-200"></div>
            <span className="shrink mx-3 text-[11px] font-bold text-slate-400 uppercase">
              Or Admin Credentials
            </span>
            <div className="grow border-t border-slate-200"></div>
          </div>

          <form onSubmit={handleAdminLogin} className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@omicslab-bd.org"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Admin Password
              </label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:border-blue-600"
              />
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-extrabold text-sm shadow-xs transition-all cursor-pointer disabled:opacity-50"
            >
              {isLoggingIn ? 'Signing In...' : 'Sign In to Admin Panel'}
            </button>
          </form>

          <div className="mt-5 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-800 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Firebase &amp; Local Admin Access</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  setLoginEmail('admin@omicslab-bd.org');
                  setLoginPassword('OmicsAdmin2025!');
                }}
                className="text-blue-600 font-bold hover:underline cursor-pointer"
              >
                Auto-fill
              </button>
            </div>
            <div className="text-[11px] text-slate-600">
              Authorized Firebase Google Admins: <strong>azizulsheikh2003@gmail.com</strong>, <strong>omicslabbd@gmail.com</strong>
            </div>
            <div className="font-mono text-slate-700">
              Fallback: <strong>admin@omicslab-bd.org</strong> | Pass: <strong>OmicsAdmin2025!</strong>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 text-center">
            <button
              type="button"
              onClick={onExitAdmin}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Public Website</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 pb-20">
      {/* ================= 2. ADMIN PANEL — TOP NAVIGATION BAR (Navbar) ================= */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            {/* Left: Brand & Dashboard Home Link + Mobile Hamburger */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 cursor-pointer"
                aria-label="Toggle Admin Navigation"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

              <button
                type="button"
                onClick={() => handleSectionChange('dashboard')}
                className="flex items-center gap-2.5 text-left cursor-pointer group"
              >
                <div className="w-9 h-9 rounded-full overflow-hidden border border-slate-200 bg-white shrink-0">
                  <img
                    src="/assets/aistudio/a695d13e-f81c-4e9d-b540-4fac69933d35_e74163d0.png"
                    alt="OmicsLab-BD"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <span className="text-base font-extrabold tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors block leading-none">
                    OmicsLab-<span className="text-green-600">BD</span>
                  </span>
                  <span className="text-[11px] font-semibold text-slate-400">Admin Panel</span>
                </div>
              </button>
            </div>

            {/* Center: 4 Navigation Pills / Links (Desktop) */}
            <nav className="hidden md:flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleSectionChange('dashboard')}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  currentSection === 'dashboard'
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Dashboard
              </button>
              {navItems.map((item) => (
                <button
                  key={item.section}
                  type="button"
                  onClick={() => handleSectionChange(item.section)}
                  className={`px-5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    currentSection === item.section
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Right: SQL Schema Download, Logout & Exit to Public Site */}
            <div className="flex items-center gap-2">
              <a
                href={DatabaseAPI.getSqlDownloadUrl()}
                download="omicslab_bd_cpanel_mysql.sql"
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                title="Download MySQL .sql schema & seed file for cPanel phpMyAdmin"
              >
                <Download className="w-3.5 h-3.5 text-emerald-600" />
                <span>MySQL .sql</span>
              </a>
              <button
                type="button"
                onClick={onExitAdmin}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Public Site</span>
              </button>
              <button
                type="button"
                onClick={handleAdminLogout}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                title="Sign out of Admin Console"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>

          {/* Mobile Scrollable Pill Bar / Drawer */}
          {mobileMenuOpen && (
            <div className="md:hidden py-3 border-t border-slate-100 flex flex-col gap-1.5">
              <button
                type="button"
                onClick={() => handleSectionChange('dashboard')}
                className={`w-full text-left px-4 py-2 rounded-lg text-xs font-bold ${
                  currentSection === 'dashboard'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                Dashboard Home
              </button>
              {navItems.map((item) => (
                <button
                  key={item.section}
                  type="button"
                  onClick={() => handleSectionChange(item.section)}
                  className={`w-full text-left px-4 py-2 rounded-lg text-xs font-bold ${
                    currentSection === item.section
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* ================= 3. MAIN DASHBOARD CONTAINER (Dashboard) ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Toast Notification */}
        {notification && (
          <div
            className={`mb-6 p-4 rounded-xl flex items-center gap-3 text-sm font-semibold shadow-xs ${
              notification.type === 'success'
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                : 'bg-red-50 text-red-800 border border-red-200'
            }`}
          >
            {notification.type === 'success' ? (
              <Check className="w-5 h-5 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
            )}
            <span>{notification.message}</span>
          </div>
        )}

        {/* 3.1 User Session Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <p className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
              {`Logged-In as "${adminName}".`}
            </p>
            {isEditingAdminName ? (
              <div className="inline-flex items-center gap-2">
                <input
                  type="text"
                  value={adminName}
                  onChange={(e) => {
                    setAdminName(e.target.value);
                    AdminAuthAPI.setSavedAdminName(e.target.value);
                  }}
                  className="px-2.5 py-1 text-xs rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-blue-500"
                />
                <button
                  type="button"
                  onClick={() => setIsEditingAdminName(false)}
                  className="px-2.5 py-1 rounded-lg bg-blue-600 text-white text-xs font-bold cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setIsEditingAdminName(true)}
                className="text-xs font-semibold text-blue-600 hover:underline cursor-pointer"
              >
                Change
              </button>
            )}
          </div>

          {currentSection !== 'dashboard' && (
            <button
              type="button"
              onClick={() => handleSectionChange('dashboard')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800 cursor-pointer"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Back to Main Dashboard</span>
            </button>
          )}
        </div>

        {/* ================= VIEW A: MAIN HOME DASHBOARD ================= */}
        {currentSection === 'dashboard' && (
          <>
            {/* 3.2 Row 1: KPI / Summary Statistics Cards (3-Card Grid) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {/* Card 1: Courses */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden flex flex-col justify-between">
                <div className="px-6 pt-5 pb-2 text-center border-b border-slate-100">
                  <h3 className="text-base font-extrabold text-slate-800 tracking-tight">
                    Courses
                  </h3>
                </div>
                <div className="py-7 text-center">
                  <span className="text-5xl font-extrabold text-slate-900 tabular-nums">
                    {totalCoursesCount}
                  </span>
                </div>
                <div className="grid grid-cols-3 divide-x divide-slate-200 border-t border-slate-200 bg-slate-50/80">
                  <div className="py-3 px-2 text-center">
                    <div className="text-xs font-semibold text-slate-600">Upcoming</div>
                    <div className="text-base font-extrabold text-blue-600 mt-0.5 tabular-nums">
                      {upcomingCoursesCount}
                    </div>
                  </div>
                  <div className="py-3 px-2 text-center">
                    <div className="text-xs font-semibold text-slate-600">Ongoing</div>
                    <div className="text-base font-extrabold text-emerald-600 mt-0.5 tabular-nums">
                      {ongoingCoursesCount}
                    </div>
                  </div>
                  <div className="py-3 px-2 text-center">
                    <div className="text-xs font-semibold text-slate-600">Completed</div>
                    <div className="text-base font-extrabold text-slate-800 mt-0.5 tabular-nums">
                      {completedCoursesCount}
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: Students */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden flex flex-col justify-between">
                <div className="px-6 pt-5 pb-2 text-center border-b border-slate-100">
                  <h3 className="text-base font-extrabold text-slate-800 tracking-tight">
                    Students
                  </h3>
                </div>
                <div className="py-7 text-center">
                  <span className="text-5xl font-extrabold text-slate-900 tabular-nums">
                    {totalStudentsCount}
                  </span>
                </div>
                <div className="grid grid-cols-3 divide-x divide-slate-200 border-t border-slate-200 bg-slate-50/80">
                  <div className="py-3 px-2 text-center">
                    <div className="text-xs font-semibold text-slate-600">Enroll</div>
                    <div className="text-base font-extrabold text-blue-600 mt-0.5 tabular-nums">
                      {studentCounts.enroll}
                    </div>
                  </div>
                  <div className="py-3 px-2 text-center">
                    <div className="text-xs font-semibold text-slate-600">Current</div>
                    <div className="text-base font-extrabold text-emerald-600 mt-0.5 tabular-nums">
                      {studentCounts.current}
                    </div>
                  </div>
                  <div className="py-3 px-2 text-center">
                    <div className="text-xs font-semibold text-slate-600">Alumni</div>
                    <div className="text-base font-extrabold text-slate-800 mt-0.5 tabular-nums">
                      {studentCounts.alumni}
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 3: Researcher */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden flex flex-col justify-between">
                <div className="px-6 pt-5 pb-2 text-center border-b border-slate-100">
                  <h3 className="text-base font-extrabold text-slate-800 tracking-tight">
                    Researcher
                  </h3>
                </div>
                <div className="py-7 text-center">
                  <span className="text-5xl font-extrabold text-slate-900 tabular-nums">
                    {totalResearchersCount}
                  </span>
                </div>
                <div className="grid grid-cols-2 divide-x divide-slate-200 border-t border-slate-200 bg-slate-50/80">
                  <div className="py-3 px-2 text-center">
                    <div className="text-xs font-semibold text-slate-600">Current</div>
                    <div className="text-base font-extrabold text-emerald-600 mt-0.5 tabular-nums">
                      {currentResearchersCount}
                    </div>
                  </div>
                  <div className="py-3 px-2 text-center">
                    <div className="text-xs font-semibold text-slate-600">Completed</div>
                    <div className="text-base font-extrabold text-slate-800 mt-0.5 tabular-nums">
                      {completedResearchersCount}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 3.3 Row 2: Courses Management Section */}
            {renderCoursesManagementSection()}

            {/* 3.4 Row 3: Quick Navigation Cards (3-Column Layout) */}
            <section className="pt-2">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Card 1: Students */}
                <div
                  onClick={() => handleSectionChange('students')}
                  className="group bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-md hover:border-blue-300 transition-all cursor-pointer flex flex-col items-center justify-between text-center"
                >
                  <h3 className="text-lg font-extrabold text-slate-900 mb-6">
                    Students
                  </h3>
                  <div className="inline-flex flex-col items-center gap-1.5">
                    <span className="w-12 h-12 rounded-full bg-slate-100 group-hover:bg-blue-600 text-slate-700 group-hover:text-white flex items-center justify-center transition-colors shadow-2xs">
                      <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                    <span className="text-xs font-bold text-slate-600 group-hover:text-blue-600">
                      Go to
                    </span>
                  </div>
                </div>

                {/* Card 2: Publications */}
                <div
                  onClick={() => handleSectionChange('publications')}
                  className="group bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-md hover:border-blue-300 transition-all cursor-pointer flex flex-col items-center justify-between text-center"
                >
                  <h3 className="text-lg font-extrabold text-slate-900 mb-6">
                    Publications
                  </h3>
                  <div className="inline-flex flex-col items-center gap-1.5">
                    <span className="w-12 h-12 rounded-full bg-slate-100 group-hover:bg-blue-600 text-slate-700 group-hover:text-white flex items-center justify-center transition-colors shadow-2xs">
                      <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                    <span className="text-xs font-bold text-slate-600 group-hover:text-blue-600">
                      Go to
                    </span>
                  </div>
                </div>

                {/* Card 3: Research Team */}
                <div
                  onClick={() => handleSectionChange('research-team')}
                  className="group bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-md hover:border-blue-300 transition-all cursor-pointer flex flex-col items-center justify-between text-center"
                >
                  <h3 className="text-lg font-extrabold text-slate-900 mb-6">
                    Research Team
                  </h3>
                  <div className="inline-flex flex-col items-center gap-1.5">
                    <span className="w-12 h-12 rounded-full bg-slate-100 group-hover:bg-blue-600 text-slate-700 group-hover:text-white flex items-center justify-center transition-colors shadow-2xs">
                      <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                    <span className="text-xs font-bold text-slate-600 group-hover:text-blue-600">
                      Go to
                    </span>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {/* ================= VIEW B: /admin/courses ================= */}
        {currentSection === 'courses' && renderCoursesManagementSection()}

        {/* ================= VIEW C: /admin/students ================= */}
        {currentSection === 'students' && (
          <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900">Students Management</h2>
                  <p className="text-xs text-slate-500">
                    {`Total ${totalStudentsCount} students (${studentCounts.enroll} Enroll · ${studentCounts.current} Current · ${studentCounts.alumni} Alumni)`}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleOpenAddStudent}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-green-600 hover:bg-green-700 text-white text-xs font-bold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Student</span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600">
                <thead className="bg-slate-50 text-slate-700 border-b border-slate-200 font-bold uppercase">
                  <tr>
                    <th className="px-4 py-3">Student &amp; Contact</th>
                    <th className="px-4 py-3">Enrolled Course</th>
                    <th className="px-4 py-3">Payment &amp; TrxID</th>
                    <th className="px-4 py-3">Category Status</th>
                    <th className="px-4 py-3">Joined Date</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {studentsList.map((stu) => (
                    <tr key={stu.id} className="hover:bg-slate-50/80">
                      <td className="px-4 py-3.5">
                        <div className="font-bold text-slate-900">{stu.name}</div>
                        <div className="font-mono text-[11px] text-slate-500">{stu.email}</div>
                        {stu.phone && (
                          <div className="text-[11px] text-slate-400">{stu.phone}</div>
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-slate-700 font-medium max-w-xs">
                        {stu.courseTitle}
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="inline-flex items-center px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-bold text-[11px] border border-blue-200">
                          {stu.paymentMethod || 'bKash'}
                        </span>
                        {stu.transactionId && (
                          <div className="font-mono text-[11px] font-bold text-slate-800 mt-1">
                            {`TrxID: ${stu.transactionId}`}
                          </div>
                        )}
                        {stu.senderNumber && (
                          <div className="text-[10px] text-slate-400">
                            {`From: ${stu.senderNumber}`}
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3.5">
                        <select
                          value={stu.status}
                          onChange={async (e) => {
                            const nextStatus = e.target.value as AdminStudentRecord['status'];
                            setStudentsList((prev) =>
                              prev.map((s) => (s.id === stu.id ? { ...s, status: nextStatus } : s))
                            );
                            await StudentAPI.updateStudent(stu.id, { status: nextStatus });
                            showToast('success', `Updated ${stu.name} status to ${nextStatus}.`);
                          }}
                          className="px-2.5 py-1 rounded border border-slate-200 text-xs font-semibold text-blue-700 bg-white cursor-pointer"
                        >
                          <option value="Enroll">Enroll</option>
                          <option value="Current">Current</option>
                          <option value="Alumni">Alumni</option>
                        </select>
                      </td>
                      <td className="px-4 py-3.5 tabular-nums">{stu.joinedDate}</td>
                      <td className="px-4 py-3.5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleOpenEditStudent(stu)}
                            className="p-1.5 rounded-lg border border-slate-200 hover:border-blue-400 hover:bg-blue-50 text-slate-600 hover:text-blue-600 cursor-pointer"
                            title="Edit Student"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteStudent(stu.id, stu.name)}
                            className="p-1.5 rounded-lg border border-slate-200 hover:border-red-400 hover:bg-red-50 text-slate-600 hover:text-red-600 cursor-pointer"
                            title="Delete Student"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ================= VIEW D: /admin/publications ================= */}
        {currentSection === 'publications' && (
          <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900">Publications Management</h2>
                  <p className="text-xs text-slate-500">
                    {`Manage Published, Under Review, and Submitted manuscripts (${publicationsList.length} total)`}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleOpenAddPublication}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-green-600 hover:bg-green-700 text-white text-xs font-bold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Publication</span>
              </button>
            </div>

            <div className="space-y-4">
              {publicationsList.map((pub) => (
                <div
                  key={pub.id}
                  className="p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-blue-200 transition-colors"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1">
                      <span className="font-bold text-blue-700">{pub.status}</span>
                      <span>·</span>
                      <span>{pub.journal}</span>
                      <span>·</span>
                      <span className="tabular-nums">{pub.year}</span>
                      {pub.impactFactor && (
                        <>
                          <span>·</span>
                          <span className="text-emerald-700 font-mono">IF: {pub.impactFactor}</span>
                        </>
                      )}
                    </div>
                    <h3 className="text-sm font-bold text-slate-900">{pub.title}</h3>
                    <p className="text-xs text-slate-500 mt-1">{pub.authors}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <select
                      value={pub.status}
                      onChange={async (e) => {
                        const nextStatus = e.target.value as Publication['status'];
                        updatePublicationsState((prev) =>
                          prev.map((p) => (p.id === pub.id ? { ...p, status: nextStatus } : p))
                        );
                        await PublicationAPI.updatePublication(pub.id, { status: nextStatus });
                        showToast('success', `Updated publication status to ${nextStatus}.`);
                      }}
                      className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 bg-slate-50 cursor-pointer"
                    >
                      <option value="Published">Published</option>
                      <option value="Under Review">Under Review</option>
                      <option value="Submitted">Submitted</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => handleOpenEditPublication(pub)}
                      className="p-2 rounded-lg border border-slate-200 hover:border-blue-400 hover:bg-blue-50 text-slate-600 hover:text-blue-600 cursor-pointer"
                      title="Edit Publication"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeletePublication(pub.id, pub.title)}
                      className="p-2 rounded-lg border border-slate-200 hover:border-red-400 hover:bg-red-50 text-slate-600 hover:text-red-600 cursor-pointer"
                      title="Delete Publication"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ================= VIEW E: /admin/research-team ================= */}
        {currentSection === 'research-team' && (
          <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <FlaskConical className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900">Research Team Management</h2>
                  <p className="text-xs text-slate-500">
                    {`Total ${totalResearchersCount} Researchers (${currentResearchersCount} Current · ${completedResearchersCount} Completed)`}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleOpenAddResearcher}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-green-600 hover:bg-green-700 text-white text-xs font-bold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Researcher</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600">
                <thead className="bg-slate-50 text-slate-700 border-b border-slate-200 font-bold uppercase">
                  <tr>
                    <th className="px-4 py-3">Researcher Name</th>
                    <th className="px-4 py-3">Assigned Project</th>
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {researchersList.map((res) => (
                    <tr key={res.id} className="hover:bg-slate-50/80">
                      <td className="px-4 py-3.5 font-bold text-slate-900">{res.name}</td>
                      <td className="px-4 py-3.5 text-slate-700">{res.project}</td>
                      <td className="px-4 py-3.5">{res.role}</td>
                      <td className="px-4 py-3.5">
                        <select
                          value={res.status}
                          onChange={async (e) => {
                            const nextStatus = e.target.value as 'Current' | 'Completed';
                            setResearchersList((prev) =>
                              prev.map((r) => (r.id === res.id ? { ...r, status: nextStatus } : r))
                            );
                            await ResearcherAPI.updateResearcher(res.id, { status: nextStatus });
                            showToast('success', `Updated ${res.name} status to ${nextStatus}.`);
                          }}
                          className="px-2.5 py-1 rounded border border-slate-200 text-xs font-semibold text-slate-700 bg-white cursor-pointer"
                        >
                          <option value="Current">Current</option>
                          <option value="Completed">Completed</option>
                        </select>
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleOpenEditResearcher(res)}
                            className="p-1.5 rounded-lg border border-slate-200 hover:border-blue-400 hover:bg-blue-50 text-slate-600 hover:text-blue-600 cursor-pointer"
                            title="Edit Researcher"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteResearcher(res.id, res.name)}
                            className="p-1.5 rounded-lg border border-slate-200 hover:border-red-400 hover:bg-red-50 text-slate-600 hover:text-red-600 cursor-pointer"
                            title="Delete Researcher"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>

      {/* ================= 4. COURSE ADD & EDIT DIALOG BOX (Modal Specification) ================= */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-hidden overscroll-none">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto overscroll-contain p-6 sm:p-8 shadow-2xl border border-slate-200 relative">
            {/* Modal Header & Top-Right Close (✕) Button */}
            <div className="sticky top-0 z-10 bg-white flex items-center justify-between pb-4 mb-6 border-b border-slate-200">
              <div className="flex items-center gap-3">
                <BookOpen className="w-5 h-5 text-green-600" />
                <h2 className="text-xl font-extrabold text-slate-900">
                  {editingCourseId ? 'Edit Course' : 'Add New Course'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 flex items-center justify-center font-bold text-sm transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveCourse} className="space-y-4 text-xs">
              {/* Row 1 (Full Width): Course Title + Status Selector */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className="sm:col-span-3">
                  <label className="block font-bold text-slate-800 mb-1.5 text-center sm:text-left">
                    Course Title
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Enter course title"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-800 mb-1.5 text-center sm:text-left">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value as CourseStatus })
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm bg-white focus:outline-none focus:border-blue-600"
                  >
                    <option value="Upcoming">Upcoming</option>
                    <option value="Ongoing">Ongoing</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>

              {/* Row 2 (Two Columns): Total Classes | Total Seats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-800 mb-1.5 text-center">
                    Total Classes
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={formData.totalClasses}
                    onChange={(e) => setFormData({ ...formData, totalClasses: e.target.value })}
                    placeholder="e.g., 16"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:border-blue-600 tabular-nums"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-800 mb-1.5 text-center">
                    Total Seats
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={formData.totalSeats}
                    onChange={(e) => setFormData({ ...formData, totalSeats: e.target.value })}
                    placeholder="e.g., 30"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:border-blue-600 tabular-nums"
                  />
                </div>
              </div>

              {/* Row 3 (Two Columns): Starting Date | Last Date of Registration */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-800 mb-1.5 text-center">
                    Starting Date
                  </label>
                  <div className="relative">
                    <input
                      ref={startingDateInputRef}
                      type="date"
                      value={formData.startingDate}
                      onChange={(e) => setFormData({ ...formData, startingDate: e.target.value })}
                      className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:border-blue-600 tabular-nums"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (startingDateInputRef.current?.showPicker) {
                          startingDateInputRef.current.showPicker();
                        } else {
                          startingDateInputRef.current?.focus();
                        }
                      }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-blue-600 cursor-pointer"
                      aria-label="Open Starting Date Picker"
                    >
                      <Calendar className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-800 mb-1.5 text-center">
                    Last Date of Registration
                  </label>
                  <div className="relative">
                    <input
                      ref={regDateInputRef}
                      type="date"
                      value={formData.lastDateOfRegistration}
                      onChange={(e) =>
                        setFormData({ ...formData, lastDateOfRegistration: e.target.value })
                      }
                      className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:border-blue-600 tabular-nums"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (regDateInputRef.current?.showPicker) {
                          regDateInputRef.current.showPicker();
                        } else {
                          regDateInputRef.current?.focus();
                        }
                      }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-blue-600 cursor-pointer"
                      aria-label="Open Last Date of Registration Picker"
                    >
                      <Calendar className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Row 4 (Three Columns): Course Fee (Student) | Course Fee (Professional) | Instructors */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-bold text-slate-800 mb-1.5 text-center">
                    Student Fee (BDT ৳)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={formData.studentFee}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        studentFee: e.target.value,
                        courseFee: e.target.value
                      })
                    }
                    placeholder="e.g., 3000"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:border-blue-600 tabular-nums"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-800 mb-1.5 text-center">
                    Professional Fee (BDT ৳)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={formData.professionalFee}
                    onChange={(e) =>
                      setFormData({ ...formData, professionalFee: e.target.value })
                    }
                    placeholder="e.g., 3500"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:border-blue-600 tabular-nums"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-800 mb-1.5 text-center">
                    Instructors
                  </label>
                  <input
                    type="text"
                    value={formData.instructors}
                    onChange={(e) => setFormData({ ...formData, instructors: e.target.value })}
                    placeholder="e.g., Ruhul Kuddus Shiddiky, Sajib Ghosh"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              {/* Row 5 (Two Columns — File Upload Controls): Schedule | Syllabus */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-800 mb-1.5 text-center">
                    Schedule
                  </label>
                  <input
                    ref={scheduleFileInputRef}
                    type="file"
                    accept=".pdf,.doc,.docx,image/*"
                    onChange={handleScheduleUpload}
                    className="hidden"
                  />
                  <div
                    onClick={() => scheduleFileInputRef.current?.click()}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 hover:border-blue-400 transition-colors flex items-center gap-3 cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-slate-300 text-slate-800 font-bold text-xs shadow-2xs shrink-0">
                      <Upload className="w-3 h-3 text-blue-600" />
                      <span>Upload</span>
                    </span>
                    <span className="text-xs text-slate-500 truncate">
                      {formData.scheduleFileName || 'Click to upload'}
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-800 mb-1.5 text-center">
                    Syllabus
                  </label>
                  <input
                    ref={syllabusFileInputRef}
                    type="file"
                    accept=".pdf,.doc,.docx,image/*"
                    onChange={handleSyllabusUpload}
                    className="hidden"
                  />
                  <div
                    onClick={() => syllabusFileInputRef.current?.click()}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 hover:border-blue-400 transition-colors flex items-center gap-3 cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-slate-300 text-slate-800 font-bold text-xs shadow-2xs shrink-0">
                      <Upload className="w-3 h-3 text-blue-600" />
                      <span>Upload</span>
                    </span>
                    <span className="text-xs text-slate-500 truncate">
                      {formData.syllabusFileName || 'Click to upload'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Row 6: Why This Course | For Whom This Course */}
              <div className="space-y-4">
                <div>
                  <label className="block font-bold text-slate-800 mb-1.5 text-center">
                    Why This Course
                  </label>
                  <textarea
                    rows={3}
                    value={formData.whyThisCourse}
                    onChange={(e) => setFormData({ ...formData, whyThisCourse: e.target.value })}
                    placeholder="Key objectives and benefits of the course..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-800 mb-1.5 text-center">
                    For Whom This Course
                  </label>
                  <textarea
                    rows={3}
                    value={formData.forWhomThisCourse}
                    onChange={(e) =>
                      setFormData({ ...formData, forWhomThisCourse: e.target.value })
                    }
                    placeholder="Target audience and prerequisites..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              {/* Row 7: Thumbnail */}
              <div>
                <label className="block font-bold text-slate-800 mb-1.5 text-center">
                  Thumbnail
                </label>
                <input
                  ref={thumbnailFileInputRef}
                  type="file"
                  accept=".jpeg,.jpg,.png,image/jpeg,image/png"
                  onChange={handleThumbnailUpload}
                  className="hidden"
                />
                <div
                  onClick={() => thumbnailFileInputRef.current?.click()}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 hover:border-blue-400 transition-colors flex items-center justify-between gap-3 cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-slate-300 text-slate-800 font-bold text-xs shadow-2xs shrink-0">
                      <Upload className="w-3.5 h-3.5 text-blue-600" />
                      <span>Upload</span>
                    </span>
                    <span className="text-xs text-slate-500 truncate">
                      {formData.thumbnailFileName || 'Click to upload (JPEG / JPG / PNG)'}
                    </span>
                  </div>

                  {formData.thumbnailUrl && (
                    <div className="w-12 h-8 rounded overflow-hidden border border-slate-300 shrink-0 bg-white">
                      <img
                        src={formData.thumbnailUrl}
                        alt="Thumbnail preview"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Modal Footer (Centered Action): Centered rounded pill button labeled Save */}
              <div className="pt-4 flex items-center justify-center">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-10 py-2.5 rounded-full bg-green-600 hover:bg-green-700 active:bg-green-800 text-white text-sm font-extrabold shadow-sm hover:shadow transition-all cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? 'Saving...' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= 5. STUDENT ADD / EDIT MODAL ================= */}
      {isStudentModalOpen && (
        <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-hidden overscroll-none">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto overscroll-contain p-6 sm:p-8 shadow-2xl border border-slate-200 relative">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-200">
              <div className="flex items-center gap-2.5">
                <Users className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-extrabold text-slate-900">
                  {editingStudentId ? 'Edit Student Record' : 'Add Student Enrollment'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsStudentModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center font-bold text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveStudent} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={studentForm.name}
                  onChange={(e) => setStudentForm({ ...studentForm, name: e.target.value })}
                  placeholder="e.g., Md Shahriar Shuvo"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-slate-900 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    value={studentForm.email}
                    onChange={(e) => setStudentForm({ ...studentForm, email: e.target.value })}
                    placeholder="student@du.ac.bd"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-slate-900 text-sm"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Phone / WhatsApp</label>
                  <input
                    type="text"
                    value={studentForm.phone}
                    onChange={(e) => setStudentForm({ ...studentForm, phone: e.target.value })}
                    placeholder="+880 17XX-XXXXXX"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-slate-900 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Enrolled Course</label>
                <select
                  value={studentForm.courseTitle}
                  onChange={(e) => setStudentForm({ ...studentForm, courseTitle: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-slate-900 text-xs font-semibold bg-white"
                >
                  {courses.map((c) => (
                    <option key={c.id} value={c.title}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Category Status</label>
                  <select
                    value={studentForm.status}
                    onChange={(e) =>
                      setStudentForm({
                        ...studentForm,
                        status: e.target.value as 'Enroll' | 'Current' | 'Alumni'
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-slate-900 text-xs font-semibold bg-white"
                  >
                    <option value="Enroll">Enroll (Pending Verification)</option>
                    <option value="Current">Current (Active Cohort)</option>
                    <option value="Alumni">Alumni (Completed)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Joined Date</label>
                  <input
                    type="date"
                    value={studentForm.joinedDate}
                    onChange={(e) => setStudentForm({ ...studentForm, joinedDate: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-slate-900 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Payment Method</label>
                  <select
                    value={studentForm.paymentMethod}
                    onChange={(e) => setStudentForm({ ...studentForm, paymentMethod: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900 text-xs font-semibold bg-white"
                  >
                    <option value="bKash">bKash</option>
                    <option value="Nagad">Nagad</option>
                    <option value="Rocket">Rocket</option>
                    <option value="Bank / Card">Bank / Card</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Sender Number</label>
                  <input
                    type="text"
                    value={studentForm.senderNumber}
                    onChange={(e) => setStudentForm({ ...studentForm, senderNumber: e.target.value })}
                    placeholder="017XXXXXXXX"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900 text-xs"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">TrxID</label>
                  <input
                    type="text"
                    value={studentForm.transactionId}
                    onChange={(e) => setStudentForm({ ...studentForm, transactionId: e.target.value })}
                    placeholder="BK984210AX"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900 text-xs font-mono uppercase"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-center">
                <button
                  type="submit"
                  className="px-8 py-2.5 rounded-full bg-green-600 hover:bg-green-700 text-white font-extrabold text-xs cursor-pointer"
                >
                  Save Student
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= 6. PUBLICATION ADD / EDIT MODAL ================= */}
      {isPublicationModalOpen && (
        <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-hidden overscroll-none">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto overscroll-contain p-6 sm:p-8 shadow-2xl border border-slate-200 relative">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-200">
              <div className="flex items-center gap-2.5">
                <FileText className="w-5 h-5 text-emerald-600" />
                <h2 className="text-lg font-extrabold text-slate-900">
                  {editingPublicationId ? 'Edit Publication' : 'Add New Publication'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsPublicationModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center font-bold text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSavePublication} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Manuscript Title *</label>
                <input
                  type="text"
                  required
                  value={publicationForm.title}
                  onChange={(e) => setPublicationForm({ ...publicationForm, title: e.target.value })}
                  placeholder="Enter full research article title"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-slate-900 text-sm"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Authors *</label>
                <input
                  type="text"
                  required
                  value={publicationForm.authors}
                  onChange={(e) => setPublicationForm({ ...publicationForm, authors: e.target.value })}
                  placeholder="e.g., Ruhul Kuddus Shiddiky, Sajib Ghosh, et al."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-slate-900 text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-700 mb-1">Journal Name *</label>
                  <input
                    type="text"
                    required
                    value={publicationForm.journal}
                    onChange={(e) => setPublicationForm({ ...publicationForm, journal: e.target.value })}
                    placeholder="e.g., Scientific Reports (Nature)"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-slate-900 text-xs"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Year</label>
                  <input
                    type="number"
                    value={publicationForm.year}
                    onChange={(e) => setPublicationForm({ ...publicationForm, year: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-slate-900 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Status</label>
                  <select
                    value={publicationForm.status}
                    onChange={(e) =>
                      setPublicationForm({
                        ...publicationForm,
                        status: e.target.value as PublicationStatus
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900 text-xs font-semibold bg-white"
                  >
                    <option value="Published">Published</option>
                    <option value="Under Review">Under Review</option>
                    <option value="Submitted">Submitted</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Impact Factor</label>
                  <input
                    type="text"
                    value={publicationForm.impactFactor}
                    onChange={(e) => setPublicationForm({ ...publicationForm, impactFactor: e.target.value })}
                    placeholder="e.g., 4.6"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900 text-xs"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">DOI</label>
                  <input
                    type="text"
                    value={publicationForm.doi}
                    onChange={(e) => setPublicationForm({ ...publicationForm, doi: e.target.value })}
                    placeholder="10.1038/s41598..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900 text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Research Project Domain</label>
                <input
                  type="text"
                  value={publicationForm.projectDomain}
                  onChange={(e) => setPublicationForm({ ...publicationForm, projectDomain: e.target.value })}
                  placeholder="Project 1: Computer-Aided Drug Design (CADD)"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-slate-900 text-xs"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Abstract</label>
                <textarea
                  rows={3}
                  value={publicationForm.abstract}
                  onChange={(e) => setPublicationForm({ ...publicationForm, abstract: e.target.value })}
                  placeholder="Summary of methodology, molecular docking / multi-omics findings, and conclusion..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-slate-900 text-xs"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Keywords (comma-separated)</label>
                <input
                  type="text"
                  value={publicationForm.keywords}
                  onChange={(e) => setPublicationForm({ ...publicationForm, keywords: e.target.value })}
                  placeholder="Molecular Docking, DFT, ADMET, GROMACS"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-slate-900 text-xs"
                />
              </div>

              <div className="pt-4 flex justify-center">
                <button
                  type="submit"
                  className="px-8 py-2.5 rounded-full bg-green-600 hover:bg-green-700 text-white font-extrabold text-xs cursor-pointer"
                >
                  Save Publication
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= 7. RESEARCHER ADD / EDIT MODAL ================= */}
      {isResearcherModalOpen && (
        <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-hidden overscroll-none">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-200">
              <div className="flex items-center gap-2.5">
                <FlaskConical className="w-5 h-5 text-indigo-600" />
                <h2 className="text-lg font-extrabold text-slate-900">
                  {editingResearcherId ? 'Edit Researcher' : 'Add Research Team Member'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsResearcherModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center font-bold text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveResearcher} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Researcher Name *</label>
                <input
                  type="text"
                  required
                  value={researcherForm.name}
                  onChange={(e) => setResearcherForm({ ...researcherForm, name: e.target.value })}
                  placeholder="e.g., Tasnim Zara"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-slate-900 text-sm"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Assigned Research Project</label>
                <select
                  value={researcherForm.project}
                  onChange={(e) => setResearcherForm({ ...researcherForm, project: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-slate-900 text-xs font-semibold bg-white"
                >
                  <option value="Project 01: Cancer Bioinformatics">Project 01: Cancer Bioinformatics</option>
                  <option value="Project 02: Cancer Bioinformatics">Project 02: Cancer Bioinformatics</option>
                  <option value="Project 03: Systematic Pan-cancer Characterization">Project 03: Systematic Pan-cancer Characterization</option>
                  <option value="Project 04: Network Pharmacology and System Biology">Project 04: Network Pharmacology and System Biology</option>
                  <option value="Project 05: Microarray Data Analysis and Cancer Bioinformatics">Project 05: Microarray Data Analysis and Cancer Bioinformatics</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Role / Designation *</label>
                <input
                  type="text"
                  required
                  value={researcherForm.role}
                  onChange={(e) => setResearcherForm({ ...researcherForm, role: e.target.value })}
                  placeholder="e.g., Computational Chemist / Research Fellow"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-slate-900 text-xs"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Status</label>
                <select
                  value={researcherForm.status}
                  onChange={(e) =>
                    setResearcherForm({
                      ...researcherForm,
                      status: e.target.value as 'Current' | 'Completed'
                    })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-slate-900 text-xs font-semibold bg-white"
                >
                  <option value="Current">Current</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              <div className="pt-4 flex justify-center">
                <button
                  type="submit"
                  className="px-8 py-2.5 rounded-full bg-green-600 hover:bg-green-700 text-white font-extrabold text-xs cursor-pointer"
                >
                  Save Researcher
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= DELETE CONFIRMATION MODAL ================= */}
      {deleteConfirmCourse && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 text-center">
            <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto mb-4">
              <Trash2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 mb-2">
              Delete Course?
            </h3>
            <p className="text-xs text-slate-600 mb-6">
              Are you sure you want to remove <strong>{deleteConfirmCourse.title}</strong>? This will immediately update the Course Cards Grid and KPI counter.
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setDeleteConfirmCourse(null)}
                className="px-5 py-2 rounded-full border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-6 py-2 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-xs cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


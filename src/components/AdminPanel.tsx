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
  Download
} from 'lucide-react';
import { Course, CourseStatus, Publication } from '../types/course';
import { CourseThumbnail } from './CourseThumbnail';
import { INITIAL_PUBLICATIONS } from '../data/publicationsData';
import { StudentAPI, PublicationAPI, ResearcherAPI } from '../services/api';

export type AdminSection = 'dashboard' | 'courses' | 'students' | 'publications' | 'research-team';

interface AdminStudent {
  id: string;
  name: string;
  email: string;
  courseTitle: string;
  status: 'Enroll' | 'Current' | 'Alumni';
  joinedDate: string;
}

interface AdminResearcher {
  id: string;
  name: string;
  project: string;
  role: string;
  status: 'Current' | 'Completed';
}

const INITIAL_ADMIN_STUDENTS: AdminStudent[] = [
  { id: 'stu-1', name: 'Nusrat Jahan', email: 'nusrat.j@du.ac.bd', courseTitle: 'Comprehensive Bioinformatics & Computational Genomics', status: 'Current', joinedDate: '2026-10-05' },
  { id: 'stu-2', name: 'Tanvir Ahmed', email: 'tanvir.pharm@ju.ac.bd', courseTitle: 'Computer-Aided Drug Design (CADD) & DFT Calculations', status: 'Enroll', joinedDate: '2026-10-18' },
  { id: 'stu-3', name: 'Farhana Yasmin', email: 'farhana.bmb@sust.edu', courseTitle: 'Network Pharmacology & Systems Biology for Herbal Medicine', status: 'Current', joinedDate: '2026-09-28' },
  { id: 'stu-4', name: 'Mahmudul Hasan', email: 'm.hasan@bracu.ac.bd', courseTitle: 'Bulk & Single-Cell RNA-Seq Data Analysis with R & Bioconductor', status: 'Alumni', joinedDate: '2026-07-12' },
  { id: 'stu-5', name: 'Sadia Islam', email: 'sadia.gen@cu.ac.bd', courseTitle: 'Cancer Bioinformatics & Multi-Omics Precision Oncology', status: 'Enroll', joinedDate: '2026-10-22' },
  { id: 'stu-6', name: 'Rakibul Islam', email: 'rakib.pharm@nsu.edu', courseTitle: 'AI-Driven Drug Discovery & Deep Learning in Molecular Design', status: 'Alumni', joinedDate: '2026-06-15' }
];

const INITIAL_ADMIN_RESEARCHERS: AdminResearcher[] = [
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

interface AdminPanelProps {
  courses: Course[];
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
  activeSection: externalSection,
  onNavigateSection,
  onAddCourse,
  onUpdateCourse,
  onDeleteCourse,
  onExitAdmin,
  onPreviewCourse
}) => {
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
  const [adminName, setAdminName] = useState<string>('Abdul Kuddus');
  const [isEditingAdminName, setIsEditingAdminName] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Student & Researcher KPI counts (with realistic defaults matching specification: 50 Students [15 Enroll, 20 Current, 15 Alumni], 10 Researchers [6 Current, 4 Completed])
  const [studentCounts, setStudentCounts] = useState({
    enroll: 15,
    current: 20,
    alumni: 15
  });
  const [studentsList, setStudentsList] = useState<AdminStudent[]>(INITIAL_ADMIN_STUDENTS);
  const [researchersList, setResearchersList] = useState<AdminResearcher[]>(INITIAL_ADMIN_RESEARCHERS);
  const [publicationsList, setPublicationsList] = useState<Publication[]>(INITIAL_PUBLICATIONS);

  // Load Students, Publications, and Researchers from Backend Database on mount
  useEffect(() => {
    async function loadAdminDatabaseRecords() {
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
      }
      if (dbResearchers && dbResearchers.length > 0) {
        setResearchersList(dbResearchers);
      }
    }
    loadAdminDatabaseRecords();
  }, []);

  // Course Add / Edit Modal state
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);
  const [deleteConfirmCourse, setDeleteConfirmCourse] = useState<Course | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Prevent background page scrolling while any modal dialog is open
  useEffect(() => {
    if (isModalOpen || deleteConfirmCourse) {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }
  }, [isModalOpen, deleteConfirmCourse]);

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
    courseFee: '',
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

  // KPI Counters for Students
  const totalStudentsCount = studentCounts.enroll + studentCounts.current + studentCounts.alumni;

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
    setEditingCourseId(course.id);
    setFormData({
      title: course.title || '',
      totalClasses: String(course.totalClasses ?? 16),
      totalSeats: String(course.totalSeats ?? 30),
      startingDate: course.startingDate || course.deadline || '',
      lastDateOfRegistration: course.lastDateOfRegistration || course.deadline || '',
      courseFee: String(course.courseFee ?? course.currentPrice ?? 95),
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
    const feeNum = Number(formData.courseFee) || 0;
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
      courseFee: feeNum,
      currentPrice: feeNum,
      originalPrice: Math.max(feeNum, Math.round(feeNum * 1.5)),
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
            const fee = course.courseFee ?? course.currentPrice;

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
                    <div className="absolute top-3 right-3 z-20">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-extrabold bg-white/95 text-green-700 shadow-xs border border-slate-200 tabular-nums">
                        ${fee}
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
                          {seats} Seats · {classes} Cls
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 text-xs text-slate-500 flex items-center justify-between">
                      <span className="truncate">
                        <strong className="text-slate-700">Instructors:</strong>{' '}
                        {course.instructors || course.instructor}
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
                    alt="OmicsLab-bd"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <span className="text-base font-extrabold tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors block leading-none">
                    OmicsLab-<span className="text-green-600">bd</span>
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

            {/* Right: SQL Schema Download & Exit to Public Site */}
            <div className="flex items-center gap-2">
              <a
                href="/api/database/schema.sql"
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
              Logged-In as &ldquo;{adminName}&rdquo;.
            </p>
            {isEditingAdminName ? (
              <div className="inline-flex items-center gap-2">
                <input
                  type="text"
                  value={adminName}
                  onChange={(e) => setAdminName(e.target.value)}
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
                    Total {totalStudentsCount} students ({studentCounts.enroll} Enroll · {studentCounts.current} Current · {studentCounts.alumni} Alumni)
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={async () => {
                    const nextNum = studentsList.length + 1;
                    const newStudentPayload = {
                      name: `Cohort Student #${nextNum}`,
                      email: `student${nextNum}@omicslab-bd.org`,
                      courseTitle: courses[0]?.title || 'Bioinformatics Cohort',
                      status: 'Enroll' as const,
                      joinedDate: new Date().toISOString().slice(0, 10)
                    };
                    const saved = await StudentAPI.createStudent(newStudentPayload);
                    const record: AdminStudent = saved || {
                      id: `stu-${Date.now()}`,
                      ...newStudentPayload
                    };
                    setStudentCounts((prev) => ({ ...prev, enroll: prev.enroll + 1 }));
                    setStudentsList((prev) => [record, ...prev]);
                    showToast('success', 'New student enrollment saved to database.');
                  }}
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
                    <th className="px-4 py-3">Student Name</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Enrolled Course</th>
                    <th className="px-4 py-3">Category Status</th>
                    <th className="px-4 py-3">Joined Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {studentsList.map((stu) => (
                    <tr key={stu.id} className="hover:bg-slate-50/80">
                      <td className="px-4 py-3.5 font-bold text-slate-900">{stu.name}</td>
                      <td className="px-4 py-3.5 font-mono">{stu.email}</td>
                      <td className="px-4 py-3.5 text-slate-700">{stu.courseTitle}</td>
                      <td className="px-4 py-3.5">
                        <select
                          value={stu.status}
                          onChange={async (e) => {
                            const nextStatus = e.target.value as AdminStudent['status'];
                            setStudentsList((prev) =>
                              prev.map((s) => (s.id === stu.id ? { ...s, status: nextStatus } : s))
                            );
                            await StudentAPI.updateStudent(stu.id, { status: nextStatus });
                            showToast('success', `Updated ${stu.name} status to ${nextStatus}.`);
                          }}
                          className="px-2.5 py-1 rounded border border-slate-200 text-xs font-semibold text-blue-700 bg-white"
                        >
                          <option value="Enroll">Enroll</option>
                          <option value="Current">Current</option>
                          <option value="Alumni">Alumni</option>
                        </select>
                      </td>
                      <td className="px-4 py-3.5 tabular-nums">{stu.joinedDate}</td>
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
                    Manage Published, Under Review, and Submitted manuscripts ({publicationsList.length} total)
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {publicationsList.map((pub) => (
                <div
                  key={pub.id}
                  className="p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-blue-200 transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                      <span className="font-bold text-blue-700">{pub.status}</span>
                      <span>·</span>
                      <span>{pub.journal}</span>
                      <span>·</span>
                      <span className="tabular-nums">{pub.year}</span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900">{pub.title}</h3>
                    <p className="text-xs text-slate-500 mt-1">{pub.authors}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <select
                      value={pub.status}
                      onChange={async (e) => {
                        const nextStatus = e.target.value as Publication['status'];
                        setPublicationsList((prev) =>
                          prev.map((p) => (p.id === pub.id ? { ...p, status: nextStatus } : p))
                        );
                        await PublicationAPI.updatePublication(pub.id, { status: nextStatus });
                        showToast('success', `Updated publication status to ${nextStatus}.`);
                      }}
                      className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 bg-slate-50"
                    >
                      <option value="Published">Published</option>
                      <option value="Under Review">Under Review</option>
                      <option value="Submitted">Submitted</option>
                    </select>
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
                    Total {totalResearchersCount} Researchers ({currentResearchersCount} Current · {completedResearchersCount} Completed)
                  </p>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600">
                <thead className="bg-slate-50 text-slate-700 border-b border-slate-200 font-bold uppercase">
                  <tr>
                    <th className="px-4 py-3">Researcher Name</th>
                    <th className="px-4 py-3">Assigned Project</th>
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3">Status</th>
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
                          className="px-2.5 py-1 rounded border border-slate-200 text-xs font-semibold text-slate-700 bg-white"
                        >
                          <option value="Current">Current</option>
                          <option value="Completed">Completed</option>
                        </select>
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

              {/* Row 3 (Two Columns): Starting Date | Last Date of Registration (with interactive Calendar Icon 📅 inside right edge) */}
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

              {/* Row 4 (Two Columns): Course Fee | Instructors */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-800 mb-1.5 text-center">
                    Course Fee
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={formData.courseFee}
                    onChange={(e) => setFormData({ ...formData, courseFee: e.target.value })}
                    placeholder="e.g., 95"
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
                    placeholder="e.g., Abdul Kuddus, Sajib Ghosh"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              {/* Row 5 (Two Columns — File Upload Controls): Schedule | Syllabus */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Left Column — Schedule */}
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

                {/* Right Column — Syllabus */}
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

              {/* Row 6 (Two Columns or Stacked Multi-Line Textareas): Why This Course | For Whom This Course */}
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

              {/* Row 7 (One Column Image upload for thumbnail): Thumbnail */}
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

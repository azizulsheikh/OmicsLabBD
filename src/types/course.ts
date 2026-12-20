export interface SyllabusModule {
  title: string;
  lecturesCount: number;
  duration: string;
  topics: string[];
}

export type CourseStatus = 'Upcoming' | 'Ongoing' | 'Completed';

export interface Course {
  id: string;
  title: string;
  thumbnailUrl: string;
  thumbnailFileName?: string;
  level: string; // e.g. "Beginner", "Intermediate", "Advanced", "All Levels"
  duration: string; // e.g. "16 hours"
  totalClasses?: number | string; // e.g. 16
  totalSeats?: number | string; // e.g. 30
  startingDate?: string; // e.g. "2026-11-25"
  lastDateOfRegistration?: string; // e.g. "2026-11-20"
  courseFee?: number; // e.g. 3000
  studentFee?: number; // e.g. 3000
  professionalFee?: number; // e.g. 3500
  instructors?: string; // e.g. "Abdul Kuddus (B.Pharm, M.Pharm)"
  instructor: string;
  mode: string; // e.g. "Online Live", "Self-Paced", "Hybrid"
  originalPrice: number;
  currentPrice: number;
  deadline: string; // e.g. "2026-11-20"
  scheduleFileName?: string;
  scheduleFileUrl?: string;
  syllabusFileName?: string;
  syllabusFileUrl?: string;
  whyThisCourse?: string;
  forWhomThisCourse?: string;
  fullDescription: string;
  category?: string;
  status: CourseStatus;
  rating?: number;
  reviewsCount?: number;
  studentsCount?: number;
  prerequisites?: string[];
  syllabus?: SyllabusModule[];
  featured?: boolean;
}

export interface EnrollmentSubmission {
  courseId: string;
  courseTitle: string;
  fullName: string;
  email: string;
  phone: string;
  experienceLevel: string;
  goals: string;
  paymentMethod: 'credit_card' | 'bank_transfer' | 'scholarship';
}

export type PublicationStatus = 'Published' | 'Under Review' | 'Submitted';

export interface Publication {
  id: string;
  title: string;
  authors: string;
  journal: string;
  year: number;
  status: PublicationStatus;
  doi?: string;
  impactFactor?: string;
  abstract: string;
  projectDomain: string;
  graphicalAbstractUrl?: string;
  keywords: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  category: 'Founder' | 'Co-Founder' | 'IT' | 'Instructors' | 'Students';
  credentials: string;
  affiliation: string;
  bio: string;
  speech?: string;
  avatarUrl?: string;
  researchFocus?: string[];
  publicationsCount?: number;
  email?: string;
  links?: { label: string; url: string }[];
}

export interface ResearchProject {
  id: string;
  code: string;
  title: string;
  slug: string;
  domain: string;
  description: string;
  leadResearcher: string;
  members: string[];
  status: 'Active Discovery' | 'Pre-Clinical Validation' | 'Computational Modeling' | 'Data Pipeline Phase';
  objectives: string[];
  toolsUsed: string[];
  keyFindings: string;
  publicationsLinked?: string[];
}

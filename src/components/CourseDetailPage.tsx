import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Calendar, 
  Check, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  Clock, 
  FileText, 
  GraduationCap, 
  Monitor, 
  ShieldCheck, 
  Sparkles, 
  Star, 
  Users,
  Download
} from 'lucide-react';
import { Course } from '../types/course';
import { CourseThumbnail } from './CourseThumbnail';

interface CourseDetailPageProps {
  course: Course;
  onBack: () => void;
  onEnroll: (course: Course) => void;
}

function renderTextWithLinks(text?: string): React.ReactNode {
  if (!text) return null;

  const urlRegex = /(https?:\/\/[^\s<>]+)/gi;
  const parts = text.split(urlRegex);

  return parts.map((part, index) => {
    if (!part) return null;
    if (/^https?:\/\//i.test(part)) {
      let cleanUrl = part;
      let trailing = '';

      while (cleanUrl.length > 0) {
        const lastChar = cleanUrl[cleanUrl.length - 1];
        if (/[.,;:!?'"]/.test(lastChar)) {
          trailing = lastChar + trailing;
          cleanUrl = cleanUrl.slice(0, -1);
        } else if (lastChar === ')') {
          const openParens = (cleanUrl.match(/\(/g) || []).length;
          const closeParens = (cleanUrl.match(/\)/g) || []).length;
          if (closeParens > openParens) {
            trailing = lastChar + trailing;
            cleanUrl = cleanUrl.slice(0, -1);
          } else {
            break;
          }
        } else {
          break;
        }
      }

      if (!/^https?:\/\/.+/i.test(cleanUrl)) {
        return <React.Fragment key={index}>{part}</React.Fragment>;
      }

      return (
        <React.Fragment key={index}>
          <a
            href={cleanUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 underline decoration-blue-400/80 hover:decoration-blue-700 font-medium break-all transition-colors"
          >
            {cleanUrl}
          </a>
          {trailing}
        </React.Fragment>
      );
    }

    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

export const CourseDetailPage: React.FC<CourseDetailPageProps> = ({
  course,
  onBack,
  onEnroll
}) => {
  const [expandedModules, setExpandedModules] = useState<number[]>([0]);

  const toggleModule = (idx: number) => {
    setExpandedModules((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return 'TBA';
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return dateStr;
      return d.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
      });
    } catch {
      return dateStr;
    }
  };

  const studentFee = course.studentFee ?? (course.courseFee && course.courseFee >= 500 ? course.courseFee : 3000);
  const professionalFee = course.professionalFee ?? 3500;
  const totalClasses = course.totalClasses ?? 16;
  const totalSeats = course.totalSeats ?? 30;
  const startingDate = course.startingDate || course.deadline;
  const regDeadline = course.lastDateOfRegistration || course.deadline;
  const instructors = course.instructors || course.instructor;
  const whyThisCourse = course.whyThisCourse || course.fullDescription;
  const forWhomThisCourse =
    course.forWhomThisCourse ||
    (course.prerequisites && course.prerequisites.length > 0
      ? course.prerequisites.join(' · ')
      : 'Students, researchers, and faculty in Pharmacy, Biotechnology, Biochemistry, and Life Sciences.');

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Top Breadcrumb & Navigation Bar */}
      <div className="bg-white border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Courses</span>
          </button>
          <div className="text-xs font-mono text-slate-500">
            {'Status: '}
            <span className="text-slate-900 font-bold">{course.status}</span>
          </div>
        </div>
      </div>

      {/* Hero Banner for the Course */}
      <div className="bg-gradient-to-b from-blue-50/80 via-white to-slate-50 border-b border-blue-100/70 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            {/* Meta Row */}
            <div className="flex flex-wrap items-center gap-3 mb-4 text-xs text-slate-600 font-medium">
              <span className="font-bold text-blue-700">{`${course.status} Cohort`}</span>
              <span aria-hidden="true">·</span>
              <span>{course.category || 'Bioinformatics'}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{`${totalClasses} Total Classes`}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{`${totalSeats} Total Seats`}</span>
              <span aria-hidden="true">·</span>
              <span className="flex items-center gap-1">
                <Monitor className="w-3.5 h-3.5 text-blue-600" />
                <span>{course.mode}</span>
              </span>
            </div>

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4 text-balance">
              {course.title}
            </h1>

            {/* Summary */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-6 whitespace-pre-line">
              {renderTextWithLinks(whyThisCourse)}
            </p>

            {/* Key Instructor & Social Proof Row */}
            <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-blue-100 text-xs text-slate-600">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center text-xs shadow-xs">
                  {instructors.charAt(0)}
                </div>
                <div>
                  <div className="text-[11px] text-slate-400">Instructors</div>
                  <div className="font-bold text-slate-900">{instructors}</div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 font-semibold text-slate-800">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span className="text-sm tabular-nums">{course.rating || 4.9}</span>
                <span className="text-slate-400 font-normal">
                  {`(${course.reviewsCount || 150} verified reviews)`}
                </span>
              </div>

              <div className="flex items-center gap-1 text-slate-600">
                <Users className="w-4 h-4 text-blue-600" />
                <span>
                  <strong className="text-slate-800 tabular-nums">{totalSeats}</strong>
                  {' Cohort Seats'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content & Sticky Sidebar Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Details, Why This Course, For Whom, Syllabus (8 cols) */}
          <div className="lg:col-span-8 space-y-8">
            {/* Visual Banner Preview */}
            <div className="rounded-xl overflow-hidden shadow-xs border border-slate-200">
              <CourseThumbnail
                url={course.thumbnailUrl}
                title={course.title}
                category={course.category}
                level={course.level}
                className="h-64 sm:h-80"
              />
            </div>

            {/* Why This Course & For Whom This Course */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-xs">
                <h2 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-green-600" />
                  <span>Why This Course</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                  {renderTextWithLinks(whyThisCourse)}
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-xs">
                <h2 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-blue-600" />
                  <span>For Whom This Course</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                  {renderTextWithLinks(forWhomThisCourse)}
                </p>
              </div>
            </div>

            {/* Schedule & Syllabus Documents Card */}
            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-xs">
              <h2 className="text-lg font-bold text-slate-900 mb-4">
                Course Schedule & Syllabus Documents
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-900">Class Schedule</div>
                      <div className="text-[11px] text-slate-500 truncate">
                        {course.scheduleFileName || 'Cohort_Class_Schedule.pdf'}
                      </div>
                    </div>
                  </div>
                  {course.scheduleFileUrl ? (
                    <a
                      href={course.scheduleFileUrl}
                      download={course.scheduleFileName || 'schedule'}
                      className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center gap-1 shrink-0"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download</span>
                    </a>
                  ) : (
                    <span className="text-[11px] font-semibold text-blue-700 shrink-0">Included</span>
                  )}
                </div>

                <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-900">Detailed Syllabus</div>
                      <div className="text-[11px] text-slate-500 truncate">
                        {course.syllabusFileName || 'Complete_Course_Syllabus.pdf'}
                      </div>
                    </div>
                  </div>
                  {course.syllabusFileUrl ? (
                    <a
                      href={course.syllabusFileUrl}
                      download={course.syllabusFileName || 'syllabus'}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1 shrink-0"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download</span>
                    </a>
                  ) : (
                    <span className="text-[11px] font-semibold text-emerald-700 shrink-0">Included</span>
                  )}
                </div>
              </div>
            </div>

            {/* Comprehensive Syllabus Section */}
            <div className="bg-white rounded-xl p-6 sm:p-8 border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Curriculum Modules</h2>
                  <p className="text-xs text-slate-500 mt-1">
                    {`Structured modular progression across ${totalClasses} classes.`}
                  </p>
                </div>
                <div className="text-xs text-slate-500 font-medium tabular-nums">
                  {`${course.syllabus?.length || 2} Modules · ${totalClasses} Classes`}
                </div>
              </div>

              {/* Module Accordions */}
              <div className="space-y-3">
                {course.syllabus && course.syllabus.length > 0 ? (
                  course.syllabus.map((mod, idx) => {
                    const isExpanded = expandedModules.includes(idx);
                    return (
                      <div
                        key={idx}
                        className="rounded-lg border border-slate-200 overflow-hidden transition-colors"
                      >
                        <button
                          onClick={() => toggleModule(idx)}
                          className="w-full px-5 py-4 bg-slate-50/70 hover:bg-slate-100/70 flex items-center justify-between text-left transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-3">
                            <span className="w-7 h-7 rounded-md bg-white border border-slate-200 flex items-center justify-center text-xs font-bold text-blue-700 tabular-nums">
                              {`0${idx + 1}`}
                            </span>
                            <span className="text-sm font-bold text-slate-900">
                              {mod.title}
                            </span>
                          </div>
                          <div className="flex items-center gap-3 text-xs text-slate-500 tabular-nums">
                            <span>{`${mod.lecturesCount} lectures · ${mod.duration}`}</span>
                            {isExpanded ? (
                              <ChevronUp className="w-4 h-4 text-slate-500" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-slate-500" />
                            )}
                          </div>
                        </button>

                        {isExpanded && (
                          <div className="p-5 bg-white border-t border-slate-200/80 text-xs text-slate-600">
                            <ul className="space-y-2.5">
                              {mod.topics.map((topic, tIdx) => (
                                <li key={tIdx} className="flex items-center gap-2">
                                  <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                  <span>{topic}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    );
                  })
                ) : (
                  <div className="text-xs text-slate-500 py-4">
                    Detailed module syllabus is provided upon registration.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Enrollment Sidebar (4 cols) */}
          <div className="lg:col-span-4 sticky top-24">
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-md">
              {/* Pricing Block */}
              <div className="mb-6">
                <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-2">
                  Course Fee (BDT ৳)
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-emerald-50/80 border border-emerald-200">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                      Student
                    </div>
                    <div className="text-2xl font-extrabold text-green-600 mt-0.5 tabular-nums">
                      ৳{studentFee}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-blue-50/80 border border-blue-200">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-blue-800">
                      Professional
                    </div>
                    <div className="text-2xl font-extrabold text-blue-700 mt-0.5 tabular-nums">
                      ৳{professionalFee}
                    </div>
                  </div>
                </div>
              </div>

              {/* Key Cohort Metrics */}
              <div className="grid grid-cols-2 gap-3 mb-4 text-xs">
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="text-slate-400 font-medium">Total Classes</div>
                  <div className="text-base font-extrabold text-slate-900 mt-0.5 tabular-nums">
                    {totalClasses}
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="text-slate-400 font-medium">Total Seats</div>
                  <div className="text-base font-extrabold text-slate-900 mt-0.5 tabular-nums">
                    {totalSeats}
                  </div>
                </div>
              </div>

              {/* Starting Date & Last Date of Registration */}
              <div className="p-3.5 rounded-lg bg-blue-50/80 border border-blue-200/80 mb-6 space-y-2.5">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-900">
                    <Calendar className="w-3.5 h-3.5 text-blue-600" />
                    <span>Starting Date:</span>
                  </div>
                  <div className="text-sm font-extrabold text-blue-700 tabular-nums">
                    {formatDate(startingDate)}
                  </div>
                </div>
                <div className="pt-2 border-t border-blue-200/60">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-900">
                    <Clock className="w-3.5 h-3.5 text-blue-600" />
                    <span>Last Date of Registration:</span>
                  </div>
                  <div className="text-sm font-extrabold text-blue-700 tabular-nums">
                    {formatDate(regDeadline)}
                  </div>
                </div>
              </div>

              {/* Primary Action: Guard Completed cohorts from enrollment */}
              {course.status === 'Completed' ? (
                <div className="w-full py-3.5 px-4 bg-slate-100 border border-slate-300 text-slate-600 font-bold rounded-lg flex items-center justify-center gap-2 text-sm mb-4 cursor-not-allowed">
                  <span>Cohort Completed — Enrollment Closed</span>
                </div>
              ) : (
                <button
                  onClick={() => onEnroll(course)}
                  className="w-full py-3.5 px-4 bg-green-600 hover:bg-green-700 active:bg-green-800 text-white font-bold rounded-lg shadow-xs hover:shadow transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer text-base mb-4"
                >
                  <span>Enroll in Cohort</span>
                </button>
              )}

              {/* Course Inclusions List */}
              <div className="pt-5 border-t border-slate-100 space-y-2.5 text-xs text-slate-700">
                <div className="font-bold text-slate-900 mb-1">Cohort Highlights:</div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{`${totalClasses} live interactive classes with recordings`}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{`Limited to ${totalSeats} seats for personalized mentoring`}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{`Instructed by ${instructors}`}</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Verified OmicsLab-BD Certificate of Completion</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
// Course detail: linkify URLs in Why/ForWhom text to target=_blank anchors.

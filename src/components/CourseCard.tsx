import React from 'react';
import { Calendar, Users, FileText, ChevronRight } from 'lucide-react';
import { Course } from '../types/course';
import { CourseThumbnail } from './CourseThumbnail';

interface CourseCardProps {
  course: Course;
  onSelectCourse: (course: Course) => void;
  onQuickEnroll: (course: Course) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({
  course,
  onSelectCourse,
  onQuickEnroll
}) => {
  const formatDate = (dateStr?: string) => {
    if (!dateStr) return 'TBA';
    try {
      const date = new Date(dateStr);
      if (isNaN(date.getTime())) return dateStr;
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    } catch {
      return dateStr;
    }
  };

  const getStatusBadgeStyle = (status: string) => {
    switch (status) {
      case 'Ongoing':
        return 'bg-emerald-600 text-white';
      case 'Upcoming':
        return 'bg-blue-600 text-white';
      case 'Completed':
        return 'bg-slate-700 text-white';
      default:
        return 'bg-green-600 text-white';
    }
  };

  const totalClasses = course.totalClasses ?? 16;
  const totalSeats = course.totalSeats ?? 30;
  const startingDate = course.startingDate || course.deadline;
  const regDeadline = course.lastDateOfRegistration || course.deadline;
  const fee = course.courseFee ?? course.currentPrice;
  const instructors = course.instructors || course.instructor;
  const whyText = course.whyThisCourse || course.fullDescription;

  return (
    <div className="group flex flex-col justify-between bg-white rounded-xl border border-slate-200 shadow-xs hover:shadow-md hover:border-blue-300 transition-all duration-200 overflow-hidden">
      {/* Top Image Slot & Status Tag */}
      <div
        className="relative cursor-pointer"
        onClick={() => onSelectCourse(course)}
      >
        <CourseThumbnail
          url={course.thumbnailUrl}
          title={course.title}
          category={course.category}
          level={course.level}
          className="h-48"
        />

        {/* Status Badge over the image */}
        <div className="absolute top-3 left-3 z-20">
          <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold shadow-xs ${getStatusBadgeStyle(course.status)}`}>
            {course.status}
          </span>
        </div>

        {/* Classes & Seats Metadata Overlay */}
        <div className="absolute bottom-2.5 left-3 right-3 z-20 flex items-center justify-between text-[11px] font-semibold text-white bg-slate-900/75 backdrop-blur-xs px-3 py-1.5 rounded-lg">
          <span className="tabular-nums">{totalClasses} Classes</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1 tabular-nums">
            <Users className="w-3 h-3 text-emerald-400" />
            <span>{totalSeats} Seats</span>
          </span>
        </div>
      </div>

      {/* Course Body Information */}
      <div className="flex flex-col flex-1 p-5">
        {/* Course Title */}
        <h3
          onClick={() => onSelectCourse(course)}
          className="text-base font-bold text-slate-900 line-clamp-2 hover:text-blue-600 transition-colors cursor-pointer mb-2 min-h-[2.75rem]"
          title={course.title}
        >
          {course.title}
        </h3>

        {/* Instructors */}
        <div className="flex items-center gap-2 mb-3 text-xs text-slate-600">
          <div className="w-6 h-6 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 font-semibold text-[11px] shrink-0">
            {instructors.charAt(0)}
          </div>
          <span className="font-semibold text-slate-800 truncate">{instructors}</span>
        </div>

        {/* Starting Date & Last Date of Registration */}
        <div className="grid grid-cols-2 gap-2 p-2.5 rounded-lg bg-slate-50 border border-slate-200/80 mb-3 text-[11px]">
          <div>
            <div className="text-slate-400 font-medium flex items-center gap-1">
              <Calendar className="w-3 h-3 text-blue-600" />
              <span>Starting Date</span>
            </div>
            <div className="font-bold text-slate-800 mt-0.5 tabular-nums">
              {formatDate(startingDate)}
            </div>
          </div>
          <div className="border-l border-slate-200 pl-2.5">
            <div className="text-slate-400 font-medium">Last Date of Reg.</div>
            <div className="font-bold text-slate-800 mt-0.5 tabular-nums">
              {formatDate(regDeadline)}
            </div>
          </div>
        </div>

        {/* Why This Course */}
        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-3">
          {whyText}
        </p>

        {/* Schedule & Syllabus info */}
        <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 mb-4">
          <span className="inline-flex items-center gap-1 text-blue-700 font-medium">
            <FileText className="w-3.5 h-3.5" />
            <span>{course.scheduleFileName ? 'Schedule' : 'Live Schedule'}</span>
          </span>
          <span aria-hidden="true">·</span>
          <button
            onClick={() => onSelectCourse(course)}
            className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-0.5 hover:underline cursor-pointer"
          >
            <span>Syllabus & Details</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Pricing & Enroll Row */}
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
              Course Fee
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-extrabold text-green-600 tabular-nums">
                ${fee}
              </span>
              {course.originalPrice > fee && (
                <span className="text-xs font-medium text-slate-400 line-through tabular-nums">
                  ${course.originalPrice}
                </span>
              )}
            </div>
          </div>

          <button
            onClick={() => onQuickEnroll(course)}
            className="py-2.5 px-5 bg-green-600 hover:bg-green-700 active:bg-green-800 text-white text-xs font-bold rounded-lg shadow-xs hover:shadow transition-all duration-150 flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Enroll Now</span>
          </button>
        </div>
      </div>
    </div>
  );
};

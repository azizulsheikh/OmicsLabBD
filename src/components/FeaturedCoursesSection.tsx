import React, { useState, useEffect, useRef } from 'react';
import { Course } from '../types/course';
import { CourseThumbnail } from './CourseThumbnail';
import { 
  Calendar,
  Users,
  BookOpen,
  ArrowUpRight, 
  ChevronRight, 
  ChevronLeft,
  FileText
} from 'lucide-react';

interface FeaturedCoursesSectionProps {
  courses: Course[];
  onSelectCourse: (course: Course) => void;
  onViewAllCourses: () => void;
}

export const FeaturedCoursesSection: React.FC<FeaturedCoursesSectionProps> = ({
  courses,
  onSelectCourse,
  onViewAllCourses
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Take top 6 courses (or all available up to 6)
  const displayCourses = courses.slice(0, 6);

  // Auto-scroll continuously/periodically to the right
  useEffect(() => {
    if (isPaused || displayCourses.length === 0) return;

    const interval = setInterval(() => {
      if (containerRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
        if (scrollLeft + clientWidth >= scrollWidth - 15) {
          containerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          const cardWidth = containerRef.current.firstElementChild?.clientWidth || 360;
          containerRef.current.scrollBy({ left: cardWidth + 24, behavior: 'smooth' });
        }
      }
    }, 3500);

    return () => clearInterval(interval);
  }, [isPaused, displayCourses.length]);

  const handleScrollLeft = () => {
    if (containerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
      const cardWidth = containerRef.current.firstElementChild?.clientWidth || 360;
      if (scrollLeft <= 20) {
        containerRef.current.scrollTo({ left: scrollWidth - clientWidth, behavior: 'smooth' });
      } else {
        containerRef.current.scrollBy({ left: -(cardWidth + 24), behavior: 'smooth' });
      }
    }
  };

  const handleScrollRight = () => {
    if (containerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
      const cardWidth = containerRef.current.firstElementChild?.clientWidth || 360;
      if (scrollLeft + clientWidth >= scrollWidth - 20) {
        containerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        containerRef.current.scrollBy({ left: cardWidth + 24, behavior: 'smooth' });
      }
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

  const formatDate = (dateStr?: string) => {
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

  return (
    <section className="py-16 md:py-20 bg-slate-50/70 border-b border-blue-100/70 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-green-700 uppercase tracking-wider mb-2">
              <BookOpen className="w-3.5 h-3.5 text-green-600" />
              <span>Curriculum Catalog</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Courses
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              {`Live, cohort-based scientific computational training programs. Explore all ${displayCourses.length} specialized modules.`}
            </p>
          </div>

          <button
            onClick={onViewAllCourses}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-green-700 hover:text-green-800 self-start sm:self-auto hover:underline cursor-pointer group whitespace-nowrap shrink-0"
          >
            <span>View All Courses</span>
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Carousel Wrapper with Left (←) and Right (→) Navigation Arrow Buttons on the Sides */}
        <div 
          className="relative group/courses-carousel"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          {/* Left (←) Navigation Arrow Button on the Left Side */}
          <button
            onClick={handleScrollLeft}
            className="absolute -left-3 sm:-left-6 top-1/2 -translate-y-1/2 z-30 w-11 sm:w-12 h-11 sm:h-12 rounded-full bg-white/95 backdrop-blur-xs border border-slate-200/90 text-slate-700 hover:text-green-700 hover:border-green-400 hover:bg-green-50 shadow-md hover:shadow-lg flex items-center justify-center transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-green-500/20 active:scale-95"
            aria-label="Scroll Courses Left"
            title="Previous Courses"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Right (→) Navigation Arrow Button on the Right Side */}
          <button
            onClick={handleScrollRight}
            className="absolute -right-3 sm:-right-6 top-1/2 -translate-y-1/2 z-30 w-11 sm:w-12 h-11 sm:h-12 rounded-full bg-white/95 backdrop-blur-xs border border-slate-200/90 text-slate-700 hover:text-green-700 hover:border-green-400 hover:bg-green-50 shadow-md hover:shadow-lg flex items-center justify-center transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-green-500/20 active:scale-95"
            aria-label="Scroll Courses Right"
            title="Next Courses"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Horizontal Scrolling Courses Container */}
          <div
            ref={containerRef}
            className="flex flex-nowrap gap-6 overflow-x-auto pb-4 pt-1 no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden scroll-smooth snap-x snap-mandatory px-1 sm:px-2"
          >
            {displayCourses.map((course) => {
              const isBatch05 = String(course.title || '').includes('Batch 05'); const totalClasses = isBatch05 ? 5 : (course.totalClasses ?? 16);
              const totalSeats = /Batch 0[456]/.test(String(course.title || '')) ? 25 : (course.totalSeats ?? 30);
              const startingDate = course.startingDate || course.deadline;
              const regDeadline = String(course.title || '').includes('Batch 05') ? '2027-01-10' : (String(course.title || '').includes('Batch 04') || String(course.title || '').includes('Batch 06')) ? '2026-12-24' : (course.lastDateOfRegistration || course.deadline);
              const studentFee = course.studentFee ?? (course.courseFee && course.courseFee >= 500 ? course.courseFee : 3000);
              const professionalFee = course.professionalFee ?? 3500;
              const instructors = course.instructors || course.instructor;
              const summaryText = course.whyThisCourse || course.fullDescription;

              return (
                <div
                  key={course.id}
                  className="flex-none w-[310px] sm:w-[360px] md:w-[380px] snap-start flex flex-col justify-between bg-white rounded-xl border border-slate-200 shadow-xs hover:shadow-md hover:border-blue-300 transition-all duration-200 overflow-hidden group"
                >
                  {/* Top: Course Thumbnail Container */}
                  <div 
                    className="relative cursor-pointer overflow-hidden"
                    onClick={() => onSelectCourse(course)}
                  >
                    <CourseThumbnail
                      url={course.thumbnailUrl}
                      title={course.title}
                      category={course.category}
                      level={course.level}
                      className="h-48"
                    />

                    {/* Overlaid Corner Status Badge: Upcoming, Ongoing, or Completed */}
                    <div className="absolute top-3 left-3 z-20">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold shadow-xs ${getStatusBadgeStyle(course.status)}`}>
                        {course.status}
                      </span>
                    </div>

                    {/* Classes & Seats Metadata Overlay */}
                    <div className="absolute bottom-2.5 left-3 right-3 z-20 flex items-center justify-between text-[11px] font-semibold text-white bg-slate-900/75 backdrop-blur-xs px-3 py-1.5 rounded-lg">
                      <span className="tabular-nums">{`${totalClasses} Classes`}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Users className="w-3 h-3 text-emerald-400" />
                        <span>{`${totalSeats} Seats`}</span>
                      </span>
                    </div>
                  </div>

                  {/* Body: Course Title, Dates, Instructors, Why This Course */}
                  <div className="flex flex-col flex-1 p-5">
                    {/* Course Title */}
                    <h3
                      onClick={() => onSelectCourse(course)}
                      className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors cursor-pointer mb-2 line-clamp-2 leading-snug min-h-[2.75rem]"
                      title={course.title}
                    >
                      {course.title}
                    </h3>

                    {/* Instructors */}
                    <div className="text-xs text-slate-600 mb-3 flex items-center gap-1.5">
                      <span className="text-slate-400 shrink-0">Instructors:</span>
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
                        <div className="text-slate-400 font-medium">Reg. Deadline</div>
                        <div className="font-bold text-slate-800 mt-0.5 tabular-nums">
                          {formatDate(regDeadline)}
                        </div>
                      </div>
                    </div>

                    {/* Why This Course / Summary */}
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-3">
                      {summaryText}
                    </p>

                    {/* Schedule & Syllabus indicator row */}
                    <div className="flex items-center gap-3 text-[11px] text-slate-500 mb-4">
                      <span className="inline-flex items-center gap-1 text-blue-700 font-medium">
                        <FileText className="w-3 h-3" />
                        <span>{course.scheduleFileName ? 'Schedule Available' : 'Live Schedule'}</span>
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                        <FileText className="w-3 h-3" />
                        <span>{course.syllabusFileName ? 'Syllabus Ready' : 'Full Syllabus'}</span>
                      </span>
                    </div>

                    {/* Course Fee and Action Row in Bottom-Right Corner */}
                    <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                      <div>
                        <div className="text-[10px] text-slate-400 uppercase font-semibold mb-1">Course Fee</div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-xs font-extrabold text-green-700 tabular-nums">
                            <span className="text-[10px] font-semibold text-slate-600">{'Student: '}</span>
                            <span>{`৳${studentFee}`}</span>
                          </span>
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-50 border border-blue-200 text-xs font-extrabold text-blue-800 tabular-nums">
                            <span className="text-[10px] font-semibold text-slate-600">{'Professional: '}</span>
                            <span>{`৳${professionalFee}`}</span>
                          </span>
                        </div>
                      </div>

                      {/* Footer/Action: Action button in bottom-right corner */}
                      <button
                        onClick={() => onSelectCourse(course)}
                        className="p-2.5 rounded-lg bg-green-600 hover:bg-green-700 active:bg-green-800 text-white shadow-xs transition-transform cursor-pointer group-hover:scale-105"
                        aria-label={`View details for ${course.title}`}
                        title="View Course Details"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick navigation dots */}
          <div className="mt-4 flex items-center justify-between text-xs text-slate-400 px-1">
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <span>{isPaused ? 'Auto-scroll paused' : 'Auto-scrolling'}</span>
            </span>
            <div className="flex items-center gap-1.5 ml-auto">
              {displayCourses.map((c, i) => (
                <button
                  key={c.id}
                  onClick={() => {
                    if (containerRef.current) {
                      const cardWidth = containerRef.current.firstElementChild?.clientWidth || 360;
                      containerRef.current.scrollTo({ left: i * (cardWidth + 24), behavior: 'smooth' });
                    }
                  }}
                  className="w-2 h-2 rounded-full bg-slate-300 hover:bg-green-600 transition-colors cursor-pointer"
                  aria-label={`Jump to course ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

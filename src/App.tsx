/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Course, Publication } from './types/course';
import { CourseAPI } from './services/api';
import { INITIAL_PUBLICATIONS } from './data/publicationsData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrainingTopicCarousel } from './components/TrainingTopicCarousel';
import { LeadershipSection } from './components/LeadershipSection';
import { OverviewSection } from './components/OverviewSection';
import { FeaturedCoursesSection } from './components/FeaturedCoursesSection';
import { LatestPublicationsSection } from './components/LatestPublicationsSection';
import { Footer } from './components/Footer';

// Sub-pages & views
import { CoursesView } from './components/CoursesView';
import { CourseDetailPage } from './components/CourseDetailPage';
import { CommunityView } from './components/CommunityView';
import { ResearchTeamView } from './components/ResearchTeamView';
import { PublicationsView } from './components/PublicationsView';
import { AboutUsView } from './components/AboutUsView';
import { AdminPanel, AdminSection } from './components/AdminPanel';

// Modals
import { PublicationModal } from './components/PublicationModal';
import { EnrollModal } from './components/EnrollModal';
import { AuthModal } from './components/AuthModal';

function parseAdminSectionFromPath(path: string): AdminSection {
  if (path.startsWith('/admin/courses')) return 'courses';
  if (path.startsWith('/admin/students')) return 'students';
  if (path.startsWith('/admin/publications')) return 'publications';
  if (path.startsWith('/admin/research-team')) return 'research-team';
  return 'dashboard';
}

export default function App() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [currentView, setCurrentView] = useState<string>('home');
  const [adminSection, setAdminSection] = useState<AdminSection>('dashboard');
  const [subViewParam, setSubViewParam] = useState<string | undefined>(undefined);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [enrollCourse, setEnrollCourse] = useState<Course | null>(null);
  const [selectedPublication, setSelectedPublication] = useState<Publication | null>(null);
  const [authModal, setAuthModal] = useState<{ isOpen: boolean; mode: 'login' | 'register' }>({
    isOpen: false,
    mode: 'login'
  });

  // Load courses on mount & check URL routing
  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      try {
        const data = await CourseAPI.getCourses();
        setCourses(data);

        // Check URL pathname for direct route
        const path = window.location.pathname;
        if (path.startsWith('/admin')) {
          setCurrentView('admin');
          setAdminSection(parseAdminSectionFromPath(path));
        } else if (path.startsWith('/courses/')) {
          const courseId = path.replace('/courses/', '').trim();
          const found = data.find((c) => c.id === courseId);
          if (found) {
            setSelectedCourse(found);
            setCurrentView('course-detail');
          } else {
            setCurrentView('courses');
          }
        } else if (path.startsWith('/courses')) {
          setCurrentView('courses');
        } else if (path.startsWith('/community')) {
          setCurrentView('community');
        } else if (path.startsWith('/research-team')) {
          setCurrentView('research-team');
        } else if (path.startsWith('/publications')) {
          setCurrentView('publications');
        } else if (path.startsWith('/about-us')) {
          setCurrentView('about-us');
        }
      } catch (err) {
        console.error('Failed to load courses:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();

    // Listen to browser back/forward buttons
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path.startsWith('/admin')) {
        setCurrentView('admin');
        setAdminSection(parseAdminSectionFromPath(path));
      } else if (path.startsWith('/courses/')) {
        const courseId = path.replace('/courses/', '').trim();
        const found = courses.find((c) => c.id === courseId);
        if (found) {
          setSelectedCourse(found);
          setCurrentView('course-detail');
        } else {
          setCurrentView('courses');
        }
      } else if (path.startsWith('/courses')) {
        setCurrentView('courses');
      } else if (path.startsWith('/community')) {
        setCurrentView('community');
      } else if (path.startsWith('/research-team')) {
        setCurrentView('research-team');
      } else if (path.startsWith('/publications')) {
        setCurrentView('publications');
      } else if (path.startsWith('/about-us')) {
        setCurrentView('about-us');
      } else {
        setCurrentView('home');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Sync route changes to browser history
  const navigateTo = (view: string, subParam?: string, targetCourse?: Course) => {
    setCurrentView(view);
    setSubViewParam(subParam);

    if (view === 'course-detail' && targetCourse) {
      setSelectedCourse(targetCourse);
      window.history.pushState({}, '', `/courses/${targetCourse.id}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (view === 'admin') {
      setAdminSection('dashboard');
      window.history.pushState({}, '', '/admin');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (view === 'courses') {
      window.history.pushState({}, '', '/courses');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (view === 'community') {
      window.history.pushState({}, '', '/community');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (view === 'research-team') {
      window.history.pushState({}, '', '/research-team');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (view === 'publications') {
      window.history.pushState({}, '', '/publications');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (view === 'about-us') {
      window.history.pushState({}, '', '/about-us');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.history.pushState({}, '', '/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAdminSectionNavigate = (section: AdminSection) => {
    setAdminSection(section);
    const route = section === 'dashboard' ? '/admin' : `/admin/${section}`;
    window.history.pushState({}, '', route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handlers for Course CRUD in Admin
  const handleAddCourse = async (newCourseData: Omit<Course, 'id'>) => {
    const created = await CourseAPI.createCourse(newCourseData);
    setCourses((prev) => [created, ...prev]);
  };

  const handleUpdateCourse = async (id: string, updates: Partial<Course>) => {
    const updated = await CourseAPI.updateCourse(id, updates);
    setCourses((prev) => prev.map((c) => (c.id === id ? updated : c)));
    if (selectedCourse?.id === id) {
      setSelectedCourse(updated);
    }
  };

  const handleDeleteCourse = async (id: string) => {
    await CourseAPI.deleteCourse(id);
    setCourses((prev) => prev.filter((c) => c.id !== id));
    if (selectedCourse?.id === id) {
      setSelectedCourse(null);
      setCurrentView('home');
    }
  };

  const handleResetDefaults = () => {
    const fresh = CourseAPI.resetDefaults();
    setCourses(fresh);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      
      {/* ================= STICKY TOP NAVBAR ================= */}
      {currentView !== 'admin' && (
        <Navbar
          currentView={currentView}
          subViewParam={subViewParam}
          onNavigate={(view, subParam) => navigateTo(view, subParam)}
          onOpenAuth={(mode) => setAuthModal({ isOpen: true, mode })}
        />
      )}

      {/* ================= MAIN CONTENT VIEW ROUTER ================= */}
      <main className="flex-1">
        
        {/* VIEW 1: HOMEPAGE (Sections A through G) */}
        {currentView === 'home' && (
          <>
            {/* Section A: Hero Section with Typewriter Animation */}
            <Hero
              onExploreCourses={() => navigateTo('courses')}
              onExploreResearch={() => navigateTo('research-team')}
              onSelectTopic={(topic) => navigateTo('courses', topic)}
            />

            {/* Section B: Auto-Scrolling Training Topic Cards */}
            <TrainingTopicCarousel
              onSelectTopic={(topicTitle) => navigateTo('courses', topicTitle)}
            />

            {/* Section C: Leadership / Founder Messages (2-column layout) */}
            <LeadershipSection />

            {/* Section D: Interactive Overview (About, Mission, Vision) */}
            <OverviewSection />

            {/* Section E: Featured Courses Grid */}
            <FeaturedCoursesSection
              courses={courses}
              onSelectCourse={(course) => navigateTo('course-detail', undefined, course)}
              onViewAllCourses={() => navigateTo('courses')}
            />

            {/* Section F: Latest Publications Grid */}
            <LatestPublicationsSection
              publications={INITIAL_PUBLICATIONS}
              onSelectPublication={(pub) => setSelectedPublication(pub)}
              onViewAllPublications={() => navigateTo('publications')}
            />
          </>
        )}

        {/* VIEW 2: COURSES CATALOG (Upcoming, Ongoing, Completed filters) */}
        {currentView === 'courses' && (
          <CoursesView
            courses={courses}
            isLoading={isLoading}
            initialStatusFilter={subViewParam}
            onSelectCourse={(course) => navigateTo('course-detail', undefined, course)}
            onQuickEnroll={(course) => setEnrollCourse(course)}
            onBack={() => navigateTo('home')}
          />
        )}

        {/* VIEW 3: SINGLE COURSE DETAIL PAGE */}
        {currentView === 'course-detail' && selectedCourse && (
          <CourseDetailPage
            course={selectedCourse}
            onBack={() => navigateTo('courses')}
            onEnroll={(course) => setEnrollCourse(course)}
          />
        )}

        {/* VIEW 4: COMMUNITY (Strict order: 1. Admin [Founder, Co-Founder, IT] -> 2. Instructors -> 3. Students) */}
        {currentView === 'community' && (
          <CommunityView
            onBack={() => navigateTo('home')}
            initialSection={subViewParam}
            onExploreCourses={() => navigateTo('courses')}
          />
        )}

        {/* VIEW 5: RESEARCH TEAM (Projects 1 to 4: CADD, Network Pharmacology, Cancer Bio, Microarray) */}
        {currentView === 'research-team' && (
          <ResearchTeamView
            onBack={() => navigateTo('home')}
            initialProjectSlug={subViewParam}
            onViewPublications={() => navigateTo('publications')}
          />
        )}

        {/* VIEW 6: PUBLICATIONS (Published, Under Review, Submitted) */}
        {currentView === 'publications' && (
          <PublicationsView
            onBack={() => navigateTo('home')}
            initialStatusFilter={subViewParam}
            onSelectPublication={(pub) => setSelectedPublication(pub)}
          />
        )}

        {/* VIEW 7: ABOUT US */}
        {currentView === 'about-us' && (
          <AboutUsView
            onBack={() => navigateTo('home')}
            onExploreCourses={() => navigateTo('courses')}
            onExploreResearch={() => navigateTo('research-team')}
          />
        )}

        {/* VIEW 8: ADMIN DASHBOARD (/admin, /admin/courses, /admin/students, /admin/publications, /admin/research-team) */}
        {currentView === 'admin' && (
          <AdminPanel
            courses={courses}
            activeSection={adminSection}
            onNavigateSection={handleAdminSectionNavigate}
            onAddCourse={handleAddCourse}
            onUpdateCourse={handleUpdateCourse}
            onDeleteCourse={handleDeleteCourse}
            onResetDefaults={handleResetDefaults}
            onExitAdmin={() => navigateTo('home')}
            onPreviewCourse={(course) => navigateTo('course-detail', undefined, course)}
          />
        )}

      </main>

      {/* ================= SECTION G: FOOTER (With Left/Middle nav & embedded Google Map) ================= */}
      {currentView !== 'admin' && (
        <Footer onNavigate={(view, subParam) => navigateTo(view, subParam)} />
      )}

      {/* ================= INTERACTIVE MODALS ================= */}
      
      {/* Publication Abstract & Citation Modal */}
      <PublicationModal
        publication={selectedPublication}
        isOpen={Boolean(selectedPublication)}
        onClose={() => setSelectedPublication(null)}
      />

      {/* Student Enrollment Modal */}
      <EnrollModal
        course={enrollCourse}
        isOpen={Boolean(enrollCourse)}
        onClose={() => setEnrollCourse(null)}
      />

      {/* Auth / Student Account Modal */}
      <AuthModal
        isOpen={authModal.isOpen}
        initialMode={authModal.mode}
        onClose={() => setAuthModal({ ...authModal, isOpen: false })}
        onSuccess={(email) => {
          console.log(`User authenticated: ${email}`);
        }}
      />

    </div>
  );
}

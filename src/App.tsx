/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Course, Publication } from './types/course';
import { CourseAPI, FALLBACK_COURSES, PublicationAPI } from './services/api';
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
import { WhatsAppWidget } from './components/WhatsAppWidget';

function parseAdminSectionFromPath(path: string): AdminSection {
  if (path.startsWith('/admin/courses')) return 'courses';
  if (path.startsWith('/admin/students')) return 'students';
  if (path.startsWith('/admin/publications')) return 'publications';
  if (path.startsWith('/admin/research-team')) return 'research-team';
  return 'dashboard';
}

interface ResolvedRoute {
  view: string;
  adminSection?: AdminSection;
  courseId?: string;
  publicationId?: string;
}

function normalizePathname(pathname: string): string {
  if (!pathname) return '/';
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed || '/';
}

function resolveRouteFromPathname(pathname: string): ResolvedRoute {
  const path = normalizePathname(pathname);

  if (path === '/admin' || path.startsWith('/admin/')) {
    return {
      view: 'admin',
      adminSection: parseAdminSectionFromPath(path)
    };
  }

  if (path === '/courses') {
    return { view: 'courses' };
  }

  if (path.startsWith('/courses/')) {
    const courseId = decodeURIComponent(path.slice('/courses/'.length)).trim();
    if (courseId) {
      return { view: 'course-detail', courseId };
    }
    return { view: 'courses' };
  }

  if (path === '/publications') {
    return { view: 'publications' };
  }

  if (path.startsWith('/publications/')) {
    const publicationId = decodeURIComponent(path.slice('/publications/'.length)).trim();
    return {
      view: 'publications',
      publicationId: publicationId || undefined
    };
  }

  if (path === '/research' || path === '/research-team' || path.startsWith('/research/') || path.startsWith('/research-team/')) {
    return { view: 'research-team' };
  }

  if (path === '/community' || path.startsWith('/community/')) {
    return { view: 'community' };
  }

  if (path === '/about' || path === '/about-us' || path.startsWith('/about/') || path.startsWith('/about-us/')) {
    return { view: 'about-us' };
  }

  return { view: 'home' };
}

export default function App() {
  const initialRoute = resolveRouteFromPathname(window.location.pathname);
  const initialSelectedCourse =
    initialRoute.view === 'course-detail' && initialRoute.courseId
      ? FALLBACK_COURSES.find((c) => c.id === initialRoute.courseId) || null
      : null;

  const [courses, setCourses] = useState<Course[]>(FALLBACK_COURSES);
  const [publications, setPublications] = useState<Publication[]>(INITIAL_PUBLICATIONS);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [currentView, setCurrentView] = useState<string>(initialRoute.view);
  const [adminSection, setAdminSection] = useState<AdminSection>(initialRoute.adminSection ?? 'dashboard');
  const [subViewParam, setSubViewParam] = useState<string | undefined>(undefined);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(initialSelectedCourse);
  const [enrollCourse, setEnrollCourse] = useState<Course | null>(null);
  const [selectedPublication, setSelectedPublication] = useState<Publication | null>(null);
  const [authModal, setAuthModal] = useState<{ isOpen: boolean; mode: 'login' | 'register' }>({
    isOpen: false,
    mode: 'login'
  });

  const coursesRef = React.useRef<Course[]>(courses);
  const publicationsRef = React.useRef<Publication[]>(publications);
  coursesRef.current = courses;
  publicationsRef.current = publications;

  // Load courses & publications on mount & resolve detail routes
  useEffect(() => {
    let isMounted = true;

    async function loadData() {
      try {
        const [data, pubsData] = await Promise.all([
          CourseAPI.getCourses().catch(() => FALLBACK_COURSES),
          PublicationAPI.getPublications().catch(() => INITIAL_PUBLICATIONS)
        ]);
        if (!isMounted) return;

        const activeCourses = Array.isArray(data) && data.length > 0 ? data : FALLBACK_COURSES;
        setCourses(activeCourses);
        const activePubs = pubsData && pubsData.length > 0 ? pubsData : INITIAL_PUBLICATIONS;
        setPublications(activePubs);

        // Resolve any direct detail route (e.g. /courses/:id or /publications/:id)
        const currentRoute = resolveRouteFromPathname(window.location.pathname);
        if (currentRoute.view === 'course-detail' && currentRoute.courseId) {
          const found = activeCourses.find((c) => c.id === currentRoute.courseId);
          if (found) {
            setSelectedCourse(found);
            setCurrentView('course-detail');
          } else {
            setSelectedCourse(null);
            setCurrentView('courses');
          }
        } else if (currentRoute.view === 'publications' && currentRoute.publicationId) {
          const foundPub = activePubs.find((p) => p.id === currentRoute.publicationId);
          if (foundPub) {
            setSelectedPublication(foundPub);
          }
        }
      } catch (err) {
        console.error('Failed to load courses:', err);
        if (!isMounted) return;
        setCourses((prev) => (prev.length > 0 ? prev : FALLBACK_COURSES));
        const currentRoute = resolveRouteFromPathname(window.location.pathname);
        if (currentRoute.view === 'course-detail') {
          const fallbackFound = FALLBACK_COURSES.find((c) => c.id === currentRoute.courseId);
          if (fallbackFound) {
            setSelectedCourse(fallbackFound);
          } else {
            setCurrentView('courses');
          }
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }
    loadData();

    // Listen to browser back/forward buttons
    const handlePopState = () => {
      const route = resolveRouteFromPathname(window.location.pathname);
      setSubViewParam(undefined);

      if (route.view === 'admin') {
        setCurrentView('admin');
        setAdminSection(route.adminSection ?? 'dashboard');
        setSelectedCourse(null);
        setSelectedPublication(null);
      } else if (route.view === 'course-detail' && route.courseId) {
        const found = coursesRef.current.find((c) => c.id === route.courseId);
        if (found) {
          setSelectedCourse(found);
          setCurrentView('course-detail');
        } else {
          setSelectedCourse(null);
          setCurrentView('courses');
        }
        setSelectedPublication(null);
      } else if (route.view === 'publications') {
        setCurrentView('publications');
        setSelectedCourse(null);
        if (route.publicationId) {
          const foundPub = publicationsRef.current.find((p) => p.id === route.publicationId);
          setSelectedPublication(foundPub ?? null);
        } else {
          setSelectedPublication(null);
        }
      } else {
        setCurrentView(route.view);
        setSelectedCourse(null);
        setSelectedPublication(null);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      isMounted = false;
      window.removeEventListener('popstate', handlePopState);
    };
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
              publications={publications}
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
        {currentView === 'course-detail' && !selectedCourse && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center text-slate-500 text-sm">
            Loading course details...
          </div>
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
            publications={publications}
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
            publications={publications}
            onPublicationsChange={setPublications}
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
        courses={courses}
        onClose={() => setAuthModal({ ...authModal, isOpen: false })}
        onSuccess={(email) => {
          console.log(`User authenticated: ${email}`);
        }}
      />

      {/* Floating WhatsApp Contact Button */}
      {currentView !== 'admin' && <WhatsAppWidget />}

    </div>
  );
}

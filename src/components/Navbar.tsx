import React, { useState, useRef, useEffect } from 'react';
import { 
  Menu, 
  X, 
  User, 
  ChevronDown, 
  ChevronRight, 
  BookOpen, 
  Users, 
  FlaskConical, 
  FileText, 
  Info, 
  ShieldCheck, 
  GraduationCap, 
  LogIn, 
  ExternalLink,
  Code2,
  Atom,
  Dna,
  Binary
} from 'lucide-react';

interface NavbarProps {
  currentView: string;
  subViewParam?: string;
  onNavigate: (view: string, subParam?: string) => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  subViewParam,
  onNavigate,
  onOpenAuth
}) => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [activeDesktopDropdown, setActiveDesktopDropdown] = useState<string | null>(null);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  // Mobile accordion expand state
  const [expandedMobileMenus, setExpandedMobileMenus] = useState<string[]>(['courses', 'community']);

  const navRef = useRef<HTMLDivElement>(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveDesktopDropdown(null);
        setProfileMenuOpen(false);
        setMobileDrawerOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleMobileAccordion = (menuKey: string) => {
    setExpandedMobileMenus(prev => 
      prev.includes(menuKey) ? prev.filter(k => k !== menuKey) : [...prev, menuKey]
    );
  };

  const handleLinkClick = (view: string, subParam?: string) => {
    onNavigate(view, subParam);
    setActiveDesktopDropdown(null);
    setProfileMenuOpen(false);
    setMobileDrawerOpen(false);
  };

  return (
    <header ref={navRef} className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-blue-100/90 shadow-2xs transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2">
          
          {/* ================= LEFT: Brand Logo + Mobile Hamburger ================= */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Hamburger Button: ONLY shown in mobile view (lg:hidden); NO three bars on desktop */}
            <button
              onClick={() => setMobileDrawerOpen(prev => !prev)}
              className="lg:hidden p-2 -ml-1 text-slate-700 hover:text-green-600 hover:bg-slate-100 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-green-500/20 cursor-pointer"
              aria-label={mobileDrawerOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileDrawerOpen}
            >
              {mobileDrawerOpen ? (
                <X className="w-6 h-6 text-slate-800" />
              ) : (
                <Menu className="w-6 h-6 text-slate-800" />
              )}
            </button>

            {/* Brand Logo + Title */}
            <div
              onClick={() => handleLinkClick('home')}
              className="flex items-center gap-2.5 cursor-pointer group select-none"
            >
              <div className="w-9 h-9 rounded-full overflow-hidden flex items-center justify-center shrink-0 border border-slate-200/90 shadow-xs group-hover:scale-105 transition-transform bg-white">
                <img
                  src="/assets/aistudio/a695d13e-f81c-4e9d-b540-4fac69933d35_e74163d0.png"
                  alt="OmicsLab-bd Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors whitespace-nowrap">
                OmicsLab-<span className="text-green-600 font-bold">bd</span>
              </span>
            </div>
          </div>

          {/* ================= CENTER: Desktop Navigation with Dropdowns ================= */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            
            {/* 1. Home */}
            <button
              onClick={() => handleLinkClick('home')}
              className={`px-3 py-2 text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                currentView === 'home'
                  ? 'text-green-600 bg-green-50/60'
                  : 'text-slate-700 hover:text-blue-600 hover:bg-slate-50'
              }`}
            >
              Home
            </button>

            {/* 2. Courses Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDesktopDropdown('courses')}
              onMouseLeave={() => setActiveDesktopDropdown(null)}
            >
              <button
                onClick={() => handleLinkClick('courses')}
                className={`flex items-center gap-1 px-3 py-2 text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                  currentView === 'courses'
                    ? 'text-green-600 bg-green-50/60'
                    : 'text-slate-700 hover:text-blue-600 hover:bg-slate-50'
                }`}
              >
                <span>Courses</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDesktopDropdown === 'courses' ? 'rotate-180' : ''}`} />
              </button>

              {activeDesktopDropdown === 'courses' && (
                <div className="absolute top-full left-0 w-48 bg-white border border-blue-100 rounded-xl shadow-lg py-2 animate-in fade-in slide-in-from-top-1 duration-150 z-50">
                  <button
                    onClick={() => handleLinkClick('courses', 'Upcoming')}
                    className="w-full text-left px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600 flex items-center justify-between"
                  >
                    <span>Upcoming</span>
                    <span className="w-2 h-2 rounded-full bg-blue-500" />
                  </button>
                  <button
                    onClick={() => handleLinkClick('courses', 'Ongoing')}
                    className="w-full text-left px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-green-50 hover:text-green-700 flex items-center justify-between"
                  >
                    <span>Ongoing</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  </button>
                  <button
                    onClick={() => handleLinkClick('courses', 'Completed')}
                    className="w-full text-left px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 flex items-center justify-between"
                  >
                    <span>Completed</span>
                    <span className="text-[10px] text-slate-400 font-mono">Archived</span>
                  </button>
                </div>
              )}
            </div>

            {/* 3. Community Dropdown (Strictly 1 -> 2 -> 3) */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDesktopDropdown('community')}
              onMouseLeave={() => setActiveDesktopDropdown(null)}
            >
              <button
                onClick={() => handleLinkClick('community')}
                className={`flex items-center gap-1 px-3 py-2 text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                  currentView === 'community'
                    ? 'text-green-600 bg-green-50/60'
                    : 'text-slate-700 hover:text-blue-600 hover:bg-slate-50'
                }`}
              >
                <span>Community</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDesktopDropdown === 'community' ? 'rotate-180' : ''}`} />
              </button>

              {activeDesktopDropdown === 'community' && (
                <div className="absolute top-full left-0 w-56 bg-white border border-blue-100 rounded-xl shadow-lg py-2 animate-in fade-in slide-in-from-top-1 duration-150 z-50">
                  {/* Item 1: Admin with Submenu */}
                  <div className="px-3 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    1. Administration
                  </div>
                  <button
                    onClick={() => handleLinkClick('community', 'admin-founder')}
                    className="w-full text-left px-4 py-1.5 text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600 flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-green-600" />
                    <span>Founder (Abdul Kuddus)</span>
                  </button>
                  <button
                    onClick={() => handleLinkClick('community', 'admin-cofounder')}
                    className="w-full text-left px-4 py-1.5 text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600 flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                    <span>Co-Founder (Sajib Ghosh)</span>
                  </button>
                  <button
                    onClick={() => handleLinkClick('community', 'admin-it')}
                    className="w-full text-left px-4 py-1.5 text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600 flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />
                    <span>IT Team</span>
                  </button>

                  <div className="border-t border-slate-100 my-1" />

                  {/* Item 2: Instructors */}
                  <button
                    onClick={() => handleLinkClick('community', 'instructors')}
                    className="w-full text-left px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600 flex items-center justify-between"
                  >
                    <span>2. Instructors</span>
                    <GraduationCap className="w-3.5 h-3.5 text-slate-400" />
                  </button>

                  {/* Item 3: Students */}
                  <button
                    onClick={() => handleLinkClick('community', 'students')}
                    className="w-full text-left px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600 flex items-center justify-between"
                  >
                    <span>3. Students</span>
                    <Users className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                </div>
              )}
            </div>

            {/* 4. Research Team Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDesktopDropdown('research')}
              onMouseLeave={() => setActiveDesktopDropdown(null)}
            >
              <button
                onClick={() => handleLinkClick('research-team')}
                className={`flex items-center gap-1 px-3 py-2 text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                  currentView === 'research-team'
                    ? 'text-green-600 bg-green-50/60'
                    : 'text-slate-700 hover:text-blue-600 hover:bg-slate-50'
                }`}
              >
                <span>Research Team</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDesktopDropdown === 'research' ? 'rotate-180' : ''}`} />
              </button>

              {activeDesktopDropdown === 'research' && (
                <div className="absolute top-full left-0 w-64 bg-white border border-blue-100 rounded-xl shadow-lg py-2 animate-in fade-in slide-in-from-top-1 duration-150 z-50">
                  <button
                    onClick={() => handleLinkClick('research-team', 'cadd')}
                    className="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600 flex items-center gap-2"
                  >
                    <Atom className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span>Project 1 (CADD)</span>
                  </button>
                  <button
                    onClick={() => handleLinkClick('research-team', 'network-pharmacology')}
                    className="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600 flex items-center gap-2"
                  >
                    <Dna className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Project 2 (Network Pharmacology)</span>
                  </button>
                  <button
                    onClick={() => handleLinkClick('research-team', 'cancer-bioinformatics')}
                    className="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600 flex items-center gap-2"
                  >
                    <FlaskConical className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                    <span>Project 3 (Cancer Bioinformatics)</span>
                  </button>
                  <button
                    onClick={() => handleLinkClick('research-team', 'microarray')}
                    className="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600 flex items-center gap-2"
                  >
                    <Binary className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                    <span>Project 4 (Microarray Data Analysis)</span>
                  </button>
                </div>
              )}
            </div>

            {/* 5. Publications Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDesktopDropdown('publications')}
              onMouseLeave={() => setActiveDesktopDropdown(null)}
            >
              <button
                onClick={() => handleLinkClick('publications')}
                className={`flex items-center gap-1 px-3 py-2 text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                  currentView === 'publications'
                    ? 'text-green-600 bg-green-50/60'
                    : 'text-slate-700 hover:text-blue-600 hover:bg-slate-50'
                }`}
              >
                <span>Publications</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDesktopDropdown === 'publications' ? 'rotate-180' : ''}`} />
              </button>

              {activeDesktopDropdown === 'publications' && (
                <div className="absolute top-full left-0 w-52 bg-white border border-blue-100 rounded-xl shadow-lg py-2 animate-in fade-in slide-in-from-top-1 duration-150 z-50">
                  <button
                    onClick={() => handleLinkClick('publications', 'Published')}
                    className="w-full text-left px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 flex items-center justify-between"
                  >
                    <span>Published</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">Peer-Reviewed</span>
                  </button>
                  <button
                    onClick={() => handleLinkClick('publications', 'Under Review')}
                    className="w-full text-left px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-amber-50 hover:text-amber-700 flex items-center justify-between"
                  >
                    <span>Under Review</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">In Peer Review</span>
                  </button>
                  <button
                    onClick={() => handleLinkClick('publications', 'Submitted')}
                    className="w-full text-left px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-700 flex items-center justify-between"
                  >
                    <span>Submitted</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-100 text-blue-800 font-bold">Preprint/Submitted</span>
                  </button>
                </div>
              )}
            </div>

            {/* 6. About Us */}
            <button
              onClick={() => handleLinkClick('about-us')}
              className={`px-3 py-2 text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                currentView === 'about-us'
                  ? 'text-green-600 bg-green-50/60'
                  : 'text-slate-700 hover:text-blue-600 hover:bg-slate-50'
              }`}
            >
              About Us
            </button>
          </nav>

          {/* ================= RIGHT: User Profile / Account Icon ================= */}
          <div className="flex items-center gap-2">
            <div className="relative">
              <button
                onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                className="w-10 h-10 rounded-full border border-blue-200/80 bg-blue-50/60 text-slate-700 hover:text-green-600 hover:border-green-400 hover:bg-green-50/50 flex items-center justify-center transition-all shadow-2xs cursor-pointer focus:outline-none focus:ring-2 focus:ring-green-500/20"
                aria-label="User Account"
                title="Account / Portal Profile"
              >
                <User className="w-5 h-5 text-slate-700" />
              </button>

              {/* Profile Dropdown Popup */}
              {profileMenuOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white border border-blue-100 rounded-xl shadow-xl py-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-4 pb-3 border-b border-slate-100">
                    <p className="text-xs font-bold text-slate-900">Student & Researcher Portal</p>
                    <p className="text-[11px] text-slate-500">OmicsLab-bd Computational Cloud</p>
                  </div>
                  <div className="py-1">
                    <button
                      onClick={() => {
                        setProfileMenuOpen(false);
                        onOpenAuth('login');
                      }}
                      className="w-full text-left px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-700 flex items-center gap-2"
                    >
                      <LogIn className="w-4 h-4 text-blue-600" />
                      <span>Log In to Learning Portal</span>
                    </button>
                    <button
                      onClick={() => {
                        setProfileMenuOpen(false);
                        onOpenAuth('register');
                      }}
                      className="w-full text-left px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-green-50 hover:text-green-700 flex items-center gap-2"
                    >
                      <GraduationCap className="w-4 h-4 text-green-600" />
                      <span>Create Student Account</span>
                    </button>
                  </div>
                  <div className="border-t border-slate-100 pt-1 mt-1">
                    <button
                      onClick={() => {
                        setProfileMenuOpen(false);
                        handleLinkClick('admin');
                      }}
                      className="w-full text-left px-4 py-2 text-xs font-mono font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 flex items-center gap-2"
                    >
                      <ShieldCheck className="w-4 h-4 text-slate-500" />
                      <span>Course Admin Console (/admin)</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ================= MOBILE EXPANDING NAVIGATION MENU ================= */}
      {mobileDrawerOpen && (
        <div className="lg:hidden border-t border-blue-100 bg-white shadow-xl max-h-[calc(100vh-4rem)] overflow-y-auto animate-in slide-in-from-top-2 duration-200">
          <div className="max-w-7xl mx-auto px-4 py-3 space-y-1 text-sm font-medium">
            
            {/* 1. Home */}
              <button
                onClick={() => handleLinkClick('home')}
                className={`w-full text-left px-3 py-2.5 rounded-lg font-bold flex items-center justify-between ${
                  currentView === 'home' ? 'bg-green-50 text-green-700' : 'text-slate-800 hover:bg-slate-50'
                }`}
              >
                <span>1. Home</span>
              </button>

              {/* 2. Courses Accordion */}
              <div>
                <button
                  onClick={() => toggleMobileAccordion('courses')}
                  className="w-full text-left px-3 py-2.5 rounded-lg font-bold text-slate-800 hover:bg-slate-50 flex items-center justify-between"
                >
                  <span>2. Courses</span>
                  <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${expandedMobileMenus.includes('courses') ? 'rotate-180' : ''}`} />
                </button>
                {expandedMobileMenus.includes('courses') && (
                  <div className="pl-6 pr-2 py-1 space-y-1 text-xs text-slate-600 border-l-2 border-blue-100 ml-4">
                    <button
                      onClick={() => handleLinkClick('courses', 'Upcoming')}
                      className="w-full text-left py-1.5 px-2 rounded hover:bg-blue-50 hover:text-blue-700 flex items-center justify-between"
                    >
                      <span>Upcoming</span>
                      <span className="w-2 h-2 rounded-full bg-blue-500" />
                    </button>
                    <button
                      onClick={() => handleLinkClick('courses', 'Ongoing')}
                      className="w-full text-left py-1.5 px-2 rounded hover:bg-green-50 hover:text-green-700 flex items-center justify-between"
                    >
                      <span>Ongoing</span>
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    </button>
                    <button
                      onClick={() => handleLinkClick('courses', 'Completed')}
                      className="w-full text-left py-1.5 px-2 rounded hover:bg-slate-100 hover:text-slate-900 flex items-center justify-between"
                    >
                      <span>Completed</span>
                    </button>
                    <button
                      onClick={() => handleLinkClick('courses')}
                      className="w-full text-left py-1.5 px-2 rounded font-bold text-green-700 hover:bg-green-50"
                    >
                      View All Courses →
                    </button>
                  </div>
                )}
              </div>

              {/* 3. Community Accordion (Ordered strictly as 1 -> 2 -> 3) */}
              <div>
                <button
                  onClick={() => toggleMobileAccordion('community')}
                  className="w-full text-left px-3 py-2.5 rounded-lg font-bold text-slate-800 hover:bg-slate-50 flex items-center justify-between"
                >
                  <span>3. Community</span>
                  <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${expandedMobileMenus.includes('community') ? 'rotate-180' : ''}`} />
                </button>
                {expandedMobileMenus.includes('community') && (
                  <div className="pl-6 pr-2 py-1 space-y-1 text-xs text-slate-600 border-l-2 border-green-100 ml-4">
                    {/* 1. Admin */}
                    <div className="pt-1">
                      <div className="font-bold text-slate-800 text-[11px] uppercase tracking-wider mb-1">
                        1. Admin
                      </div>
                      <div className="pl-2 space-y-1">
                        <button
                          onClick={() => handleLinkClick('community', 'admin-founder')}
                          className="w-full text-left py-1 px-2 rounded hover:bg-blue-50 hover:text-blue-700 block"
                        >
                          • Founder (Abdul Kuddus)
                        </button>
                        <button
                          onClick={() => handleLinkClick('community', 'admin-cofounder')}
                          className="w-full text-left py-1 px-2 rounded hover:bg-blue-50 hover:text-blue-700 block"
                        >
                          • Co-Founder (Sajib Ghosh)
                        </button>
                        <button
                          onClick={() => handleLinkClick('community', 'admin-it')}
                          className="w-full text-left py-1 px-2 rounded hover:bg-blue-50 hover:text-blue-700 block"
                        >
                          • IT Team
                        </button>
                      </div>
                    </div>

                    {/* 2. Instructors */}
                    <button
                      onClick={() => handleLinkClick('community', 'instructors')}
                      className="w-full text-left py-1.5 px-2 rounded font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-700 block pt-2"
                    >
                      2. Instructors
                    </button>

                    {/* 3. Students */}
                    <button
                      onClick={() => handleLinkClick('community', 'students')}
                      className="w-full text-left py-1.5 px-2 rounded font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-700 block"
                    >
                      3. Students
                    </button>
                  </div>
                )}
              </div>

              {/* 4. Research Team Accordion */}
              <div>
                <button
                  onClick={() => toggleMobileAccordion('research')}
                  className="w-full text-left px-3 py-2.5 rounded-lg font-bold text-slate-800 hover:bg-slate-50 flex items-center justify-between"
                >
                  <span>4. Research Team</span>
                  <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${expandedMobileMenus.includes('research') ? 'rotate-180' : ''}`} />
                </button>
                {expandedMobileMenus.includes('research') && (
                  <div className="pl-6 pr-2 py-1 space-y-1 text-xs text-slate-600 border-l-2 border-indigo-100 ml-4">
                    <button
                      onClick={() => handleLinkClick('research-team', 'cadd')}
                      className="w-full text-left py-1.5 px-2 rounded hover:bg-blue-50 hover:text-blue-700 block"
                    >
                      Project 1 (CADD)
                    </button>
                    <button
                      onClick={() => handleLinkClick('research-team', 'network-pharmacology')}
                      className="w-full text-left py-1.5 px-2 rounded hover:bg-blue-50 hover:text-blue-700 block"
                    >
                      Project 2 (Network Pharmacology)
                    </button>
                    <button
                      onClick={() => handleLinkClick('research-team', 'cancer-bioinformatics')}
                      className="w-full text-left py-1.5 px-2 rounded hover:bg-blue-50 hover:text-blue-700 block"
                    >
                      Project 3 (Cancer Bioinformatics)
                    </button>
                    <button
                      onClick={() => handleLinkClick('research-team', 'microarray')}
                      className="w-full text-left py-1.5 px-2 rounded hover:bg-blue-50 hover:text-blue-700 block"
                    >
                      Project 4 (Microarray Data Analysis)
                    </button>
                  </div>
                )}
              </div>

              {/* 5. Publications Accordion */}
              <div>
                <button
                  onClick={() => toggleMobileAccordion('publications')}
                  className="w-full text-left px-3 py-2.5 rounded-lg font-bold text-slate-800 hover:bg-slate-50 flex items-center justify-between"
                >
                  <span>5. Publications</span>
                  <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${expandedMobileMenus.includes('publications') ? 'rotate-180' : ''}`} />
                </button>
                {expandedMobileMenus.includes('publications') && (
                  <div className="pl-6 pr-2 py-1 space-y-1 text-xs text-slate-600 border-l-2 border-amber-100 ml-4">
                    <button
                      onClick={() => handleLinkClick('publications', 'Published')}
                      className="w-full text-left py-1.5 px-2 rounded hover:bg-emerald-50 hover:text-emerald-700 block"
                    >
                      Published
                    </button>
                    <button
                      onClick={() => handleLinkClick('publications', 'Under Review')}
                      className="w-full text-left py-1.5 px-2 rounded hover:bg-amber-50 hover:text-amber-700 block"
                    >
                      Under Review
                    </button>
                    <button
                      onClick={() => handleLinkClick('publications', 'Submitted')}
                      className="w-full text-left py-1.5 px-2 rounded hover:bg-blue-50 hover:text-blue-700 block"
                    >
                      Submitted
                    </button>
                  </div>
                )}
              </div>

              {/* 6. About Us */}
              <button
                onClick={() => handleLinkClick('about-us')}
                className={`w-full text-left px-3 py-2.5 rounded-lg font-bold flex items-center justify-between ${
                  currentView === 'about-us' ? 'bg-green-50 text-green-700' : 'text-slate-800 hover:bg-slate-50'
                }`}
              >
                <span>6. About Us</span>
              </button>
            </div>

            {/* Mobile Footer CTAs */}
            <div className="p-4 border-t border-slate-100 bg-slate-50 space-y-2 text-xs">
              <button
                onClick={() => {
                  setMobileDrawerOpen(false);
                  onOpenAuth('login');
                }}
                className="w-full py-2.5 text-center font-bold text-slate-700 border border-slate-300 rounded-lg bg-white hover:bg-slate-50 transition-colors"
              >
                Student Log In
              </button>
              <button
                onClick={() => {
                  setMobileDrawerOpen(false);
                  onOpenAuth('register');
                }}
                className="w-full py-2.5 text-center font-bold text-white bg-green-600 hover:bg-green-700 rounded-lg shadow-xs transition-colors"
              >
                Register Account
              </button>
              <button
                onClick={() => {
                  setMobileDrawerOpen(false);
                  handleLinkClick('admin');
                }}
                className="w-full py-2 text-center text-slate-500 hover:text-slate-800 font-mono text-[11px]"
              >
                Course Admin Console (/admin)
              </button>
            </div>
          </div>
      )}
    </header>
  );
};

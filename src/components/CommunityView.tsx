import React, { useState, useMemo, useEffect } from 'react';
import { ArrowLeft, Users, ShieldCheck, GraduationCap, Award, BookOpen, Mail, Quote, CheckCircle2, Star, ExternalLink, Search, X, Building2, Briefcase } from 'lucide-react';
import { ADMIN_MEMBERS, INSTRUCTORS } from '../data/communityData';
import { COMMUNITY_STUDENTS } from '../data/studentsData';

interface CommunityViewProps {
  onBack: () => void;
  initialSection?: string;
  onExploreCourses: () => void;
}

type BatchFilter = 'All' | 'Batch 01' | 'Batch 02' | 'Batch 03';

export const CommunityView: React.FC<CommunityViewProps> = ({
  onBack,
  initialSection,
  onExploreCourses
}) => {
  // Ordered strictly as 1 -> 2 -> 3
  const [activeTab, setActiveTab] = useState<'admin' | 'instructors' | 'students'>(
    initialSection?.includes('admin') ? 'admin' :
    initialSection === 'instructors' ? 'instructors' :
    initialSection === 'students' ? 'students' : 'admin'
  );

  useEffect(() => {
    if (!initialSection) return;
    if (initialSection.includes('admin')) setActiveTab('admin');
    else if (initialSection === 'instructors') setActiveTab('instructors');
    else if (initialSection === 'students') setActiveTab('students');
  }, [initialSection]);

  const [studentSearch, setStudentSearch] = useState('');
  const [selectedBatch, setSelectedBatch] = useState<BatchFilter>('All');

  const batchCounts = useMemo(() => {
    const counts: Record<BatchFilter, number> = {
      All: COMMUNITY_STUDENTS.length,
      'Batch 01': 0,
      'Batch 02': 0,
      'Batch 03': 0
    };
    for (const s of COMMUNITY_STUDENTS) {
      counts[s.batch] += 1;
    }
    return counts;
  }, []);

  const filteredStudents = useMemo(() => {
    const q = studentSearch.trim().toLowerCase();
    return COMMUNITY_STUDENTS.filter((std) => {
      if (selectedBatch !== 'All' && std.batch !== selectedBatch) {
        return false;
      }
      if (!q) return true;
      return (
        std.name.toLowerCase().includes(q) ||
        std.department.toLowerCase().includes(q) ||
        std.institution.toLowerCase().includes(q) ||
        std.email.toLowerCase().includes(q)
      );
    });
  }, [studentSearch, selectedBatch]);

  return (
    <div className="bg-slate-50 min-h-screen py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <div className="flex items-center justify-between pb-6 mb-8 border-b border-blue-100">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <span>OmicsLab-BD</span>
            <span>/</span>
            <span className="text-slate-800">Community Ecosystem</span>
          </div>
        </div>

        {/* Page Hero */}
        <div className="bg-gradient-to-r from-blue-700 via-sky-700 to-emerald-700 text-white p-8 sm:p-10 rounded-2xl shadow-md mb-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-semibold mb-3">
              <Users className="w-3.5 h-3.5" />
              <span>Scientific Community & Governance</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
              OmicsLab-BD Community
            </h1>
            <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
              Our multidisciplinary network unites academic founders, technical instructors, and ambitious students driving computational discovery across Bangladesh and beyond.
            </p>
          </div>
        </div>

        {/* Navigation Tabs - Strictly Ordered: 1. Admin -> 2. Instructors -> 3. Students */}
        <div className="flex items-center gap-2 mb-8 border-b border-slate-200 pb-3 overflow-x-auto no-scrollbar">
          {/* Tab 1: Admin */}
          <button
            onClick={() => setActiveTab('admin')}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 cursor-pointer transition-all ${
              activeTab === 'admin'
                ? 'bg-blue-600 text-white shadow-sm ring-2 ring-blue-600/20'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>1. Administration</span>
          </button>

          {/* Tab 2: Instructors */}
          <button
            onClick={() => setActiveTab('instructors')}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 cursor-pointer transition-all ${
              activeTab === 'instructors'
                ? 'bg-green-600 text-white shadow-sm ring-2 ring-green-600/20'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>2. Instructors</span>
          </button>

          {/* Tab 3: Students */}
          <button
            onClick={() => setActiveTab('students')}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 cursor-pointer transition-all ${
              activeTab === 'students'
                ? 'bg-emerald-700 text-white shadow-sm ring-2 ring-emerald-700/20'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>3. Students</span>
          </button>
        </div>

        {/* ================= TAB 1: ADMIN (Founder, Co-Founder, IT) ================= */}
        {activeTab === 'admin' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            <div className="bg-blue-50/60 p-4 rounded-xl border border-blue-200/80 text-xs text-blue-900 font-medium">
              Administrative leadership overseeing academic curriculum, computational server infrastructure, and peer-reviewed research outputs.
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ADMIN_MEMBERS.map((member) => (
                <div
                  key={member.id}
                  className="bg-white rounded-2xl border border-blue-100/90 p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div>
                    {/* Role Tag & Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md ${
                        member.category === 'Founder' ? 'bg-green-600 text-white' :
                        member.category === 'Co-Founder' ? 'bg-blue-600 text-white' : 'bg-slate-700 text-white'
                      }`}>
                        {member.category}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">
                        {member.publicationsCount ? `${member.publicationsCount} Papers` : 'Tech Staff'}
                      </span>
                    </div>

                    {/* Avatar Photo or Initials */}
                    {member.avatarUrl ? (
                      <div className="w-16 h-16 rounded-xl bg-white overflow-hidden border border-emerald-200 shadow-xs mb-3">
                        <img
                          src={member.avatarUrl}
                          alt={member.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    ) : (
                      <div className="w-16 h-16 rounded-xl bg-gradient-to-tr from-slate-800 to-blue-700 text-white font-extrabold text-xl flex items-center justify-center shadow-xs mb-3">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </div>
                    )}

                    <h3 className="text-lg font-bold text-slate-900 mb-0.5">
                      {member.name}
                    </h3>
                    <div className="text-xs font-semibold text-blue-700 mb-1">
                      {member.credentials}
                    </div>
                    <div className="text-[11px] text-slate-500 mb-3 font-medium">
                      {member.role}
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                      {member.bio}
                    </p>

                    {member.speech && (
                      <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-[11px] text-slate-700 italic mb-4">
                        "{member.speech}"
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t border-slate-100 text-xs">
                    <div className="text-slate-400 text-[10px] uppercase font-bold mb-1">Research Focus</div>
                    <div className="flex flex-wrap gap-1">
                      {member.researchFocus?.map((focus, fIdx) => (
                        <span key={fIdx} className="text-[10px] px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-medium">
                          {focus}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 2: INSTRUCTORS ================= */}
        {activeTab === 'instructors' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="bg-green-50/60 p-4 rounded-xl border border-green-200/80 text-xs text-green-900 font-medium">
              Faculty mentors leading real-time laboratories, quantum DFT script execution, and molecular docking tutorials.
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {INSTRUCTORS.map((inst) => (
                <div
                  key={inst.id}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:border-green-300 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    {inst.avatarUrl ? (
                      <div className="w-14 h-14 rounded-xl bg-white overflow-hidden border border-emerald-200 shrink-0 shadow-xs">
                        <img
                          src={inst.avatarUrl}
                          alt={inst.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    ) : (
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-tr from-green-700 to-emerald-600 text-white font-bold text-lg flex items-center justify-center shrink-0 shadow-xs">
                        {inst.name.split(' ').map(n => n[0]).join('')}
                      </div>
                    )}
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="text-base font-bold text-slate-900">
                          {inst.name}
                        </h3>
                        <span className="text-[11px] font-mono text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded">
                          Instructor
                        </span>
                      </div>
                      <div className="text-xs font-semibold text-blue-600 mb-1">
                        {inst.credentials}
                      </div>
                      <div className="text-xs text-slate-500 mb-2 font-medium">
                        {inst.role}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed mb-3">
                        {inst.bio}
                      </p>

                      <div className="flex flex-wrap gap-1">
                        {inst.researchFocus?.map((rf, rIdx) => (
                          <span key={rIdx} className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium">
                            {rf}
                          </span>
                        ))}
                      </div>

                      {inst.links && inst.links.length > 0 && (
                        <div className="flex flex-wrap items-center gap-2 mt-3 pt-3 border-t border-slate-100">
                          {inst.links.map((link, lIdx) => (
                            <a
                              key={lIdx}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 hover:text-blue-800 bg-blue-50/70 hover:bg-blue-100/80 border border-blue-200/80 px-2.5 py-1 rounded-md transition-colors"
                            >
                              <span>{link.label}</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 3: STUDENTS ================= */}
        {activeTab === 'students' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="bg-emerald-50/60 p-4 rounded-xl border border-emerald-200/80 text-xs text-emerald-900 font-medium flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                Verified OmicsLab-BD cohort participants across Batch 01, Batch 02, and Batch 03.
              </span>
              <span className="font-bold text-emerald-800 shrink-0 tabular-nums">
                {`Showing ${filteredStudents.length} of ${COMMUNITY_STUDENTS.length} participants`}
              </span>
            </div>

            {/* Batch Filter Tabs & Search Controls */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {(['All', 'Batch 01', 'Batch 02', 'Batch 03'] as BatchFilter[]).map((batch) => {
                    const isActive = selectedBatch === batch;
                    return (
                      <button
                        key={batch}
                        type="button"
                        onClick={() => setSelectedBatch(batch)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                          isActive
                            ? 'bg-emerald-700 text-white shadow-xs ring-2 ring-emerald-700/20'
                            : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
                        }`}
                      >
                        <span>{batch}</span>
                        <span
                          className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono tabular-nums ${
                            isActive
                              ? 'bg-white/20 text-white'
                              : 'bg-white text-slate-600 border border-slate-200'
                          }`}
                        >
                          {batchCounts[batch]}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="text-xs text-slate-500 font-medium tabular-nums">
                  {'Total: '}
                  <strong className="text-slate-800">{COMMUNITY_STUDENTS.length}</strong>
                  {' · Filtered: '}
                  <strong className="text-emerald-700">{filteredStudents.length}</strong>
                </div>
              </div>

              {/* Search Input */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={studentSearch}
                  onChange={(e) => setStudentSearch(e.target.value)}
                  placeholder="Search by name, department, institution, or email..."
                  aria-label="Search students by name, department, institution, or email"
                  className="w-full pl-10 pr-10 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/15 transition-all"
                />
                {studentSearch && (
                  <button
                    type="button"
                    onClick={() => setStudentSearch('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Directory Grid or Empty State */}
            {filteredStudents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredStudents.map((std) => {
                  const initials = (std.name || 'S')
                    .split(/\s+/)
                    .filter(Boolean)
                    .map((p) => p[0])
                    .join('')
                    .slice(0, 2)
                    .toUpperCase();

                  const batchBadgeClass =
                    std.batch === 'Batch 01'
                      ? 'bg-blue-50 text-blue-700 border-blue-200'
                      : std.batch === 'Batch 02'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-indigo-50 text-indigo-700 border-indigo-200';

                  return (
                    <div
                      key={std.id}
                      className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:border-emerald-300 hover:shadow-sm transition-all flex flex-col justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-3.5">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-emerald-600 text-white font-bold flex items-center justify-center text-xs shrink-0 shadow-2xs">
                              {initials || '—'}
                            </div>
                            <div className="min-w-0">
                              <h4 className="text-sm font-bold text-slate-900 truncate" title={std.name || '—'}>
                                {std.name || '—'}
                              </h4>
                              <div className="text-[11px] font-semibold text-slate-500 truncate" title={std.position || '—'}>
                                {std.position || '—'}
                              </div>
                            </div>
                          </div>

                          <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border shrink-0 ${batchBadgeClass}`}>
                            {std.batch}
                          </span>
                        </div>

                        <div className="space-y-2 text-xs text-slate-600 pt-3 border-t border-slate-100">
                          <div className="flex items-start gap-2">
                            <BookOpen className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <div className="min-w-0">
                              <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 block">
                                Department
                              </span>
                              <span className="font-medium text-slate-800 break-words">
                                {std.department || '—'}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-start gap-2">
                            <Building2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                            <div className="min-w-0">
                              <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 block">
                                Institution
                              </span>
                              <span className="font-medium text-slate-800 break-words">
                                {std.institution || '—'}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-start gap-2">
                            <Briefcase className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                            <div className="min-w-0">
                              <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 block">
                                Position
                              </span>
                              <span className="font-medium text-slate-800 break-words">
                                {std.position || '—'}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="pt-2.5 border-t border-slate-100 flex items-center gap-2 text-[11px] text-slate-600 min-w-0">
                        <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate font-mono" title={std.email || '—'}>
                          {std.email || '—'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
                <p className="text-sm font-semibold text-slate-700 mb-2">
                  No matching participants found.
                </p>
                <p className="text-xs text-slate-500 mb-4">
                  Try adjusting your search query or switching the batch filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStudentSearch('');
                    setSelectedBatch('All');
                  }}
                  className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                >
                  {`Show All (${COMMUNITY_STUDENTS.length})`}
                </button>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

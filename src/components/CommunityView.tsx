import React, { useState } from 'react';
import { ArrowLeft, Users, ShieldCheck, GraduationCap, Award, BookOpen, Mail, Quote, CheckCircle2, Star } from 'lucide-react';
import { ADMIN_MEMBERS, INSTRUCTORS, STUDENTS_SHOWCASE } from '../data/communityData';

interface CommunityViewProps {
  onBack: () => void;
  initialSection?: string;
  onExploreCourses: () => void;
}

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
            <span>OmicsLab-bd</span>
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
              OmicsLab-bd Community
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

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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

                    {/* Avatar Initials */}
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-tr from-slate-800 to-blue-700 text-white font-extrabold text-xl flex items-center justify-center shadow-xs mb-3">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>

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
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-tr from-green-700 to-emerald-600 text-white font-bold text-lg flex items-center justify-center shrink-0 shadow-xs">
                      {inst.name.split(' ').map(n => n[0]).join('')}
                    </div>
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
            <div className="bg-emerald-50/60 p-4 rounded-xl border border-emerald-200/80 text-xs text-emerald-900 font-medium">
              Alumni achievements, international scholarships, and peer-reviewed student co-authorships.
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {STUDENTS_SHOWCASE.map((std) => (
                <div
                  key={std.id}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:border-blue-300 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-sm">
                        {std.avatarInitial}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">{std.name}</h4>
                        <div className="text-[11px] text-slate-500">{std.degree}</div>
                      </div>
                    </div>

                    <div className="text-[11px] font-semibold text-green-700 bg-green-50 px-2.5 py-1 rounded-md border border-green-200 mb-3 inline-block">
                      ★ {std.achievement}
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed italic mb-4">
                      "{std.quote}"
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
                    <span>{std.cohort}</span>
                    <span className="text-emerald-600 font-bold">Verified Alum</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

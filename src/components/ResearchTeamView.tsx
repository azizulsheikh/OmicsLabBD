import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  FlaskConical,
  Atom,
  Dna,
  Binary,
  Network,
  CheckCircle2,
  Users,
  UserCheck,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  FolderKanban,
  BookOpen,
  Building2,
  Mail
} from 'lucide-react';
import {
  RESEARCH_PROJECTS,
  PROJECT_ADMINISTRATORS,
  UNIQUE_PROJECT_MEMBERS
} from '../data/researchData';

interface ResearchTeamViewProps {
  onBack: () => void;
  initialProjectSlug?: string;
  onViewPublications: () => void;
}

export const ResearchTeamView: React.FC<ResearchTeamViewProps> = ({
  onBack,
  initialProjectSlug,
  onViewPublications
}) => {
  const [activeTab, setActiveTab] = useState<'folders' | 'members' | 'administrators'>(
    initialProjectSlug === 'members' ? 'members' : initialProjectSlug ? 'administrators' : 'folders'
  );
  const [failedAvatars, setFailedAvatars] = useState<Record<string, boolean>>({}); useEffect(() => { if (initialProjectSlug === 'members') setActiveTab('members'); else if (initialProjectSlug) setActiveTab('administrators'); }, [initialProjectSlug]);

  const [selectedProjectId, setSelectedProjectId] = useState<string>(() => {
    if (initialProjectSlug) {
      const match = RESEARCH_PROJECTS.find(
        (p) => p.slug === initialProjectSlug || p.code.toLowerCase() === initialProjectSlug.toLowerCase()
      );
      if (match) return match.id;
    }
    return RESEARCH_PROJECTS[0].id;
  });

  useEffect(() => {
    if (initialProjectSlug) {
      const match = RESEARCH_PROJECTS.find(
        (p) => p.slug === initialProjectSlug || p.code.toLowerCase() === initialProjectSlug.toLowerCase()
      );
      if (match) {
        setSelectedProjectId(match.id);
        setActiveTab('administrators');
      }
    }
  }, [initialProjectSlug]);

  const activeProject =
    RESEARCH_PROJECTS.find((p) => p.id === selectedProjectId) || RESEARCH_PROJECTS[0];

  const getProjectIcon = (code: string) => {
    switch (code) {
      case 'Project 01':
        return Dna;
      case 'Project 02':
        return FlaskConical;
      case 'Project 03':
        return Atom;
      case 'Project 04':
        return Network;
      case 'Project 05':
        return Binary;
      default:
        return FlaskConical;
    }
  };

  const getInitials = (name: string) =>
    name
      .split(/\s+/)
      .filter(Boolean)
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

  return (
    <div className="bg-slate-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <span className="text-slate-800">Research Team &amp; Projects</span>
          </div>
        </div>

        {/* Section Hero */}
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white p-8 sm:p-10 rounded-2xl shadow-md mb-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold mb-3 text-emerald-300">
              <FlaskConical className="w-3.5 h-3.5" />
              <span>Scientific Research Division</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
              OmicsLab-BD Research Team &amp; Projects
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              We lead five dedicated computational investigations across Cancer Bioinformatics, Systematic Pan-Cancer Characterization, Network Pharmacology &amp; Systems Biology, and Microarray Data Analysis through collaborative scientific mentorship.
            </p>
          </div>
        </div>

        {/* Navigation Tabs - Ordered strictly: 1. Project Members -> 2. Project Administrator */}
        {activeTab === 'folders' ? (<div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-8"><button onClick={() => setActiveTab('members')} className="p-8 rounded-3xl border border-teal-200 bg-white shadow-sm hover:shadow-md text-left cursor-pointer"><FolderKanban className="w-12 h-12 text-teal-600 mb-4" /><span className="block text-2xl font-extrabold text-slate-900">Project Members</span><span className="block mt-2 text-sm text-slate-500">Open folder to view project members</span></button><button onClick={() => setActiveTab('administrators')} className="p-8 rounded-3xl border border-teal-200 bg-white shadow-sm hover:shadow-md text-left cursor-pointer"><FolderKanban className="w-12 h-12 text-teal-600 mb-4" /><span className="block text-2xl font-extrabold text-slate-900">Project Administrator</span><span className="block mt-2 text-sm text-slate-500">Open folder to view project administrators</span></button></div>) : (<div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          {/* Tab 1: Project Members (Default) */}
          <button
            onClick={() => setActiveTab('members')}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 cursor-pointer transition-all shrink-0 ${
              activeTab === 'members'
                ? 'bg-blue-600 text-white shadow-sm ring-2 ring-blue-600/20'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>1. Project Members</span>
          </button>

          {/* Tab 2: Project Administrator */}
          <button
            onClick={() => setActiveTab('administrators')}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 cursor-pointer transition-all shrink-0 ${
              activeTab === 'administrators'
                ? 'bg-green-600 text-white shadow-sm ring-2 ring-green-600/20'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>2. Project Administrator</span>
          </button>
        </div>

        )}{/* ================= TAB 1: PROJECT MEMBERS (17 UNIQUE MEMBERS) ================= */}
        {activeTab === 'members' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="bg-blue-50/60 p-4 rounded-xl border border-blue-200/80 text-xs text-blue-900 font-medium flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                Active OmicsLab-BD research contributors across ongoing computational oncology, pan-cancer, systems pharmacology, and microarray investigations.
              </span>
              <span className="font-bold text-blue-800 shrink-0">
                {`Total Unique Members: ${UNIQUE_PROJECT_MEMBERS.length}`}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {UNIQUE_PROJECT_MEMBERS.map((member) => (
                <div
                  key={member.id}
                  className="bg-white rounded-2xl border border-blue-100/90 p-6 shadow-xs hover:border-blue-300 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Header: Photo or Initials Avatar, Name, Batch */}
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3.5 min-w-0">
                        {member.avatarUrl && !failedAvatars[member.id] ? (
                          <div className="w-12 h-12 rounded-xl bg-white overflow-hidden border border-emerald-200 shrink-0 shadow-xs">
                            <img
                              src={member.avatarUrl}
                              alt={member.name}
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setFailedAvatars((prev) => ({
                                  ...prev,
                                  [member.id]: true
                                }))
                              }
                              className="w-full h-full object-cover object-top"
                            />
                          </div>
                        ) : (
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-700 to-indigo-600 text-white font-extrabold text-base flex items-center justify-center shrink-0 shadow-xs">
                            {getInitials(member.name)}
                          </div>
                        )}
                        <div className="min-w-0">
                          <h3 className="text-base font-bold text-slate-900 truncate">
                            {member.name}
                          </h3>
                          <div className="text-xs font-semibold text-slate-500 mt-0.5">
                            {'Batch: '}
                            <span
                              className={
                                member.batch === 'To be updated'
                                  ? 'text-amber-700 font-semibold'
                                  : 'text-emerald-700 font-bold'
                              }
                            >
                              {member.batch}
                            </span>
                          </div>
                        </div>
                      </div>

                      <span className="text-[11px] font-mono text-blue-700 font-bold bg-blue-50 border border-blue-200/70 px-2.5 py-0.5 rounded shrink-0">
                        Project Member
                      </span>
                    </div>

                    {/* Optional Academic Affiliation & Contact (only when provided) */}
                    {(member.department || member.institution || member.email) && (
                      <div className="mb-4 p-3 rounded-xl bg-slate-50/90 border border-slate-200/70 space-y-1.5 text-xs text-slate-700">
                        {member.department && (
                          <div className="flex items-start gap-2">
                            <BookOpen className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-slate-500 font-semibold">{'Department: '}</strong>
                              <span>{member.department}</span>
                            </span>
                          </div>
                        )}
                        {member.institution && (
                          <div className="flex items-start gap-2">
                            <Building2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-slate-500 font-semibold">{'Institution: '}</strong>
                              <span>{member.institution}</span>
                            </span>
                          </div>
                        )}
                        {member.email && (
                          <div className="flex items-center gap-2 min-w-0">
                            <Mail className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                            <a
                              href={`mailto:${member.email}`}
                              className="font-mono text-[11px] text-blue-600 hover:text-blue-800 underline truncate"
                            >
                              {member.email}
                            </a>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Research Area(s) */}
                    <div className="mb-4">
                      <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1.5">
                        Research Area
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {member.researchAreas.map((area, aIdx) => (
                          <span
                            key={aIdx}
                            className="text-[11px] px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200/70 font-medium leading-snug"
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Ongoing Project(s) Involved */}
                  <div className="pt-3 border-t border-slate-100">
                    <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-2">
                      Ongoing Project(s)
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {member.projects.map((proj) => (
                        <button
                          key={proj.id}
                          type="button"
                          onClick={() => {
                            setSelectedProjectId(proj.id);
                            setActiveTab('administrators');
                          }}
                          className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-md bg-slate-100 hover:bg-blue-50 text-slate-800 hover:text-blue-700 border border-slate-200 hover:border-blue-200 transition-colors cursor-pointer text-left"
                        >
                          <span className="font-mono font-bold text-blue-700">{`${proj.code}:`}</span>
                          <span>{proj.title}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 2: PROJECT ADMINISTRATOR (2 ADMINISTRATORS + PROJECT DETAILS) ================= */}
        {activeTab === 'administrators' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            <div className="bg-green-50/60 p-4 rounded-xl border border-green-200/80 text-xs text-green-900 font-medium">
              Project Administrators supervising research execution, study design, and manuscript preparation across all five OmicsLab-BD research projects.
            </div>

            {/* 2 Project Administrator Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PROJECT_ADMINISTRATORS.map((admin) => (
                <div
                  key={admin.id}
                  className="bg-white rounded-2xl border border-blue-100/90 p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start gap-4 mb-5">
                      <div className="w-16 h-16 rounded-xl bg-white overflow-hidden border border-emerald-200 shrink-0 shadow-xs">
                        <img
                          src={admin.avatarUrl}
                          alt={admin.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-green-600 text-white">
                            {admin.role}
                          </span>
                          <span className="text-xs font-mono text-slate-400">
                            {`${admin.projects.length} Projects`}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900">
                          {admin.name}
                        </h3>
                        <p className="text-xs text-slate-500 font-medium mt-0.5">
                          OmicsLab-BD Research Administration
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100">
                      <div className="flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-2.5">
                        <FolderKanban className="w-3.5 h-3.5 text-blue-600" />
                        <span>Administered Projects</span>
                      </div>
                      <div className="space-y-2">
                        {admin.projects.map((proj) => (
                          <button
                            key={proj.id}
                            type="button"
                            onClick={() => setSelectedProjectId(proj.id)}
                            className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer flex items-start justify-between gap-2 ${
                              proj.id === selectedProjectId
                                ? 'bg-blue-50/70 border-blue-400 shadow-2xs'
                                : 'bg-slate-50 border-slate-200/80 hover:border-blue-300 hover:bg-white'
                            }`}
                          >
                            <div>
                              <div className="text-xs font-bold text-slate-900">
                                <span className="font-mono text-blue-700 mr-1.5">{`${proj.code}:`}</span>
                                <span>{proj.title}</span>
                              </div>
                              <div className="text-[11px] text-slate-500 mt-0.5">
                                {proj.domain}
                              </div>
                            </div>
                            <ChevronRight className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Existing Project Selection Tabs (Project 01 - Project 05) */}
            <div>
              <div className="mb-4">
                <h2 className="text-xl font-extrabold text-slate-900">
                  Project Synopses &amp; Scientific Details
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Select a project below to review its full synopsis, objectives, tools, members, and key findings.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 mb-6">
                {RESEARCH_PROJECTS.map((proj) => {
                  const Icon = getProjectIcon(proj.code);
                  const isSelected = proj.id === selectedProjectId;
                  return (
                    <button
                      key={proj.id}
                      onClick={() => setSelectedProjectId(proj.id)}
                      className={`p-4 rounded-xl border text-left transition-all duration-200 cursor-pointer flex items-start gap-3 ${
                        isSelected
                          ? 'bg-white border-blue-500 shadow-md ring-2 ring-blue-500/20'
                          : 'bg-white/80 border-slate-200 hover:border-blue-300 hover:bg-white shadow-xs'
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                          isSelected ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <span
                          className={`text-[11px] font-bold uppercase tracking-wider block ${
                            isSelected ? 'text-blue-600' : 'text-slate-400'
                          }`}
                        >
                          {proj.code}
                        </span>
                        <span className="text-xs font-bold text-slate-900 line-clamp-2 leading-snug block mt-0.5">
                          {proj.title}
                        </span>
                        <span className="text-[10px] font-medium text-emerald-700 block mt-1 truncate">
                          {`Administrator: ${proj.leadResearcher}`}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Project Detail Dossier */}
              <div className="bg-white rounded-2xl border border-blue-100/90 p-6 sm:p-10 shadow-sm">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-100">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2.5 py-1 rounded bg-blue-100 text-blue-700 text-xs font-bold font-mono">
                        {activeProject.code}
                      </span>
                      <span className="px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200">
                        {activeProject.status}
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                      {activeProject.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
                      {'Domain: '}
                      <strong className="text-slate-700">{activeProject.domain}</strong>
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs shrink-0 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0">
                      <UserCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-emerald-800 block text-[10px] uppercase font-bold tracking-wider">
                        Project Administrator
                      </span>
                      <span className="font-extrabold text-slate-900 text-base">
                        {activeProject.leadResearcher}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Project Members Block */}
                <div className="mb-8 p-5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-800 mb-3">
                    <Users className="w-4 h-4 text-blue-600" />
                    <span>{`Project Members (${activeProject.members.length})`}</span>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {activeProject.members.map((member, mIdx) => (
                      <div
                        key={mIdx}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white border border-blue-200/80 shadow-2xs text-xs font-bold text-slate-800"
                      >
                        <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-[10px] font-extrabold">
                          {member.charAt(0)}
                        </span>
                        <span>{member}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <div className="mb-8">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Project Synopsis
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {activeProject.description}
                  </p>
                </div>

                {/* Objectives & Milestones */}
                <div className="mb-8">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Key Scientific Objectives
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-700">
                    {activeProject.objectives.map((obj, oIdx) => (
                      <div
                        key={oIdx}
                        className="flex items-start gap-2.5 p-3 rounded-lg bg-slate-50 border border-slate-200/60"
                      >
                        <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tools & Algorithms Stack */}
                <div className="mb-8">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Computational Architecture &amp; Tools
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.toolsUsed.map((tool, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-3 py-1 rounded-md text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200/70"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Key Findings Box */}
                <div className="p-5 rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 mb-8">
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 mb-1">
                    <Sparkles className="w-4 h-4 text-emerald-600" />
                    <span>Verified Discoveries &amp; Outcome</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                    {activeProject.keyFindings}
                  </p>
                </div>

                {/* Linked Publications CTA */}
                <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <span className="text-xs text-slate-500">
                    Want to review the peer-reviewed papers resulting from our research projects?
                  </span>
                  <button
                    onClick={onViewPublications}
                    className="px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white font-bold text-xs rounded-lg shadow-xs transition-colors cursor-pointer flex items-center gap-2"
                  >
                    <span>View Related Publications</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

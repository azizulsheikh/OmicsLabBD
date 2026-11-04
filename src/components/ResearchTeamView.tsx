import React, { useState } from 'react';
import { ArrowLeft, FlaskConical, Atom, Dna, Binary, CheckCircle2, Award, ExternalLink, Sparkles, ChevronRight } from 'lucide-react';
import { RESEARCH_PROJECTS } from '../data/researchData';
import { ResearchProject } from '../types/course';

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
  const [selectedProjectId, setSelectedProjectId] = useState<string>(() => {
    if (initialProjectSlug) {
      const match = RESEARCH_PROJECTS.find(p => p.slug === initialProjectSlug);
      if (match) return match.id;
    }
    return RESEARCH_PROJECTS[0].id;
  });

  const activeProject = RESEARCH_PROJECTS.find(p => p.id === selectedProjectId) || RESEARCH_PROJECTS[0];

  const getProjectIcon = (code: string) => {
    switch (code) {
      case 'Project 1': return Atom;
      case 'Project 2': return Dna;
      case 'Project 3': return FlaskConical;
      case 'Project 4': return Binary;
      default: return FlaskConical;
    }
  };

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
            <span>OmicsLab-bd</span>
            <span>/</span>
            <span className="text-slate-800">Research Division</span>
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
              OmicsLab-bd Research Team & Projects
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              We lead four computational investigations addressing pressing oncology, infectious disease, and neurological therapeutics challenges through open scientific collaboration.
            </p>
          </div>
        </div>

        {/* Project Selection Tabs (Project 1, 2, 3, 4) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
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
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                  isSelected ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <span className={`text-[11px] font-bold uppercase tracking-wider block ${
                    isSelected ? 'text-blue-600' : 'text-slate-400'
                  }`}>
                    {proj.code}
                  </span>
                  <span className="text-xs font-bold text-slate-900 line-clamp-1">
                    {proj.title}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Project Detail Dossier */}
        <div className="bg-white rounded-2xl border border-blue-100/90 p-6 sm:p-10 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-100">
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
                Domain: <strong className="text-slate-700">{activeProject.domain}</strong>
              </p>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs shrink-0 max-w-xs">
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Principal Investigator</span>
              <span className="font-bold text-slate-800 text-sm">{activeProject.leadResearcher}</span>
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
                <div key={oIdx} className="flex items-start gap-2.5 p-3 rounded-lg bg-slate-50 border border-slate-200/60">
                  <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                  <span>{obj}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tools & Algorithms Stack */}
          <div className="mb-8">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-2">
              Computational Architecture & Tools
            </h3>
            <div className="flex flex-wrap gap-2">
              {activeProject.toolsUsed.map((tool, tIdx) => (
                <span key={tIdx} className="px-3 py-1 rounded-md text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200/70">
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Key Findings Box */}
          <div className="p-5 rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 mb-8">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 mb-1">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>Verified Discoveries & Outcome</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
              {activeProject.keyFindings}
            </p>
          </div>

          {/* Linked Publications CTA */}
          <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-slate-500">
              Want to review the peer-reviewed papers resulting from this project?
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
  );
};

import React, { useState } from 'react';
import { Target, Compass, Eye, CheckCircle2, Award, BookOpen, ChevronDown } from 'lucide-react';

export const OverviewSection: React.FC = () => {
  // Active expandable panel (defaults to 'about', clicking the active button toggles or switches)
  const [activeTab, setActiveTab] = useState<'about' | 'mission' | 'vision'>('about');

  return (
    <section className="py-16 md:py-20 bg-white border-b border-blue-100/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-200/80 mb-2">
            <Compass className="w-3.5 h-3.5 text-blue-600" />
            <span>Institutional Framework</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Overview
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Explore our foundational identity, research mandate, and strategic roadmap.
          </p>
        </div>

        {/* 3 Horizontal Trigger Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-8">
          {/* 1. About Button */}
          <button
            onClick={() => setActiveTab('about')}
            className={`px-7 py-3 rounded-xl font-bold text-sm transition-all duration-200 flex items-center gap-2 cursor-pointer shadow-xs ${
              activeTab === 'about'
                ? 'bg-blue-600 text-white shadow-md ring-2 ring-blue-600/20'
                : 'bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-700 border border-slate-200/80'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>About</span>
          </button>

          {/* 2. Mission Button */}
          <button
            onClick={() => setActiveTab('mission')}
            className={`px-7 py-3 rounded-xl font-bold text-sm transition-all duration-200 flex items-center gap-2 cursor-pointer shadow-xs ${
              activeTab === 'mission'
                ? 'bg-green-600 text-white shadow-md ring-2 ring-green-600/20'
                : 'bg-slate-100 text-slate-700 hover:bg-green-50 hover:text-green-700 border border-slate-200/80'
            }`}
          >
            <Target className="w-4 h-4" />
            <span>Mission</span>
          </button>

          {/* 3. Vision Button */}
          <button
            onClick={() => setActiveTab('vision')}
            className={`px-7 py-3 rounded-xl font-bold text-sm transition-all duration-200 flex items-center gap-2 cursor-pointer shadow-xs ${
              activeTab === 'vision'
                ? 'bg-emerald-700 text-white shadow-md ring-2 ring-emerald-700/20'
                : 'bg-slate-100 text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 border border-slate-200/80'
            }`}
          >
            <Eye className="w-4 h-4" />
            <span>Vision</span>
          </button>
        </div>

        {/* Expandable Content Container with Smooth Transitions */}
        <div className="max-w-4xl mx-auto transition-all duration-300">
          
          {/* ================= ABOUT SECTION ================= */}
          {activeTab === 'about' && (
            <div className="bg-gradient-to-br from-blue-50/50 via-white to-slate-50 rounded-2xl border border-blue-200/80 p-6 sm:p-10 shadow-sm animate-in fade-in slide-in-from-top-2 duration-250">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">About OmicsLab-bd</h3>
                  <p className="text-xs text-blue-600 font-semibold">Center for Computational Biotechnology & Drug Discovery</p>
                </div>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed mb-6">
                <strong>OmicsLab-bd</strong> is a pioneering scientific training, computational biology, and research initiative established in Bangladesh. We specialize in transforming biological, pharmacological, and genomic datasets into actionable therapeutic insights through cutting-edge in silico tools.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-blue-100 text-xs text-slate-700">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>Interactive dry-lab training in CADD, DFT quantum chemistry, and RNA-Seq.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>Real manuscript writing & scientific publication mentoring for learners.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>Access to high-performance computing clusters and cloud pipelines.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>Network of 750+ researchers across universities and pharmacy institutes.</span>
                </div>
              </div>
            </div>
          )}

          {/* ================= MISSION SECTION ================= */}
          {activeTab === 'mission' && (
            <div className="bg-gradient-to-br from-green-50/50 via-white to-slate-50 rounded-2xl border border-green-200/80 p-6 sm:p-10 shadow-sm animate-in fade-in slide-in-from-top-2 duration-250">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-green-100 text-green-700 flex items-center justify-center">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Our Core Mission</h3>
                  <p className="text-xs text-green-700 font-semibold">Democratizing Advanced Computational Science</p>
                </div>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed mb-6">
                Our mission is to eliminate geographical, financial, and infrastructural barriers in biomedical research. We provide university students, clinical researchers, and faculties with rigorous, affordable, and practical education in bioinformatics and computer-aided drug design.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-green-100 text-xs text-slate-700">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                  <span>Cultivate world-class computational researchers ready for international Ph.D. fellowships.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                  <span>Discover novel therapeutic leads against oncology and viral targets from South Asian biodiversity.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                  <span>Foster interdisciplinary collaboration between pharmacists, biochemists, and computer scientists.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                  <span>Maintain 100% data reproducibility and publication integrity in all research outputs.</span>
                </div>
              </div>
            </div>
          )}

          {/* ================= VISION SECTION ================= */}
          {activeTab === 'vision' && (
            <div className="bg-gradient-to-br from-emerald-50/50 via-white to-slate-50 rounded-2xl border border-emerald-200/80 p-6 sm:p-10 shadow-sm animate-in fade-in slide-in-from-top-2 duration-250">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <Eye className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Our Strategic Vision</h3>
                  <p className="text-xs text-emerald-700 font-semibold">South Asia’s Leading Hub for In Silico Discovery</p>
                </div>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed mb-6">
                To establish Bangladesh as a globally recognized powerhouse for computational multi-omics and AI-driven drug discovery, bridging laboratory research with clinical breakthroughs for global health solutions.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-emerald-100 text-xs text-slate-700">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Build Bangladesh’s first dedicated Open-Source Phytochemical Chemical Space Database.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Accelerate pre-clinical drug hit-to-lead pipelines from years to weeks.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Produce 100+ peer-reviewed Q1/Q2 research papers co-authored with student researchers.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Establish collaborative academic exchange with premier European and North American institutions.</span>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};

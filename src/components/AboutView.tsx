import React from 'react';
import { ArrowLeft, CheckCircle2, Award, BookOpen, Compass, Shield } from 'lucide-react';

interface AboutViewProps {
  onBack: () => void;
  onExploreCourses: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onBack, onExploreCourses }) => {
  return (
    <div className="bg-slate-50 min-h-screen py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-6 mb-8 border-b border-blue-100 flex items-center justify-between">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
        </div>

        {/* Hero */}
        <div className="bg-white rounded-2xl p-8 sm:p-12 border border-blue-100 shadow-sm mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-200 mb-4">
            <Award className="w-3.5 h-3.5 text-blue-600" />
            <span>Our Founding Mission</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            OmicsLab-BD: Computational Biology &amp; Bioinformatics Training
          </h1>
          <p className="text-base text-slate-600 leading-relaxed max-w-3xl mb-8">
            OmicsLab-BD is a research-driven bioinformatics platform in Bangladesh bridging
            classroom theory with practical dry-lab execution across Computer-Aided Drug Design
            (CADD), Density Functional Theory (DFT), Network Pharmacology, Cancer Bioinformatics,
            and AI-driven Vaccine Design.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-100">
            <div>
              <div className="text-3xl font-extrabold text-green-600 tabular-nums">98+</div>
              <div className="text-xs font-bold text-slate-900 mt-1">Participants Trained</div>
              <div className="text-[11px] text-slate-500">Across Batch 01–03 cohorts, with Batch 04–06 ongoing.</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-blue-600 tabular-nums">5</div>
              <div className="text-xs font-bold text-slate-900 mt-1">Peer-Reviewed Papers</div>
              <div className="text-[11px] text-slate-500">Published in international scientific journals in 2026.</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-emerald-600 tabular-nums">17</div>
              <div className="text-xs font-bold text-slate-900 mt-1">Research Team Members</div>
              <div className="text-[11px] text-slate-500">Collaborating across 5 ongoing computational projects.</div>
            </div>
          </div>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-xl border border-blue-100 shadow-xs">
            <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center mb-4">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-2">Hands-On Pipelines</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every cohort teaches reproducible end-to-end workflows covering phytochemical curation, protein standardization, molecular docking, MD concepts, and DFT.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-blue-100 shadow-xs">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-2">Scientific Rigor</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Training emphasizes transparent method reporting, validated bioinformatic parameterization, and ethical peer-reviewed manuscript preparation.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-blue-100 shadow-xs">
            <div className="w-10 h-10 rounded-lg bg-green-100 text-green-600 flex items-center justify-center mb-4">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-2">Research Mentorship</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              High-performing learners are invited into OmicsLab-BD research teams to co-author real computational investigations across oncology and pharmacology.
            </p>
          </div>
        </div>

        <div className="text-center bg-blue-50/70 p-8 rounded-2xl border border-blue-200">
          <h2 className="text-xl font-bold text-slate-900 mb-2">
            Ready to Start Computational Research?
          </h2>
          <p className="text-xs text-slate-600 mb-5">
            Explore our current ongoing cohorts and practical bioinformatics training modules.
          </p>
          <button
            onClick={onExploreCourses}
            className="px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg text-xs shadow-xs transition-colors cursor-pointer"
          >
            Explore Open Cohorts
          </button>
        </div>
      </div>
    </div>
  );
};

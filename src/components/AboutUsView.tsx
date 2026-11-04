import React from 'react';
import { ArrowLeft, BookOpen, Target, Eye, Award, CheckCircle2, FlaskConical, Dna, Users, Shield } from 'lucide-react';

interface AboutUsViewProps {
  onBack: () => void;
  onExploreCourses: () => void;
  onExploreResearch: () => void;
}

export const AboutUsView: React.FC<AboutUsViewProps> = ({
  onBack,
  onExploreCourses,
  onExploreResearch
}) => {
  return (
    <div className="bg-slate-50 min-h-screen py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb */}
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
            <span className="text-slate-800">About Us</span>
          </div>
        </div>

        {/* Hero Section */}
        <div className="bg-white rounded-2xl p-8 sm:p-12 border border-blue-100 shadow-xs mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-200 mb-4">
            <Award className="w-3.5 h-3.5 text-blue-600" />
            <span>Center for Computational Biology & Drug Discovery</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            About OmicsLab-bd
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl mb-8">
            Founded by <strong>Abdul Kuddus (B.Pharm, M.Pharm)</strong> and <strong>Sajib Ghosh (B.Pharm, M.Pharm)</strong>, OmicsLab-bd bridges the gap between molecular biology and high-performance computational modeling. We equip students, pharmacy graduates, and bio-researchers with the exact dry-lab capabilities needed to publish in top international SCI/Scopus indexed journals.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-100">
            <div>
              <div className="text-3xl font-extrabold text-green-600 tabular-nums">750+</div>
              <div className="text-xs font-bold text-slate-900 mt-1">Researchers Trained</div>
              <div className="text-[11px] text-slate-500">Across 6 specialized cohorts in Bangladesh & abroad.</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-blue-600 tabular-nums">14+</div>
              <div className="text-xs font-bold text-slate-900 mt-1">Peer-Reviewed Papers</div>
              <div className="text-[11px] text-slate-500">Published in Frontiers, Nature Scientific Reports, etc.</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-emerald-600 tabular-nums">100%</div>
              <div className="text-xs font-bold text-slate-900 mt-1">Live Hands-on Labs</div>
              <div className="text-[11px] text-slate-500">Zero pre-recorded theory; direct pipeline execution.</div>
            </div>
          </div>
        </div>

        {/* Mission & Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          {/* Mission */}
          <div className="bg-white p-8 rounded-2xl border border-green-200/80 shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-green-100 text-green-700 flex items-center justify-center mb-4">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Our Mission</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              To democratize cutting-edge bioinformatics and rational drug discovery tools for South Asian scholars, enabling high-impact discoveries from home laptops without relying on multimillion-dollar wet-lab infrastructure.
            </p>
            <ul className="space-y-2 text-xs text-slate-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <span>Hands-on mastery over CADD, DFT, and RNA-Seq pipelines</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <span>Publication-grade mentoring from dataset to peer review</span>
              </li>
            </ul>
          </div>

          {/* Vision */}
          <div className="bg-white p-8 rounded-2xl border border-blue-200/80 shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mb-4">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Our Vision</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              To position Bangladesh as a globally recognized computational bioinformatics hub, translating regional natural biodiversity into novel therapeutic candidates for global health challenges.
            </p>
            <ul className="space-y-2 text-xs text-slate-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
                <span>Creating open-source chemical space repositories</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
                <span>Mentoring students into funded international Ph.D. scholarships</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Founding Principles */}
        <div className="bg-white p-8 rounded-2xl border border-slate-200 mb-10">
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 text-emerald-600" />
            <span>Academic Integrity & Reproducibility Standards</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-600">
            <div>
              <h4 className="font-bold text-slate-900 text-sm mb-1">Authentic Parameterization</h4>
              <p className="leading-relaxed">
                All molecular docking grid coordinates, force field selections (OPLS, CHARMM), and DFT functional models (B3LYP) are taught with stringent biophysical justification.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm mb-1">Open-Source Code</h4>
              <p className="leading-relaxed">
                We advocate for reproducible science. Students receive documented Python and R scripts to automate their analyses with full version tracking.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm mb-1">Ethical Publication Practice</h4>
              <p className="leading-relaxed">
                We strictly oppose predatory publishing. All OmicsLab-bd research output is targeted exclusively at established Clarivate and PubMed indexed journals.
              </p>
            </div>
          </div>
        </div>

        {/* Action Callouts */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-8 rounded-2xl bg-gradient-to-r from-blue-600 to-green-600 text-white">
          <div>
            <h3 className="text-xl font-bold mb-1">Join the Next Live Training Cohort</h3>
            <p className="text-xs text-blue-100">Seats are limited to 25 researchers per group to ensure 1-on-1 mentorship.</p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onExploreCourses}
              className="px-5 py-2.5 bg-white text-green-700 hover:bg-slate-100 font-bold text-xs rounded-lg transition-colors cursor-pointer shadow-xs"
            >
              Explore Courses
            </button>
            <button
              onClick={onExploreResearch}
              className="px-5 py-2.5 bg-black/20 hover:bg-black/30 text-white border border-white/30 font-bold text-xs rounded-lg transition-colors cursor-pointer"
            >
              Research Projects
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

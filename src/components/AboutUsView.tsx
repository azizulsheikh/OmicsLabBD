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
            <span>OmicsLab-BD</span>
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
            About OmicsLab-BD
          </h1>

          <div className="space-y-4 max-w-3xl mb-8 text-base sm:text-lg text-slate-600 leading-relaxed">
            <p>
              <strong>OmicsLab-BD</strong> is a research-driven educational platform committed to advancing knowledge and practical expertise in bioinformatics, computational biology, and drug discovery.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We specialize in delivering hands-on, research-oriented training in Computer-Aided Drug Design (CADD) and DFT, Network Pharmacology and System Biology, Cancer Bioinformatics, RNA-seq Data Analysis, and Artificial Intelligence in Bioinformatics Research. Through practical learning and real-world research applications, we aim to equip aspiring researchers and professionals with the skills to explore scientific challenges and contribute to innovation.
            </p>
            <div className="inline-block px-3.5 py-1.5 rounded-lg bg-blue-50 border border-blue-200 text-blue-700 font-extrabold text-xs sm:text-sm tracking-wider uppercase">
              Unlock. Explore. Discover.
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-100">
            <div>
              <div className="text-3xl font-extrabold text-green-600 tabular-nums">98+</div>
              <div className="text-xs font-bold text-slate-900 mt-1">Participants Trained</div>
              <div className="text-[11px] text-slate-500">Across Batch 01–03 cohorts, with Batch 04–06 ongoing.</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-blue-600 tabular-nums">5</div>
              <div className="text-xs font-bold text-slate-900 mt-1">Peer-Reviewed Papers</div>
              <div className="text-[11px] text-slate-500">Published in international peer-reviewed journals (2026).</div>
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
            <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              <p>
                To make advanced computational research education accessible through practical, hands-on, and research-driven training. We strive to empower students, aspiring researchers, and professionals with the knowledge, technical skills, and scientific mindset needed to address complex Biomedical challenges.
              </p>
              <p>
                Beyond training, we identify promising learners from each batch through performance-based assignment evaluations and provide selected participants with opportunities to join our ongoing research projects, gain collaborative research experience, and contribute to scientific publications.
              </p>
              <p className="font-semibold text-slate-800">
                We are committed to bridging the gap between theoretical knowledge and real-world Bioinformatics research, transforming learners into skilled and independent researchers.
              </p>
            </div>
            <ul className="space-y-2 text-xs text-slate-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <span>Practical, hands-on, and research-driven computational education</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <span>Assignment evaluations linking top learners to live publications</span>
              </li>
            </ul>
          </div>

          {/* Vision */}
          <div className="bg-white p-8 rounded-2xl border border-blue-200/80 shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mb-4">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Our Vision</h3>
            <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              <p>
                To establish OmicsLab-BD as a recognized platform for advancing Bioinformatics research and fostering a globally connected community of skilled researchers, innovators, and scientific thinkers.
              </p>
              <p>
                We aspire to create an ecosystem where knowledge transcends traditional learning, enabling individuals to transform scientific curiosity into meaningful research, innovative solutions, and valuable scientific contributions. By promoting research excellence, interdisciplinary collaboration, and continuous skill development, we aim to empower the next generation of researchers to address emerging challenges in biomedical and pharmaceutical sciences.
              </p>
              <p className="font-semibold text-blue-900">
                We envision a future where learning leads to research, research drives innovation, and innovation contributes to scientific advancement and global impact.
              </p>
            </div>
            <ul className="space-y-2 text-xs text-slate-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
                <span>Advancing bioinformatics research & building a global research community</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
                <span>Translating scientific curiosity into research, innovation, and publications</span>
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
                We strictly oppose predatory publishing. All OmicsLab-BD research output is targeted exclusively at established Clarivate and PubMed indexed journals.
              </p>
            </div>
          </div>
        </div>

        {/* Action Callouts */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-8 rounded-2xl bg-gradient-to-r from-blue-600 to-green-600 text-white">
          <div>
            <h3 className="text-xl font-bold mb-1">Join the Next Live Training Cohort</h3>
            <p className="text-xs text-blue-100">Cohort seats are capped for personalized 1-on-1 mentorship.</p>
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

import React from 'react';
import { Quote, Award, GraduationCap, Sparkles } from 'lucide-react';

const FOUNDER_RESEARCH_AREAS = [
  {
    label: 'Molecular Biology',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200/80',
    dotClass: 'bg-emerald-500'
  },
  {
    label: 'Transcriptomics & Bioinformatics',
    badgeClass: 'bg-blue-50 text-blue-800 border-blue-200/80',
    dotClass: 'bg-blue-500'
  },
  {
    label: 'AI-Driven Drug Discovery',
    badgeClass: 'bg-indigo-50 text-indigo-800 border-indigo-200/80',
    dotClass: 'bg-indigo-500'
  },
  {
    label: 'Network Pharmacology',
    badgeClass: 'bg-teal-50 text-teal-800 border-teal-200/80',
    dotClass: 'bg-teal-500'
  },
  {
    label: 'Cancer Bioinformatics',
    badgeClass: 'bg-cyan-50 text-cyan-800 border-cyan-200/80',
    dotClass: 'bg-cyan-500'
  }
];

const COFOUNDER_RESEARCH_AREAS = [
  {
    label: 'Molecular Pharmacology',
    badgeClass: 'bg-blue-50 text-blue-800 border-blue-200/80',
    dotClass: 'bg-blue-500'
  },
  {
    label: 'Cancer Biology',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200/80',
    dotClass: 'bg-emerald-500'
  },
  {
    label: 'RNA-Seq',
    badgeClass: 'bg-indigo-50 text-indigo-800 border-indigo-200/80',
    dotClass: 'bg-indigo-500'
  },
  {
    label: 'Bioinformatics',
    badgeClass: 'bg-teal-50 text-teal-800 border-teal-200/80',
    dotClass: 'bg-teal-500'
  },
  {
    label: 'CADD & Molecular Dynamics',
    badgeClass: 'bg-sky-50 text-sky-800 border-sky-200/80',
    dotClass: 'bg-sky-500'
  }
];

export const LeadershipSection: React.FC = () => {
  const founderName = 'Ruhul Kuddus Shiddiky';
  const coFounderName = 'Sajib Ghosh';

  return (
    <section className="py-16 md:py-20 bg-slate-50/70 border-b border-blue-100/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Leadership & Vision</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Founder & Co-Founder Messages
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Driving computational biotechnology, rational drug discovery, and dry-lab innovation in Bangladesh.
          </p>
        </div>

        {/* Two-Column Symmetric Profile Cards (Stacked on Mobile) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">

          {/* ================= CARD 1: FOUNDER ================= */}
          <div className="flex flex-col justify-between bg-white rounded-2xl border border-blue-100 shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden p-6 sm:p-8">
            <div>
              {/* Profile Top: Avatar & Role Badge */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 mb-6 text-center sm:text-left">
                {/* Photo / Avatar */}
                <div className="relative group/avatar shrink-0">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-white overflow-hidden flex items-center justify-center shadow-md border-2 border-emerald-200">
                    <img
                      src="/assets/aistudio/IMG-20261102-WA0017_d3c0a3fb.jpg"
                      alt={founderName}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center border-2 border-white shadow-xs">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  {/* Role Badge */}
                  <div className="flex items-center justify-center sm:justify-start gap-2 mb-1.5">
                    <span className="inline-flex items-center px-3 py-1 rounded-md text-xs font-bold bg-green-600 text-white shadow-xs">
                      Founder
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">
                      OmicsLab-BD
                    </span>
                  </div>

                  {/* Name */}
                  <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                      {founderName}
                    </h3>
                  </div>

                  {/* Credentials */}
                  <div className="text-sm font-semibold text-blue-700 mb-1.5">
                    B.Pharm, M.Pharm, RU
                  </div>
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-2.5">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200/80">
                      <Award className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span>1st Class (3rd) B.Pharm</span>
                    </span>
                  </div>

                  {/* Research Area Chips */}
                  <div className="mt-2 pt-2.5 border-t border-slate-100">
                    <div className="flex items-center justify-center sm:justify-start gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700 mb-2">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Research Area</span>
                    </div>
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
                      {FOUNDER_RESEARCH_AREAS.map((area) => (
                        <span
                          key={area.label}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold border shadow-2xs ${area.badgeClass}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${area.dotClass}`}></span>
                          {area.label}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Speech Box: Dedicated message container at the bottom */}
            <div className="rounded-xl bg-gradient-to-br from-green-50/70 to-emerald-50/40 border border-green-200/80 p-5 relative flex-1 flex flex-col justify-center">
              <Quote className="w-6 h-6 text-green-600/30 absolute top-3 right-4 pointer-events-none" />
              <div className="text-xs font-bold uppercase tracking-wider text-green-800 mb-2.5 flex items-center gap-1.5">
                <span>A Message from the Founder</span>
              </div>
              <div className="text-xs sm:text-[13px] text-slate-700 leading-relaxed italic space-y-2.5">
                <p>
                  "At OmicsLab-BD, I believe scientific potential should never be limited by access to resources or opportunities.
                </p>
                <p>
                  My research interests lie in Network Pharmacology, Cancer Genomics, Ethnopharmacological Systems Biology, Target Deconvolution, and Multi-omics Oncology. Through OmicsLab-BD, my vision is to make computational research more accessible to aspiring scientists in Bangladesh by providing practical, research-driven training and meaningful mentorship.
                </p>
                <p>
                  We go beyond teaching tools and software. We emphasize scientific reasoning, biological interpretation, reproducible workflows, and publication-oriented research practices."
                </p>
              </div>
            </div>
          </div>

          {/* ================= CARD 2: CO-FOUNDER ================= */}
          <div className="flex flex-col justify-between bg-white rounded-2xl border border-blue-100 shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden p-6 sm:p-8">
            <div>
              {/* Profile Top: Avatar & Role Badge */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 mb-6 text-center sm:text-left">
                {/* Photo / Avatar */}
                <div className="relative group/avatar shrink-0">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-white overflow-hidden flex items-center justify-center shadow-md border-2 border-blue-200">
                    <img
                      src="/assets/aistudio/IMG-20261102-WA0015_43bd25fe.jpg"
                      alt={coFounderName}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center border-2 border-white shadow-xs">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  {/* Role Badge */}
                  <div className="flex items-center justify-center sm:justify-start gap-2 mb-1.5">
                    <span className="inline-flex items-center px-3 py-1 rounded-md text-xs font-bold bg-blue-600 text-white shadow-xs">
                      Co-Founder
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">
                      OmicsLab-BD
                    </span>
                  </div>

                  {/* Name */}
                  <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                      {coFounderName}
                    </h3>
                  </div>

                  {/* Credentials */}
                  <div className="text-sm font-semibold text-blue-700 mb-1.5">
                    B.Pharm, M.Pharm, University of Rajshahi
                  </div>
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1.5">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200/80">
                      <Award className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span>1st Class (2nd) B.Pharm</span>
                    </span>
                  </div>
                  <div className="text-[11px] font-medium text-slate-500 mb-2.5">
                    Lead Faculty in CADD, Quantum DFT &amp; Molecular Dynamics
                  </div>

                  {/* Research Area Chips */}
                  <div className="mt-2 pt-2.5 border-t border-slate-100">
                    <div className="flex items-center justify-center sm:justify-start gap-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-700 mb-2">
                      <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                      <span>Research Area</span>
                    </div>
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
                      {COFOUNDER_RESEARCH_AREAS.map((area) => (
                        <span
                          key={area.label}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold border shadow-2xs ${area.badgeClass}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${area.dotClass}`}></span>
                          {area.label}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Speech Box: Dedicated message container at the bottom */}
            <div className="rounded-xl bg-gradient-to-br from-blue-50/70 to-sky-50/40 border border-blue-200/80 p-5 relative flex-1 flex flex-col justify-center">
              <Quote className="w-6 h-6 text-blue-600/30 absolute top-3 right-4 pointer-events-none" />
              <div className="text-xs font-bold uppercase tracking-wider text-blue-800 mb-2.5 flex items-center gap-1.5">
                <span>Message from the Co-Founder</span>
              </div>
              <div className="text-xs sm:text-[13px] text-slate-700 leading-relaxed italic">
                <p>
                  "Computational chemistry and molecular dynamics allow us to peer into protein-ligand interactions at sub-angstrom resolution. At OmicsLab-BD, our primary emphasis is on hands-on rigor: every participant learns how to troubleshoot real simulation parameters, interpret DFT eigenvalues, and present publishable figures."
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

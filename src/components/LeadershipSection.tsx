import React, { useState } from 'react';
import { Quote, Award, Mail, GraduationCap, Edit3, Check, Sparkles } from 'lucide-react';

export const LeadershipSection: React.FC = () => {
  // Support editable fields if needed as requested by spec ("Name: Abdul Kuddus (editable placeholder)")
  const [founderName, setFounderName] = useState('Abdul Kuddus');
  const [coFounderName, setCoFounderName] = useState('Sajib Ghosh');
  const [isEditingFounder, setIsEditingFounder] = useState(false);
  const [isEditingCoFounder, setIsEditingCoFounder] = useState(false);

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

        {/* Two-Column Side-by-Side Profile Cards (Stacked on Mobile) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* ================= CARD 1: FOUNDER ================= */}
          <div className="flex flex-col justify-between bg-white rounded-2xl border border-blue-100 shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden p-6 sm:p-8">
            <div>
              {/* Profile Top: Avatar Placeholder & Role Badge */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 mb-6 text-center sm:text-left">
                {/* Photo / Avatar Placeholder */}
                <div className="relative group/avatar">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-tr from-emerald-600 via-teal-600 to-blue-700 text-white font-extrabold text-3xl flex items-center justify-center shadow-md border-2 border-emerald-100 shrink-0">
                    AK
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center border-2 border-white shadow-xs">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                </div>

                <div className="flex-1">
                  {/* Role Badge */}
                  <div className="flex items-center justify-center sm:justify-start gap-2 mb-1.5">
                    <span className="inline-flex items-center px-3 py-1 rounded-md text-xs font-bold bg-green-600 text-white shadow-xs">
                      Founder
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">
                      OmicsLab-bd
                    </span>
                  </div>

                  {/* Name (with inline edit capability) */}
                  <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                    {isEditingFounder ? (
                      <div className="flex items-center gap-1.5">
                        <input
                          type="text"
                          value={founderName}
                          onChange={(e) => setFounderName(e.target.value)}
                          className="px-2 py-1 text-base font-bold border border-blue-400 rounded focus:outline-none"
                          autoFocus
                        />
                        <button
                          onClick={() => setIsEditingFounder(false)}
                          className="p-1 text-emerald-600 hover:text-emerald-800"
                          title="Save Name"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                          {founderName}
                        </h3>
                        <button
                          onClick={() => setIsEditingFounder(true)}
                          className="text-slate-400 hover:text-blue-600 transition-colors"
                          title="Edit Name"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Credentials */}
                  <div className="text-sm font-semibold text-blue-700 mb-1">
                    B.Pharm, M.Pharm
                  </div>
                  <div className="text-xs text-slate-500">
                    Lead Researcher in Network Pharmacology & Cancer Genomics
                  </div>
                </div>
              </div>

              {/* Bio Highlights */}
              <p className="text-xs text-slate-600 leading-relaxed mb-6">
                Specializing in ethnopharmacological systems biology, target deconvolution, and multi-omics oncology.
                Dedicated to mentoring students and emerging scientists in publication-grade research methodology.
              </p>
            </div>

            {/* Speech Box: Dedicated message container at the bottom */}
            <div className="rounded-xl bg-gradient-to-br from-green-50/70 to-emerald-50/40 border border-green-200/80 p-5 relative">
              <Quote className="w-6 h-6 text-green-600/30 absolute top-3 right-4 pointer-events-none" />
              <div className="text-[11px] font-bold uppercase tracking-wider text-green-800 mb-1 flex items-center gap-1.5">
                <span>Message from the Founder</span>
              </div>
              <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed italic">
                "Our mission at OmicsLab-bd is to empower every curious life-science learner in Bangladesh with world-class dry-lab tools. We believe that lack of wet-lab funding should never halt scientific breakthrough. By mastering computational biology, our students produce real, high-impact scientific discoveries."
              </p>
            </div>
          </div>

          {/* ================= CARD 2: CO-FOUNDER ================= */}
          <div className="flex flex-col justify-between bg-white rounded-2xl border border-blue-100 shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden p-6 sm:p-8">
            <div>
              {/* Profile Top: Avatar Placeholder & Role Badge */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 mb-6 text-center sm:text-left">
                {/* Photo / Avatar Placeholder */}
                <div className="relative group/avatar">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-tr from-blue-700 via-indigo-600 to-sky-600 text-white font-extrabold text-3xl flex items-center justify-center shadow-md border-2 border-blue-100 shrink-0">
                    SG
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center border-2 border-white shadow-xs">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                </div>

                <div className="flex-1">
                  {/* Role Badge */}
                  <div className="flex items-center justify-center sm:justify-start gap-2 mb-1.5">
                    <span className="inline-flex items-center px-3 py-1 rounded-md text-xs font-bold bg-blue-600 text-white shadow-xs">
                      Co-Founder
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">
                      OmicsLab-bd
                    </span>
                  </div>

                  {/* Name (with inline edit capability) */}
                  <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                    {isEditingCoFounder ? (
                      <div className="flex items-center gap-1.5">
                        <input
                          type="text"
                          value={coFounderName}
                          onChange={(e) => setCoFounderName(e.target.value)}
                          className="px-2 py-1 text-base font-bold border border-blue-400 rounded focus:outline-none"
                          autoFocus
                        />
                        <button
                          onClick={() => setIsEditingCoFounder(false)}
                          className="p-1 text-blue-600 hover:text-blue-800"
                          title="Save Name"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                          {coFounderName}
                        </h3>
                        <button
                          onClick={() => setIsEditingCoFounder(true)}
                          className="text-slate-400 hover:text-blue-600 transition-colors"
                          title="Edit Name"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Credentials */}
                  <div className="text-sm font-semibold text-blue-700 mb-1">
                    B.Pharm, M.Pharm
                  </div>
                  <div className="text-xs text-slate-500">
                    Lead Faculty in CADD, Quantum DFT & Molecular Dynamics
                  </div>
                </div>
              </div>

              {/* Bio Highlights */}
              <p className="text-xs text-slate-600 leading-relaxed mb-6">
                Specializing in structure-based rational inhibitor design, frontier molecular orbital calculations, and GROMACS trajectory dynamics.
                Author of numerous Q1 publications in computational biophysics and medicinal chemistry.
              </p>
            </div>

            {/* Speech Box: Dedicated message container at the bottom */}
            <div className="rounded-xl bg-gradient-to-br from-blue-50/70 to-sky-50/40 border border-blue-200/80 p-5 relative">
              <Quote className="w-6 h-6 text-blue-600/30 absolute top-3 right-4 pointer-events-none" />
              <div className="text-[11px] font-bold uppercase tracking-wider text-blue-800 mb-1 flex items-center gap-1.5">
                <span>Message from the Co-Founder</span>
              </div>
              <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed italic">
                "Computational chemistry and molecular dynamics allow us to peer into protein-ligand interactions at sub-angstrom resolution. At OmicsLab-bd, our primary emphasis is on hands-on rigor: every participant learns how to troubleshoot real simulation parameters, interpret DFT eigenvalues, and present publishable figures."
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

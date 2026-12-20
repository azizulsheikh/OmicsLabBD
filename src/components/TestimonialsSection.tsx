import React from 'react';
import { Star, Quote, CheckCircle } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      id: 't1',
      name: 'Md Shahriar Shuvo',
      role: 'Department of Pharmacy, University of Rajshahi',
      avatarInitial: 'M',
      courseTaken: 'Batch 01 — CADD & Network Pharmacology',
      quote:
        'The hands-on docking, network pharmacology, and pan-cancer bioinformatics sessions bridged classroom theory with real computational manuscript preparation.',
      outcome: 'Active Member — Project 03 & Project 04',
      rating: 5
    },
    {
      id: 't2',
      name: 'Tithipriya Debnath',
      role: 'Biochemistry & Molecular Biology, University of Rajshahi',
      avatarInitial: 'T',
      courseTaken: 'Batch 01 — Bioinformatics & Systems Biology',
      quote:
        'Working directly on target curation, protein–ligand interaction analysis, and pathway enrichment gave me the confidence to contribute to ongoing multi-author research.',
      outcome: 'Active Member — Project 03 & Project 04',
      rating: 5
    },
    {
      id: 't3',
      name: 'Marina Yesmin',
      role: 'Department of Pharmacy, Manarat International University',
      avatarInitial: 'M',
      courseTaken: 'Advanced CADD & Drug Discovery',
      quote:
        'From phytochemical library curation to microarray differential expression analysis, OmicsLab-BD mentorship focuses strictly on reproducible scientific workflows.',
      outcome: 'Active Member — Project 05',
      rating: 5
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-white border-b border-blue-100/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200 mb-3">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>Cohort &amp; Research Outcomes</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            From Live Training to Research Teams
          </h2>
          <p className="text-slate-600 mt-2 text-sm sm:text-base">
            98+ participants across Batch 01–03 have trained with OmicsLab-BD, with top learners advancing into collaborative research projects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="flex flex-col justify-between p-6 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:border-blue-300 hover:shadow-md transition-all duration-200"
            >
              <div>
                {/* Rating stars */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-sm text-slate-700 leading-relaxed italic mb-6">
                  "{t.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200/80">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-sm shrink-0">
                    {t.avatarInitial}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{t.name}</h4>
                    <p className="text-[11px] text-slate-500">{t.role}</p>
                  </div>
                </div>
                <div className="mt-2 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200/60 inline-block">
                  ✓ {t.outcome}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

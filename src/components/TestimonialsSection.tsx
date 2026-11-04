import React from 'react';
import { Star, Quote, CheckCircle } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      id: 't1',
      name: 'David Lindqvist',
      role: 'Senior Data Analyst at Vattenfall',
      avatarInitial: 'D',
      courseTaken: 'Applied Data Science & Machine Learning',
      quote:
        'The live Bayesian inference labs were a breakthrough. Dr. Sarah Chen tore apart real model drift cases from production. Within two months of graduating, I led our team’s demand forecasting overhaul.',
      outcome: 'Promoted to Lead Analyst within 4 months',
      rating: 5
    },
    {
      id: 't2',
      name: 'Maya Patel',
      role: 'Full-Stack Software Engineer at Klarna',
      avatarInitial: 'M',
      courseTaken: 'Modern Full-Stack with Next.js',
      quote:
        'Most bootcamps teach surface-level syntax. StatX Academy’s Next.js App Router and Server Action architecture sessions actually prepared me for production-scale micro-frontends.',
      outcome: 'Secured Senior Developer position',
      rating: 5
    },
    {
      id: 't3',
      name: 'Carlos Mendez',
      role: 'VP of Finance & Analytics at Kinetix',
      avatarInitial: 'C',
      courseTaken: 'Executive Business Intelligence',
      quote:
        'Elena’s cohort taught me how to present quantitative risk to board members with zero clutter. The retention triangle model we built in class is now our core reporting standard.',
      outcome: 'Built company-wide KPI deck',
      rating: 5
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-white border-b border-blue-100/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200 mb-3">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>Verified Student Outcomes</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Hear from Ambitious Professionals
          </h2>
          <p className="text-slate-600 mt-2 text-sm sm:text-base">
            Over 500 working engineers, analysts, and founders have leveled up through StatX Academy live cohorts.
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

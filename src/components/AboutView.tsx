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
            StatX Academy: High-Velocity Technical Education
          </h1>
          <p className="text-base text-slate-600 leading-relaxed max-w-3xl mb-8">
            Traditional computer science programs are often years behind industry architecture,
            while self-paced video libraries suffer from a 90% abandonment rate. StatX Academy
            was built to bridge this gap: cohort-based, live mentorship with small class sizes,
            rigorous real-world capstones, and uncompromising technical clarity.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-100">
            <div>
              <div className="text-3xl font-extrabold text-green-600 tabular-nums">100%</div>
              <div className="text-xs font-bold text-slate-900 mt-1">Live Faculty Led</div>
              <div className="text-[11px] text-slate-500">Zero pre-recorded lectures; real interactive sessions.</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-blue-600 tabular-nums">25:1</div>
              <div className="text-xs font-bold text-slate-900 mt-1">Max Student-to-Mentor Ratio</div>
              <div className="text-[11px] text-slate-500">Every learner receives personalized feedback.</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-emerald-600 tabular-nums">98%</div>
              <div className="text-xs font-bold text-slate-900 mt-1">Cohort Completion</div>
              <div className="text-[11px] text-slate-500">Built-in peer accountability and weekly milestones.</div>
            </div>
          </div>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-xl border border-blue-100 shadow-xs">
            <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center mb-4">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-2">Curriculum Excellence</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Curricula are updated quarterly in direct consultation with engineering managers from top tech companies to ensure alignment with production tech stacks.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-blue-100 shadow-xs">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-2">Production Rigor</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Students do not build toy to-do apps. Capstones involve distributed databases, container orchestration, live inference pipelines, and real telemetry.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-blue-100 shadow-xs">
            <div className="w-10 h-10 rounded-lg bg-green-100 text-green-600 flex items-center justify-center mb-4">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-2">Career Acceleration</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Our graduates have gone on to senior and lead roles at Google, Stripe, Meta, and high-growth VC-backed startups worldwide.
            </p>
          </div>
        </div>

        <div className="text-center bg-blue-50/70 p-8 rounded-2xl border border-blue-200">
          <h2 className="text-xl font-bold text-slate-900 mb-2">
            Ready to Accelerate Your Mastery?
          </h2>
          <p className="text-xs text-slate-600 mb-5">
            Explore our current open cohorts and lock in early enrollment tuition rates.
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

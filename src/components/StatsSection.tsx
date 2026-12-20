import React from 'react';
import { BookOpen, GraduationCap, Trophy, Users } from 'lucide-react';

export const StatsSection: React.FC = () => {
  const stats = [
    {
      id: 'participants',
      label: 'Cohort Participants',
      value: '98+',
      description: 'Across Batch 01–03 in Bangladesh',
      icon: Users,
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600'
    },
    {
      id: 'cohorts',
      label: 'Training Batches',
      value: '6',
      description: 'Batch 01–03 completed, 04–06 ongoing',
      icon: GraduationCap,
      iconBg: 'bg-emerald-100',
      iconColor: 'text-emerald-700'
    },
    {
      id: 'topics',
      label: 'Training Topics',
      value: '10',
      description: 'CADD, DFT, RNA-Seq, AI & more',
      icon: BookOpen,
      iconBg: 'bg-sky-100',
      iconColor: 'text-sky-600'
    },
    {
      id: 'publications',
      label: 'Published Papers',
      value: '5',
      description: 'Verified 2026 peer-reviewed articles',
      icon: Trophy,
      iconBg: 'bg-green-100',
      iconColor: 'text-green-700'
    }
  ];

  return (
    <section className="bg-white py-12 border-b border-blue-100/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.id}
                className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 rounded-xl bg-slate-50/60 border border-slate-100 hover:border-blue-200 transition-colors"
              >
                <div
                  className={`w-12 h-12 rounded-xl ${stat.iconBg} ${stat.iconColor} flex items-center justify-center shrink-0 shadow-xs`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight tabular-nums">
                    {stat.value}
                  </div>
                  <div className="text-sm font-semibold text-slate-700">
                    {stat.label}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {stat.description}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

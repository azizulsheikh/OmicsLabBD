import React, { useState } from 'react';
import { BarChart3, Code2, Cpu, Database, Layout, Sparkles, Terminal } from 'lucide-react';

interface CourseThumbnailProps {
  url?: string;
  title: string;
  category?: string;
  level: string;
  className?: string;
}

export const CourseThumbnail: React.FC<CourseThumbnailProps> = ({
  url,
  title,
  category = 'General',
  level,
  className = 'h-48'
}) => {
  const [hasError, setHasError] = useState(false);

  // Pick category visual details
  const getVisual = (cat: string) => {
    switch (cat.toLowerCase()) {
      case 'data science & ai':
        return {
          icon: BarChart3,
          bgGradient: 'from-sky-500/20 via-blue-600/10 to-emerald-500/20',
          accentColor: 'text-sky-600',
          badgeText: 'Data Science & ML',
          gridType: 'matrix'
        };
      case 'full-stack development':
        return {
          icon: Code2,
          bgGradient: 'from-blue-600/20 via-indigo-600/10 to-teal-500/20',
          accentColor: 'text-blue-600',
          badgeText: 'Full-Stack Code',
          gridType: 'code'
        };
      case 'business analytics':
        return {
          icon: Database,
          bgGradient: 'from-emerald-500/20 via-teal-600/10 to-sky-500/20',
          accentColor: 'text-emerald-600',
          badgeText: 'Financial Analytics',
          gridType: 'bars'
        };
      case 'cloud & devops':
        return {
          icon: Terminal,
          bgGradient: 'from-cyan-500/20 via-slate-600/10 to-emerald-500/20',
          accentColor: 'text-cyan-600',
          badgeText: 'Cloud Infra',
          gridType: 'nodes'
        };
      case 'design & product':
        return {
          icon: Layout,
          bgGradient: 'from-teal-500/20 via-blue-500/10 to-green-500/20',
          accentColor: 'text-teal-600',
          badgeText: 'Design Systems',
          gridType: 'grid'
        };
      default:
        return {
          icon: Cpu,
          bgGradient: 'from-blue-500/20 via-sky-500/10 to-emerald-500/20',
          accentColor: 'text-blue-600',
          badgeText: 'Professional Cohort',
          gridType: 'general'
        };
    }
  };

  const visual = getVisual(category);
  const IconComponent = visual.icon;

  if (url && !hasError) {
    return (
      <div className={`relative w-full overflow-hidden bg-slate-100 ${className}`}>
        <img
          src={url}
          alt={title}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
        {/* Subtle overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent pointer-events-none" />
      </div>
    );
  }

  // High-fidelity styled CSS/SVG fallback matching Light Blue, White, and Green theme
  return (
    <div
      className={`relative w-full overflow-hidden bg-gradient-to-br ${visual.bgGradient} bg-white flex flex-col justify-between p-5 border-b border-blue-100 ${className}`}
    >
      {/* Background geometric accents */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.12] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 400 200"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern id={`grid-pattern-${category}`} width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M 30 0 L 0 0 0 30" fill="none" stroke="currentColor" strokeWidth="0.8" className="text-blue-600" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-pattern-${category})`} />
        {/* Subtle decorative curve */}
        <path
          d="M0,150 Q100,50 200,120 T400,80"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          className="text-emerald-500 opacity-40"
        />
      </svg>

      {/* Top row */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-white/90 shadow-xs border border-blue-100 flex items-center justify-center text-blue-600">
            <IconComponent className="w-4 h-4" />
          </div>
          <span className="text-xs font-semibold text-slate-700 tracking-tight">
            {visual.badgeText}
          </span>
        </div>
        <div className="w-2 h-2 rounded-full bg-emerald-500 ring-4 ring-emerald-100 animate-pulse" />
      </div>

      {/* Middle visual signature */}
      <div className="relative z-10 my-auto py-2">
        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-blue-50 text-[11px] font-medium text-blue-700 border border-blue-200/60 mb-1.5">
          <Sparkles className="w-3 h-3 text-emerald-600" />
          <span>StatX Masterclass</span>
        </div>
        <h4 className="text-sm font-bold text-slate-800 line-clamp-2 leading-snug">
          {title}
        </h4>
      </div>

      {/* Bottom technical bar */}
      <div className="relative z-10 flex items-center justify-between pt-2 border-t border-blue-100/60 text-[11px] text-slate-500">
        <span className="font-medium text-slate-600">Curriculum V3.2</span>
        <span className="font-mono text-emerald-600 font-semibold">Live Interactive</span>
      </div>
    </div>
  );
};

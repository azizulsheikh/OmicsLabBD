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
      case 'cadd & dft':
        return {
          icon: Cpu,
          bgGradient: 'from-sky-500/20 via-blue-600/10 to-emerald-500/20',
          accentColor: 'text-sky-600',
          badgeText: 'CADD & Quantum DFT',
          gridType: 'matrix'
        };
      case 'ai & vaccine design':
        return {
          icon: Code2,
          bgGradient: 'from-blue-600/20 via-indigo-600/10 to-emerald-500/20',
          accentColor: 'text-blue-600',
          badgeText: 'Python & AI Vaccinology',
          gridType: 'code'
        };
      case 'protein annotation & docking':
        return {
          icon: Database,
          bgGradient: 'from-emerald-500/20 via-teal-600/10 to-sky-500/20',
          accentColor: 'text-emerald-600',
          badgeText: 'Protein Annotation & Docking',
          gridType: 'bars'
        };
      case 'systems biology':
        return {
          icon: BarChart3,
          bgGradient: 'from-cyan-500/20 via-blue-600/10 to-emerald-500/20',
          accentColor: 'text-cyan-600',
          badgeText: 'Systems Biology & Omics',
          gridType: 'nodes'
        };
      case 'cadd & network pharmacology':
        return {
          icon: Layout,
          bgGradient: 'from-teal-500/20 via-blue-500/10 to-green-500/20',
          accentColor: 'text-teal-600',
          badgeText: 'Network Pharmacology',
          gridType: 'grid'
        };
      case 'bioinformatics':
        return {
          icon: Terminal,
          bgGradient: 'from-blue-500/20 via-sky-500/10 to-emerald-500/20',
          accentColor: 'text-blue-600',
          badgeText: 'Bioinformatics & CADD',
          gridType: 'general'
        };
      case 'data science & ai':
        return {
          icon: BarChart3,
          bgGradient: 'from-sky-500/20 via-blue-600/10 to-emerald-500/20',
          accentColor: 'text-sky-600',
          badgeText: 'Data Science & ML',
          gridType: 'matrix'
        };
      default:
        return {
          icon: Cpu,
          bgGradient: 'from-blue-500/20 via-sky-500/10 to-emerald-500/20',
          accentColor: 'text-blue-600',
          badgeText: cat || 'OmicsLab-BD Cohort',
          gridType: 'general'
        };
    }
  };

  const patternId = `grid-pattern-${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

  const visual = getVisual(category);
  const IconComponent = visual.icon;

  const BATCH_STABLE_POSTERS: Record<string, string> = {
    '04': '/assets/aistudio/image-3760fb79.png',
    '05': '/assets/aistudio/image-398985c6.png',
    '06': '/assets/aistudio/image-72294af6.png',
  };

  const BATCH_FALLBACK_POSTERS: Record<string, string> = {
    '01': 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=1200&q=80&auto=format&fit=crop',
    '02': 'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=1200&q=80&auto=format&fit=crop',
    '03': 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=1200&q=80&auto=format&fit=crop',
  };

  const batchMatch = (title || '').match(/Batch\s*0?([1-6])/i);
  const batchKey = batchMatch
    ? (batchMatch[1].length === 1 ? '0' + batchMatch[1] : batchMatch[1])
    : '';

  // Batches 04, 05, 06 hardcoded original posters take strict priority over any database/API thumbnailUrl
  const hardcodedPoster = batchKey ? BATCH_STABLE_POSTERS[batchKey] : undefined;
  const posterUrl =
    hardcodedPoster ||
    url ||
    (batchKey ? BATCH_FALLBACK_POSTERS[batchKey] : undefined) ||
    'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=1200&q=80&auto=format&fit=crop';

  let imgPosition = 'center';
  if (batchKey === '04') {
    imgPosition = 'top center';
  } else if (batchKey === '05') {
    imgPosition = 'center 42%';
  } else if (batchKey === '06') {
    imgPosition = 'center 52%';
  }

  const isDetail = className.includes('h-64') || className.includes('h-80');

  if (posterUrl && !hasError) {
    return (
      <div className={`relative w-full overflow-hidden bg-slate-100 ${className}`}>
        <img
          src={posterUrl}
          alt={title}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          style={{ objectPosition: imgPosition }}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
        {/* Subtle overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent pointer-events-none" />

        {/* Batch 04 only: Overlay Ruhul Kuddus Shiddiky on LEFT side and Sajib Ghosh on RIGHT side */}
        {batchKey === '04' && (
          <div className="pointer-events-none">
            {/* Left side: Ruhul Kuddus Shiddiky */}
            <div
              className={`absolute ${isDetail ? 'bottom-5 left-5' : 'bottom-11 left-3'} z-20 flex items-center gap-2 pointer-events-auto`}
              title="Ruhul Kuddus Shiddiky (Founder, Omics-Lab BD)"
            >
              <div className={`${isDetail ? 'w-14 h-14 sm:w-16 sm:h-16' : 'w-10 h-10 sm:w-11 sm:h-11'} rounded-full border-2 border-white shadow-lg overflow-hidden bg-white ring-2 ring-emerald-500/50 shrink-0`}>
                <img
                  src="/assets/aistudio/image-6b65106d.png"
                  alt="Ruhul Kuddus Shiddiky"
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: '50% 25%' }}
                  className="w-full h-full object-cover"
                />
              </div>
              {isDetail && (
                <div className="hidden sm:flex flex-col text-left drop-shadow-md">
                  <span className="text-xs font-bold text-white leading-tight">Ruhul Kuddus Shiddiky</span>
                  <span className="text-[10px] font-medium text-emerald-300">Founder & Instructor</span>
                </div>
              )}
            </div>

            {/* Right side: Sajib Ghosh */}
            <div
              className={`absolute ${isDetail ? 'bottom-5 right-5' : 'bottom-11 right-3'} z-20 flex items-center gap-2 pointer-events-auto`}
              title="Sajib Ghosh (Co-Founder, Omics-Lab BD)"
            >
              {isDetail && (
                <div className="hidden sm:flex flex-col text-right drop-shadow-md">
                  <span className="text-xs font-bold text-white leading-tight">Sajib Ghosh</span>
                  <span className="text-[10px] font-medium text-blue-300">Co-Founder & Instructor</span>
                </div>
              )}
              <div className={`${isDetail ? 'w-14 h-14 sm:w-16 sm:h-16' : 'w-10 h-10 sm:w-11 sm:h-11'} rounded-full border-2 border-white shadow-lg overflow-hidden bg-white ring-2 ring-blue-500/50 shrink-0`}>
                <img
                  src="/assets/aistudio/image-7d80987d.png"
                  alt="Sajib Ghosh"
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: '67% 55%' }}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        )}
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
          <pattern id={patternId} width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M 30 0 L 0 0 0 30" fill="none" stroke="currentColor" strokeWidth="0.8" className="text-blue-600" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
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
          <span>OmicsLab-BD Cohort</span>
        </div>
        <h4 className="text-sm font-bold text-slate-800 line-clamp-2 leading-snug">
          {title}
        </h4>
      </div>

      {/* Bottom technical bar */}
      <div className="relative z-10 flex items-center justify-between pt-2 border-t border-blue-100/60 text-[11px] text-slate-500">
        <span className="font-medium text-slate-600">{level || 'Hands-on Training'}</span>
        <span className="font-mono text-emerald-600 font-semibold">Live Interactive</span>
      </div>
    </div>
  );
};

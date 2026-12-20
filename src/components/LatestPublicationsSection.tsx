import React, { useState, useEffect, useRef } from 'react';
import { Publication } from '../types/course';
import { 
  ExternalLink, 
  Atom, 
  ChevronRight, 
  ChevronLeft, 
  Dna, 
  Network,
  Microscope,
  Cpu,
  Binary
} from 'lucide-react';

interface LatestPublicationsSectionProps {
  publications: Publication[];
  onSelectPublication: (pub: Publication) => void;
  onViewAllPublications: () => void;
}

export const LatestPublicationsSection: React.FC<LatestPublicationsSectionProps> = ({
  publications,
  onSelectPublication,
  onViewAllPublications
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Take all 5 verified publications for the horizontal carousel
  const displayPubs = publications.slice(0, 5);

  // Auto-scroll continuously/periodically to the right
  useEffect(() => {
    if (isPaused || displayPubs.length === 0) return;

    const interval = setInterval(() => {
      if (containerRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
        // If reached end, smoothly loop back to start
        if (scrollLeft + clientWidth >= scrollWidth - 15) {
          containerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          // Scroll horizontally by one card width + gap
          const cardWidth = containerRef.current.firstElementChild?.clientWidth || 360;
          containerRef.current.scrollBy({ left: cardWidth + 24, behavior: 'smooth' });
        }
      }
    }, 3500);

    return () => clearInterval(interval);
  }, [isPaused, displayPubs.length]);

  // Update scroll bounds state
  const checkScrollBounds = () => {
    if (containerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
    }
  };

  const handleScrollLeft = () => {
    if (containerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
      const cardWidth = containerRef.current.firstElementChild?.clientWidth || 360;
      if (scrollLeft <= 20) {
        containerRef.current.scrollTo({ left: scrollWidth - clientWidth, behavior: 'smooth' });
      } else {
        containerRef.current.scrollBy({ left: -(cardWidth + 24), behavior: 'smooth' });
      }
    }
  };

  const handleScrollRight = () => {
    if (containerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
      const cardWidth = containerRef.current.firstElementChild?.clientWidth || 360;
      if (scrollLeft + clientWidth >= scrollWidth - 20) {
        containerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        containerRef.current.scrollBy({ left: cardWidth + 24, behavior: 'smooth' });
      }
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Published':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Under Review':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Submitted':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const getPublicationIcon = (idx: number) => {
    switch (idx % 6) {
      case 0:
        return <Network className="w-5 h-5" />;
      case 1:
        return <Atom className="w-5 h-5" />;
      case 2:
        return <Dna className="w-5 h-5" />;
      case 3:
        return <Microscope className="w-5 h-5" />;
      case 4:
        return <Binary className="w-5 h-5" />;
      case 5:
      default:
        return <Cpu className="w-5 h-5" />;
    }
  };

  return (
    <section className="py-16 md:py-20 bg-white border-b border-blue-100/70 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2">
              <span>Scientific Outputs</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Latest Publications
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              {`Peer-reviewed contributions co-authored with student researchers and academic fellows. Scroll horizontally through all ${displayPubs.length} research papers.`}
            </p>
          </div>

          <button
            onClick={onViewAllPublications}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-blue-600 hover:text-blue-800 self-start sm:self-auto hover:underline cursor-pointer group"
          >
            <span>View All Publications</span>
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Carousel Wrapper with Left (←) and Right (→) Navigation Arrow Buttons on the Sides */}
        <div 
          className="relative group/pubs-carousel"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          {/* Left (←) Navigation Arrow Button on the Left Side */}
          <button
            onClick={handleScrollLeft}
            className="absolute -left-3 sm:-left-6 top-1/2 -translate-y-1/2 z-30 w-11 sm:w-12 h-11 sm:h-12 rounded-full bg-white/95 backdrop-blur-xs border border-slate-200/90 text-slate-700 hover:text-blue-700 hover:border-blue-400 hover:bg-blue-50 shadow-md hover:shadow-lg flex items-center justify-center transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/20 active:scale-95"
            aria-label="Scroll Publications Left"
            title="Previous Publications"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Right (→) Navigation Arrow Button on the Right Side */}
          <button
            onClick={handleScrollRight}
            className="absolute -right-3 sm:-right-6 top-1/2 -translate-y-1/2 z-30 w-11 sm:w-12 h-11 sm:h-12 rounded-full bg-white/95 backdrop-blur-xs border border-slate-200/90 text-slate-700 hover:text-blue-700 hover:border-blue-400 hover:bg-blue-50 shadow-md hover:shadow-lg flex items-center justify-center transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/20 active:scale-95"
            aria-label="Scroll Publications Right"
            title="Next Publications"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Horizontal Scrolling Publications Container (strictly horizontal, not vertically stacked) */}
          <div
            ref={containerRef}
            onScroll={checkScrollBounds}
            className="flex flex-nowrap gap-6 overflow-x-auto pb-4 pt-1 no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden scroll-smooth snap-x snap-mandatory px-1 sm:px-2"
          >
            {displayPubs.map((pub, idx) => (
              <div
                key={pub.id}
                className="flex-none w-[300px] sm:w-[350px] md:w-[380px] snap-start flex flex-col justify-between bg-white rounded-xl border border-slate-200/90 shadow-xs hover:shadow-md hover:border-blue-300 transition-all duration-200 overflow-hidden group"
              >
                {/* Top: Graphical Abstract or Publication Preview Box */}
                <div 
                  className="relative h-44 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 p-4 flex flex-col justify-between text-white cursor-pointer overflow-hidden"
                  onClick={() => onSelectPublication(pub)}
                >
                  {/* SVG Visual Background Accents */}
                  <svg
                    className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 300 150"
                    preserveAspectRatio="none"
                  >
                    <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="1" fill="none" className="text-sky-400" />
                    <circle cx="150" cy="80" r="45" stroke="currentColor" strokeWidth="1" fill="none" className="text-emerald-400" />
                    <circle cx="250" cy="40" r="25" stroke="currentColor" strokeWidth="1" fill="none" className="text-teal-400" />
                    <line x1="50" y1="50" x2="150" y2="80" stroke="currentColor" strokeWidth="1" className="text-blue-400" />
                    <line x1="150" y1="80" x2="250" y2="40" stroke="currentColor" strokeWidth="1" className="text-green-400" />
                  </svg>

                  {/* Top domain banner & year */}
                  <div className="relative z-10 flex items-center justify-between text-[11px] font-mono">
                    <span className="text-emerald-400 font-semibold">{pub.projectDomain}</span>
                    <span className="text-slate-400 font-bold">{pub.year}</span>
                  </div>

                  {/* Center Abstract Graphic / Representation */}
                  <div className="relative z-10 my-auto text-center py-1">
                    <div className="w-10 h-10 rounded-lg bg-white/10 mx-auto flex items-center justify-center text-emerald-400 border border-white/20 mb-2">
                      {getPublicationIcon(idx)}
                    </div>
                    <div className="text-[11px] font-bold text-slate-200 uppercase tracking-wider">
                      Graphical Abstract Preview
                    </div>
                  </div>

                  {/* Bottom Impact Factor / Journal */}
                  <div className="relative z-10 flex items-center justify-between text-[11px] text-slate-300 pt-2 border-t border-white/10">
                    <span className="font-semibold truncate max-w-[170px]">{pub.journal}</span>
                    {pub.impactFactor && (
                      <span className="text-emerald-400 font-mono font-bold">{`IF: ${pub.impactFactor}`}</span>
                    )}
                  </div>
                </div>

                {/* Body: Publication Title, Authors, Journal Info & Status */}
                <div className="flex flex-col flex-1 p-5">
                  {/* Status Badge */}
                  <div className="flex items-center justify-between mb-2.5">
                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${getStatusBadge(pub.status)}`}>
                      {pub.status}
                    </span>
                    {pub.doi && (
                      <span className="text-[10px] text-slate-400 font-mono truncate max-w-[130px]">
                        {`DOI: ${pub.doi}`}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3
                    onClick={() => onSelectPublication(pub)}
                    className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors cursor-pointer mb-2.5 line-clamp-2 leading-snug min-h-[2.75rem]"
                    title={pub.title}
                  >
                    {pub.title}
                  </h3>

                  {/* Authors */}
                  <p className="text-xs text-slate-600 mb-2 font-medium line-clamp-1">
                    <span className="text-slate-400 font-normal">{'Authors: '}</span>
                    <span>{pub.authors}</span>
                  </p>

                  {/* Abstract Preview */}
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-4">
                    {pub.abstract}
                  </p>

                  {/* Footer / Action: External link / read-more icon in bottom-right corner */}
                  <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1 max-w-[200px]">
                      {pub.keywords.slice(0, 2).map((kw, kIdx) => (
                        <span key={kIdx} className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                          {kw}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => onSelectPublication(pub)}
                      className="p-2.5 rounded-lg bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white transition-colors cursor-pointer group-hover:scale-105"
                      aria-label={`Read publication: ${pub.title}`}
                      title="View Full Abstract & Publication Metrics"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

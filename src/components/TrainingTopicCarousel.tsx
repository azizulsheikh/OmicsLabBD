import React, { useState, useEffect, useRef } from 'react';
import { 
  Dna, 
  Atom, 
  Network, 
  FlaskConical, 
  Binary, 
  Cpu, 
  BarChart3,
  Code2,
  Microscope,
  Activity,
  ChevronLeft, 
  ChevronRight, 
  ArrowUpRight,
  Sparkles
} from 'lucide-react';

interface TopicCardItem {
  id: string;
  title: string;
  shortDesc: string;
  tools: string[];
  icon: React.ElementType;
  colorScheme: {
    bg: string;
    border: string;
    badge: string;
    iconBg: string;
    iconColor: string;
    gradient: string;
  };
}

interface TrainingTopicCarouselProps {
  onSelectTopic: (topicTitle: string) => void;
}

const TOPIC_CARDS: TopicCardItem[] = [
  {
    id: 'topic-1',
    title: 'Bioinformatics',
    shortDesc: 'Sequence alignment, phylogenetic trees, biological database queries (NCBI, UniProt), and protein structural homology modeling.',
    tools: ['BLAST', 'BioPython', 'AlphaFold', 'SWISS-MODEL'],
    icon: Dna,
    colorScheme: {
      bg: 'bg-white',
      border: 'border-blue-100 hover:border-blue-400',
      badge: 'bg-blue-50 text-blue-700',
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
      gradient: 'from-blue-500/10 to-emerald-500/10'
    }
  },
  {
    id: 'topic-2',
    title: 'CADD & DFT',
    shortDesc: 'Rational drug design, molecular docking, quantum chemical DFT frontier orbital analysis (HOMO-LUMO), and GROMACS MD simulations.',
    tools: ['AutoDock Vina', 'ORCA / Gaussian', 'GROMACS', 'PyMOL'],
    icon: Atom,
    colorScheme: {
      bg: 'bg-white',
      border: 'border-green-100 hover:border-green-400',
      badge: 'bg-green-50 text-green-700',
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
      gradient: 'from-green-500/10 to-teal-500/10'
    }
  },
  {
    id: 'topic-3',
    title: 'Network Pharmacology and Systems Biology',
    shortDesc: 'Multi-compound, multi-target mechanisms of natural medicinal extracts against chronic diseases via Cytoscape PPI topological analysis.',
    tools: ['Cytoscape', 'TCMSP', 'STRING API', 'SwissTarget'],
    icon: Network,
    colorScheme: {
      bg: 'bg-white',
      border: 'border-emerald-100 hover:border-emerald-400',
      badge: 'bg-emerald-50 text-emerald-700',
      iconBg: 'bg-emerald-100',
      iconColor: 'text-emerald-700',
      gradient: 'from-emerald-500/10 to-sky-500/10'
    }
  },
  {
    id: 'topic-4',
    title: 'Cancer Bioinformatics',
    shortDesc: 'TCGA pan-cancer multi-omics, Kaplan-Meier clinical survival modeling, tumor immune infiltration (TIMER, CIBERSORT), and biomarker discovery.',
    tools: ['TCGA', 'cBioPortal', 'TIMER 2.0', 'GEPIA2'],
    icon: FlaskConical,
    colorScheme: {
      bg: 'bg-white',
      border: 'border-rose-100 hover:border-rose-400',
      badge: 'bg-rose-50 text-rose-700',
      iconBg: 'bg-rose-100',
      iconColor: 'text-rose-600',
      gradient: 'from-rose-500/10 to-orange-500/10'
    }
  },
  {
    id: 'topic-5',
    title: 'RNA-Seq Data Analysis',
    shortDesc: 'High-throughput sequencing quality control, alignment pipelines, DESeq2 differential gene expression, and single-cell Seurat clustering.',
    tools: ['FastQC', 'STAR', 'DESeq2 in R', 'Seurat'],
    icon: Binary,
    colorScheme: {
      bg: 'bg-white',
      border: 'border-indigo-100 hover:border-indigo-400',
      badge: 'bg-indigo-50 text-indigo-700',
      iconBg: 'bg-indigo-100',
      iconColor: 'text-indigo-600',
      gradient: 'from-indigo-500/10 to-purple-500/10'
    }
  },
  {
    id: 'topic-6',
    title: 'AI-Driven Drug Discovery',
    shortDesc: 'Machine learning for bioactivity prediction, generative de novo molecule design using graph neural networks, and binding affinity QSAR modeling.',
    tools: ['RDKit', 'DeepChem', 'PyTorch', 'AutoML'],
    icon: Cpu,
    colorScheme: {
      bg: 'bg-white',
      border: 'border-cyan-100 hover:border-cyan-400',
      badge: 'bg-cyan-50 text-cyan-700',
      iconBg: 'bg-cyan-100',
      iconColor: 'text-cyan-700',
      gradient: 'from-cyan-500/10 to-blue-500/10'
    }
  },
  {
    id: 'topic-7',
    title: 'Statistical Data Analysis',
    shortDesc: 'Comprehensive biostatistical modeling, hypothesis testing, epidemiological survey collection, regression analysis, and publication-grade scientific graphing.',
    tools: ['IBM SPSS', 'Graph Pad Prism', 'Kobo Toolbox', 'Origin'],
    icon: BarChart3,
    colorScheme: {
      bg: 'bg-white',
      border: 'border-amber-100 hover:border-amber-400',
      badge: 'bg-amber-50 text-amber-700',
      iconBg: 'bg-amber-100',
      iconColor: 'text-amber-600',
      gradient: 'from-amber-500/10 to-orange-500/10'
    }
  },
  {
    id: 'topic-8',
    title: 'R and Python for Bioinformatics',
    shortDesc: 'Hands-on computational scripting in R and Python for biological sequence analysis, genomic data wrangling, visualization, and automated bioinformatics pipelines.',
    tools: ['Python', 'R', 'BioPython', 'Bioconductor'],
    icon: Code2,
    colorScheme: {
      bg: 'bg-white',
      border: 'border-violet-100 hover:border-violet-400',
      badge: 'bg-violet-50 text-violet-700',
      iconBg: 'bg-violet-100',
      iconColor: 'text-violet-600',
      gradient: 'from-violet-500/10 to-indigo-500/10'
    }
  },
  {
    id: 'topic-9',
    title: 'Next Gen. Hypothetical Protein Annotation',
    shortDesc: 'Next-generation functional annotation of hypothetical proteins using sequence homology, domain/motif analysis, structure prediction, and molecular docking.',
    tools: ['InterProScan', 'BLASTp', 'AlphaFold', 'ProtParam'],
    icon: Microscope,
    colorScheme: {
      bg: 'bg-white',
      border: 'border-teal-100 hover:border-teal-400',
      badge: 'bg-teal-50 text-teal-700',
      iconBg: 'bg-teal-100',
      iconColor: 'text-teal-600',
      gradient: 'from-teal-500/10 to-emerald-500/10'
    }
  },
  {
    id: 'topic-10',
    title: 'Systematic Pan Cancer Characterization',
    shortDesc: 'Systematic pan-cancer characterization across TCGA cohorts: mutation, expression, copy-number, immune infiltration, and survival analysis.',
    tools: ['TCGA', 'cBioPortal', 'GEPIA2', 'TIMER 2.0'],
    icon: Activity,
    colorScheme: {
      bg: 'bg-white',
      border: 'border-purple-100 hover:border-purple-400',
      badge: 'bg-purple-50 text-purple-700',
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-600',
      gradient: 'from-purple-500/10 to-rose-500/10'
    }
  }
];

export const TrainingTopicCarousel: React.FC<TrainingTopicCarouselProps> = ({
  onSelectTopic
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-scroll continuously/periodically to the right
  useEffect(() => {
    if (isHovered) return;

    const interval = setInterval(() => {
      if (containerRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
        // If reached end, smoothly loop back to start
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          containerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          containerRef.current.scrollBy({ left: 320, behavior: 'smooth' });
        }
      }
    }, 3200);

    return () => clearInterval(interval);
  }, [isHovered]);

  const handleScrollLeft = () => {
    if (containerRef.current) {
      const { scrollLeft, scrollWidth } = containerRef.current;
      if (scrollLeft <= 20) {
        containerRef.current.scrollTo({ left: scrollWidth, behavior: 'smooth' });
      } else {
        containerRef.current.scrollBy({ left: -340, behavior: 'smooth' });
      }
    }
  };

  const handleScrollRight = () => {
    if (containerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
      if (scrollLeft + clientWidth >= scrollWidth - 20) {
        containerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        containerRef.current.scrollBy({ left: 340, behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="py-14 sm:py-16 bg-white border-b border-blue-100/70 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5 text-green-600" />
            <span>Core Curriculum Pillars</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Specialized Training Topics
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Navigate through our 10 industry-standard computational biology modules using the left and right controls.
          </p>
        </div>

        {/* Carousel Wrapper with Left and Right Navigation Arrow Buttons */}
        <div className="relative group/carousel">
          {/* Left Navigation Arrow */}
          <button
            onClick={handleScrollLeft}
            className="absolute -left-2 sm:-left-5 top-1/2 -translate-y-1/2 z-20 w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-white/95 backdrop-blur-xs border border-slate-200/90 text-slate-700 hover:text-green-700 hover:border-green-400 hover:bg-green-50 shadow-md hover:shadow-lg flex items-center justify-center transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-green-500/20 active:scale-95"
            aria-label="Scroll Carousel Left"
            title="Previous Training Topics"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Right Navigation Arrow */}
          <button
            onClick={handleScrollRight}
            className="absolute -right-2 sm:-right-5 top-1/2 -translate-y-1/2 z-20 w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-white/95 backdrop-blur-xs border border-slate-200/90 text-slate-700 hover:text-green-700 hover:border-green-400 hover:bg-green-50 shadow-md hover:shadow-lg flex items-center justify-center transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-green-500/20 active:scale-95"
            aria-label="Scroll Carousel Right"
            title="Next Training Topics"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Horizontal Carousel Container (Zero bottom slider / scrollbar) */}
          <div
            ref={containerRef}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="flex gap-5 overflow-x-auto pb-4 pt-1 no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden scroll-smooth snap-x snap-mandatory px-1 sm:px-2"
          >
          {TOPIC_CARDS.map((topic, index) => {
            const Icon = topic.icon;
            return (
              <div
                key={topic.id}
                onClick={() => onSelectTopic(topic.title)}
                className={`flex-none w-[280px] sm:w-[320px] rounded-xl p-5 border ${topic.colorScheme.border} ${topic.colorScheme.bg} shadow-xs hover:shadow-md transition-all duration-200 cursor-pointer snap-start flex flex-col justify-between group relative overflow-hidden`}
              >
                {/* Subtle decorative background gradient on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${topic.colorScheme.gradient} opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`} />

                <div>
                  {/* Top Header */}
                  <div className="flex items-center justify-between mb-4 relative z-10">
                    <div className={`w-11 h-11 rounded-lg ${topic.colorScheme.iconBg} ${topic.colorScheme.iconColor} flex items-center justify-center shadow-2xs`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-mono font-bold text-slate-400">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-2.5 line-clamp-2 leading-snug relative z-10">
                    {topic.title}
                  </h3>

                  {/* Short Description */}
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 mb-4 relative z-10">
                    {topic.shortDesc}
                  </p>
                </div>

                <div className="relative z-10 pt-4 border-t border-slate-100">
                  {/* Tools Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {topic.tools.map((tool, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-700"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  {/* Action Link */}
                  <div className="flex items-center justify-between text-xs font-bold text-green-600 group-hover:text-green-700">
                    <span>Explore Module Curriculum</span>
                    <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        </div>

      </div>
    </section>
  );
};

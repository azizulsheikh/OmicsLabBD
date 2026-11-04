import React, { useState, useEffect } from 'react';
import { ArrowRight, FlaskConical, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onExploreCourses: () => void;
  onExploreResearch: () => void;
  onSelectTopic?: (topic: string) => void;
}

const TOPICS = [
  'Bioinformatics',
  'CADD & DFT',
  'Network Pharmacology and Systems Biology',
  'Cancer Bioinformatics',
  'RNA-Seq Data Analysis',
  'AI-Driven Drug Discovery'
];

export const Hero: React.FC<HeroProps> = ({
  onExploreCourses,
  onExploreResearch,
  onSelectTopic
}) => {
  const [topicIndex, setTopicIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const currentTopic = TOPICS[topicIndex];
    let timer: NodeJS.Timeout;

    if (!isDeleting) {
      // Typing forward
      if (displayedText.length < currentTopic.length) {
        timer = setTimeout(() => {
          setDisplayedText(currentTopic.substring(0, displayedText.length + 1));
          setTypingSpeed(80);
        }, typingSpeed);
      } else {
        // Pause at full word before deleting
        timer = setTimeout(() => {
          setIsDeleting(true);
          setTypingSpeed(45);
        }, 1800);
      }
    } else {
      // Deleting backwards
      if (displayedText.length > 0) {
        timer = setTimeout(() => {
          setDisplayedText(currentTopic.substring(0, displayedText.length - 1));
        }, typingSpeed);
      } else {
        setIsDeleting(false);
        setTopicIndex((prev) => (prev + 1) % TOPICS.length);
        setTypingSpeed(120);
      }
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, topicIndex, typingSpeed]);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/90 via-sky-50/40 to-white py-14 sm:py-20 lg:py-24 border-b border-blue-100/70">
      {/* Background ambient accents */}
      <div className="absolute top-0 right-10 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-green-200/25 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
          
          {/* Live Cohort Announcement Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-blue-200 text-xs font-semibold shadow-2xs mb-6">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-bold text-slate-800">From Data to Discovery</span>
            <span className="text-slate-300">|</span>
            <span className="text-emerald-700 font-semibold">2026 Admissions Open</span>
          </div>

          {/* Static Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.2] mb-3">
            Advanced Online Training on
          </h1>

          {/* Typewriter Animation Display */}
          <div className="min-h-[4rem] sm:min-h-[4.5rem] flex items-center justify-center mb-6">
            <span
              style={{ color: '#bb5c5c' }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight"
            >
              {displayedText}
            </span>
            <span className="w-1 h-9 sm:h-12 bg-green-600 ml-1.5 animate-pulse inline-block" />
          </div>

          {/* Subtext */}
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-2xl mx-auto">
            Empowering South Asian researchers, pharmacy graduates, and bio-scientists with
            world-class computational drug discovery, quantum DFT, molecular dynamics, and multi-omics pipelines.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto mb-10">
            <button
              onClick={onExploreCourses}
              className="px-7 py-3.5 bg-green-600 hover:bg-green-700 active:bg-green-800 text-white font-bold rounded-lg shadow-sm hover:shadow transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer text-base"
            >
              <span>Explore Courses</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onExploreResearch}
              className="px-7 py-3.5 bg-white hover:bg-blue-50/80 active:bg-blue-100 text-blue-600 hover:text-blue-700 font-bold rounded-lg border-2 border-blue-200 hover:border-blue-300 shadow-xs transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer text-base"
            >
              <FlaskConical className="w-4 h-4 text-blue-600" />
              <span>Research Team Projects</span>
            </button>
          </div>

          {/* Value Guarantees */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-blue-100 w-full max-w-3xl text-xs text-slate-600">
            <div className="flex items-center justify-center gap-2 font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>100% Live Instructor-Led Labs</span>
            </div>
            <div className="flex items-center justify-center gap-2 font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Publication-Oriented Capstone</span>
            </div>
            <div className="flex items-center justify-center gap-2 font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Verified Scientific Certificate</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

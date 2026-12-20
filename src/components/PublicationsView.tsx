import React, { useState, useMemo } from 'react';
import { ArrowLeft, Search, Filter, BookOpen, ExternalLink, FileText, CheckCircle2, RotateCcw } from 'lucide-react';
import { INITIAL_PUBLICATIONS } from '../data/publicationsData';
import { Publication, PublicationStatus } from '../types/course';

interface PublicationsViewProps {
  publications?: Publication[];
  onBack: () => void;
  initialStatusFilter?: string;
  onSelectPublication: (pub: Publication) => void;
}

export const PublicationsView: React.FC<PublicationsViewProps> = ({
  publications = INITIAL_PUBLICATIONS,
  onBack,
  initialStatusFilter,
  onSelectPublication
}) => {
  const [selectedStatus, setSelectedStatus] = useState<string>(initialStatusFilter || 'All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPubs = useMemo(() => {
    return publications.filter((pub) => {
      const matchStatus = selectedStatus === 'All' || pub.status === selectedStatus;
      const matchSearch =
        searchQuery.trim() === '' ||
        pub.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pub.authors.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pub.journal.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (pub.projectDomain || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        (pub.keywords || []).some(k => k.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchStatus && matchSearch;
    });
  }, [publications, selectedStatus, searchQuery]);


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

  return (
    <div className="bg-slate-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between pb-6 mb-8 border-b border-blue-100">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <span>OmicsLab-BD</span>
            <span>/</span>
            <span className="text-slate-800">Scientific Outputs</span>
          </div>
        </div>

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200 mb-2">
              <FileText className="w-3.5 h-3.5 text-emerald-600" />
              <span>Peer-Reviewed Literature</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Research Publications
            </h1>
            <p className="text-slate-600 mt-2 max-w-2xl text-sm sm:text-base">
              Explore scientific articles produced by OmicsLab-BD faculty mentors and student researchers in international SCI/Scopus indexed journals.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title, author, journal, keyword..."
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-blue-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-2xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Filter Controls: Published, Under Review, Submitted */}
        <div className="flex items-center gap-2 pb-6 mb-8 border-b border-blue-100 overflow-x-auto no-scrollbar">
          <span className="text-xs font-bold text-slate-500 mr-1">Publication Status:</span>
          {['All', 'Published', 'Under Review', 'Submitted'].map((st) => (
            <button
              key={st}
              onClick={() => setSelectedStatus(st)}
              className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                selectedStatus === st
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {st === 'All' ? 'All Publications' : st}
            </button>
          ))}
        </div>

        {/* Publications List */}
        {filteredPubs.length > 0 ? (
          <div className="space-y-6">
            {filteredPubs.map((pub) => (
              <div
                key={pub.id}
                className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-xs hover:border-blue-300 hover:shadow-md transition-all duration-200"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold px-3 py-0.5 rounded-full border ${getStatusBadge(pub.status)}`}>
                      {pub.status}
                    </span>
                    <span className="text-xs font-mono font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                      {pub.projectDomain}
                    </span>
                  </div>
                  <div className="text-xs text-slate-400 font-mono">
                    {'Year: '}
                    <strong className="text-slate-700">{pub.year}</strong>
                  </div>
                </div>

                <h2
                  onClick={() => onSelectPublication(pub)}
                  className="text-lg sm:text-xl font-bold text-slate-900 hover:text-blue-600 transition-colors cursor-pointer mb-2 leading-snug"
                >
                  {pub.title}
                </h2>

                <div className="text-xs text-slate-600 mb-2 font-medium">
                  <span className="text-slate-400 font-normal">{'Authors: '}</span>
                  <span>{pub.authors}</span>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mb-4 font-semibold">
                  <span className="text-blue-800">{pub.journal}</span>
                  {pub.impactFactor && (
                    <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-mono">
                      {`Impact Factor: ${pub.impactFactor}`}
                    </span>
                  )}
                  {pub.doi && (
                    <span className="text-slate-400 font-mono text-[11px]">
                      {`DOI: ${pub.doi}`}
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                  {pub.abstract}
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-100">
                  <div className="flex flex-wrap gap-1.5">
                    {pub.keywords.map((kw, idx) => (
                      <span key={idx} className="text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                        {kw}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => onSelectPublication(pub)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white rounded-lg text-xs font-bold transition-colors cursor-pointer self-start sm:self-auto"
                  >
                    <span>View Citation & Abstract</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-blue-100 p-12 text-center max-w-md mx-auto shadow-xs">
            <h3 className="text-lg font-bold text-slate-900 mb-1">
              No matching publications
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Try clearing your search query or switching to all publication statuses.
            </p>
            <button
              onClick={() => {
                setSelectedStatus('All');
                setSearchQuery('');
              }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-bold rounded-lg border border-blue-200 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

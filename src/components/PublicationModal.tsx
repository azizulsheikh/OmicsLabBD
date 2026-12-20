import React, { useState } from 'react';
import { X, ExternalLink, FileText, Check, Copy, Share2, Award, BookOpen } from 'lucide-react';
import { Publication } from '../types/course';

interface PublicationModalProps {
  publication: Publication | null;
  isOpen: boolean;
  onClose: () => void;
}

export const PublicationModal: React.FC<PublicationModalProps> = ({
  publication,
  isOpen,
  onClose
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !publication) return null;

  const handleCopyCitation = () => {
    const citation = `${publication.authors} (${publication.year}). "${publication.title}". ${publication.journal}.${publication.doi ? ` DOI: ${publication.doi}` : ''}`;
    navigator.clipboard.writeText(citation);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-blue-100 relative my-8 animate-in fade-in zoom-in-95 duration-150">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className={`text-xs font-bold px-3 py-1 rounded-full ${
            publication.status === 'Published'
              ? 'bg-emerald-100 text-emerald-800'
              : publication.status === 'Under Review'
              ? 'bg-amber-100 text-amber-800'
              : 'bg-blue-100 text-blue-800'
          }`}>
            {publication.status}
          </span>
          <span className="text-xs font-mono font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md">
            {publication.projectDomain}
          </span>
          <span className="text-xs text-slate-400 font-mono">
            {`Year: ${publication.year}`}
          </span>
        </div>

        {/* Publication Title */}
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-3 leading-snug">
          {publication.title}
        </h2>

        {/* Authors */}
        <div className="text-xs text-slate-700 font-medium mb-3">
          <strong className="text-slate-900">{'Authors: '}</strong>
          <span>{publication.authors}</span>
        </div>

        {/* Journal and Metrics */}
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 mb-5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Target Journal</span>
            <span className="font-bold text-blue-800 text-sm">{publication.journal}</span>
          </div>
          {publication.impactFactor && (
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Impact Factor</span>
              <span className="font-bold text-emerald-700 font-mono text-sm">{publication.impactFactor}</span>
            </div>
          )}
          {publication.doi && (
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">DOI Link</span>
              <a
                href={`https://doi.org/${publication.doi}`}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 font-mono text-xs hover:underline flex items-center gap-1"
              >
                <span>{publication.doi}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}
        </div>

        {/* Abstract */}
        <div className="mb-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            Scientific Abstract
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-h-60 overflow-y-auto pr-1">
            {publication.abstract}
          </p>
        </div>

        {/* Keywords */}
        <div className="mb-6">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            Index Keywords
          </div>
          <div className="flex flex-wrap gap-1.5">
            {publication.keywords.map((kw, i) => (
              <span key={i} className="text-xs px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 font-medium">
                {kw}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-100">
          <button
            onClick={handleCopyCitation}
            className="w-full sm:w-auto px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Citation Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Full Citation</span>
              </>
            )}
          </button>

          {publication.doi ? (
            <a
              href={`https://doi.org/${publication.doi}`}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-5 py-2 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg text-xs transition-colors flex items-center justify-center gap-2 shadow-xs"
            >
              <span>Read on Journal Site</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          ) : (
            <span className="text-xs text-slate-400 italic">
              Full manuscript pending formal publication index
            </span>
          )}
        </div>

      </div>
    </div>
  );
};

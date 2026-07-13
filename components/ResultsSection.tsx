
import React from 'react';
import { Scheme, Language } from '../types';
import { SchemeCard } from './SchemeCard';
import { Sparkles, Bookmark, ArrowLeft, SearchX } from 'lucide-react';
import { translations } from '../translations';

interface ResultsSectionProps {
  schemes: Scheme[];
  savedSchemeNames: string[];
  onToggleSave: (name: string) => void;
  showSavedOnly: boolean;
  language: Language;
  onBack: () => void;
}

export const ResultsSection: React.FC<ResultsSectionProps> = ({ 
  schemes, 
  savedSchemeNames, 
  onToggleSave,
  showSavedOnly,
  language,
  onBack
}) => {
  const t = translations[language];
  const displayedSchemes = showSavedOnly 
    ? schemes.filter(s => savedSchemeNames.includes(s.name))
    : schemes;

  const Header = () => (
    <div className="flex items-center gap-4 mb-8">
      <button 
        onClick={onBack}
        className="p-2 -ml-2 rounded-full text-[#78716C] hover:bg-[#E5DCC5]/40 hover:text-[#44403C] transition-colors"
        title={t.back}
      >
        <ArrowLeft className="h-6 w-6" />
      </button>
      <div>
        <h2 className="text-3xl font-extrabold text-[#44403C] flex items-center gap-3">
          {showSavedOnly ? (
              <>
              <Bookmark className="h-7 w-7 text-[#C08081]" />
              {t.savedSchemes}
              </>
          ) : (
              <>
              <Sparkles className="h-7 w-7 text-[#C08081]" />
              {t.eligibleSchemes}
              </>
          )}
        </h2>
        <p className="text-[#78716C] mt-1 text-lg">
          {showSavedOnly 
            ? `${t.youHaveSaved} ${displayedSchemes.length} ${t.schemesCount}`
            : `${t.found} ${displayedSchemes.length} ${t.schemesLikely}`}
        </p>
      </div>
    </div>
  );

  if (showSavedOnly && displayedSchemes.length === 0) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <Header />
        <div className="flex flex-col items-center justify-center py-20 text-center bg-[#FAF6F0] rounded-3xl border-2 border-[#D6CDB6] border-dashed">
          <div className="bg-[#E5DCC5]/30 p-6 rounded-full mb-6">
            <Bookmark className="h-10 w-10 text-[#A8A29E]" />
          </div>
          <h3 className="text-xl font-bold text-[#44403C]">{t.noSaved}</h3>
          <p className="mt-3 text-[#78716C] max-w-sm">
            {t.browseSaved}
          </p>
          <button 
            onClick={onBack}
            className="mt-6 px-6 py-2 bg-[#C08081] text-white rounded-xl font-semibold hover:bg-[#9E5E6F] transition-colors"
          >
            Browse All Schemes
          </button>
        </div>
      </div>
    );
  }

  if (schemes.length === 0) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
         <Header />
         <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-[#D6CDB6] bg-[#FAF6F0]/50 p-20 text-center">
          <div className="mb-6 rounded-full bg-[#E5DCC5]/30 p-6">
            <SearchX className="h-12 w-12 text-[#A8A29E]" />
          </div>
          <h3 className="text-xl font-bold text-[#44403C]">No schemes found</h3>
          <p className="mt-3 max-w-sm text-[#78716C]">
            We couldn't find any specific schemes matching your profile details. Try adjusting your profile or checking back later.
          </p>
          <button 
            onClick={onBack}
            className="mt-8 text-[#C08081] font-bold hover:underline flex items-center gap-2"
          >
            <ArrowLeft size={18} /> Update Profile
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-1000">
      <Header />

      <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
        {displayedSchemes.map((scheme, index) => (
          <SchemeCard 
            key={index} 
            scheme={scheme} 
            isSaved={savedSchemeNames.includes(scheme.name)}
            onToggleSave={onToggleSave}
            language={language}
          />
        ))}
      </div>

      {!showSavedOnly && (
        <div className="mt-12 rounded-2xl bg-[#E5DCC5]/20 p-6 text-center border border-[#E5DCC5]/50">
           <p className="text-sm text-[#78716C] leading-relaxed italic">
              {t.disclaimer}
           </p>
        </div>
      )}
    </div>
  );
};


import React from 'react';
import { Scheme, Language } from '../types';
import { CheckCircle2, ExternalLink, Building2, Heart } from 'lucide-react';
import { translations } from '../translations';

interface SchemeCardProps {
  scheme: Scheme;
  isSaved: boolean;
  onToggleSave: (schemeName: string) => void;
  language: Language;
}

export const SchemeCard: React.FC<SchemeCardProps> = ({ scheme, isSaved, onToggleSave, language }) => {
  const t = translations[language];

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-[#FAF6F0] border border-[#E5DCC5] shadow-sm transition-all hover:shadow-md hover:border-[#C08081]/30 flex flex-col h-full">
      <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-[#C08081] to-[#9E5E6F]" />
      
      <div className="p-6 flex-grow">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            {scheme.department && (
              <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#E5DCC5]/30 px-2.5 py-0.5 text-xs font-medium text-[#78716C]">
                <Building2 className="h-3 w-3" />
                {scheme.department}
              </span>
            )}
            <h3 className="text-xl font-bold text-[#44403C] group-hover:text-[#9E5E6F] transition-colors">
              {scheme.name}
            </h3>
          </div>
          
          <div className="flex flex-col items-end gap-2">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8F0E8] text-[#5F716B] font-bold text-sm border border-[#CDE0CD]" title="Eligibility Match Score">
              {scheme.likelihood}%
            </div>
            <button 
              onClick={() => onToggleSave(scheme.name)}
              className={`p-2 rounded-full transition-all ${isSaved ? 'text-red-500 bg-red-50' : 'text-[#A8A29E] hover:text-red-500 hover:bg-white'}`}
              title={isSaved ? t.removeFromSaved : t.saveForLater}
            >
              <Heart className={`h-5 w-5 ${isSaved ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        <p className="mt-3 text-[#78716C] text-sm leading-relaxed">
          {scheme.description}
        </p>

        <div className="mt-5 space-y-4">
          <div className="rounded-xl bg-[#F2E8D5]/50 p-4 border border-[#E5DCC5]">
            <h4 className="flex items-center gap-2 text-sm font-semibold text-[#9E5E6F] mb-3">
              <CheckCircle2 className="h-4 w-4 text-[#C08081]" />
              {t.whyQualify}
            </h4>
            <p className="text-sm text-[#44403C] leading-relaxed">
              {scheme.whyEligible}
            </p>
          </div>

          <div>
             <h4 className="text-sm font-semibold text-[#44403C] mb-3">{t.keyBenefits}</h4>
             <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {scheme.benefits.slice(0, 4).map((benefit, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[#78716C]">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C08081]" />
                    {benefit}
                  </li>
                ))}
             </ul>
          </div>
        </div>
      </div>
      
      <div className="border-t border-[#E5DCC5] bg-[#F2E8D5]/30 px-6 py-4 flex justify-between items-center gap-4">
        <span className="text-xs text-[#78716C] font-medium hidden sm:inline-block">{t.verifyOfficial}</span>
        <a 
          href={scheme.url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-lg bg-[#C08081] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#9E5E6F]"
        >
          {t.applyNow} <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
};

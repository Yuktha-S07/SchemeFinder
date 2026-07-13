
import React from 'react';
import { ShieldCheck, Menu, LogOut, User as UserIcon, Languages } from 'lucide-react';
import { User, Language } from '../types';
import { translations } from '../translations';

interface HeaderProps {
  user: User | null;
  onSignOut: () => void;
  onViewChange: (view: 'PROFILE' | 'DASHBOARD' | 'SAVED') => void;
  currentView: string;
  language: Language;
  setLanguage: (lang: Language) => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  user, 
  onSignOut, 
  onViewChange, 
  currentView,
  language,
  setLanguage
}) => {
  const t = translations[language];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E5DCC5] bg-[#F2E8D5]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => user ? onViewChange('DASHBOARD') : null}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C08081] text-white shadow-lg">
            <ShieldCheck size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight text-[#44403C]">
            Scheme<span className="text-[#9E5E6F]">Finder</span>
          </span>
        </div>
        
        {user ? (
          <nav className="hidden md:flex items-center gap-1 bg-[#E5DCC5]/30 p-1 rounded-lg border border-[#E5DCC5]">
            <button 
              onClick={() => onViewChange('DASHBOARD')}
              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${currentView === 'DASHBOARD' ? 'bg-[#FDFBF7] text-[#9E5E6F] shadow-sm' : 'text-[#78716C] hover:text-[#9E5E6F]'}`}
            >
              {t.allSchemes}
            </button>
            <button 
              onClick={() => onViewChange('SAVED')}
              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${currentView === 'SAVED' ? 'bg-[#FDFBF7] text-[#9E5E6F] shadow-sm' : 'text-[#78716C] hover:text-[#9E5E6F]'}`}
            >
              {t.savedItems}
            </button>
            <button 
              onClick={() => onViewChange('PROFILE')}
              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${currentView === 'PROFILE' ? 'bg-[#FDFBF7] text-[#9E5E6F] shadow-sm' : 'text-[#78716C] hover:text-[#9E5E6F]'}`}
            >
              {t.editProfile}
            </button>
          </nav>
        ) : null}

        <div className="flex items-center gap-4">
           
           {/* Language Selector */}
           <div className="relative group">
              <button className="flex items-center gap-1 text-[#78716C] hover:text-[#9E5E6F] p-2 rounded-md transition-colors">
                <Languages size={20} />
                <span className="uppercase text-xs font-bold">{language}</span>
              </button>
              <div className="absolute right-0 top-full mt-1 w-48 rounded-lg border border-[#E5DCC5] bg-[#FDFBF7] shadow-lg py-1 hidden group-hover:block hover:block z-50">
                 <button onClick={() => setLanguage('en')} className="w-full text-left px-4 py-2 text-sm hover:bg-[#F2E8D5] text-[#44403C]">English</button>
                 <button onClick={() => setLanguage('hi')} className="w-full text-left px-4 py-2 text-sm hover:bg-[#F2E8D5] text-[#44403C]">Hindi (हिंदी)</button>
                 <button onClick={() => setLanguage('kn')} className="w-full text-left px-4 py-2 text-sm hover:bg-[#F2E8D5] text-[#44403C]">Kannada (ಕನ್ನಡ)</button>
                 <button onClick={() => setLanguage('te')} className="w-full text-left px-4 py-2 text-sm hover:bg-[#F2E8D5] text-[#44403C]">Telugu (తెలుగు)</button>
                 <button onClick={() => setLanguage('ml')} className="w-full text-left px-4 py-2 text-sm hover:bg-[#F2E8D5] text-[#44403C]">Malayalam (മലയാളം)</button>
                 <button onClick={() => setLanguage('es')} className="w-full text-left px-4 py-2 text-sm hover:bg-[#F2E8D5] text-[#44403C]">Spanish (Español)</button>
              </div>
           </div>

           {user ? (
             <div className="flex items-center gap-3">
               <div className="hidden sm:flex items-center gap-2 text-sm text-[#78716C] bg-[#E5DCC5]/30 px-3 py-1.5 rounded-full border border-[#E5DCC5]">
                 <UserIcon size={16} />
                 <span className="max-w-[100px] truncate">{user.email}</span>
               </div>
               <button 
                onClick={onSignOut}
                className="hidden md:inline-flex items-center gap-2 justify-center rounded-lg border border-[#E5DCC5] bg-[#FDFBF7] px-4 py-2 text-sm font-medium text-[#44403C] transition-colors hover:bg-[#F2E8D5] hover:text-red-600 focus:outline-none"
               >
                 <LogOut size={16} />
                 {t.signOut}
               </button>
             </div>
           ) : (
            <button className="hidden md:inline-flex items-center justify-center rounded-lg border border-[#E5DCC5] bg-[#FDFBF7] px-4 py-2 text-sm font-medium text-[#44403C] transition-colors hover:bg-[#F2E8D5] hover:text-[#9E5E6F]">
              {t.signIn}
            </button>
           )}
          <button className="md:hidden p-2 text-[#78716C]">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </header>
  );
};

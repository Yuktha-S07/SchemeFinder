
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { InputForm } from './components/InputForm';
import { ResultsSection } from './components/ResultsSection';
import { Auth } from './components/Auth';
import { UserProfile, Scheme, LoadingStatus, User, Language } from './types';
import { fetchEligibleSchemes } from './services/geminiService';
import { db } from './services/db';

type ViewState = 'AUTH' | 'PROFILE' | 'DASHBOARD' | 'SAVED';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<ViewState>('AUTH');
  const [language, setLanguage] = useState<Language>('en');
  
  const [status, setStatus] = useState<LoadingStatus>(LoadingStatus.IDLE);
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [savedSchemeNames, setSavedSchemeNames] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    const saved = db.data.getSavedSchemes(loggedInUser.email);
    setSavedSchemeNames(saved);
    setView('PROFILE');
  };

  const handleSignOut = () => {
    setUser(null);
    setSchemes([]);
    setSavedSchemeNames([]);
    setView('AUTH');
  };

  const handleProfileSubmit = async (profile: UserProfile) => {
    setStatus(LoadingStatus.LOADING);
    setError(null);
    setSchemes([]);
    
    try {
      const data = await fetchEligibleSchemes(profile, language);
      setSchemes(data);
      setStatus(LoadingStatus.SUCCESS);
      setView('DASHBOARD');
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred");
      setStatus(LoadingStatus.ERROR);
    }
  };

  const handleToggleSave = (schemeName: string) => {
    if (!user) return;
    const updatedSavedList = db.data.toggleSaveScheme(user.email, schemeName);
    setSavedSchemeNames(updatedSavedList);
  };

  const handleBack = () => {
    if (view === 'SAVED') {
      setView('DASHBOARD');
    } else if (view === 'DASHBOARD') {
      setView('PROFILE');
    } else if (view === 'PROFILE' && schemes.length > 0) {
      setView('DASHBOARD');
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans selection:bg-[#C08081] selection:text-white pb-20">
      <Header 
        user={user} 
        onSignOut={handleSignOut} 
        onViewChange={setView}
        currentView={view}
        language={language}
        setLanguage={setLanguage}
      />

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        
        {view === 'AUTH' && (
           <div className="animate-in fade-in zoom-in-95 duration-700">
             <div className="mb-12 text-center max-w-3xl mx-auto">
                <h1 className="text-5xl font-extrabold tracking-tight text-[#44403C] sm:text-6xl mb-6 leading-tight">
                  Discover Government <br className="hidden sm:block" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9E5E6F] to-[#C08081]">
                    Welfare Benefits
                  </span>
                </h1>
                <p className="text-xl text-[#78716C] font-medium leading-relaxed max-w-2xl mx-auto">
                  An AI-powered assistant that scans thousands of government programs to find exactly what you are eligible for.
                </p>
              </div>
              <Auth onLogin={handleLogin} language={language} />
           </div>
        )}

        {view === 'PROFILE' && (
          <div className="animate-in slide-in-from-bottom-8 duration-700">
             <InputForm 
                onSubmit={handleProfileSubmit} 
                isLoading={status === LoadingStatus.LOADING}
                language={language}
                onBack={schemes.length > 0 ? handleBack : undefined}
             />
             {error && (
               <div className="max-w-2xl mx-auto mt-6 rounded-2xl border border-red-200 bg-red-50 p-6 text-center shadow-sm">
                 <p className="text-red-900 font-semibold">{error}</p>
                  <button 
                   onClick={() => { setStatus(LoadingStatus.IDLE); setError(null); }}
                   className="mt-3 text-sm text-red-700 hover:underline font-medium"
                  >
                   Dismiss
                 </button>
               </div>
             )}
          </div>
        )}

        {(view === 'DASHBOARD' || view === 'SAVED') && (
          <div>
             <ResultsSection 
               schemes={schemes} 
               savedSchemeNames={savedSchemeNames}
               onToggleSave={handleToggleSave}
               showSavedOnly={view === 'SAVED'}
               language={language}
               onBack={handleBack}
             />
             
             {schemes.length === 0 && status === LoadingStatus.IDLE && view !== 'SAVED' && (
                <div className="text-center mt-32 bg-[#FAF6F0] p-12 rounded-3xl border border-dashed border-[#D6CDB6]">
                   <p className="text-[#78716C] text-lg mb-4">No data currently available for your profile.</p>
                   <button 
                    onClick={() => setView('PROFILE')} 
                    className="bg-[#C08081] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#9E5E6F] transition-all"
                   >
                    Complete Your Profile
                   </button>
                </div>
             )}
          </div>
        )}

      </main>
    </div>
  );
};

export default App;


import React, { useState } from 'react';
import { ShieldCheck, Mail, Lock, ArrowRight, AlertCircle } from 'lucide-react';
import { User, Language } from '../types';
import { translations } from '../translations';
import { db } from '../services/db';

interface AuthProps {
  onLogin: (user: User) => void;
  language: Language;
}

export const Auth: React.FC<AuthProps> = ({ onLogin, language }) => {
  const t = translations[language];
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (isSignUp) {
        // Attempt Sign Up
        const user = db.auth.signup(email, password);
        onLogin(user);
      } else {
        // Attempt Login
        const user = db.auth.login(email, password);
        onLogin(user);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsSignUp(!isSignUp);
    setError(null);
    setPassword('');
  };

  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center p-4">
      <div className="w-full max-w-md overflow-hidden rounded-2xl bg-[#F0E6D2] shadow-xl border border-[#D6CDB6]">
        <div className="bg-gradient-to-r from-[#C08081] to-[#9E5E6F] px-8 py-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-white/20 text-white backdrop-blur-sm">
            <ShieldCheck size={32} />
          </div>
          <h2 className="text-2xl font-bold text-white">
            {isSignUp ? t.createAccount : t.welcomeBack}
          </h2>
          <p className="mt-2 text-[#FFE4E6] text-sm">
            {isSignUp ? t.joinText : t.signInText}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          {error && (
            <div className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-600 border border-red-200">
              <AlertCircle size={16} />
              {error}
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-medium text-[#d1ae9b]">{t.email}</label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 h-5 w-5 text-[#9CA3AF]" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-[#D6CDB6] bg-[#FCFBF9] pl-10 pr-4 py-2 text-[#44403C] focus:border-[#C08081] focus:ring-1 focus:ring-[#C08081] outline-none transition-all"
                placeholder="you@example.com"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-[#d1ae9b]">{t.password}</label>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 h-5 w-5 text-[#9CA3AF]" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-[#D6CDB6] bg-[#FCFBF9] pl-10 pr-4 py-2 text-[#44403C] focus:border-[#C08081] focus:ring-1 focus:ring-[#C08081] outline-none transition-all"
                placeholder="••••••••"
                required
                minLength={6}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="group w-full flex items-center justify-center gap-2 rounded-xl bg-[#d1ae9b] px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-[#d1ae9b]/30 transition-all hover:bg-[#C08081] focus:outline-none focus:ring-2 focus:ring-[#C08081] focus:ring-offset-2 disabled:opacity-70"
          >
            {loading ? 'Processing...' : (isSignUp ? t.createAccount : t.signIn)}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>

          <div className="text-center">
            <button
              type="button"
              onClick={toggleMode}
              className="text-sm font-medium text-[#C08081] hover:text-[#9E5E6F]"
            >
              {isSignUp ? t.haveAccount : t.noAccount}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

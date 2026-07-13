
import React, { useState } from 'react';
import { UserProfile, Language } from '../types';
import { Globe, Briefcase, DollarSign, User, Calendar, Loader2, Activity, ArrowLeft, Users } from 'lucide-react';
import { translations } from '../translations';
import { VoiceInput } from './VoiceInput';

interface InputFormProps {
  onSubmit: (profile: UserProfile) => void;
  isLoading: boolean;
  language: Language;
  onBack?: () => void;
}

const COUNTRIES = [
  "India", "United States", "United Kingdom", "Canada", "Australia", 
  "Germany", "France", "Brazil", "South Africa", "Japan", "Other"
];

const COUNTRY_CURRENCY_MAP: Record<string, string> = {
  "India": "INR",
  "United States": "USD",
  "United Kingdom": "GBP",
  "Canada": "CAD",
  "Australia": "AUD",
  "Germany": "EUR",
  "France": "EUR",
  "Brazil": "BRL",
  "South Africa": "ZAR",
  "Japan": "JPY",
  "Other": "USD"
};

const DISABILITIES = [
  "None",
  "Physical Disability (Difficulty moving/walking)",
  "Visual Disability (Blindness/Low Vision)",
  "Hearing or Speech Disability",
  "Intellectual or Learning Disability",
  "Mental Health Condition",
  "Chronic Illness",
  "Other"
];

const OCCUPATIONS = [
  "Student",
  "Salaried (Private Sector)",
  "Salaried (Government)",
  "Self-Employed",
  "Business Owner",
  "Farmer",
  "Agriculturist",
  "Daily Wage Worker",
  "Homemaker",
  "Retired",
  "Pensioner",
  "Unemployed",
  "Freelancer",
  "Gig Worker",
  "Tailor",
  "Other"
];

const CASTES = [
  "General",
  "OBC",
  "SC",
  "ST",
  "Other"
];

export const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading, language, onBack }) => {
  const t = translations[language];
  const [formData, setFormData] = useState({
    age: '',
    income: '',
    currency: 'INR',
    country: '',
    occupation: '',
    gender: '',
    disability: '',
    caste: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    if (name === 'country') {
      const suggestedCurrency = COUNTRY_CURRENCY_MAP[value] || 'USD';
      setFormData(prev => ({
        ...prev,
        country: value,
        currency: suggestedCurrency
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleVoiceInput = (field: string, text: string) => {
    const numericValue = text.replace(/[^0-9]/g, '');
    if (numericValue) {
      setFormData(prev => ({
        ...prev,
        [field]: numericValue
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.age || !formData.income || !formData.country || !formData.occupation || !formData.gender || !formData.disability || !formData.caste) {
      alert(t.fillAllFields);
      return;
    }

    const profile: UserProfile = {
      age: Number(formData.age),
      income: Number(formData.income),
      currency: formData.currency,
      country: formData.country,
      occupation: formData.occupation,
      gender: formData.gender as 'Male' | 'Female' | 'Other',
      disability: formData.disability,
      caste: formData.caste,
    };
    
    onSubmit(profile);
  };

  const getCasteLabel = (key: string) => {
    switch(key) {
      case "General": return t.general;
      case "OBC": return t.obc;
      case "SC": return t.sc;
      case "ST": return t.st;
      case "Other": return t.other;
      default: return key;
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-[#FAF6F0] rounded-2xl shadow-xl border border-[#E5DCC5] overflow-hidden">
      <div className="bg-[#F2E8D5] px-6 py-6 border-b border-[#E5DCC5] flex items-center gap-3">
        {onBack && (
          <button 
            onClick={onBack}
            className="p-2 -ml-2 rounded-full text-[#78716C] hover:bg-[#E5DCC5] hover:text-[#44403C] transition-colors"
            title={t.back}
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
        )}
        <div>
          <h2 className="text-xl font-bold text-[#44403C] flex items-center gap-2">
            <User className="h-5 w-5 text-[#9E5E6F]" />
            {t.completeProfile}
          </h2>
          <p className="text-[#78716C] text-sm mt-1">
            {t.profileSubtitle}
          </p>
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Age */}
          <div className="space-y-2 relative">
            <label className="text-sm font-medium text-[#44403C] flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#9CA3AF]" /> {t.age}
            </label>
            <div className="relative">
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                placeholder="e.g. 30"
                className="w-full rounded-lg border border-[#D6CDB6] bg-white px-3 py-2 text-[#44403C] focus:border-[#C08081] focus:ring-1 focus:ring-[#C08081] outline-none transition-all pr-10"
                required
                min="0"
                max="120"
              />
              <VoiceInput language={language} onTranscript={(text) => handleVoiceInput('age', text)} />
            </div>
          </div>

          {/* Gender */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#44403C]">{t.gender}</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className={`w-full rounded-lg border border-[#D6CDB6] px-3 py-2 focus:border-[#C08081] focus:ring-1 focus:ring-[#C08081] outline-none transition-all ${formData.gender ? 'text-[#44403C]' : 'text-[#A8A29E]'}`}
              required
            >
              <option value="" disabled>{t.selectGender}</option>
              <option value="Male">{t.male}</option>
              <option value="Female">{t.female}</option>
              <option value="Other">{t.other}</option>
            </select>
          </div>

          {/* Caste Dropdown */}
          <div className="space-y-2">
             <label className="text-sm font-medium text-[#44403C] flex items-center gap-2">
               <Users className="h-4 w-4 text-[#9CA3AF]" /> {t.caste}
             </label>
             <select
                name="caste"
                value={formData.caste}
                onChange={handleChange}
                className={`w-full rounded-lg border border-[#D6CDB6] px-3 py-2 focus:border-[#C08081] focus:ring-1 focus:ring-[#C08081] outline-none transition-all ${formData.caste ? 'text-[#44403C]' : 'text-[#A8A29E]'}`}
                required
             >
                <option value="" disabled>{t.selectCaste}</option>
                {CASTES.map(c => (
                  <option key={c} value={c}>{getCasteLabel(c)}</option>
                ))}
             </select>
          </div>

          {/* Country Dropdown */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#44403C] flex items-center gap-2">
              <Globe className="h-4 w-4 text-[#9CA3AF]" /> {t.country}
            </label>
            <select
              name="country"
              value={formData.country}
              onChange={handleChange}
              className={`w-full rounded-lg border border-[#D6CDB6] px-3 py-2 focus:border-[#C08081] focus:ring-1 focus:ring-[#C08081] outline-none transition-all ${formData.country ? 'text-[#44403C]' : 'text-[#A8A29E]'}`}
              required
            >
              <option value="" disabled>{t.selectCountry}</option>
              {COUNTRIES.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Income */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#44403C] flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-[#9CA3AF]" /> {t.annualIncome}
            </label>
            <div className="flex relative">
               <select
                name="currency"
                value={formData.currency}
                onChange={handleChange}
                className="rounded-l-lg border border-r-0 border-[#D6CDB6] bg-[#E5DCC5]/30 px-3 py-2 text-[#44403C] focus:border-[#C08081] focus:ring-1 focus:ring-[#C08081] outline-none"
              >
                <option value="INR">₹ (INR)</option>
                <option value="USD">$ (USD)</option>
                <option value="EUR">€ (EUR)</option>
                <option value="GBP">£ (GBP)</option>
                <option value="JPY">¥ (JPY)</option>
                <option value="AUD">A$ (AUD)</option>
                <option value="CAD">C$ (CAD)</option>
                <option value="BRL">R$ (BRL)</option>
                <option value="ZAR">R (ZAR)</option>
              </select>
              <div className="relative w-full">
                <input
                  type="number"
                  name="income"
                  value={formData.income}
                  onChange={handleChange}
                  placeholder="e.g. 50000"
                  className="w-full rounded-r-lg border border-[#D6CDB6] bg-white px-3 py-2 text-[#44403C] focus:border-[#C08081] focus:ring-1 focus:ring-[#C08081] outline-none transition-all pr-10"
                  required
                  min="0"
                />
                <VoiceInput language={language} onTranscript={(text) => handleVoiceInput('income', text)} />
              </div>
            </div>
          </div>

          {/* Occupation Dropdown */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#44403C] flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-[#9CA3AF]" /> {t.occupation}
            </label>
            <select
              name="occupation"
              value={formData.occupation}
              onChange={handleChange}
              className={`w-full rounded-lg border border-[#D6CDB6] px-3 py-2 focus:border-[#C08081] focus:ring-1 focus:ring-[#C08081] outline-none transition-all ${formData.occupation ? 'text-[#44403C]' : 'text-[#A8A29E]'}`}
              required
            >
              <option value="" disabled>{t.selectOccupation}</option>
              {OCCUPATIONS.map(occ => (
                <option key={occ} value={occ}>{occ}</option>
              ))}
            </select>
          </div>

          {/* Disability Dropdown */}
          <div className="space-y-2 md:col-span-2">
             <label className="text-sm font-medium text-[#44403C] flex items-center gap-2">
               <Activity className="h-4 w-4 text-[#9CA3AF]" /> {t.disabilityStatus}
             </label>
             <select
                name="disability"
                value={formData.disability}
                onChange={handleChange}
                className={`w-full rounded-lg border border-[#D6CDB6] px-3 py-2 focus:border-[#C08081] focus:ring-1 focus:ring-[#C08081] outline-none transition-all ${formData.disability ? 'text-[#44403C]' : 'text-[#A8A29E]'}`}
                required
             >
                <option value="" disabled>{t.selectDisability}</option>
                {DISABILITIES.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
             </select>
          </div>
        </div>

        <div className="pt-4">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#C08081] px-8 py-3.5 text-base font-semibold text-white shadow-lg transition-all hover:bg-[#9E5E6F] focus:outline-none focus:ring-2 focus:ring-[#C08081] focus:ring-offset-2 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 className="animate-spin h-5 w-5" />
                {t.findingSchemes}
              </>
            ) : (
              t.findSchemes
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

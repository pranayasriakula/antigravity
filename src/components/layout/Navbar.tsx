import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { 
  Brain, 
  MessageCircle, 
  CalendarCheck, 
  TrendingUp, 
  Home, 
  ShieldAlert, 
  UserCheck, 
  Languages, 
  Type, 
  Sun, 
  Moon,
  Sparkles,
  RefreshCw,
  Info
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Language } from '../../types';
import { SosModal } from '../common/SosModal';

export const Navbar: React.FC = () => {
  const { 
    viewMode, 
    setViewMode, 
    theme,
    toggleTheme,
    language, 
    setLanguage, 
    isLargeText, 
    toggleLargeText,
    isDemoData,
    loadDemoData,
    profile,
    caregiverProfile,
    clearRole
  } = useApp();

  const [isSosOpen, setIsSosOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const languages: { code: Language; label: string; native: string }[] = [
    { code: 'en', label: 'English', native: 'English' },
    { code: 'as', label: 'Assamese', native: 'অসমীয়া' },
    { code: 'hi', label: 'Hindi', native: 'हिंदी' },
  ];

  const handleModeSwitch = (mode: 'patient' | 'caregiver') => {
    setViewMode(mode);
    if (mode === 'caregiver') {
      navigate('/caregiver');
    } else {
      navigate('/');
    }
  };

  const navLinksPatient = [
    { to: '/', label: language === 'as' ? 'ঘৰ (Home)' : language === 'hi' ? 'मुख्य पृष्ठ' : 'Home', icon: Home },
    { to: '/games', label: language === 'as' ? 'মগজুৰ খেল' : language === 'hi' ? 'दिमागी कसरत' : 'Brain Exercise', icon: Brain },
    { to: '/companion', label: language === 'as' ? 'কথা পাতক' : language === 'hi' ? 'बातचीत साथी' : 'Talk to Me', icon: MessageCircle },
    { to: '/routine', label: language === 'as' ? 'কাৰ্যসূচী' : language === 'hi' ? 'दिनचर्या' : "Today's Routine", icon: CalendarCheck },
    { to: '/dashboard', label: language === 'as' ? 'মোৰ যাত্ৰা' : language === 'hi' ? 'मेरी प्रगति' : 'My Journey', icon: TrendingUp },
  ];

  const patientDisplayName = profile?.preferredName || profile?.name || 'Patient';
  const caregiverDisplayName = caregiverProfile?.name || 'Caregiver';

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-teal-100 dark:border-slate-800 shadow-sm transition-colors">
        {/* Top Announcement / Mode bar */}
        <div className="bg-gradient-to-r from-teal-800 via-teal-700 to-emerald-800 dark:from-teal-950 dark:via-slate-900 dark:to-emerald-950 text-white px-4 py-2">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
            <div className="flex items-center gap-2 font-medium">
              <span className="bg-amber-400 text-teal-950 font-bold px-2 py-0.5 rounded-full text-xs uppercase tracking-wide">
                SIH26003
              </span>
              <span className="hidden sm:inline">North Eastern Region (NER) Cognitive Companion</span>
              <span className="sm:hidden">NER MindCare</span>

              {isDemoData && (
                <span className="inline-flex items-center gap-1 bg-amber-400/20 text-amber-300 border border-amber-400/40 text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full">
                  <Info className="w-3 h-3" />
                  <span>Demo data active</span>
                </span>
              )}
            </div>

            {/* View Mode Switcher Pills */}
            <div className="flex items-center gap-2">
              <div className="inline-flex bg-teal-900/60 dark:bg-slate-800/80 p-1 rounded-full border border-teal-600/40 dark:border-slate-700">
                <button
                  onClick={() => handleModeSwitch('patient')}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 ${
                    viewMode === 'patient'
                      ? 'bg-amber-400 text-teal-950 shadow'
                      : 'text-teal-100 dark:text-slate-300 hover:text-white'
                  }`}
                >
                  <span>👵</span>
                  <span>{patientDisplayName}</span>
                </button>
                <button
                  onClick={() => handleModeSwitch('caregiver')}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 ${
                    viewMode === 'caregiver'
                      ? 'bg-white dark:bg-teal-600 text-teal-900 dark:text-white shadow'
                      : 'text-teal-100 dark:text-slate-300 hover:text-white'
                  }`}
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>{caregiverDisplayName}</span>
                </button>
              </div>

              {/* Switch Role Button */}
              <button
                onClick={() => {
                  clearRole();
                  navigate('/');
                }}
                className="bg-teal-900/60 hover:bg-teal-900 text-teal-200 hover:text-white text-xs font-semibold px-2.5 py-1 rounded-full border border-teal-600/40 flex items-center gap-1 transition-colors"
                title="Switch User Role / Select Role"
              >
                <span>Switch Role</span>
              </button>

              {/* Demo Mode Explicit Load Button */}
              <button
                onClick={() => {
                  if (confirm('Load realistic 14-day demonstration patient history for SIH evaluation?')) {
                    loadDemoData();
                  }
                }}
                className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium px-2.5 py-1 rounded-full border border-emerald-400 flex items-center gap-1 shadow-sm active:scale-95 transition-transform"
                title="Explicitly load 14-day demonstration data for SIH judges"
              >
                <RefreshCw className="w-3 h-3" />
                <span className="hidden md:inline">Load Demo Data</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Navbar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          {/* Logo */}
          <NavLink 
            to={viewMode === 'patient' ? '/' : '/caregiver'} 
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-xl p-1"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-teal-600 to-emerald-500 flex items-center justify-center text-white shadow-md shadow-teal-600/30 group-hover:scale-105 transition-transform">
              <Brain className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-2xl font-bold tracking-tight text-slate-800 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors">
                  MindCare
                </span>
                <span className="text-xs bg-teal-100 dark:bg-teal-900/60 text-teal-800 dark:text-teal-300 font-semibold px-2 py-0.5 rounded-md">
                  NER
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {viewMode === 'patient' 
                  ? (profile ? `Welcome, ${profile.preferredName}` : 'Patient Mode') 
                  : (caregiverProfile ? `Caregiver: ${caregiverProfile.name}` : 'Caregiver Workstation')}
              </p>
            </div>
          </NavLink>

          {/* Desktop Patient Navigation */}
          {viewMode === 'patient' && (
            <nav className="hidden lg:flex items-center gap-1 bg-slate-100/80 dark:bg-slate-800/80 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700">
              {navLinksPatient.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.to;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all ${
                      isActive
                        ? 'bg-teal-600 text-white shadow-sm'
                        : 'text-slate-700 dark:text-slate-300 hover:text-teal-800 dark:hover:text-white hover:bg-white/80 dark:hover:bg-slate-700/80'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>
          )}

          {/* Accessibility & Language Utilities */}
          <div className="flex items-center gap-2">
            {/* Language Selector */}
            <div className="relative inline-block">
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as Language)}
                aria-label="Select Language"
                className="bg-teal-50 dark:bg-slate-800 hover:bg-teal-100 dark:hover:bg-slate-700 text-teal-900 dark:text-teal-200 border border-teal-200 dark:border-slate-700 text-xs sm:text-sm font-semibold rounded-xl px-3 py-2 cursor-pointer focus:outline-none focus:ring-2 focus:ring-teal-500 shadow-sm"
              >
                {languages.map((l) => (
                  <option key={l.code} value={l.code} className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100">
                    {l.native} ({l.label})
                  </option>
                ))}
              </select>
            </div>

            {/* Text Size Toggle */}
            <button
              onClick={toggleLargeText}
              className={`p-2 rounded-xl border text-xs font-bold transition-colors flex items-center gap-1 ${
                isLargeText 
                  ? 'bg-teal-600 text-white border-teal-700 shadow' 
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
              title="Toggle Large Text for easy reading"
              aria-label="Toggle text size"
            >
              <Type className="w-4 h-4" />
              <span className="hidden sm:inline">{isLargeText ? 'A+ (Large)' : 'A (Normal)'}</span>
            </button>

            {/* Light / Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-amber-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle light/dark theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400 fill-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700" />
              )}
            </button>

            {/* Emergency SOS Button */}
            <button
              onClick={() => setIsSosOpen(true)}
              className="bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white font-bold text-xs sm:text-sm px-3 sm:px-4 py-2 rounded-xl shadow-md shadow-red-600/30 flex items-center gap-1.5 active:scale-95 transition-all animate-pulse"
              aria-label="Emergency SOS call"
            >
              <ShieldAlert className="w-4 h-4" />
              <span>SOS</span>
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Patient Bottom Navigation */}
        {viewMode === 'patient' && (
          <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 px-2 py-1.5 flex items-center justify-around">
            {navLinksPatient.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.to;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={`flex flex-col items-center py-1 px-2 rounded-xl text-xs font-medium transition-colors ${
                    isActive
                      ? 'text-teal-700 dark:text-teal-400 font-bold bg-teal-50 dark:bg-teal-950/60'
                      : 'text-slate-600 dark:text-slate-400 hover:text-teal-700 dark:hover:text-teal-300'
                  }`}
                >
                  <Icon className="w-5 h-5 mb-0.5" />
                  <span className="text-[11px] truncate max-w-[64px]">{item.label.split(' ')[0]}</span>
                </NavLink>
              );
            })}
          </div>
        )}
      </header>

      {/* SOS Call Modal */}
      <SosModal isOpen={isSosOpen} onClose={() => setIsSosOpen(false)} />
    </>
  );
};

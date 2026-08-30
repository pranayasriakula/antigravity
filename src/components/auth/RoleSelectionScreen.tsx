import React from 'react';
import { Brain, Sparkles, ArrowRight, RefreshCw, Languages } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Language } from '../../types';

interface RoleSelectionScreenProps {
  onSelectRole: (role: 'patient' | 'caregiver') => void;
}

export const RoleSelectionScreen: React.FC<RoleSelectionScreenProps> = ({ onSelectRole }) => {
  const { language, setLanguage, loadDemoData } = useApp();

  const languages: { code: Language; label: string; native: string }[] = [
    { code: 'en', label: 'English', native: 'English' },
    { code: 'as', label: 'Assamese', native: 'অসমীয়া' },
    { code: 'hi', label: 'Hindi', native: 'हिंदी' },
  ];

  return (
    <div className="min-h-[85vh] flex flex-col justify-center items-center py-6 px-4 max-w-4xl mx-auto space-y-8 animate-fadeIn">
      {/* Header / Brand */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 bg-teal-50 dark:bg-teal-950/80 border border-teal-200 dark:border-teal-800 px-4 py-1.5 rounded-full text-teal-800 dark:text-teal-300 text-xs sm:text-sm font-bold shadow-sm">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>SIH26003 • North Eastern Region (NER) Cognitive Platform</span>
        </div>

        <div className="flex items-center justify-center gap-3 pt-2">
          <div className="w-14 h-14 rounded-3xl bg-gradient-to-tr from-teal-600 via-teal-700 to-emerald-600 flex items-center justify-center text-white shadow-lg shadow-teal-600/30">
            <Brain className="w-8 h-8" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-800 dark:text-white">
            Mind<span className="text-teal-600 dark:text-teal-400">Care</span>
          </h1>
        </div>

        <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg max-w-xl mx-auto">
          {language === 'as'
            ? 'জ্ঞানমূলক খেল, স্মৃতি সহায়ক আৰু যত্নকাৰী নিৰীক্ষণ প্লেটফৰ্মলৈ স্বাগতম।'
            : language === 'hi'
            ? 'संज्ञानात्मक खेलों, स्मृति साथी और देखभालकर्ता निगरानी मंच में आपका स्वागत है।'
            : 'AI-Based Cognitive Gaming, Memory Assistance, and Caregiver Companion Platform.'}
        </p>

        {/* Language selector in role selection screen */}
        <div className="pt-2 flex items-center justify-center gap-2">
          <Languages className="w-4 h-4 text-slate-500" />
          <div className="inline-flex bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl border border-slate-200 dark:border-slate-700">
            {languages.map((l) => (
              <button
                key={l.code}
                onClick={() => setLanguage(l.code)}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                  language === l.code
                    ? 'bg-teal-600 text-white shadow'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {l.native}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Role Selection Question */}
      <div className="w-full text-center">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white">
          {language === 'as'
            ? 'আপুনি কেনেদৰে ব্যৱহাৰ কৰিব বিচাৰে?'
            : language === 'hi'
            ? 'आप किस रूप में उपयोग करना चाहते हैं?'
            : 'Please select your role to continue'}
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          {language === 'as'
            ? 'আপোনাৰ প্ৰয়োজনীয় বিকল্পটি বাচক'
            : language === 'hi'
            ? 'कृपया अपनी उपयुक्त भूमिका चुनें'
            : 'Select Patient to access memory games & routines, or Caregiver for monitoring & analytics.'}
        </p>
      </div>

      {/* 2 Big Accessible Role Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
        {/* Patient Card */}
        <div
          onClick={() => onSelectRole('patient')}
          className="bg-gradient-to-br from-teal-700 via-teal-800 to-emerald-900 hover:from-teal-600 hover:to-emerald-800 text-white rounded-3xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1.5 active:scale-98 flex flex-col justify-between min-h-[260px] border-2 border-teal-500/40 relative overflow-hidden group"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-4xl shadow-inner group-hover:scale-110 transition-transform">
                👵
              </div>
              <span className="bg-amber-400 text-teal-950 text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow">
                {language === 'as' ? 'ৰোগী' : language === 'hi' ? 'मरीज़' : 'Patient Mode'}
              </span>
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {language === 'as' ? 'মই এজন ৰোগী / বৃদ্ধ সদস্য' : language === 'hi' ? 'मैं मरीज़ / बुजुर्ग सदस्य हूँ' : "I am a Patient"}
              </h3>
              <p className="text-teal-100 text-sm sm:text-base mt-2 leading-relaxed">
                {language === 'as'
                  ? 'মগজুৰ খেল খেলক, দৈনন্দিন ঔষধ আৰু পানীৰ তালিকা চাওক, আৰু স্মৃতি সংগীৰ সৈতে কথা পাতক।'
                  : language === 'hi'
                  ? 'दिमागी कसरत खेलें, दिनचर्या व दवाई समय पर लें, और बोलकर बातचीत साथी से यादें साझा करें।'
                  : 'Play brain exercises, track daily medicines and hydration, and speak with your voice memory companion.'}
              </p>
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between border-t border-white/20 mt-4">
            <span className="text-xs font-bold text-teal-200">
              {language === 'as' ? 'প্ৰফাইল আৰম্ভ কৰক' : language === 'hi' ? 'शुरू करें' : 'Start Patient Profile'}
            </span>
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-1 transition-transform">
              <ArrowRight className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>

        {/* Caregiver Card */}
        <div
          onClick={() => onSelectRole('caregiver')}
          className="bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 hover:from-slate-800 hover:to-indigo-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1.5 active:scale-98 flex flex-col justify-between min-h-[260px] border-2 border-slate-700/60 relative overflow-hidden group"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-16 h-16 rounded-2xl bg-indigo-500/20 backdrop-blur-md flex items-center justify-center text-4xl shadow-inner group-hover:scale-110 transition-transform">
                👩‍⚕️
              </div>
              <span className="bg-indigo-400 text-slate-950 text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow">
                {language === 'as' ? 'যত্নকাৰী' : language === 'hi' ? 'देखभालकर्ता' : 'Caregiver Hub'}
              </span>
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {language === 'as' ? 'মই এজন যত্নকাৰী / পৰিয়ালৰ সদস্য' : language === 'hi' ? 'मैं देखभालकर्ता / परिवार का सदस्य हूँ' : "I am a Caregiver"}
              </h3>
              <p className="text-slate-300 text-sm sm:text-base mt-2 leading-relaxed">
                {language === 'as'
                  ? 'ৰোগীৰ জ্ঞানমূলক উন্নতি, ঔষধৰ সময়সূচী, স্মৃতি আৰু জৰুৰীকালীন যোগাযোগ নিয়ন্ত্ৰণ কৰক।'
                  : language === 'hi'
                  ? 'मरीज़ की संज्ञानात्मक प्रगति, दिनचर्या अनुपालन, यादें एवं आपातकालीन संपर्क प्रबंधित करें।'
                  : 'Monitor cognitive metrics, manage routine schedules, update memory vault, and configure emergency SOS contacts.'}
              </p>
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between border-t border-white/20 mt-4">
            <span className="text-xs font-bold text-indigo-200">
              {language === 'as' ? 'যত্নকাৰী পোৰ্টেল' : language === 'hi' ? 'केयरगिवर पोर्टल' : 'Open Caregiver Portal'}
            </span>
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-1 transition-transform">
              <ArrowRight className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Evaluation Demo Loader Helper */}
      <div className="pt-2 text-center">
        <button
          onClick={() => {
            loadDemoData();
            onSelectRole('patient');
          }}
          className="inline-flex items-center gap-2 text-xs font-semibold text-teal-700 dark:text-teal-300 hover:text-teal-800 dark:hover:text-teal-200 bg-teal-50 dark:bg-teal-950/60 hover:bg-teal-100 dark:hover:bg-teal-900 border border-teal-200 dark:border-teal-800 px-4 py-2 rounded-full transition-colors shadow-sm"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Quick Evaluation: Load Sample 14-Day Patient Demo Data</span>
        </button>
      </div>
    </div>
  );
};

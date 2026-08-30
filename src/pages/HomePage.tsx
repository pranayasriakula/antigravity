import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Brain, 
  MessageCircle, 
  CalendarCheck, 
  TrendingUp, 
  Sparkles, 
  Heart, 
  Volume2, 
  ArrowRight, 
  CheckCircle2, 
  Sun, 
  Moon, 
  Coffee,
  Smile,
  Info
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AudioButton } from '../components/common/AudioButton';
import { RoutineItem, MemoryItem } from '../types';

export const HomePage: React.FC = () => {
  const { profile, routines, metrics, memories, language, isDemoData } = useApp();
  const navigate = useNavigate();

  // Dynamic greeting based on current local hour
  const currentHour = new Date().getHours();
  let timeGreeting = 'Good Morning';
  let regionalGreeting = {
    as: 'শুভ ৰাতিপুৱা',
    hi: 'शुभ प्रभात'
  };

  if (currentHour >= 12 && currentHour < 17) {
    timeGreeting = 'Good Afternoon';
    regionalGreeting = { as: 'শুভ দুপৰীয়া', hi: 'शुभ दोपहर' };
  } else if (currentHour >= 17) {
    timeGreeting = 'Good Evening';
    regionalGreeting = { as: 'শুভ সন্ধিয়া', hi: 'शुभ संध्या' };
  }

  const patientName = profile?.preferredName || profile?.name || 'Friend';
  const patientLocation = profile?.location || 'Guwahati, Assam';

  const localizedGreeting = language === 'as' 
    ? `${regionalGreeting.as}, ${patientName} ❤️` 
    : language === 'hi' 
    ? `${regionalGreeting.hi}, ${patientName} जी ❤️` 
    : `${timeGreeting}, ${patientName} ❤️`;

  const completedRoutines = routines.filter((r: RoutineItem) => r.completed).length;
  const routinePct = routines.length > 0 ? Math.round((completedRoutines / routines.length) * 100) : 0;

  const audioGreeting = `${localizedGreeting}. Today you have completed ${completedRoutines} out of ${routines.length} daily routine activities. Your memory companion is ready whenever you want to talk.`;

  const bigActions = [
    {
      id: 'games',
      title: language === 'as' ? 'মগজুৰ খেল' : language === 'hi' ? 'दिमागी कसरत' : 'Brain Exercise',
      subtitle: language === 'as' ? 'স্মৃতি আৰু মনোযোগৰ খেল' : language === 'hi' ? 'स्मृति और ध्यान के खेल' : 'Memory & Focus Games',
      icon: Brain,
      emoji: '🧠',
      path: '/games',
      gradient: 'from-teal-600 via-teal-700 to-emerald-700 dark:from-teal-800 dark:via-teal-900 dark:to-emerald-950',
      badge: `${metrics.totalGamesPlayed} Played`
    },
    {
      id: 'companion',
      title: language === 'as' ? 'কথা পাতক' : language === 'hi' ? 'मुझसे बात करें' : 'Talk to Me',
      subtitle: language === 'as' ? 'পৰিয়াল আৰু স্মৃতিৰ কথা' : language === 'hi' ? 'परिवार और यादों की बातें' : 'Voice Memory Companion',
      icon: MessageCircle,
      emoji: '🗣️',
      path: '/companion',
      gradient: 'from-amber-500 via-amber-600 to-orange-600 dark:from-amber-700 dark:via-amber-800 dark:to-orange-950',
      badge: 'Assamese • Hindi • English'
    },
    {
      id: 'routine',
      title: language === 'as' ? 'আজিৰ কাৰ্যসূচী' : language === 'hi' ? 'आज की दिनचर्या' : "Today's Routine",
      subtitle: language === 'as' ? 'ঔষধ আৰু পানী খোৱাৰ সময়' : language === 'hi' ? 'दवाई और स्वास्थ्य का समय' : 'Medicine & Health Schedule',
      icon: CalendarCheck,
      emoji: '💊',
      path: '/routine',
      gradient: 'from-emerald-600 via-teal-600 to-cyan-700 dark:from-emerald-800 dark:via-teal-900 dark:to-cyan-950',
      badge: `${completedRoutines}/${routines.length} Done`
    },
    {
      id: 'dashboard',
      title: language === 'as' ? 'মোৰ যাত্ৰা' : language === 'hi' ? 'मेरी प्रगति' : 'My Journey',
      subtitle: language === 'as' ? 'প্ৰগতি আৰু স্কোৰ চাওক' : language === 'hi' ? 'प्रगति और रुझान देखें' : 'Cognitive Activity & Trends',
      icon: TrendingUp,
      emoji: '📊',
      path: '/dashboard',
      gradient: 'from-indigo-600 via-indigo-700 to-blue-700 dark:from-indigo-800 dark:via-indigo-900 dark:to-blue-950',
      badge: `${metrics.cognitiveActivityScore}/100 Score`
    }
  ];

  const peopleMemories = memories.filter((m: MemoryItem) => m.category === 'person');

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Demo Data Notice Banner */}
      {isDemoData && (
        <div className="bg-amber-50 dark:bg-amber-950/50 border-2 border-amber-400/60 rounded-2xl p-4 flex items-center justify-between gap-4 text-amber-900 dark:text-amber-200 text-sm shadow-sm animate-fadeIn">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-400/20 rounded-xl text-amber-600 dark:text-amber-300">
              <Info className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold uppercase text-xs tracking-wider bg-amber-200 dark:bg-amber-800/60 px-2 py-0.5 rounded-md text-amber-950 dark:text-amber-100 mr-2">
                Demo Data Active
              </span>
              <span>14-day sample patient records active for SIH demonstration.</span>
            </div>
          </div>
        </div>
      )}

      {/* Warm Elderly Greeting Card */}
      <div className="bg-gradient-to-r from-teal-800 via-teal-700 to-emerald-800 dark:from-teal-950 dark:via-slate-900 dark:to-emerald-950 rounded-3xl p-6 sm:p-10 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden border border-teal-700/50 dark:border-slate-800">
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-white/5 rounded-full blur-2xl pointer-events-none" />

        <div className="space-y-3 z-10">
          <div className="inline-flex items-center gap-2 bg-white/15 dark:bg-slate-800/60 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-semibold text-teal-100 dark:text-teal-200 border border-white/20 dark:border-slate-700">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>{patientLocation} • {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
          </div>

          <div className="flex items-center gap-3">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              {localizedGreeting}
            </h1>
            <AudioButton textToSpeak={audioGreeting} size="md" />
          </div>

          <p className="text-teal-100 dark:text-slate-300 text-base sm:text-lg max-w-xl leading-relaxed">
            {language === 'as'
              ? 'আজি আপোনাৰ দিনটো আনন্দময় হওক। আপোনাৰ স্মৃতি সঙ্গী আৰু মগজুৰ খেল আপোনাৰ বাবে সাজু হৈ আছে।'
              : language === 'hi'
              ? 'आशा है आप स्वस्थ और प्रसन्न हैं। आपके लिए मनोरंजक खेल और दिनचर्या तैयार है।'
              : 'Wishing you a peaceful and cheerful day. Your memory companion and brain exercises are ready for you.'}
          </p>
        </div>

        {/* Today's Progress Highlight Pill */}
        <div className="bg-white/10 dark:bg-slate-800/60 backdrop-blur-md border border-white/20 dark:border-slate-700 rounded-3xl p-6 text-center shrink-0 w-full md:w-auto min-w-[220px] z-10">
          <span className="text-xs uppercase font-bold tracking-wider text-teal-200 dark:text-teal-300">
            {language === 'as' ? 'আজিৰ অগ্ৰগতি' : language === 'hi' ? 'आज की प्रगति' : "Today's Adherence"}
          </span>
          <div className="text-4xl sm:text-5xl font-black text-amber-300 mt-1">
            {routinePct}%
          </div>
          <p className="text-xs text-teal-100 dark:text-slate-300 mt-2 font-medium">
            {completedRoutines} of {routines.length} routines completed
          </p>
        </div>
      </div>

      {/* 4 Big Action Cards (Elderly Accessible) */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white">
            {language === 'as' ? 'আজিৰ কাৰ্য্যসূচী আৰু খেল' : language === 'hi' ? 'मुख्य गतिविधियाँ' : 'What would you like to do?'}
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold hidden sm:inline">
            Tap any large card to begin
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          {bigActions.map((action) => {
            return (
              <div
                key={action.id}
                onClick={() => navigate(action.path)}
                className={`bg-gradient-to-br ${action.gradient} text-white rounded-3xl p-6 sm:p-8 shadow-card hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1.5 active:scale-98 flex flex-col justify-between min-h-[190px] relative overflow-hidden group border border-white/10`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="p-4 bg-white/20 dark:bg-white/10 backdrop-blur-md rounded-2xl text-4xl sm:text-5xl shadow-inner group-hover:scale-110 transition-transform">
                    {action.emoji}
                  </div>
                  <span className="bg-black/20 backdrop-blur-md text-white/90 text-xs font-bold px-3 py-1 rounded-full border border-white/20">
                    {action.badge}
                  </span>
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                      {action.title}
                    </h3>
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-1.5 transition-transform">
                      <ArrowRight className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <p className="text-white/80 text-sm font-medium mt-1">
                    {action.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* People I Remember (Quick Preview Carousel/Grid) */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border-2 border-teal-100 dark:border-slate-800 shadow-card space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 rounded-2xl">
              <Heart className="w-6 h-6 fill-rose-500/20" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white">
                {language === 'as' ? 'মোৰ আত্মীয়-স্বজন' : language === 'hi' ? 'जिन्हें मैं याद रखता हूँ' : 'People I Remember'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
                {language === 'as' ? 'কাৰ্ডত স্পৰ্শ কৰি তেওঁলোকৰ কথা শুনক' : language === 'hi' ? 'कार्ड पर टैप करके आवाज़ में सुनें' : 'Tap any family member to hear a comforting memory'}
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate('/companion')}
            className="text-teal-700 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 font-bold text-sm flex items-center gap-1 hover:underline"
          >
            <span>{language === 'as' ? 'সকলো স্মৃতি চাওক' : language === 'hi' ? 'सभी यादें देखें' : 'View All in Companion'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {peopleMemories.slice(0, 3).map((person: MemoryItem) => {
            const memoryToSpeak = language === 'as' && person.regionalTranslations?.as
              ? `${person.regionalTranslations.as.name || person.name} (${person.regionalTranslations.as.relationship || person.relationship}). ${person.regionalTranslations.as.text}`
              : language === 'hi' && person.regionalTranslations?.hi
              ? `${person.regionalTranslations.hi.name || person.name} (${person.regionalTranslations.hi.relationship || person.relationship}). ${person.regionalTranslations.hi.text}`
              : `${person.name} (${person.relationship}). ${person.memoryText}`;

            return (
              <div
                key={person.id}
                onClick={() => {}}
                className="bg-slate-50 dark:bg-slate-800/80 hover:bg-teal-50/60 dark:hover:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 hover:border-teal-400 dark:hover:border-teal-500 rounded-3xl p-4 sm:p-5 transition-all duration-300 shadow-sm hover:shadow-md flex flex-col justify-between group"
              >
                <div>
                  <div className="relative mb-3">
                    <img
                      src={person.imageUrl}
                      alt={person.name}
                      className="w-full h-36 object-cover rounded-2xl shadow-inner group-hover:scale-105 transition-transform"
                    />
                    <span className="absolute bottom-2 left-2 bg-teal-900/85 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                      {person.relationship}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-400">
                      {language === 'as' && person.regionalTranslations?.as?.name
                        ? person.regionalTranslations.as.name
                        : language === 'hi' && person.regionalTranslations?.hi?.name
                        ? person.regionalTranslations.hi.name
                        : person.name}
                    </h3>
                    <AudioButton textToSpeak={memoryToSpeak} size="sm" />
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 line-clamp-2">
                    {language === 'as' && person.regionalTranslations?.as?.text
                      ? person.regionalTranslations.as.text
                      : language === 'hi' && person.regionalTranslations?.hi?.text
                      ? person.regionalTranslations.hi.text
                      : person.memoryText}
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-700">
                  <span className="text-[11px] text-teal-700 dark:text-teal-400 font-bold inline-flex items-center gap-1">
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Tap speaker icon to listen</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

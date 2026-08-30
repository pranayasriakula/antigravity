import React, { useState } from 'react';
import { 
  CalendarCheck, 
  Clock, 
  CheckCircle2, 
  Circle, 
  Plus, 
  Pill, 
  Droplet, 
  Utensils, 
  Activity, 
  Sparkles, 
  Moon, 
  BellRing,
  Volume2,
  Check,
  RotateCcw,
  Info
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RoutineItem, RoutineCategory } from '../types';
import { AudioButton } from '../components/common/AudioButton';
import { AddRoutineModal } from '../components/routine/AddRoutineModal';

export const RoutinePage: React.FC = () => {
  const { routines, toggleRoutine, snoozeRoutine, language, speak, profile, isDemoData } = useApp();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const completedCount = routines.filter((r: RoutineItem) => r.completed).length;
  const totalCount = routines.length;
  const completionPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const getCategoryIcon = (category: RoutineCategory) => {
    switch (category) {
      case 'medicine': return Pill;
      case 'hydration': return Droplet;
      case 'meal': return Utensils;
      case 'activity': return Activity;
      case 'rest': return Moon;
      default: return CalendarCheck;
    }
  };

  const getCategoryColor = (category: RoutineCategory) => {
    switch (category) {
      case 'medicine': return 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800';
      case 'hydration': return 'bg-cyan-100 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 border-cyan-200 dark:border-cyan-800';
      case 'meal': return 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800';
      case 'activity': return 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800';
      default: return 'bg-teal-100 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-800';
    }
  };

  const handleToggle = (item: RoutineItem) => {
    toggleRoutine(item.id);
    const nextState = !item.completed;
    const titleText = (language === 'as' && item.regionalTitle?.as)
      ? item.regionalTitle.as
      : (language === 'hi' && item.regionalTitle?.hi)
      ? item.regionalTitle.hi
      : item.title;

    if (nextState) {
      const congratText = language === 'as'
        ? `সুন্দৰ! ${titleText} সম্পূৰ্ণ কৰা হ'ল।`
        : language === 'hi'
        ? `बहुत बढ़िया! ${titleText} पूरा हो गया है।`
        : `Well done! ${titleText} marked completed.`;
      speak(congratText, language);
    }
  };

  const patientName = profile?.preferredName || profile?.name || 'Patient';

  const fullScheduleText = `Today's schedule for ${patientName}. You have completed ${completedCount} out of ${totalCount} activities. ` +
    routines.map(r => `${r.time}: ${r.title}, ${r.completed ? 'completed' : 'pending'}.`).join(' ');

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Demo Notice */}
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
              <span>Showing standard daily routine schedule. Completing routines updates adherence scores in real-time.</span>
            </div>
          </div>
        </div>
      )}

      {/* Hero Header */}
      <div className="bg-gradient-to-r from-teal-800 via-teal-700 to-emerald-800 dark:from-teal-950 dark:via-slate-900 dark:to-emerald-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-teal-700/50 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="p-2 bg-white/20 rounded-xl">
              <CalendarCheck className="w-6 h-6 text-amber-300" />
            </span>
            <span className="text-xs uppercase tracking-wider font-bold text-teal-200">
              {language === 'as' ? 'দৈনন্দিন স্বাস্থ্য কাৰ্যসূচী' : language === 'hi' ? 'दैनिक दिनचर्या सहायक' : 'Smart Daily Routine Assistant'}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl sm:text-4xl font-extrabold">
              {language === 'as' ? 'আজিৰ কাৰ্যসূচী' : language === 'hi' ? 'आज की दिनचर्या' : "Today's Routine"}
            </h1>
            <AudioButton textToSpeak={fullScheduleText} size="sm" />
          </div>
          <p className="text-teal-100 dark:text-slate-300 text-sm sm:text-base max-w-xl mt-1">
            {language === 'as'
              ? 'ঔষধ, পানী আৰু দৈনন্দিন স্বাস্থ্যবিধি সঠিক সময়ত পালন কৰক।'
              : language === 'hi'
              ? 'दवाई, पानी और स्वस्थ आदतों का समय पर पालन करें।'
              : 'Gentle reminders for medicine, hydration, nutritious meals, and healthy habits.'}
          </p>
        </div>

        {/* Adherence Gauge Pill */}
        <div className="bg-white/10 dark:bg-slate-800/60 backdrop-blur-md rounded-3xl p-5 border border-white/20 dark:border-slate-700 text-center shrink-0 w-full md:w-auto min-w-[200px]">
          <span className="text-xs uppercase font-bold text-teal-200 dark:text-teal-300">
            {language === 'as' ? 'আজিৰ অগ্ৰগতি' : language === 'hi' ? 'आज की पूर्णता' : 'Completed Today'}
          </span>
          <div className="text-4xl sm:text-5xl font-black text-amber-300 mt-1">
            {completionPct}%
          </div>
          <p className="text-xs text-teal-100 dark:text-slate-300 mt-1">
            {completedCount} of {totalCount} completed
          </p>
        </div>
      </div>

      {/* Routine Timeline Actions Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white">
          {language === 'as' ? 'সময় অনুসৰি তালিকা' : language === 'hi' ? 'समयबद्ध कार्यक्रम' : 'Daily Schedule Timeline'}
        </h2>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-teal-600 hover:bg-teal-700 text-white font-bold px-4 py-2.5 rounded-2xl text-xs sm:text-sm flex items-center gap-1.5 shadow transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>{language === 'as' ? 'নতুন কাম যোগ কৰক' : language === 'hi' ? 'गतिविधि जोड़ें' : 'Add Routine'}</span>
        </button>
      </div>

      {/* Timeline Items List */}
      <div className="space-y-4">
        {routines.map((item: RoutineItem) => {
          const Icon = getCategoryIcon(item.category);
          const colorClass = getCategoryColor(item.category);
          const title = (language === 'as' && item.regionalTitle?.as)
            ? item.regionalTitle.as
            : (language === 'hi' && item.regionalTitle?.hi)
            ? item.regionalTitle.hi
            : item.title;

          const itemSpeech = `${item.time}. ${title}. ${item.description || ''}. Status: ${item.completed ? 'Completed' : 'Pending'}.`;

          return (
            <div
              key={item.id}
              className={`rounded-3xl border-2 p-5 sm:p-6 transition-all duration-300 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                item.completed
                  ? 'bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/60 text-slate-700 dark:text-slate-200'
                  : 'bg-white dark:bg-slate-900 border-teal-100 dark:border-slate-800 text-slate-800 dark:text-slate-100 hover:border-teal-300 dark:hover:border-teal-600 shadow-card'
              }`}
            >
              {/* Left Column: Time, Category Icon, Title & Description */}
              <div className="flex items-start gap-4 flex-1">
                {/* Time Badge */}
                <div className="flex flex-col items-center justify-center p-3 bg-slate-100 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 min-w-[80px] shrink-0 text-center">
                  <Clock className="w-4 h-4 text-teal-700 dark:text-teal-400 mb-1" />
                  <span className="text-xs sm:text-sm font-extrabold font-mono text-slate-800 dark:text-slate-200">
                    {item.time}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${colorClass} flex items-center gap-1`}>
                      <Icon className="w-3 h-3" />
                      <span className="capitalize">{item.category}</span>
                    </span>
                    {item.completed && (
                      <span className="text-[11px] font-bold bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 px-2.5 py-0.5 rounded-full border border-emerald-300 dark:border-emerald-700 flex items-center gap-1">
                        <Check className="w-3 h-3" />
                        <span>Completed</span>
                      </span>
                    )}
                    {item.snoozedUntil && (
                      <span className="text-[11px] font-bold bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 px-2.5 py-0.5 rounded-full border border-amber-300 dark:border-amber-700 flex items-center gap-1">
                        <BellRing className="w-3 h-3" />
                        <span>Snoozed until {item.snoozedUntil}</span>
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <h3 className={`text-lg sm:text-xl font-bold ${item.completed ? 'line-through text-slate-500 dark:text-slate-400' : 'text-slate-800 dark:text-white'}`}>
                      {title}
                    </h3>
                    <AudioButton textToSpeak={itemSpeech} size="sm" />
                  </div>

                  {item.description && (
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>

              {/* Right Column: Complete & Snooze Controls */}
              <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-800">
                {!item.completed && (
                  <button
                    onClick={() => snoozeRoutine(item.id, 15)}
                    className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold transition-colors"
                    title="Remind again in 15 minutes"
                  >
                    Snooze 15m
                  </button>
                )}

                <button
                  onClick={() => handleToggle(item)}
                  className={`px-5 py-2.5 rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-2 shadow-sm transition-all active:scale-95 ${
                    item.completed
                      ? 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20'
                  }`}
                >
                  {item.completed ? (
                    <>
                      <RotateCcw className="w-4 h-4" />
                      <span>Undo</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Mark Done</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Routine Modal */}
      <AddRoutineModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
    </div>
  );
};

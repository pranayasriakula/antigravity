import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain, Sparkles, Layers, ListOrdered, ArrowRight, Trophy, Zap, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AudioButton } from '../../components/common/AudioButton';

export const GamesHubPage: React.FC = () => {
  const { language, getDifficulty, metrics } = useApp();
  const navigate = useNavigate();

  const diffBadge = (level: number) => {
    if (level === 1) return { label: 'Gentle (Level 1)', color: 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800' };
    if (level === 2) return { label: 'Balanced (Level 2)', color: 'bg-teal-100 dark:bg-teal-950/80 text-teal-800 dark:text-teal-300 border-teal-300 dark:border-teal-800' };
    return { label: 'Active (Level 3)', color: 'bg-purple-100 dark:bg-purple-950/80 text-purple-800 dark:text-purple-300 border-purple-300 dark:border-purple-800' };
  };

  const games = [
    {
      id: 'memory-match',
      title: language === 'as' ? 'স্মৃতি খেল' : language === 'hi' ? 'मेमोरी मैच' : 'Memory Match',
      subtitle: language === 'as' ? 'কাৰ্ডত টিপি মিল বিচাৰক' : language === 'hi' ? 'कार्ड पलटें और जोड़ियाँ ढूँढें' : 'Visual Recall & Image Pairing',
      description: language === 'as'
        ? 'অসমৰ প্ৰাকৃতিক আৰু সাংস্কৃতিক কাৰ্ডবোৰ ঘূৰাই একে ছবিৰ জোৰা মিলাওক।'
        : language === 'hi'
        ? 'संस्कृति और दैनिक जीवन से जुड़े कार्ड्स की जोड़ियाँ बनाकर स्मृति को सक्रिय रखें।'
        : 'Flip and match pairs of familiar cultural and daily life illustrations to strengthen short-term memory.',
      icon: '🎴',
      path: '/games/memory-match',
      color: 'from-teal-600 to-emerald-600',
      difficulty: getDifficulty('memory-match'),
      performance: metrics.memoryPerformance
    },
    {
      id: 'pattern-memory',
      title: language === 'as' ? 'চানেকি মনত ৰখা' : language === 'hi' ? 'पैटर्न मेमोरी' : 'Pattern Memory',
      subtitle: language === 'as' ? 'উজ্জ্বল ৰঙৰ ক্ৰম অনুসৰণ কৰক' : language === 'hi' ? 'चमकते रंगों का क्रम दोहराएं' : 'Attention & Sequence Recall',
      description: language === 'as'
        ? 'প্ৰথমে বাকচবোৰ জ্বলি উঠা ক্ৰম লক্ষ্য কৰক আৰু ঠিক তেনেদৰেই স্পৰ্শ কৰক।'
        : language === 'hi'
        ? 'चमकते हुए रंगीन बॉक्सेस का क्रम ध्यान से देखें और उसी क्रम में दोहराएं।'
        : 'Watch luminous color pulses across the grid and repeat the sequence in exact order to boost sustained focus.',
      icon: '✨',
      path: '/games/pattern-memory',
      color: 'from-amber-500 to-orange-600',
      difficulty: getDifficulty('pattern-memory'),
      performance: metrics.attentionPerformance
    },
    {
      id: 'sequence-completion',
      title: language === 'as' ? 'ক্ৰম সম্পূৰ্ণ কৰা' : language === 'hi' ? 'अनुक्रम पूर्णता' : 'Sequence Completion',
      subtitle: language === 'as' ? 'স্বাভাৱিক নিয়ম বুজি খালী ঠাই পূৰণ কৰক' : language === 'hi' ? 'क्रम देखकर अगला चरण चुनें' : 'Logical Progression & Daily Life',
      description: language === 'as'
        ? 'দিনটোৰ সময়, চাহ প্ৰস্তুতি আৰু ঋতুৰ ক্ৰম সম্পূৰ্ণ কৰক।'
        : language === 'hi'
        ? 'दिनचर्या, चाय बनाने और मौसम के स्वाभाविक क्रम को पूरा करें।'
        : 'Identify logical patterns from daily routines, nature cycles, and familiar numbers to exercise problem-solving.',
      icon: '🧩',
      path: '/games/sequence-completion',
      color: 'from-indigo-600 to-blue-600',
      difficulty: getDifficulty('sequence-completion'),
      performance: metrics.patternPerformance
    },
  ];

  const headerAudio = language === 'as'
    ? `মগজুৰ ব্যায়াম কেন্দ্ৰ। ইয়াত ৩ টা মনোৰম খেল আছে যিয়ে স্মৃতিশক্তি আৰু মনোযোগ সতেজ কৰি ৰাখে।`
    : language === 'hi'
    ? `संज्ञानात्मक खेल केंद्र। यहाँ 3 मनोरंजक खेल हैं जो स्मृति और ध्यान को सक्रिय रखते हैं।`
    : `Adaptive Cognitive Arena. Choose from three engaging brain exercises tailored to support memory and focus.`;

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-teal-800 via-teal-700 to-emerald-800 dark:from-teal-950 dark:via-slate-900 dark:to-emerald-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-teal-700/50 dark:border-slate-800">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-white/20 rounded-xl">
              <Brain className="w-6 h-6 text-amber-300" />
            </span>
            <span className="text-xs uppercase tracking-wider font-bold text-teal-200">
              {language === 'as' ? 'মগজুৰ সক্ৰিয়তা' : language === 'hi' ? 'संज्ञानात्मक अखाड़ा' : 'Adaptive Cognitive Arena'}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl sm:text-4xl font-extrabold">
              {language === 'as' ? 'মগজুৰ খেল আৰু ব্যায়াম' : language === 'hi' ? 'दिमागी कसरत और खेल' : 'Brain Exercises'}
            </h1>
            <AudioButton textToSpeak={headerAudio} size="sm" />
          </div>
          <p className="text-teal-100 dark:text-slate-300 text-sm sm:text-base max-w-xl">
            {language === 'as'
              ? 'দৈনিক খেল খেলিলে স্মৃতি সতেজ আৰু মন প্ৰফুল্ল থাকে। অসুবিধাৰ মাত্ৰা আপোনাৰ প্ৰদৰ্শন অনুসৰি আপোনা-আপুনি মিল খাই যায়।'
              : language === 'hi'
              ? 'नियमित रूप से खेल खेलने से स्मृति और एकाग्रता मजबूत होती है। खेल की कठिनाई आपके अनुसार अनुकूलित होती है।'
              : 'Stimulating exercises that gently adapt to your pace. High accuracy elevates the level, while comforting support eases it when needed.'}
          </p>
        </div>

        {/* Quick Overall Stats */}
        <div className="bg-white/10 dark:bg-slate-800/60 backdrop-blur-md rounded-2xl p-4 border border-white/20 dark:border-slate-700 text-center shrink-0 w-full md:w-auto">
          <span className="text-xs uppercase text-teal-200 font-semibold">
            {language === 'as' ? 'মুঠ খেলা খেল' : language === 'hi' ? 'कुल खेल सत्र' : 'Total Sessions'}
          </span>
          <div className="text-3xl font-extrabold text-amber-300 mt-0.5">
            {metrics.totalGamesPlayed}
          </div>
          <span className="text-xs text-teal-100 dark:text-slate-300">
            {metrics.hasPlayedAnyGame ? `Score: ${metrics.cognitiveActivityScore}/100` : 'Ready to start'}
          </span>
        </div>
      </div>

      {/* Games Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {games.map((game) => {
          const badge = diffBadge(game.difficulty);
          return (
            <div
              key={game.id}
              onClick={() => navigate(game.path)}
              className="bg-white dark:bg-slate-900 rounded-3xl p-6 border-2 border-teal-100 dark:border-slate-800 hover:border-teal-400 dark:hover:border-teal-500 shadow-card hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer group hover:-translate-y-1"
            >
              <div>
                {/* Header icon & badge */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="text-4xl sm:text-5xl p-3 bg-teal-50 dark:bg-teal-950/60 rounded-2xl border border-teal-100 dark:border-teal-800 group-hover:scale-110 transition-transform">
                    {game.icon}
                  </div>
                  <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${badge.color}`}>
                    {badge.label}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-bold text-slate-800 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors">
                    {game.title}
                  </h3>
                  <AudioButton textToSpeak={`${game.title}. ${game.description}`} size="sm" />
                </div>

                <p className="text-xs font-semibold text-teal-700 dark:text-teal-400 mt-0.5">
                  {game.subtitle}
                </p>

                <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                  {game.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Performance: <strong className="text-teal-700 dark:text-teal-300">{game.performance > 0 ? `${game.performance}%` : '—'}</strong>
                </span>
                <span className="inline-flex items-center gap-1 text-sm font-bold text-teal-700 dark:text-teal-400 group-hover:text-teal-800 dark:group-hover:text-teal-300 group-hover:translate-x-1 transition-transform">
                  <span>{language === 'as' ? 'খেলক' : language === 'hi' ? 'खेलें' : 'Play'}</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

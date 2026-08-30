import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Trophy, Star, ArrowUpRight, ArrowDownRight, Minus, RotateCcw, Home, Sparkles, Award } from 'lucide-react';
import { GameResult } from '../../types';
import { useApp } from '../../context/AppContext';
import { AudioButton } from '../common/AudioButton';

interface GameResultModalProps {
  isOpen: boolean;
  result: GameResult | null;
  onPlayAgain: () => void;
  onGoHome: () => void;
  onNextGame?: () => void;
}

export const GameResultModal: React.FC<GameResultModalProps> = ({
  isOpen,
  result,
  onPlayAgain,
  onGoHome,
  onNextGame
}) => {
  const { language, speak } = useApp();

  useEffect(() => {
    if (isOpen && result) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#14b8a6', '#f59e0b', '#f43f5e', '#10b981']
        });
      } catch (e) {
        // ignore if canvas not supported
      }

      let voiceSummary = `Wonderful job! You scored ${result.score} points with ${result.accuracy} percent accuracy. ${result.feedback}`;
      if (language === 'as') {
        voiceSummary = `অসাধাৰণ! আপুনি ${result.accuracy} শতাংশ সঠিকতাৰে ${result.score} নম্বৰ লাভ কৰিলে। ${result.feedback}`;
      } else if (language === 'hi') {
        voiceSummary = `बहुत बढ़िया! आपने ${result.accuracy} प्रतिशत सटीकता के साथ ${result.score} अंक प्राप्त किए हैं। ${result.feedback}`;
      }
      speak(voiceSummary, language);
    }
  }, [isOpen, result]);

  if (!isOpen || !result) return null;

  const diffLabels = {
    1: { en: 'Level 1 (Gentle)', as: 'স্তৰ ১ (সহজ)', hi: 'स्तर 1 (सरल)' },
    2: { en: 'Level 2 (Balanced)', as: 'স্তৰ ২ (মধ্যম)', hi: 'स्तर 2 (मध्यम)' },
    3: { en: 'Level 3 (Active)', as: 'স্তৰ ৩ (সক্ৰিয়)', hi: 'स्तर 3 (उन्नत)' }
  };

  const getChangeBadge = () => {
    if (result.difficultyChange === 'increased') {
      return (
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700">
          <ArrowUpRight className="w-3.5 h-3.5" />
          {language === 'as' ? 'স্তৰ বৃদ্ধি পালে! (Level Up)' : language === 'hi' ? 'कठिनाई स्तर बढ़ा!' : 'Level Up (Accuracy ≥ 80%)'}
        </span>
      );
    }
    if (result.difficultyChange === 'decreased') {
      return (
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700">
          <ArrowDownRight className="w-3.5 h-3.5" />
          {language === 'as' ? 'সহজ স্তৰ নিৰ্বাচন কৰা হ\'ল' : language === 'hi' ? 'सरल स्तर पर समायोजित' : 'Eased for comfort (Accuracy < 40%)'}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-blue-100 dark:bg-blue-950/80 text-blue-800 dark:text-blue-300 border border-blue-300 dark:border-blue-700">
        <Minus className="w-3.5 h-3.5" />
        {language === 'as' ? 'বৰ্তমান স্তৰ অক্ষুণ্ণ ৰখা হ\'ল' : language === 'hi' ? 'समान स्तर पर जारी' : 'Level Maintained (40–79%)'}
      </span>
    );
  };

  const audioSummary = `${result.gameName}. Score: ${result.score}. Accuracy: ${result.accuracy} percent. ${result.feedback}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border-4 border-teal-500/30 text-slate-800 dark:text-slate-100 relative text-center">
        {/* Celebration Header Icon */}
        <div className="w-20 h-20 mx-auto -mt-12 bg-gradient-to-tr from-amber-400 to-amber-500 rounded-full flex items-center justify-center text-white shadow-xl shadow-amber-500/40 border-4 border-white dark:border-slate-800 animate-bounce">
          <Trophy className="w-10 h-10 fill-white" />
        </div>

        <div className="mt-3 flex items-center justify-center gap-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white">
            {language === 'as' ? 'অসাধাৰণ প্ৰয়াস!' : language === 'hi' ? 'शानदार प्रदर्शन!' : 'Wonderful Exercise!'}
          </h2>
          <AudioButton textToSpeak={audioSummary} size="sm" />
        </div>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1 font-medium">
          {result.gameName}
        </p>

        {/* Adaptive Level Change Pill */}
        <div className="my-3 flex justify-center">
          {getChangeBadge()}
        </div>

        {/* Big Metric Cards */}
        <div className="grid grid-cols-2 gap-3 my-5">
          <div className="bg-gradient-to-br from-teal-50 to-emerald-50 dark:from-teal-950/40 dark:to-emerald-950/40 border-2 border-teal-200 dark:border-teal-800 rounded-2xl p-4 text-center">
            <span className="text-xs uppercase font-bold tracking-wider text-teal-700 dark:text-teal-300">
              {language === 'as' ? 'লাভ কৰা নম্বৰ' : language === 'hi' ? 'कुल स्कोर' : 'Score'}
            </span>
            <div className="text-3xl sm:text-4xl font-extrabold text-teal-800 dark:text-teal-200 mt-1">
              {result.score}
            </div>
            <div className="flex items-center justify-center gap-1 text-amber-500 mt-1">
              <Star className="w-4 h-4 fill-amber-400" />
              <Star className="w-4 h-4 fill-amber-400" />
              <Star className="w-4 h-4 fill-amber-400" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/40 dark:to-orange-950/40 border-2 border-amber-200 dark:border-amber-800 rounded-2xl p-4 text-center">
            <span className="text-xs uppercase font-bold tracking-wider text-amber-700 dark:text-amber-300">
              {language === 'as' ? 'সঠিকতা' : language === 'hi' ? 'सटीकता' : 'Accuracy'}
            </span>
            <div className="text-3xl sm:text-4xl font-extrabold text-amber-800 dark:text-amber-200 mt-1">
              {result.accuracy}%
            </div>
            <span className="text-xs text-amber-600 dark:text-amber-400 font-medium">
              {diffLabels[result.difficulty][language] || diffLabels[result.difficulty].en}
            </span>
          </div>
        </div>

        {/* Encouragement Feedback */}
        <div className="bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 text-left my-4">
          <div className="flex items-start gap-3">
            <div className="p-1.5 bg-teal-100 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 rounded-lg shrink-0 mt-0.5">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {language === 'as' ? 'উৎসাহজনক মন্তব্য' : language === 'hi' ? 'फीडबैक' : 'Cognitive Feedback'}
              </h4>
              <p className="text-sm sm:text-base font-semibold text-slate-700 dark:text-slate-200 mt-0.5">
                {result.feedback}
              </p>
              {result.timeSpentSeconds > 0 && (
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Time spent: {result.timeSpentSeconds} seconds
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2.5 pt-2">
          <button
            onClick={onPlayAgain}
            className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold text-base sm:text-lg py-3.5 px-6 rounded-2xl shadow-lg shadow-teal-600/30 flex items-center justify-center gap-2 active:scale-98 transition-transform"
          >
            <RotateCcw className="w-5 h-5" />
            <span>{language === 'as' ? 'পুনৰ খেলক (Play Again)' : language === 'hi' ? 'फिर से खेलें' : 'Play Again'}</span>
          </button>

          <div className="flex items-center gap-2">
            {onNextGame && (
              <button
                onClick={onNextGame}
                className="flex-1 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-sm sm:text-base py-3 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-colors"
              >
                <Award className="w-4 h-4" />
                <span>{language === 'as' ? 'পৰৱৰ্তী খেল' : language === 'hi' ? 'अगला खेल' : 'Next Game'}</span>
              </button>
            )}
            <button
              onClick={onGoHome}
              className="flex-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-sm sm:text-base py-3 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-colors"
            >
              <Home className="w-4 h-4" />
              <span>{language === 'as' ? 'ঘৰলৈ যাওক' : language === 'hi' ? 'मुख्य पृष्ठ' : 'Home'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

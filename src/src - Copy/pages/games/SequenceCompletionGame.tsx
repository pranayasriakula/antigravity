import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, RotateCcw, CheckCircle, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { GameResult, DifficultyLevel } from '../../types';
import { GameResultModal } from '../../components/games/GameResultModal';
import { AudioButton } from '../../components/common/AudioButton';

interface SequenceQuestion {
  id: string;
  category: string;
  prompt: {
    en: string;
    as: string;
    hi: string;
  };
  sequenceItems: {
    icon: string;
    label: { en: string; as: string; hi: string };
  }[];
  options: {
    id: string;
    icon: string;
    label: { en: string; as: string; hi: string };
    isCorrect: boolean;
  }[];
  explanation: {
    en: string;
    as: string;
    hi: string;
  };
}

const ALL_QUESTIONS: SequenceQuestion[] = [
  {
    id: 'seq-1',
    category: 'Time of Day',
    prompt: {
      en: 'What comes naturally next in the daily rhythm?',
      as: 'দিনটোৰ ক্ৰমত ইয়াৰ পিছত কি আহে?',
      hi: 'दिन की दिनचर्या में अगला क्या आता है?'
    },
    sequenceItems: [
      { icon: '🌅', label: { en: 'Morning', as: 'পুৱা', hi: 'सुबह' } },
      { icon: '☀️', label: { en: 'Afternoon', as: 'দুপৰীয়া', hi: 'दोपहर' } },
      { icon: '🌇', label: { en: 'Evening', as: 'সন্ধিয়া', hi: 'शाम' } },
    ],
    options: [
      { id: 'opt-1a', icon: '🌙', label: { en: 'Night / Bedtime', as: 'ৰাতি (শয়ন)', hi: 'रात (सोना)' }, isCorrect: true },
      { id: 'opt-1b', icon: '🥞', label: { en: 'Breakfast', as: 'পুৱাৰ জলপান', hi: 'नाश्ता' }, isCorrect: false },
      { id: 'opt-1c', icon: '🐓', label: { en: 'Rooster Call', as: 'কুকুৰাৰ ডাক', hi: 'मुर्गे की बांग' }, isCorrect: false },
      { id: 'opt-1d', icon: '🌦️', label: { en: 'Rainstorm', as: 'বৰষুণ', hi: 'तूफान' }, isCorrect: false }
    ],
    explanation: {
      en: 'Night naturally follows after the evening.',
      as: 'সন্ধিয়াৰ পিছত ৰাতি আহে।',
      hi: 'शाम के बाद स्वाभाविक रूप से रात आती है।'
    }
  },
  {
    id: 'seq-2',
    category: 'Assam Tea Making',
    prompt: {
      en: 'How do you finish preparing a warm cup of Assam tea?',
      as: 'সুস্বাদু অসম চাহ তৈয়াৰ কৰাৰ পৰৱৰ্তী স্তৰ কি?',
      hi: 'असम चाय बनाने का अगला चरण क्या है?'
    },
    sequenceItems: [
      { icon: '🌿', label: { en: 'Tea Leaves', as: 'চাহ পাত', hi: 'चाय पत्ती' } },
      { icon: '🫖', label: { en: 'Boiling Water', as: 'গৰম পানী', hi: 'उबलता पानी' } },
      { icon: '🥛', label: { en: 'Fresh Milk', as: 'গাখীৰ', hi: 'ताज़ा दूध' } },
    ],
    options: [
      { id: 'opt-2a', icon: '☕', label: { en: 'Hot Steaming Tea Cup', as: 'গৰম সুস্বাদু চাহৰ কাপ', hi: 'गरमा-गरम चाय का कप' }, isCorrect: true },
      { id: 'opt-2b', icon: '🧊', label: { en: 'Ice Cubes', as: 'বৰফৰ টুকুৰা', hi: 'बर्फ़' }, isCorrect: false },
      { id: 'opt-2c', icon: '🧂', label: { en: 'Salt', as: 'নিমখ', hi: 'नमक' }, isCorrect: false },
      { id: 'opt-2d', icon: '🌾', label: { en: 'Paddy Seeds', as: 'ধানৰ গুটি', hi: 'धान' }, isCorrect: false }
    ],
    explanation: {
      en: 'After brewing leaves, boiling water and milk, a hot cup of tea is ready to enjoy!',
      as: 'গাখীৰ আৰু পানী উতলাই চাহ প্ৰস্তুত হ\'ল!',
      hi: 'उबालने के बाद गरमा-गरम स्वादिष्ट चाय तैयार हो जाती है!'
    }
  },
  {
    id: 'seq-3',
    category: 'Plant Growth',
    prompt: {
      en: 'What does a small seed grow into next?',
      as: 'এটুকুৰা সৰু বীজ ডাঙৰ হৈ কি হয়?',
      hi: 'एक छोटा बीज बड़ा होकर क्या बनता है?'
    },
    sequenceItems: [
      { icon: '🌰', label: { en: 'Seed', as: 'বীজ', hi: 'बीज' } },
      { icon: '🌱', label: { en: 'Sprout', as: 'অংকুৰ', hi: 'अंकुर' } },
      { icon: '🌿', label: { en: 'Small Plant', as: 'সৰু পুলি', hi: 'छोटा पौधा' } },
    ],
    options: [
      { id: 'opt-3a', icon: '🌳', label: { en: 'Flowering Fruit Tree', as: 'ফল-ফুল ভৰা ডাঙৰ গছ', hi: 'बड़ा फलदार पेड़' }, isCorrect: true },
      { id: 'opt-3b', icon: '🪨', label: { en: 'Rock Stone', as: 'শিলৰ টুকুৰা', hi: 'पत्थर' }, isCorrect: false },
      { id: 'opt-3c', icon: '🪵', label: { en: 'Dry Log', as: 'শুকান খৰি', hi: 'सूखी लकड़ी' }, isCorrect: false },
      { id: 'opt-3d', icon: '🍂', label: { en: 'Fallen Leaf', as: 'সৰা পাত', hi: 'गिरा हुआ पत्ता' }, isCorrect: false }
    ],
    explanation: {
      en: 'A growing plant blossoms into a full green tree.',
      as: 'পুলিটো ডাঙৰ হৈ এখন সুন্দৰ গছ হয়।',
      hi: 'छोटा पौधा बड़ा होकर एक सुंदर पेड़ बनता है।'
    }
  },
  {
    id: 'seq-4',
    category: 'Number Sequence',
    prompt: {
      en: 'What is the next number: 2, 4, 6, ... ?',
      as: 'ক্ৰমটোত পৰৱৰ্তী সংখ্যাটো কি: ২, ৪, ৬, ... ?',
      hi: 'अगली संख्या क्या है: 2, 4, 6, ... ?'
    },
    sequenceItems: [
      { icon: '2️⃣', label: { en: 'Two (2)', as: 'দুই (২)', hi: 'दो (2)' } },
      { icon: '4️⃣', label: { en: 'Four (4)', as: 'চাৰি (৪)', hi: 'चार (4)' } },
      { icon: '6️⃣', label: { en: 'Six (6)', as: 'ছয় (৬)', hi: 'छह (6)' } },
    ],
    options: [
      { id: 'opt-4a', icon: '8️⃣', label: { en: 'Eight (8)', as: 'আঠ (৮)', hi: 'आठ (8)' }, isCorrect: true },
      { id: 'opt-4b', icon: '7️⃣', label: { en: 'Seven (7)', as: 'সাত (৭)', hi: 'सात (7)' }, isCorrect: false },
      { id: 'opt-4c', icon: '5️⃣', label: { en: 'Five (5)', as: 'পাঁচ (৫)', hi: 'पाँच (5)' }, isCorrect: false },
      { id: 'opt-4d', icon: '9️⃣', label: { en: 'Nine (9)', as: 'ন (৯)', hi: 'नौ (9)' }, isCorrect: false }
    ],
    explanation: {
      en: 'Counting forward by 2s: 2, 4, 6, 8!',
      as: 'দুকৈ আগবাঢ়িলে ৬ৰ পিছত ৮ আহে।',
      hi: 'दो-दो जोड़ते हुए 6 के बाद 8 आता है।'
    }
  },
  {
    id: 'seq-5',
    category: 'Butterfly Wonder',
    prompt: {
      en: 'What does a caterpillar inside a cocoon turn into?',
      as: 'লেটাৰ পৰা কি ধুনীয়া জীৱ ওলাই আহে?',
      hi: 'कोकून से बाहर निकलकर क्या बनता है?'
    },
    sequenceItems: [
      { icon: '🥚', label: { en: 'Tiny Egg', as: 'কণী', hi: 'अंडा' } },
      { icon: '🐛', label: { en: 'Caterpillar', as: 'পলু', hi: 'इल्ली' } },
      { icon: '🪺', label: { en: 'Chrysalis / Cocoon', as: 'লেটা', hi: 'कोकून' } },
    ],
    options: [
      { id: 'opt-5a', icon: '🦋', label: { en: 'Beautiful Butterfly', as: 'ৰঙীন পখিলা', hi: 'सुंदर तितली' }, isCorrect: true },
      { id: 'opt-5b', icon: '🐟', label: { en: 'River Fish', as: 'নৈৰ মাছ', hi: 'मछली' }, isCorrect: false },
      { id: 'opt-5c', icon: '🐢', label: { en: 'Turtle', as: 'কাছ', hi: 'कछुआ' }, isCorrect: false },
      { id: 'opt-5d', icon: '🐸', label: { en: 'Frog', as: 'ভেকুলী', hi: 'मेंढक' }, isCorrect: false }
    ],
    explanation: {
      en: 'A caterpillar transforms into a colorful butterfly.',
      as: 'লেটাৰ পৰা ধুনীয়া পখিলা ওলায়।',
      hi: 'कोकून से एक सुंदर रंग-बिरंगी तितली निकलती है।'
    }
  }
];

export const SequenceCompletionGame: React.FC = () => {
  const { language, saveGameResult, getDifficulty, speak } = useApp();
  const navigate = useNavigate();

  const currentDiff = getDifficulty('sequence-completion');
  const [questions, setQuestions] = useState<SequenceQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswerChecked, setIsAnswerChecked] = useState<boolean>(false);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [startTime, setStartTime] = useState<number>(Date.now());
  const [elapsedTime, setElapsedTime] = useState<number>(0);
  const [isGameOver, setIsGameOver] = useState<boolean>(false);
  const [result, setResult] = useState<GameResult | null>(null);

  const initGame = (diff: DifficultyLevel = currentDiff) => {
    const qCount = diff === 1 ? 3 : diff === 2 ? 4 : 5;
    const optionCount = diff === 1 ? 3 : 4;

    const preparedQuestions = ALL_QUESTIONS.slice(0, qCount).map(q => ({
      ...q,
      options: q.options.slice(0, optionCount).sort(() => Math.random() - 0.5)
    }));

    setQuestions(preparedQuestions);
    setCurrentIndex(0);
    setSelectedOptionId(null);
    setIsAnswerChecked(false);
    setCorrectCount(0);
    setIsGameOver(false);
    setResult(null);
    setStartTime(Date.now());
    setElapsedTime(0);

    const introText = language === 'as'
      ? `ক্ৰম সম্পূৰ্ণ কৰা খেল। চিত্ৰ ক্ৰমটো চাই খালী ঠাইত কি বহিব বাচক।`
      : language === 'hi'
      ? `अनुक्रम पूरा करें। क्रम को देखकर सही अगला विकल्प चुनें।`
      : `Look at the progression and choose what comes naturally next.`;
    speak(introText);
  };

  useEffect(() => {
    initGame(currentDiff);
  }, [currentDiff]);

  // Timer
  useEffect(() => {
    if (isGameOver) return;
    const interval = setInterval(() => {
      setElapsedTime(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [startTime, isGameOver]);

  const currentQuestion = questions[currentIndex];

  const handleSelectOption = (option: any) => {
    if (isAnswerChecked) return;

    setSelectedOptionId(option.id);
    setIsAnswerChecked(true);

    const isCorrect = option.isCorrect;
    const newCorrect = isCorrect ? correctCount + 1 : correctCount;
    if (isCorrect) {
      setCorrectCount(newCorrect);
    }

    const feedbackVoice = isCorrect
      ? (language === 'as' ? 'সুন্দৰ আৰু সঠিক উত্তৰ!' : language === 'hi' ? 'बिल्कुल सही जवाब!' : 'Correct! Excellent thinking.')
      : (language === 'as' ? 'ভাল প্ৰচেষ্টা!' : language === 'hi' ? 'अच्छा प्रयास!' : 'Good try!');
    speak(feedbackVoice);

    setTimeout(() => {
      if (currentIndex + 1 < questions.length) {
        setCurrentIndex(prev => prev + 1);
        setSelectedOptionId(null);
        setIsAnswerChecked(false);
      } else {
        finishGame(newCorrect, questions.length);
      }
    }, 1500);
  };

  const finishGame = (finalCorrect: number, totalQ: number) => {
    setIsGameOver(true);
    const finalSeconds = Math.max(5, Math.floor((Date.now() - startTime) / 1000));

    const accuracy = totalQ > 0 ? Math.round((finalCorrect / totalQ) * 100) : 75;
    const score = Math.max(25, (finalCorrect * 25) + Math.round(accuracy * 0.3));

    let feedback = 'Strong logical association! You completed sequence patterns with clarity.';
    if (accuracy >= 80) {
      feedback = 'Outstanding logical reasoning! All pattern steps were recognized effortlessly.';
    } else if (accuracy < 50) {
      feedback = 'Great mental practice! Exploring daily sequences stimulates cognitive clarity.';
    }

    const saved = saveGameResult({
      gameType: 'sequence-completion',
      gameName: 'Sequence Completion',
      score,
      accuracy,
      difficulty: currentDiff,
      timeSpentSeconds: finalSeconds,
      feedback
    });

    setResult(saved);
  };

  if (!currentQuestion) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header with back button & instructions */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-teal-100 dark:border-slate-800 shadow-card">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/games')}
            className="p-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-2xl transition-colors"
            aria-label="Back to Games"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white">
                {language === 'as' ? 'ক্ৰম সম্পূৰ্ণ কৰা (Sequence Completion)' : language === 'hi' ? 'अनुक्रम पूर्णता' : 'Sequence Completion'}
              </h1>
              <AudioButton 
                textToSpeak={currentQuestion.prompt[language] || currentQuestion.prompt.en} 
                size="sm" 
              />
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
              {language === 'as' ? 'খালী ঠাইত পৰৱৰ্তী সঠিক চিত্ৰ বাচক' : language === 'hi' ? 'क्रम को पूरा करने के लिए सही विकल्प चुनें' : 'Choose what logically comes next in the pattern'}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-3 text-sm font-semibold">
          <div className="bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 px-3.5 py-2 rounded-xl border border-teal-200 dark:border-teal-800">
            Question: {currentIndex + 1}/{questions.length}
          </div>
          <div className="flex items-center gap-1.5 bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 px-3.5 py-2 rounded-xl border border-amber-200 dark:border-amber-800">
            <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>{elapsedTime}s</span>
          </div>
          <button
            onClick={() => initGame()}
            className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-xl transition-colors"
            title="Restart Game"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Question Card */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border-2 border-teal-100 dark:border-slate-800 shadow-card space-y-6">
        <div className="flex items-center justify-between border-b pb-3 border-slate-100 dark:border-slate-800">
          <span className="text-xs uppercase font-bold tracking-wider text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 px-3 py-1 rounded-full border border-teal-200 dark:border-teal-800">
            {currentQuestion.category}
          </span>
          <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Score: {correctCount * 25}
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white">
          {currentQuestion.prompt[language] || currentQuestion.prompt.en}
        </h2>

        {/* Sequence Visualization Track */}
        <div className="bg-gradient-to-r from-teal-50 via-slate-50 to-amber-50 dark:from-slate-800/80 dark:via-slate-800/40 dark:to-slate-800/80 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {currentQuestion.sequenceItems.map((item, idx) => (
            <React.Fragment key={idx}>
              <div className="flex flex-col items-center p-3 sm:p-4 bg-white dark:bg-slate-800 rounded-2xl border-2 border-teal-200 dark:border-teal-700 shadow-sm min-w-[90px] text-center">
                <span className="text-4xl sm:text-5xl">{item.icon}</span>
                <span className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 mt-2">
                  {item.label[language] || item.label.en}
                </span>
              </div>
              <div className="text-teal-600 dark:text-teal-400 font-extrabold text-2xl">→</div>
            </React.Fragment>
          ))}

          {/* Missing Step Question Box */}
          <div className="flex flex-col items-center p-3 sm:p-4 bg-amber-100 dark:bg-amber-950/60 border-4 border-dashed border-amber-400 dark:border-amber-600 rounded-2xl shadow-sm min-w-[90px] text-center animate-pulse">
            <span className="text-4xl sm:text-5xl text-amber-600 dark:text-amber-400 font-bold">❓</span>
            <span className="text-xs sm:text-sm font-bold text-amber-800 dark:text-amber-300 mt-2">
              {language === 'as' ? 'পৰৱৰ্তী কি?' : language === 'hi' ? 'अगला क्या?' : 'Next?'}
            </span>
          </div>
        </div>

        {/* Choices Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-2">
          {currentQuestion.options.map((opt) => {
            const isSelected = selectedOptionId === opt.id;
            let btnStyle = 'bg-white dark:bg-slate-800 hover:bg-teal-50 dark:hover:bg-slate-700/80 border-2 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-teal-400 dark:hover:border-teal-500 shadow-sm';
            
            if (isAnswerChecked) {
              if (opt.isCorrect) {
                btnStyle = 'bg-emerald-50 dark:bg-emerald-950/60 border-4 border-emerald-500 text-emerald-900 dark:text-emerald-200 shadow-md';
              } else if (isSelected && !opt.isCorrect) {
                btnStyle = 'bg-rose-50 dark:bg-rose-950/60 border-4 border-rose-400 text-rose-900 dark:text-rose-200';
              }
            }

            return (
              <button
                key={opt.id}
                onClick={() => handleSelectOption(opt)}
                disabled={isAnswerChecked}
                className={`p-4 sm:p-5 rounded-2xl flex items-center gap-4 transition-all duration-200 active:scale-98 text-left ${btnStyle}`}
              >
                <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-3xl sm:text-4xl shrink-0 shadow-inner">
                  {opt.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-base sm:text-lg font-bold">
                    {opt.label[language] || opt.label.en}
                  </h3>
                </div>
                {isAnswerChecked && opt.isCorrect && (
                  <CheckCircle className="w-6 h-6 text-emerald-600 dark:text-emerald-400 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {isAnswerChecked && (
          <div className="bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 rounded-2xl p-4 text-teal-900 dark:text-teal-200 text-sm font-medium animate-fadeIn">
            💡 {currentQuestion.explanation[language] || currentQuestion.explanation.en}
          </div>
        )}
      </div>

      {/* Result Modal */}
      <GameResultModal
        isOpen={isGameOver}
        result={result}
        onPlayAgain={() => initGame()}
        onGoHome={() => navigate('/')}
        onNextGame={() => navigate('/games/memory-match')}
      />
    </div>
  );
};

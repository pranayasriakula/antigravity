import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, RotateCcw, Sparkles, Clock, Target, Award, Eye } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { GameResult, DifficultyLevel } from '../../types';
import { GameResultModal } from '../../components/games/GameResultModal';
import { AudioButton } from '../../components/common/AudioButton';

interface CardItem {
  id: string;
  uniqueKey: number;
  name: string;
  icon: string;
  regionalName?: { as: string; hi: string };
  isFlipped: boolean;
  isMatched: boolean;
}

const CARD_POOL = [
  { id: 'tea', name: 'Assam Tea', icon: '🫖', regionalName: { as: 'অসম চাহ', hi: 'असम चाय' } },
  { id: 'rhino', name: 'One-horned Rhino', icon: '🦏', regionalName: { as: 'এশিঙীয়া গঁড়', hi: 'एक सींग का गैंडा' } },
  { id: 'dhol', name: 'Bihu Dhol', icon: '🥁', regionalName: { as: 'বিহু ঢোল', hi: 'बिहू ढोल' } },
  { id: 'lotus', name: 'Lotus', icon: '🪷', regionalName: { as: 'পদ্ম ফুল', hi: 'कमल का फूल' } },
  { id: 'gamosa', name: 'Gamosa / Silk', icon: '🧣', regionalName: { as: 'ফুলাম গামোচা', hi: 'गमोसा' } },
  { id: 'mango', name: 'Sweet Mango', icon: '🥭', regionalName: { as: 'মিঠা আম', hi: 'मीठा आम' } },
  { id: 'elephant', name: 'Elephant', icon: '🐘', regionalName: { as: 'হাতী', hi: 'हाथी' } },
  { id: 'sun', name: 'Morning Sun', icon: '☀️', regionalName: { as: 'ৰাতিপুৱাৰ বেলি', hi: 'सुबह का सूरज' } },
];

export const MemoryMatchGame: React.FC = () => {
  const { language, saveGameResult, getDifficulty, setDifficulty, speak } = useApp();
  const navigate = useNavigate();

  const currentDiff = getDifficulty('memory-match');
  const [cards, setCards] = useState<CardItem[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<number>(0);
  const [totalPairs, setTotalPairs] = useState<number>(3);
  const [moves, setMoves] = useState<number>(0);
  const [isChecking, setIsChecking] = useState<boolean>(false);
  const [startTime, setStartTime] = useState<number>(Date.now());
  const [elapsedTime, setElapsedTime] = useState<number>(0);
  const [isGameOver, setIsGameOver] = useState<boolean>(false);
  const [result, setResult] = useState<GameResult | null>(null);

  // Initialize Cards based on difficulty
  const initGame = (diff: DifficultyLevel = currentDiff) => {
    let pairCount = 3; // Level 1: 6 cards (3 pairs)
    if (diff === 2) pairCount = 6; // Level 2: 12 cards (6 pairs)
    if (diff === 3) pairCount = 8; // Level 3: 16 cards (8 pairs)

    setTotalPairs(pairCount);
    setMatchedPairs(0);
    setMoves(0);
    setFlippedIndices([]);
    setIsChecking(false);
    setIsGameOver(false);
    setResult(null);

    const selectedPool = CARD_POOL.slice(0, pairCount);
    const duplicated = [...selectedPool, ...selectedPool];
    
    const shuffled = duplicated
      .map((card, index) => ({
        ...card,
        uniqueKey: index,
        isFlipped: false,
        isMatched: false,
      }))
      .sort(() => Math.random() - 0.5);

    setCards(shuffled);
    setStartTime(Date.now());
    setElapsedTime(0);

    const introText = language === 'as'
      ? `স্মৃতি খেল আৰম্ভ হ'ল। অনুগ্ৰহ কৰি মিল থকা কাৰ্ডযোৰ বাচক।`
      : language === 'hi'
      ? `मेमोरी मैच शुरू! कार्ड्स पलटकर जोड़ियाँ ढूंढें।`
      : `Memory Match started! Tap cards to find matching pairs.`;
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

  // Handle Card Click
  const handleCardClick = (index: number) => {
    if (isChecking) return;
    if (cards[index].isFlipped || cards[index].isMatched) return;
    if (flippedIndices.includes(index)) return;

    const newFlipped = [...flippedIndices, index];
    
    setCards(prev => prev.map((c, i) => i === index ? { ...c, isFlipped: true } : c));

    if (newFlipped.length === 1) {
      setFlippedIndices(newFlipped);
    } else if (newFlipped.length === 2) {
      setFlippedIndices(newFlipped);
      setIsChecking(true);
      setMoves(prev => prev + 1);

      const [firstIdx, secondIdx] = newFlipped;
      const firstCard = cards[firstIdx];
      const secondCard = cards[secondIdx];

      if (firstCard.id === secondCard.id) {
        setTimeout(() => {
          setCards(prev => prev.map((c, i) => 
            (i === firstIdx || i === secondIdx) ? { ...c, isMatched: true, isFlipped: true } : c
          ));
          setFlippedIndices([]);
          setIsChecking(false);
          const newMatched = matchedPairs + 1;
          setMatchedPairs(newMatched);

          if (newMatched === totalPairs) {
            handleGameWin(moves + 1);
          }
        }, 500);
      } else {
        setTimeout(() => {
          setCards(prev => prev.map((c, i) => 
            (i === firstIdx || i === secondIdx) ? { ...c, isFlipped: false } : c
          ));
          setFlippedIndices([]);
          setIsChecking(false);
        }, 1000);
      }
    }
  };

  const handleGameWin = (finalMoves: number) => {
    setIsGameOver(true);
    const finalSeconds = Math.max(5, Math.floor((Date.now() - startTime) / 1000));

    const rawAccuracy = Math.round((totalPairs / Math.max(totalPairs, finalMoves)) * 100);
    const accuracy = Math.min(100, Math.max(30, rawAccuracy));

    const baseScore = totalPairs * 20;
    const accuracyBonus = Math.round(accuracy * 0.5);
    const timeBonus = Math.max(0, 30 - Math.floor(finalSeconds / 3));
    const score = baseScore + accuracyBonus + timeBonus;

    let feedback = 'Outstanding focus! Your visual recall is strong and steady.';
    if (accuracy >= 85) {
      feedback = 'Exceptional memory! You matched the cards with high precision.';
    } else if (accuracy < 55) {
      feedback = 'Good effort! Regular matching helps strengthen memory recall.';
    }

    const saved = saveGameResult({
      gameType: 'memory-match',
      gameName: 'Memory Match',
      score,
      accuracy,
      difficulty: currentDiff,
      moves: finalMoves,
      timeSpentSeconds: finalSeconds,
      feedback
    });

    setResult(saved);
  };

  const getGridCols = () => {
    if (currentDiff === 1) return 'grid-cols-3'; // 6 cards
    if (currentDiff === 2) return 'grid-cols-3 sm:grid-cols-4'; // 12 cards
    return 'grid-cols-4'; // 16 cards
  };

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
                {language === 'as' ? 'স্মৃতি খেল (Memory Match)' : language === 'hi' ? 'मेमोरी मैच' : 'Memory Match'}
              </h1>
              <AudioButton 
                textToSpeak={
                  language === 'as'
                    ? 'কাৰ্ডত টিপি একে ছবি থকা কাৰ্ডৰ মিল বিচাৰক।'
                    : language === 'hi'
                    ? 'कार्ड्स पलटें और एक जैसी तस्वीरों की जोड़ियाँ खोजें।'
                    : 'Tap cards to find pairs of matching pictures.'
                } 
                size="sm" 
              />
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
              {language === 'as' ? 'একে ছবি থকা কাৰ্ডৰ মিল বিচাৰক' : language === 'hi' ? 'समान चित्रों वाली जोड़ियाँ ढूँढें' : 'Match identical pictures to test visual memory'}
            </p>
          </div>
        </div>

        {/* Current Stats */}
        <div className="flex items-center gap-3 text-sm font-semibold">
          <div className="flex items-center gap-1.5 bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 px-3.5 py-2 rounded-xl border border-teal-200 dark:border-teal-800">
            <Target className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            <span>Pairs: {matchedPairs}/{totalPairs}</span>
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

      {/* Cards Grid */}
      <div className={`grid ${getGridCols()} gap-3 sm:gap-4 p-4 bg-teal-900/5 dark:bg-slate-900/40 rounded-3xl border-2 border-teal-100 dark:border-slate-800 min-h-[380px]`}>
        {cards.map((card, index) => {
          const isRevealed = card.isFlipped || card.isMatched;
          return (
            <button
              key={card.uniqueKey}
              onClick={() => handleCardClick(index)}
              disabled={isRevealed || isChecking}
              className={`relative h-28 sm:h-36 rounded-2xl font-bold text-3xl sm:text-5xl flex flex-col items-center justify-center transition-all duration-300 transform active:scale-95 shadow-md ${
                card.isMatched
                  ? 'bg-emerald-500 text-white border-4 border-emerald-400 shadow-emerald-500/20 scale-98'
                  : isRevealed
                  ? 'bg-white dark:bg-slate-800 text-slate-800 dark:text-white border-4 border-teal-500 shadow-lg'
                  : 'bg-gradient-to-tr from-teal-700 to-emerald-600 hover:from-teal-600 hover:to-emerald-500 dark:from-teal-800 dark:to-emerald-800 text-teal-100 border-2 border-teal-800 hover:shadow-lg'
              }`}
              aria-label={isRevealed ? card.name : `Hidden Card ${index + 1}`}
            >
              {isRevealed ? (
                <>
                  <span className="animate-pop">{card.icon}</span>
                  <span className="text-[10px] sm:text-xs font-semibold text-slate-600 dark:text-slate-300 mt-1 truncate max-w-[90%]">
                    {language === 'as' && card.regionalName?.as
                      ? card.regionalName.as
                      : language === 'hi' && card.regionalName?.hi
                      ? card.regionalName.hi
                      : card.name}
                  </span>
                </>
              ) : (
                <div className="flex flex-col items-center gap-1 opacity-80">
                  <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-teal-200" />
                  <span className="text-[10px] sm:text-xs font-semibold text-teal-200">MindCare</span>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Result Modal */}
      <GameResultModal
        isOpen={isGameOver}
        result={result}
        onPlayAgain={() => initGame()}
        onGoHome={() => navigate('/')}
        onNextGame={() => navigate('/games/pattern-memory')}
      />
    </div>
  );
};

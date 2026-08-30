import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, RotateCcw, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { GameResult, DifficultyLevel } from '../../types';
import { GameResultModal } from '../../components/games/GameResultModal';
import { AudioButton } from '../../components/common/AudioButton';

const TILES = [
  { id: 0, color: 'bg-teal-500', activeColor: 'bg-teal-200 border-teal-100 shadow-glow ring-4 ring-teal-300', label: '1', emoji: '🌸' },
  { id: 1, color: 'bg-amber-500', activeColor: 'bg-amber-200 border-amber-100 shadow-warm-glow ring-4 ring-amber-300', label: '2', emoji: '☀️' },
  { id: 2, color: 'bg-indigo-500', activeColor: 'bg-indigo-200 border-indigo-100 ring-4 ring-indigo-300', label: '3', emoji: '🦚' },
  { id: 3, color: 'bg-emerald-500', activeColor: 'bg-emerald-200 border-emerald-100 ring-4 ring-emerald-300', label: '4', emoji: '🍃' },
  { id: 4, color: 'bg-rose-500', activeColor: 'bg-rose-200 border-rose-100 ring-4 ring-rose-300', label: '5', emoji: '🌺' },
  { id: 5, color: 'bg-cyan-500', activeColor: 'bg-cyan-200 border-cyan-100 ring-4 ring-cyan-300', label: '6', emoji: '💧' },
  { id: 6, color: 'bg-orange-500', activeColor: 'bg-orange-200 border-orange-100 ring-4 ring-orange-300', label: '7', emoji: '🍊' },
  { id: 7, color: 'bg-purple-500', activeColor: 'bg-purple-200 border-purple-100 ring-4 ring-purple-300', label: '8', emoji: '🍇' },
  { id: 8, color: 'bg-yellow-500', activeColor: 'bg-yellow-200 border-yellow-100 ring-4 ring-yellow-300', label: '9', emoji: '⭐' },
];

export const PatternMemoryGame: React.FC = () => {
  const { language, saveGameResult, getDifficulty, speak } = useApp();
  const navigate = useNavigate();

  const currentDiff = getDifficulty('pattern-memory');
  const [currentRound, setCurrentRound] = useState<number>(1);
  const totalRounds = 3;

  const [activeTile, setActiveTile] = useState<number | null>(null);
  const [sequence, setSequence] = useState<number[]>([]);
  const [userSequence, setUserSequence] = useState<number[]>([]);
  const [gameState, setGameState] = useState<'idle' | 'showing' | 'userTurn' | 'roundSuccess' | 'gameOver'>('idle');
  
  const [correctStepsCount, setCorrectStepsCount] = useState<number>(0);
  const [totalAttemptedSteps, setTotalAttemptedSteps] = useState<number>(0);
  const [startTime, setStartTime] = useState<number>(Date.now());
  const [elapsedTime, setElapsedTime] = useState<number>(0);
  const [isGameFinished, setIsGameFinished] = useState<boolean>(false);
  const [result, setResult] = useState<GameResult | null>(null);

  const getSequenceLength = (diff: DifficultyLevel, round: number): number => {
    const base = diff === 1 ? 3 : diff === 2 ? 4 : 5;
    return base + (round - 1);
  };

  const playTone = (tileId: number) => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      const freqs = [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25, 587.33];
      osc.frequency.value = freqs[tileId % freqs.length];
      osc.type = 'sine';

      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } catch (e) {
      // ignore
    }
  };

  const startNewGame = () => {
    setCurrentRound(1);
    setCorrectStepsCount(0);
    setTotalAttemptedSteps(0);
    setIsGameFinished(false);
    setResult(null);
    setStartTime(Date.now());
    setElapsedTime(0);
    startRound(1, 0, 0);
  };

  const startRound = (roundNum: number, accumulatedCorrect: number, accumulatedTotal: number) => {
    const len = getSequenceLength(currentDiff, roundNum);
    const newSeq: number[] = [];
    for (let i = 0; i < len; i++) {
      newSeq.push(Math.floor(Math.random() * 9));
    }
    setSequence(newSeq);
    setUserSequence([]);
    setGameState('showing');

    const promptText = language === 'as'
      ? `চানেকি মনত ৰখা খেল। উজ্জ্বল হৈ উঠা বাকচবোৰ মনোযোগেৰে চাওক।`
      : language === 'hi'
      ? `पैटर्न देखें और याद रखें। चमकने वाले बॉक्स को ध्यान से देखें।`
      : `Watch the shining pattern carefully.`;
    
    if (roundNum === 1) {
      speak(promptText);
    }

    let step = 0;
    const interval = setInterval(() => {
      if (step < newSeq.length) {
        const tile = newSeq[step];
        setActiveTile(tile);
        playTone(tile);
        setTimeout(() => setActiveTile(null), 500);
        step++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setGameState('userTurn');
        }, 400);
      }
    }, 900);
  };

  useEffect(() => {
    startNewGame();
  }, [currentDiff]);

  useEffect(() => {
    if (isGameFinished) return;
    const interval = setInterval(() => {
      setElapsedTime(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [startTime, isGameFinished]);

  const handleTileClick = (tileId: number) => {
    if (gameState !== 'userTurn') return;

    playTone(tileId);
    setActiveTile(tileId);
    setTimeout(() => setActiveTile(null), 300);

    const stepIndex = userSequence.length;
    const expectedTile = sequence[stepIndex];
    const newUserSeq = [...userSequence, tileId];
    setUserSequence(newUserSeq);

    const newTotal = totalAttemptedSteps + 1;
    setTotalAttemptedSteps(newTotal);

    if (tileId === expectedTile) {
      const newCorrect = correctStepsCount + 1;
      setCorrectStepsCount(newCorrect);

      if (newUserSeq.length === sequence.length) {
        setGameState('roundSuccess');
        if (currentRound < totalRounds) {
          setTimeout(() => {
            setCurrentRound(prev => prev + 1);
            startRound(currentRound + 1, newCorrect, newTotal);
          }, 1200);
        } else {
          setTimeout(() => {
            finishGame(newCorrect, newTotal);
          }, 1000);
        }
      }
    } else {
      if (currentRound < totalRounds) {
        setTimeout(() => {
          setCurrentRound(prev => prev + 1);
          startRound(currentRound + 1, correctStepsCount, newTotal);
        }, 1200);
      } else {
        setTimeout(() => {
          finishGame(correctStepsCount, newTotal);
        }, 1000);
      }
    }
  };

  const finishGame = (finalCorrect: number, finalTotal: number) => {
    setIsGameFinished(true);
    setGameState('gameOver');
    const finalSeconds = Math.max(5, Math.floor((Date.now() - startTime) / 1000));

    const accuracy = finalTotal > 0 ? Math.min(100, Math.round((finalCorrect / finalTotal) * 100)) : 75;
    const baseScore = finalCorrect * 15;
    const accuracyBonus = Math.round(accuracy * 0.4);
    const score = Math.max(20, baseScore + accuracyBonus);

    let feedback = 'Great pattern recognition! Your attention and focus were sharp.';
    if (accuracy >= 80) {
      feedback = 'Outstanding visual memory! You remembered the light patterns seamlessly.';
    } else if (accuracy < 50) {
      feedback = 'Good practice session! Repeated rhythm exercises enhance cognitive agility.';
    }

    const saved = saveGameResult({
      gameType: 'pattern-memory',
      gameName: 'Pattern Memory',
      score,
      accuracy,
      difficulty: currentDiff,
      timeSpentSeconds: finalSeconds,
      feedback
    });

    setResult(saved);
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
                {language === 'as' ? 'চানেকি মনত ৰখা (Pattern Memory)' : language === 'hi' ? 'पैटर्न मेमोरी' : 'Pattern Memory'}
              </h1>
              <AudioButton 
                textToSpeak={
                  language === 'as'
                    ? 'উজ্জ্বল হোৱা ক্ৰমটো মনত ৰাখি একেদৰে বাকচত স্পৰ্শ কৰক।'
                    : language === 'hi'
                    ? 'चमकने वाले क्रम को याद रखें और उसी क्रम में बॉक्स छुएं।'
                    : 'Watch the glowing tiles, then repeat the same sequence.'
                } 
                size="sm" 
              />
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
              {language === 'as' ? 'ৰঙীন বাকচৰ ক্ৰম মনত ৰাখক' : language === 'hi' ? 'रंग-बिरंगे बॉक्स का क्रम दोहराएं' : 'Recall the illuminating light sequence to exercise attention'}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-3 text-sm font-semibold">
          <div className="bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 px-3.5 py-2 rounded-xl border border-teal-200 dark:border-teal-800">
            Round: {currentRound}/{totalRounds}
          </div>
          <div className="flex items-center gap-1.5 bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 px-3.5 py-2 rounded-xl border border-amber-200 dark:border-amber-800">
            <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>{elapsedTime}s</span>
          </div>
          <button
            onClick={startNewGame}
            className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-xl transition-colors"
            title="Restart Game"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* State Status Banner */}
      <div className={`p-4 rounded-2xl text-center font-bold text-base sm:text-lg transition-all shadow-sm ${
        gameState === 'showing'
          ? 'bg-amber-100 dark:bg-amber-950/80 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-700 animate-pulse'
          : gameState === 'userTurn'
          ? 'bg-teal-100 dark:bg-teal-950/80 text-teal-900 dark:text-teal-200 border border-teal-300 dark:border-teal-700'
          : gameState === 'roundSuccess'
          ? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-900 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-700'
          : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200'
      }`}>
        {gameState === 'showing' && (
          <span>👀 {language === 'as' ? 'মনোযোগেৰে চাওক...' : language === 'hi' ? 'ध्यान से देखें...' : 'Watch the pattern closely...'}</span>
        )}
        {gameState === 'userTurn' && (
          <span>👉 {language === 'as' ? 'এতিয়া আপোনাৰ পাল: বাকচবোৰ টিপক' : language === 'hi' ? 'अब आपकी बारी: उसी क्रम में छुएं' : 'Now your turn: Tap the sequence!'} ({userSequence.length}/{sequence.length})</span>
        )}
        {gameState === 'roundSuccess' && (
          <span>🎉 {language === 'as' ? 'সুন্দৰ! পৰৱৰ্তী ৰাউণ্ডলৈ আগবাঢ়িছে...' : language === 'hi' ? 'बहुत अच्छा! अगला राउंड शुरू हो रहा है...' : 'Wonderful! Moving to next round...'}</span>
        )}
      </div>

      {/* 3x3 Tile Grid */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4 p-6 bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 shadow-card max-w-lg mx-auto">
        {TILES.map((tile) => {
          const isActive = activeTile === tile.id;
          return (
            <button
              key={tile.id}
              onClick={() => handleTileClick(tile.id)}
              disabled={gameState !== 'userTurn'}
              className={`h-24 sm:h-32 rounded-3xl flex flex-col items-center justify-center font-extrabold text-3xl sm:text-4xl transition-all duration-200 active:scale-95 shadow-md ${
                isActive
                  ? `${tile.activeColor} scale-105`
                  : `${tile.color} text-white hover:brightness-110`
              } ${gameState !== 'userTurn' ? 'cursor-default' : 'cursor-pointer hover:shadow-lg'}`}
              aria-label={`Tile ${tile.label}`}
            >
              <span>{tile.emoji}</span>
              <span className="text-xs font-semibold text-white/90 mt-1">{tile.label}</span>
            </button>
          );
        })}
      </div>

      {/* Result Modal */}
      <GameResultModal
        isOpen={isGameFinished}
        result={result}
        onPlayAgain={startNewGame}
        onGoHome={() => navigate('/')}
        onNextGame={() => navigate('/games/sequence-completion')}
      />
    </div>
  );
};

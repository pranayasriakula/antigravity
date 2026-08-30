import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  TrendingUp, 
  Brain, 
  CalendarCheck, 
  Award, 
  Activity, 
  Sparkles, 
  Clock, 
  Target, 
  ShieldCheck, 
  ArrowUpRight,
  Eye,
  Layers,
  History,
  Info,
  PlayCircle
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend
} from 'recharts';
import { useApp } from '../context/AppContext';
import { AudioButton } from '../components/common/AudioButton';
import { GameResult } from '../types';

export const DashboardPage: React.FC = () => {
  const { metrics, gameResults, language, profile, isDemoData, theme } = useApp();
  const navigate = useNavigate();

  const domainScores = [
    { domain: 'Memory Recall', score: metrics.memoryPerformance, fill: '#14b8a6' },
    { domain: 'Attention & Focus', score: metrics.attentionPerformance, fill: '#f59e0b' },
    { domain: 'Pattern Logic', score: metrics.patternPerformance, fill: '#6366f1' },
    { domain: 'Routine Adherence', score: metrics.routineAdherence, fill: '#10b981' },
  ];

  const patientName = profile?.preferredName || profile?.name || 'Patient';

  const audioDashboardSummary = metrics.hasPlayedAnyGame
    ? `Cognitive Journey Dashboard for ${patientName}. Overall Cognitive Activity Score is ${metrics.cognitiveActivityScore} out of 100. Memory performance is ${metrics.memoryPerformance} percent. Daily routine adherence is ${metrics.routineAdherence} percent. Total games completed: ${metrics.totalGamesPlayed}.`
    : `Cognitive Journey Dashboard. No game sessions have been recorded yet. Play a brain exercise in the Cognitive Arena to begin tracking your cognitive journey.`;

  return (
    <div className="max-w-6xl mx-auto space-y-8">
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
              <span>Showing 14-day sample patient trajectory for SIH evaluation. New live games played will be recorded as genuine patient data.</span>
            </div>
          </div>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-gradient-to-r from-teal-800 via-teal-700 to-emerald-800 dark:from-teal-950 dark:via-slate-900 dark:to-emerald-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-teal-700/50 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="p-2 bg-white/20 rounded-xl">
              <TrendingUp className="w-6 h-6 text-amber-300" />
            </span>
            <span className="text-xs uppercase tracking-wider font-bold text-teal-200">
              {language === 'as' ? 'জ্ঞানমূলক যাত্ৰা' : language === 'hi' ? 'संज्ञानात्मक प्रगति' : 'Cognitive Journey Analytics'}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl sm:text-4xl font-extrabold">
              {language === 'as' ? 'মোৰ প্ৰগতি আৰু যাত্ৰা' : language === 'hi' ? 'मेरी संज्ञानात्मक यात्रा' : 'My Cognitive Journey'}
            </h1>
            <AudioButton textToSpeak={audioDashboardSummary} size="sm" />
          </div>
          <p className="text-teal-100 dark:text-slate-300 text-sm sm:text-base max-w-xl mt-1">
            {language === 'as'
              ? 'খেল আৰু কাৰ্যসূচীৰ আধাৰত তৈয়াৰ কৰা প্ৰকৃত প্ৰদৰ্শন আৰু উন্নতিৰ বিশ্লেষণ।'
              : language === 'hi'
              ? 'खेलों और दिनचर्या पर आधारित वास्तविक प्रदर्शन एवं रुझान।'
              : 'Real-time metrics tracking cognitive engagement, visual recall, sustained attention, and daily routine adherence.'}
          </p>
        </div>

        {/* Primary Metric Score Badge */}
        <div className="bg-white/10 dark:bg-slate-800/60 backdrop-blur-md rounded-3xl p-6 border border-white/20 dark:border-slate-700 text-center shrink-0 w-full md:w-auto min-w-[220px]">
          <span className="text-xs uppercase font-bold tracking-wider text-teal-200 dark:text-teal-300">
            Cognitive Activity Index
          </span>
          <div className="text-5xl font-black text-amber-300 mt-1">
            {metrics.cognitiveActivityScore}
            <span className="text-2xl text-teal-200 dark:text-teal-400 font-semibold">/100</span>
          </div>
          <p className="text-xs text-teal-100 dark:text-slate-300 mt-2 font-medium">
            {metrics.hasPlayedAnyGame 
              ? `Based on ${metrics.totalGamesPlayed} game sessions` 
              : 'No games played yet'}
          </p>
        </div>
      </div>

      {/* Top 4 Performance Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {/* Memory Recall */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border-2 border-teal-100 dark:border-slate-800 shadow-card flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="p-3 bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 rounded-2xl">
              <Brain className="w-6 h-6" />
            </span>
            <span className="text-xs font-bold text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 px-2.5 py-1 rounded-full border border-teal-200 dark:border-teal-800">
              Visual Recall
            </span>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Memory Performance
            </h3>
            <div className="text-3xl font-extrabold text-slate-800 dark:text-white mt-1">
              {metrics.memoryPerformance > 0 ? `${metrics.memoryPerformance}%` : '—'}
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full mt-2 overflow-hidden">
              <div 
                className="bg-teal-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${metrics.memoryPerformance}%` }}
              />
            </div>
          </div>
        </div>

        {/* Attention & Focus */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border-2 border-amber-100 dark:border-slate-800 shadow-card flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="p-3 bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 rounded-2xl">
              <Eye className="w-6 h-6" />
            </span>
            <span className="text-xs font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 px-2.5 py-1 rounded-full border border-amber-200 dark:border-amber-800">
              Sequence Focus
            </span>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Attention Performance
            </h3>
            <div className="text-3xl font-extrabold text-slate-800 dark:text-white mt-1">
              {metrics.attentionPerformance > 0 ? `${metrics.attentionPerformance}%` : '—'}
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full mt-2 overflow-hidden">
              <div 
                className="bg-amber-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${metrics.attentionPerformance}%` }}
              />
            </div>
          </div>
        </div>

        {/* Pattern & Logic */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border-2 border-indigo-100 dark:border-slate-800 shadow-card flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="p-3 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 rounded-2xl">
              <Layers className="w-6 h-6" />
            </span>
            <span className="text-xs font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-1 rounded-full border border-indigo-200 dark:border-indigo-800">
              Logical Pattern
            </span>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Pattern Performance
            </h3>
            <div className="text-3xl font-extrabold text-slate-800 dark:text-white mt-1">
              {metrics.patternPerformance > 0 ? `${metrics.patternPerformance}%` : '—'}
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full mt-2 overflow-hidden">
              <div 
                className="bg-indigo-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${metrics.patternPerformance}%` }}
              />
            </div>
          </div>
        </div>

        {/* Routine Adherence */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border-2 border-emerald-100 dark:border-slate-800 shadow-card flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="p-3 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 rounded-2xl">
              <CalendarCheck className="w-6 h-6" />
            </span>
            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
              Daily Habit
            </span>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Routine Adherence
            </h3>
            <div className="text-3xl font-extrabold text-slate-800 dark:text-white mt-1">
              {metrics.routineAdherence}%
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full mt-2 overflow-hidden">
              <div 
                className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${metrics.routineAdherence}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Performance Trend & Domain Breakdown Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Performance Trend AreaChart */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-3xl p-6 border-2 border-teal-100 dark:border-slate-800 shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                Cognitive Performance Trend
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Score and accuracy trajectory across consecutive game sessions
              </p>
            </div>
            {metrics.hasPlayedAnyGame && (
              <span className="text-xs font-bold text-teal-800 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 px-3 py-1 rounded-full border border-teal-200 dark:border-teal-800">
                {metrics.performanceTrend.length} Sessions
              </span>
            )}
          </div>

          {metrics.hasPlayedAnyGame ? (
            <div className="h-72 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={metrics.performanceTrend} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#14b8a6" stopOpacity={0.0}/>
                    </linearGradient>
                    <linearGradient id="accGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#1e293b' : '#f1f5f9'} />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: theme === 'dark' ? '#94a3b8' : '#64748b' }} />
                  <YAxis domain={[40, 100]} tick={{ fontSize: 11, fill: theme === 'dark' ? '#94a3b8' : '#64748b' }} />
                  <Tooltip
                    contentStyle={{ 
                      backgroundColor: '#0f172a', 
                      borderRadius: '16px', 
                      color: '#fff', 
                      border: 'none',
                      fontSize: '12px'
                    }} 
                  />
                  <Area type="monotone" dataKey="score" name="Game Score" stroke="#0d9488" strokeWidth={3} fillOpacity={1} fill="url(#scoreGrad)" />
                  <Area type="monotone" dataKey="accuracy" name="Accuracy %" stroke="#d97706" strokeWidth={3} fillOpacity={1} fill="url(#accGrad)" />
                  <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-64 flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 p-6 text-center space-y-3">
              <Brain className="w-12 h-12 text-teal-600 dark:text-teal-400 animate-bounce" />
              <div>
                <h4 className="font-bold text-slate-700 dark:text-slate-200 text-base">
                  No Game Sessions Recorded Yet
                </h4>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mt-1">
                  Play your first brain exercise in the Cognitive Arena to start tracking real-time cognitive performance trends!
                </p>
              </div>
              <button
                onClick={() => navigate('/games')}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow transition-colors"
              >
                <PlayCircle className="w-4 h-4" />
                <span>Play First Brain Game</span>
              </button>
            </div>
          )}
        </div>

        {/* Cognitive Domain Breakdown BarChart */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border-2 border-teal-100 dark:border-slate-800 shadow-card space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-white">
              Domain Competencies
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Multimodal cognitive breakdown
            </p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={domainScores} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#1e293b' : '#f1f5f9'} horizontal={false} />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: theme === 'dark' ? '#94a3b8' : '#64748b' }} />
                <YAxis type="category" dataKey="domain" tick={{ fontSize: 11, fill: theme === 'dark' ? '#cbd5e1' : '#334155', fontWeight: 600 }} width={90} />
                <Tooltip 
                  formatter={(val) => [`${val}%`, 'Score']}
                  contentStyle={{ 
                    backgroundColor: '#0f172a', 
                    borderRadius: '12px', 
                    color: '#fff', 
                    border: 'none',
                    fontSize: '12px'
                  }} 
                />
                <Bar dataKey="score" radius={[0, 8, 8, 0]} fill="#14b8a6" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800 rounded-2xl p-3 text-xs text-teal-900 dark:text-teal-200 font-medium">
            {metrics.hasPlayedAnyGame
              ? '🌟 Balanced stimulation maintained across memory and attention routines.'
              : '🌱 Complete game sessions to activate multidomain cognitive scoring.'}
          </div>
        </div>
      </div>

      {/* Recent Games Activity Log Table */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border-2 border-teal-100 dark:border-slate-800 shadow-card space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-teal-700 dark:text-teal-400" />
            <h3 className="text-xl font-bold text-slate-800 dark:text-white">
              Recent Game Sessions
            </h3>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            {gameResults.length} sessions saved in LocalStorage
          </span>
        </div>

        {gameResults.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-xs uppercase font-bold text-slate-500 dark:text-slate-400">
                  <th className="py-3 px-4">Date & Time</th>
                  <th className="py-3 px-4">Game Exercise</th>
                  <th className="py-3 px-4">Score</th>
                  <th className="py-3 px-4">Accuracy</th>
                  <th className="py-3 px-4">Difficulty</th>
                  <th className="py-3 px-4">Encouragement / Feedback</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {gameResults.slice(0, 10).map((game: GameResult) => (
                  <tr key={game.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="py-3.5 px-4 font-mono text-xs text-slate-500 dark:text-slate-400">
                      {new Date(game.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' })}{' '}
                      <span className="text-slate-400 dark:text-slate-500">
                        {new Date(game.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-slate-800 dark:text-white flex items-center gap-2">
                      <span>
                        {game.gameType === 'memory-match' ? '🎴' : game.gameType === 'pattern-memory' ? '✨' : '🧩'}
                      </span>
                      <span>{game.gameName}</span>
                      {game.isDemo && (
                        <span className="text-[10px] bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-300 font-semibold px-1.5 py-0.5 rounded">
                          Demo
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 font-extrabold text-teal-800 dark:text-teal-300">
                      {game.score}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        game.accuracy >= 80 
                          ? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300' 
                          : 'bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300'
                      }`}>
                        {game.accuracy}%
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-xs font-semibold text-slate-600 dark:text-slate-300">
                      Level {game.difficulty}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-600 dark:text-slate-300 max-w-xs truncate">
                      {game.feedback}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-8 text-center bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700">
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
              No game sessions recorded yet. Play a brain game to see your recent activity here!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

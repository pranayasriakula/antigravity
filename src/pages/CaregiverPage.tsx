import React, { useState } from 'react';
import { 
  UserCheck, 
  Brain, 
  CalendarCheck, 
  Heart, 
  TrendingUp, 
  Plus, 
  Trash2, 
  Edit3, 
  RefreshCw, 
  ShieldCheck, 
  Phone, 
  Mail, 
  MapPin, 
  Sparkles,
  Layers,
  Clock,
  CheckCircle2,
  AlertCircle,
  Shield,
  Star,
  Check,
  X,
  User,
  Droplet,
  Languages
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { useApp } from '../context/AppContext';
import { AddRoutineModal } from '../components/routine/AddRoutineModal';
import { AddMemoryModal } from '../components/memory/AddMemoryModal';
import { PatientOnboardingScreen } from '../components/profile/PatientOnboardingScreen';
import { CaregiverOnboardingScreen } from '../components/profile/CaregiverOnboardingScreen';
import { GameResult, RoutineItem, MemoryItem, EmergencyContact, EmergencyHelpline } from '../types';

export const CaregiverPage: React.FC = () => {
  const { 
    profile, 
    caregiverProfile,
    hasPatientProfile,
    hasCaregiverProfile,
    metrics, 
    gameResults, 
    routines, 
    memories, 
    emergencyContacts,
    addEmergencyContact,
    updateEmergencyContact,
    deleteEmergencyContact,
    setPrimaryContact,
    emergencyHelpline,
    updateEmergencyHelpline,
    toggleRoutine, 
    deleteRoutine, 
    deleteMemory, 
    loadDemoData, 
    resetData,
    theme
  } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'routines' | 'memories' | 'contacts' | 'analytics'>('overview');
  const [isAddRoutineOpen, setIsAddRoutineOpen] = useState(false);
  const [isAddMemoryOpen, setIsAddMemoryOpen] = useState(false);
  const [isEditPatientOpen, setIsEditPatientOpen] = useState(false);
  const [isEditCaregiverOpen, setIsEditCaregiverOpen] = useState(false);

  // Emergency contact add/edit state
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [editingContactId, setEditingContactId] = useState<string | null>(null);
  const [contactName, setContactName] = useState('');
  const [contactRelation, setContactRelation] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactIsPrimary, setContactIsPrimary] = useState(false);

  // Helpline edit state
  const [helplineName, setHelplineName] = useState(emergencyHelpline.name);
  const [helplinePhone, setHelplinePhone] = useState(emergencyHelpline.phone);
  const [helplineEnabled, setHelplineEnabled] = useState(emergencyHelpline.isConfigured);
  const [helplineSavedMsg, setHelplineSavedMsg] = useState(false);

  const handleOpenAddContact = () => {
    setEditingContactId(null);
    setContactName('');
    setContactRelation('');
    setContactPhone('');
    setContactIsPrimary(emergencyContacts.length === 0);
    setIsContactModalOpen(true);
  };

  const handleOpenEditContact = (c: EmergencyContact) => {
    setEditingContactId(c.id);
    setContactName(c.name);
    setContactRelation(c.relationship);
    setContactPhone(c.phone);
    setContactIsPrimary(c.isPrimary);
    setIsContactModalOpen(true);
  };

  const handleSaveContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactPhone.trim()) return;

    if (editingContactId) {
      updateEmergencyContact(editingContactId, {
        name: contactName.trim(),
        relationship: contactRelation.trim() || 'Caregiver',
        phone: contactPhone.trim(),
        isPrimary: contactIsPrimary,
        isDemo: false
      });
    } else {
      addEmergencyContact({
        name: contactName.trim(),
        relationship: contactRelation.trim() || 'Caregiver',
        phone: contactPhone.trim(),
        isPrimary: contactIsPrimary,
        isDemo: false
      });
    }

    setIsContactModalOpen(false);
  };

  const handleSaveHelpline = (e: React.FormEvent) => {
    e.preventDefault();
    updateEmergencyHelpline({
      name: helplineName.trim() || 'Emergency Helpline',
      phone: helplinePhone.trim(),
      isConfigured: helplineEnabled,
      isDemo: false
    });
    setHelplineSavedMsg(true);
    setTimeout(() => setHelplineSavedMsg(false), 2500);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Caregiver Portal Header */}
      <div className="bg-slate-900 dark:bg-slate-950 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-indigo-500/20 border-2 border-indigo-400 flex items-center justify-center text-3xl sm:text-4xl shadow-md shrink-0">
            👩‍⚕️
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="bg-indigo-500/20 text-indigo-300 font-bold px-2.5 py-0.5 rounded-full text-xs uppercase tracking-wide border border-indigo-500/30">
                Caregiver Workstation
              </span>
              <span className="text-xs text-slate-400">{profile?.location || 'NER'}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold flex items-center gap-2">
              <span>{caregiverProfile?.name || 'Primary Caregiver'}</span>
              <button
                onClick={() => setIsEditCaregiverOpen(true)}
                className="p-1.5 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
                title="Edit Caregiver Profile"
              >
                <Edit3 className="w-4 h-4" />
              </button>
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm">
              Role: <strong className="text-slate-200">{caregiverProfile?.relationship || 'Caregiver'}</strong> • Phone: <span className="text-slate-200 font-mono">{caregiverProfile?.phone || profile?.primaryCaregiver?.phone || 'Configured in SOS'}</span>
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto justify-end">
          <button
            onClick={() => setIsEditPatientOpen(true)}
            className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow transition-colors"
          >
            <User className="w-3.5 h-3.5" />
            <span>{hasPatientProfile ? 'Edit Patient Profile' : 'Add Patient Profile'}</span>
          </button>
          <button
            onClick={() => {
              if (confirm('Load realistic 14-day demonstration patient history for SIH evaluation?')) {
                loadDemoData();
              }
            }}
            className="px-3.5 py-2 bg-teal-600 hover:bg-teal-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow transition-colors active:scale-95"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Load Demo Patient</span>
          </button>
          <button
            onClick={() => {
              if (confirm('Reset patient records to a clean fresh slate (clear game history)?')) {
                resetData();
              }
            }}
            className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-xl text-xs font-semibold transition-colors"
          >
            Reset / Clean Slate
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        {[
          { id: 'overview', label: 'Patient Overview', icon: UserCheck },
          { id: 'routines', label: `Daily Routines (${routines.length})`, icon: CalendarCheck },
          { id: 'memories', label: `Memory Vault (${memories.length})`, icon: Heart },
          { id: 'contacts', label: `Emergency & SOS (${emergencyContacts.length})`, icon: Phone },
          { id: 'analytics', label: 'Cognitive Analytics', icon: TrendingUp },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 sm:px-5 py-2.5 rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all ${
                isActive
                  ? 'bg-slate-900 dark:bg-teal-700 text-white shadow-md'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Detailed Patient Card */}
          {hasPatientProfile && profile ? (
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border-2 border-teal-100 dark:border-slate-800 shadow-card flex flex-col md:flex-row items-start justify-between gap-6">
              <div className="flex items-start gap-4 sm:gap-6">
                <img
                  src={profile.avatarUrl || 'https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?w=300&auto=format&fit=crop&q=80'}
                  alt={profile.name}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl object-cover border-2 border-teal-500 shadow-md shrink-0"
                />
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white">
                      {profile.name}
                    </h2>
                    {profile.preferredName && profile.preferredName !== profile.name && (
                      <span className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2.5 py-1 rounded-full font-semibold">
                        Call Name: {profile.preferredName}
                      </span>
                    )}
                  </div>

                  {/* Demographic Badges */}
                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 font-bold px-3 py-1 rounded-xl border border-teal-200 dark:border-teal-800 flex items-center gap-1">
                      <User className="w-3.5 h-3.5" />
                      <span>Age {profile.age} • {profile.gender}</span>
                    </span>

                    <span className="bg-rose-50 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 font-bold px-3 py-1 rounded-xl border border-rose-200 dark:border-rose-800 flex items-center gap-1">
                      <Droplet className="w-3.5 h-3.5" />
                      <span>Blood Group: {profile.bloodType || 'B+'}</span>
                    </span>

                    <span className="bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 font-bold px-3 py-1 rounded-xl border border-amber-200 dark:border-amber-800 flex items-center gap-1">
                      <Languages className="w-3.5 h-3.5" />
                      <span>Language: {profile.preferredLanguage === 'as' ? 'অসমীয়া (Assamese)' : profile.preferredLanguage === 'hi' ? 'हिंदी (Hindi)' : 'English'}</span>
                    </span>

                    <span className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold px-3 py-1 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-teal-600" />
                      <span>{profile.location}</span>
                    </span>
                  </div>

                  {profile.notes && (
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 italic pt-1">
                      "{profile.notes}"
                    </p>
                  )}
                </div>
              </div>

              <div className="shrink-0 flex flex-col gap-2 w-full md:w-auto">
                <button
                  onClick={() => setIsEditPatientOpen(true)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-teal-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 hover:text-teal-700 font-bold text-xs rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit Patient Details</span>
                </button>
                <button
                  onClick={() => setIsAddRoutineOpen(true)}
                  className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl shadow flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Assign New Routine</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-amber-50 dark:bg-amber-950/40 border-2 border-amber-200 dark:border-amber-800/60 rounded-3xl p-6 sm:p-8 text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300 mx-auto flex items-center justify-center text-2xl">
                👵
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                  No Patient Registered Yet
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto mt-1">
                  Add patient profile information to monitor daily routines, memory companion activities, and cognitive scores in real time.
                </p>
              </div>
              <button
                onClick={() => setIsEditPatientOpen(true)}
                className="px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm rounded-xl shadow inline-flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span>Create Patient Profile</span>
              </button>
            </div>
          )}

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border-2 border-teal-100 dark:border-slate-800 shadow-sm">
              <span className="text-xs uppercase font-bold text-slate-500 dark:text-slate-400">Cognitive Activity Index</span>
              <div className="text-3xl font-extrabold text-teal-800 dark:text-teal-300 mt-1">{metrics.cognitiveActivityScore}/100</div>
              <span className="text-xs text-teal-600 dark:text-teal-400 font-semibold">
                {metrics.hasPlayedAnyGame ? 'Active & Engaged' : 'No games played yet'}
              </span>
            </div>

            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border-2 border-emerald-100 dark:border-slate-800 shadow-sm">
              <span className="text-xs uppercase font-bold text-slate-500 dark:text-slate-400">Today's Routine Adherence</span>
              <div className="text-3xl font-extrabold text-emerald-800 dark:text-emerald-300 mt-1">{metrics.routineAdherence}%</div>
              <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">{metrics.completedRoutinesCount} of {metrics.totalRoutinesCount} activities done</span>
            </div>

            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border-2 border-amber-100 dark:border-slate-800 shadow-sm">
              <span className="text-xs uppercase font-bold text-slate-500 dark:text-slate-400">Total Brain Exercises</span>
              <div className="text-3xl font-extrabold text-amber-800 dark:text-amber-300 mt-1">{metrics.totalGamesPlayed}</div>
              <span className="text-xs text-amber-600 dark:text-amber-400 font-semibold">Saved locally</span>
            </div>

            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border-2 border-purple-100 dark:border-slate-800 shadow-sm">
              <span className="text-xs uppercase font-bold text-slate-500 dark:text-slate-400">Saved Personal Memories</span>
              <div className="text-3xl font-extrabold text-purple-800 dark:text-purple-300 mt-1">{memories.length}</div>
              <span className="text-xs text-purple-600 dark:text-purple-400 font-semibold">People & Places</span>
            </div>
          </div>

          {/* Performance Trend Chart */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border-2 border-slate-200 dark:border-slate-800 shadow-card space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-white">Cognitive Engagement Curve</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Score & Accuracy from real game completions</p>
              </div>
              <span className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700">
                Updated in real-time
              </span>
            </div>

            {metrics.hasPlayedAnyGame ? (
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={metrics.performanceTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#1e293b' : '#f1f5f9'} />
                    <XAxis dataKey="date" tick={{ fontSize: 11, fill: theme === 'dark' ? '#94a3b8' : '#64748b' }} />
                    <YAxis domain={[40, 100]} tick={{ fontSize: 11, fill: theme === 'dark' ? '#94a3b8' : '#64748b' }} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                    />
                    <Area type="monotone" dataKey="score" name="Score" stroke="#0d9488" fill="#ccfbf1" strokeWidth={2} />
                    <Area type="monotone" dataKey="accuracy" name="Accuracy %" stroke="#d97706" fill="#fef3c7" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="py-10 text-center bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 text-sm">
                No game sessions recorded yet. Play a game or click "Load Demo Patient" above.
              </div>
            )}
          </div>

          {/* Recent Games Log */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border-2 border-slate-200 dark:border-slate-800 shadow-card space-y-4">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">Recent Completed Game Sessions</h3>
            {gameResults.length > 0 ? (
              <div className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                {gameResults.slice(0, 5).map((g: GameResult) => (
                  <div key={g.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="p-2 bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 rounded-xl font-bold">
                        {g.gameType === 'memory-match' ? '🎴' : g.gameType === 'pattern-memory' ? '✨' : '🧩'}
                      </span>
                      <div>
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                          <span>{g.gameName} (Level {g.difficulty})</span>
                          {g.isDemo && (
                            <span className="text-[10px] bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-300 font-bold px-1.5 py-0.5 rounded">
                              Demo
                            </span>
                          )}
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                          {new Date(g.timestamp).toLocaleDateString()} at {new Date(g.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-extrabold text-teal-800 dark:text-teal-300 text-base">{g.score} pts</span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300">
                        {g.accuracy}% acc
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500 dark:text-slate-400">No game sessions logged yet.</p>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: ROUTINES MANAGEMENT */}
      {activeTab === 'routines' && (
        <div className="space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-800 dark:text-white">Manage Patient Daily Schedule</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Routines configured here immediately sync with Lakshmi's view</p>
            </div>
            <button
              onClick={() => setIsAddRoutineOpen(true)}
              className="bg-teal-600 hover:bg-teal-700 text-white font-bold px-4 py-2 rounded-xl text-sm flex items-center gap-1.5 shadow transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add Routine Item</span>
            </button>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 shadow-card divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
            {routines.map((item: RoutineItem) => (
              <div key={item.id} className="p-5 flex flex-wrap items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <div className="flex items-start gap-3 flex-1">
                  <div className="p-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-2xl text-xs flex flex-col items-center min-w-[70px]">
                    <Clock className="w-4 h-4 text-teal-600 dark:text-teal-400 mb-1" />
                    <span>{item.time}</span>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2">
                      <span>{item.title}</span>
                      {item.completed && (
                        <span className="text-xs font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 px-2 py-0.5 rounded-full">
                          Completed Today
                        </span>
                      )}
                    </h3>
                    {item.description && (
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{item.description}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleRoutine(item.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                      item.completed
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {item.completed ? 'Mark Pending' : 'Mark Completed'}
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`Delete "${item.title}"?`)) {
                        deleteRoutine(item.id);
                      }
                    }}
                    className="p-2 text-slate-400 hover:text-rose-600 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors"
                    title="Delete activity"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: MEMORIES MANAGEMENT */}
      {activeTab === 'memories' && (
        <div className="space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-800 dark:text-white">Memory Vault Management</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">People, family home, and cherished regional memories</p>
            </div>
            <button
              onClick={() => setIsAddMemoryOpen(true)}
              className="bg-teal-600 hover:bg-teal-700 text-white font-bold px-4 py-2 rounded-xl text-sm flex items-center gap-1.5 shadow transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add Memory</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {memories.map((mem: MemoryItem) => (
              <div key={mem.id} className="bg-white dark:bg-slate-900 p-5 rounded-3xl border-2 border-slate-200 dark:border-slate-800 shadow-card flex gap-4">
                <img
                  src={mem.imageUrl}
                  alt={mem.name}
                  className="w-24 h-24 rounded-2xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-bold text-slate-800 dark:text-white text-base">{mem.name}</h3>
                        {mem.relationship && (
                          <span className="text-xs text-teal-700 dark:text-teal-400 font-semibold">{mem.relationship}</span>
                        )}
                      </div>
                      <button
                        onClick={() => {
                          if (confirm(`Remove memory "${mem.name}"?`)) {
                            deleteMemory(mem.id);
                          }
                        }}
                        className="p-1 text-slate-400 hover:text-rose-600 transition-colors"
                        title="Delete memory"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 line-clamp-2">{mem.memoryText}</p>
                  </div>
                  {mem.regionalContext && (
                    <span className="text-[11px] text-slate-400 font-medium mt-2">
                      📍 {mem.regionalContext}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: EMERGENCY & SOS MANAGEMENT */}
      {activeTab === 'contacts' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Emergency Contacts List */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                  <span>Emergency Contacts</span>
                  <span className="text-xs text-slate-500 font-normal">({emergencyContacts.length})</span>
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Contacts configured here appear directly in the patient's one-touch SOS Modal.
                </p>
              </div>
              <button
                onClick={handleOpenAddContact}
                className="bg-teal-600 hover:bg-teal-700 text-white font-bold px-4 py-2 rounded-xl text-sm flex items-center gap-1.5 shadow transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Add Emergency Contact</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {emergencyContacts.map((c) => (
                <div
                  key={c.id}
                  className={`bg-white dark:bg-slate-900 rounded-3xl p-5 border-2 shadow-card flex flex-col justify-between gap-4 ${
                    c.isPrimary 
                      ? 'border-teal-500 dark:border-teal-600 bg-teal-50/20 dark:bg-teal-950/20' 
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="p-3 bg-teal-100 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 rounded-2xl shrink-0">
                        <Heart className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-bold text-slate-800 dark:text-white text-base">
                            {c.name}
                          </h3>
                          {c.isPrimary && (
                            <span className="text-[10px] uppercase font-extrabold bg-teal-600 text-white px-2 py-0.5 rounded-full">
                              Primary
                            </span>
                          )}
                          {c.isDemo && (
                            <span className="text-[10px] bg-amber-200 dark:bg-amber-800/80 text-amber-950 dark:text-amber-100 font-bold px-1.5 py-0.5 rounded">
                              Demo contact
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                          {c.relationship}
                        </p>
                        <p className="text-sm font-mono font-bold text-teal-800 dark:text-teal-300 mt-1">
                          {c.phone}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleOpenEditContact(c)}
                        className="p-2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        title="Edit contact"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Remove "${c.name}" from emergency contacts?`)) {
                            deleteEmergencyContact(c.id);
                          }
                        }}
                        className="p-2 text-slate-400 hover:text-rose-600 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors"
                        title="Delete contact"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {!c.isPrimary && (
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                      <button
                        onClick={() => setPrimaryContact(c.id)}
                        className="text-xs text-teal-700 dark:text-teal-400 hover:underline font-bold flex items-center gap-1"
                      >
                        <Star className="w-3.5 h-3.5" />
                        <span>Set as Primary Contact</span>
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Emergency Helpline Configuration */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border-2 border-slate-200 dark:border-slate-800 shadow-card space-y-5">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-300 rounded-2xl shrink-0">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-800 dark:text-white">
                  Configure Emergency Helpline
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  National / regional ambulance helpline (e.g. 108) dialed from the SOS modal
                </p>
              </div>
            </div>

            <form onSubmit={handleSaveHelpline} className="space-y-4 max-w-xl">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="helplineToggle"
                  checked={helplineEnabled}
                  onChange={(e) => setHelplineEnabled(e.target.checked)}
                  className="w-5 h-5 text-teal-600 rounded focus:ring-teal-500 cursor-pointer"
                />
                <label htmlFor="helplineToggle" className="text-sm font-semibold text-slate-700 dark:text-slate-200 cursor-pointer">
                  Enable Emergency Helpline in SOS Modal
                </label>
              </div>

              <div>
                <label className="block text-xs uppercase font-bold text-slate-500 dark:text-slate-400 mb-1">
                  Helpline Name
                </label>
                <input
                  type="text"
                  value={helplineName}
                  onChange={(e) => setHelplineName(e.target.value)}
                  placeholder="e.g. National Emergency Response (NER 108)"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-medium focus:border-teal-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs uppercase font-bold text-slate-500 dark:text-slate-400 mb-1">
                  Helpline Dial Number
                </label>
                <input
                  type="text"
                  value={helplinePhone}
                  onChange={(e) => setHelplinePhone(e.target.value)}
                  placeholder="108"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-medium focus:border-teal-500 focus:outline-none font-mono"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow transition-colors"
                >
                  Save Helpline Settings
                </button>
                {helplineSavedMsg && (
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 animate-fadeIn">
                    <Check className="w-4 h-4" />
                    <span>Helpline settings updated!</span>
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      )}

      {/* TAB 5: COGNITIVE ANALYTICS */}
      {activeTab === 'analytics' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border-2 border-teal-100 dark:border-slate-800 shadow-card text-center">
              <span className="text-xs uppercase font-bold text-slate-500 dark:text-slate-400">Memory Match Accuracy</span>
              <div className="text-4xl font-extrabold text-teal-700 dark:text-teal-300 mt-2">
                {metrics.memoryPerformance > 0 ? `${metrics.memoryPerformance}%` : '—'}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Evaluated across card pairing exercises</p>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border-2 border-amber-100 dark:border-slate-800 shadow-card text-center">
              <span className="text-xs uppercase font-bold text-slate-500 dark:text-slate-400">Pattern Memory Focus</span>
              <div className="text-4xl font-extrabold text-amber-700 dark:text-amber-300 mt-2">
                {metrics.attentionPerformance > 0 ? `${metrics.attentionPerformance}%` : '—'}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Sequence recall precision</p>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border-2 border-indigo-100 dark:border-slate-800 shadow-card text-center">
              <span className="text-xs uppercase font-bold text-slate-500 dark:text-slate-400">Sequence Completion</span>
              <div className="text-4xl font-extrabold text-indigo-700 dark:text-indigo-300 mt-2">
                {metrics.patternPerformance > 0 ? `${metrics.patternPerformance}%` : '—'}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Logical reasoning score</p>
            </div>
          </div>
        </div>
      )}

      {/* Contact Add / Edit Modal */}
      {isContactModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border-4 border-teal-500/20 text-slate-800 dark:text-slate-100 relative">
            <button
              onClick={() => setIsContactModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>

            <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-4">
              {editingContactId ? 'Edit Emergency Contact' : 'Add Emergency Contact'}
            </h2>

            <form onSubmit={handleSaveContact} className="space-y-4">
              <div>
                <label className="block text-xs uppercase font-bold text-slate-500 dark:text-slate-400 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="e.g. Priya Baruah"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-medium focus:border-teal-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs uppercase font-bold text-slate-500 dark:text-slate-400 mb-1">
                  Relationship *
                </label>
                <input
                  type="text"
                  required
                  value={contactRelation}
                  onChange={(e) => setContactRelation(e.target.value)}
                  placeholder="e.g. Daughter, Son, Neighbor"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-medium focus:border-teal-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs uppercase font-bold text-slate-500 dark:text-slate-400 mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="+91 98640 12345"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-medium focus:border-teal-500 focus:outline-none font-mono"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="primaryCheck"
                  checked={contactIsPrimary}
                  onChange={(e) => setContactIsPrimary(e.target.checked)}
                  className="w-4 h-4 text-teal-600 rounded focus:ring-teal-500 cursor-pointer"
                />
                <label htmlFor="primaryCheck" className="text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
                  Set as Primary Caregiver Contact
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => setIsContactModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl shadow"
                >
                  {editingContactId ? 'Save Changes' : 'Add Contact'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Routine & Memory Modals */}
      <AddRoutineModal isOpen={isAddRoutineOpen} onClose={() => setIsAddRoutineOpen(false)} />
      <AddMemoryModal isOpen={isAddMemoryOpen} onClose={() => setIsAddMemoryOpen(false)} />

      {/* Edit Patient Profile Modal */}
      {isEditPatientOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm p-4 flex items-center justify-center animate-fadeIn">
          <div className="w-full max-w-3xl my-8">
            <PatientOnboardingScreen
              initialData={profile}
              isEditing={true}
              onCompleted={() => setIsEditPatientOpen(false)}
              onBack={() => setIsEditPatientOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Edit Caregiver Profile Modal */}
      {isEditCaregiverOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm p-4 flex items-center justify-center animate-fadeIn">
          <div className="w-full max-w-3xl my-8">
            <CaregiverOnboardingScreen
              initialData={caregiverProfile}
              isEditing={true}
              onCompleted={() => setIsEditCaregiverOpen(false)}
              onBack={() => setIsEditCaregiverOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

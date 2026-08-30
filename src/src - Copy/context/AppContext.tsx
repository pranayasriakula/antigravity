import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { 
  PatientProfile, 
  RoutineItem, 
  MemoryItem, 
  GameResult, 
  GameType, 
  DifficultyLevel, 
  CognitiveMetrics, 
  Language,
  ThemeMode,
  EmergencyContact,
  EmergencyHelpline
} from '../types';
import { storageService } from '../services/storage';
import { speechService } from '../services/speechService';

interface AppContextType {
  // Patient & Mode
  profile: PatientProfile;
  updateProfile: (profile: PatientProfile) => void;
  viewMode: 'patient' | 'caregiver';
  setViewMode: (mode: 'patient' | 'caregiver') => void;
  
  // Theme & Accessibility
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  isHighContrast: boolean;
  toggleHighContrast: () => void;
  isLargeText: boolean;
  toggleLargeText: () => void;

  // Emergency Contacts & Helpline
  emergencyContacts: EmergencyContact[];
  primaryContact: EmergencyContact | undefined;
  addEmergencyContact: (contact: Omit<EmergencyContact, 'id'>) => EmergencyContact;
  updateEmergencyContact: (id: string, updates: Partial<EmergencyContact>) => void;
  deleteEmergencyContact: (id: string) => void;
  setPrimaryContact: (id: string) => void;
  emergencyHelpline: EmergencyHelpline;
  updateEmergencyHelpline: (updates: Partial<EmergencyHelpline>) => void;

  // Routines
  routines: RoutineItem[];
  toggleRoutine: (id: string) => void;
  snoozeRoutine: (id: string, minutes?: number) => void;
  addRoutine: (routine: Omit<RoutineItem, 'id' | 'completed'>) => void;
  updateRoutine: (id: string, updates: Partial<RoutineItem>) => void;
  deleteRoutine: (id: string) => void;

  // Memories
  memories: MemoryItem[];
  addMemory: (memory: Omit<MemoryItem, 'id'>) => void;
  updateMemory: (id: string, updates: Partial<MemoryItem>) => void;
  deleteMemory: (id: string) => void;

  // Games & Adaptive Difficulty
  gameResults: GameResult[];
  saveGameResult: (result: Omit<GameResult, 'id' | 'timestamp'>) => GameResult;
  getDifficulty: (gameType: GameType) => DifficultyLevel;
  setDifficulty: (gameType: GameType, level: DifficultyLevel) => void;

  // Dashboard Metrics & Demo Status
  metrics: CognitiveMetrics;
  isDemoData: boolean;

  // Audio / Speech
  isSpeaking: boolean;
  speak: (text: string, lang?: Language) => void;
  stopSpeaking: () => void;

  // Demo Controls
  loadDemoData: () => void;
  resetData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<PatientProfile>(() => storageService.getProfile());
  const [viewMode, setViewMode] = useState<'patient' | 'caregiver'>('patient');
  
  // Theme state persisted in localStorage
  const [theme, setThemeState] = useState<ThemeMode>(() => storageService.getTheme());
  
  const [language, setLanguageState] = useState<Language>(() => {
    return (localStorage.getItem('mindcare_language') as Language) || 'en';
  });

  const [isHighContrast, setIsHighContrast] = useState<boolean>(() => {
    return localStorage.getItem('mindcare_high_contrast') === 'true';
  });

  const [isLargeText, setIsLargeText] = useState<boolean>(() => {
    return localStorage.getItem('mindcare_large_text') === 'true';
  });

  const [isDemoData, setIsDemoData] = useState<boolean>(() => storageService.isDemoData());
  const [emergencyContacts, setEmergencyContacts] = useState<EmergencyContact[]>(() => storageService.getEmergencyContacts());
  const [emergencyHelpline, setEmergencyHelpline] = useState<EmergencyHelpline>(() => storageService.getEmergencyHelpline());

  const [routines, setRoutines] = useState<RoutineItem[]>(() => storageService.getRoutines());
  const [memories, setMemories] = useState<MemoryItem[]>(() => storageService.getMemories());
  const [gameResults, setGameResults] = useState<GameResult[]>(() => storageService.getGameResults());
  const [metrics, setMetrics] = useState<CognitiveMetrics>(() => storageService.getCognitiveMetrics());
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  // Sync dark theme to HTML root
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    storageService.saveTheme(theme);
  }, [theme]);

  // Sync high contrast mode
  useEffect(() => {
    if (isHighContrast) {
      document.documentElement.classList.add('high-contrast');
      localStorage.setItem('mindcare_high_contrast', 'true');
    } else {
      document.documentElement.classList.remove('high-contrast');
      localStorage.setItem('mindcare_high_contrast', 'false');
    }
  }, [isHighContrast]);

  // Sync large text mode
  useEffect(() => {
    if (isLargeText) {
      document.documentElement.classList.add('text-size-large');
      localStorage.setItem('mindcare_large_text', 'true');
    } else {
      document.documentElement.classList.remove('text-size-large');
      localStorage.setItem('mindcare_large_text', 'false');
    }
  }, [isLargeText]);

  // Sync metrics whenever games or routines change
  useEffect(() => {
    setMetrics(storageService.getCognitiveMetrics());
    setIsDemoData(storageService.isDemoData());
  }, [gameResults, routines]);

  const setTheme = (newTheme: ThemeMode) => {
    setThemeState(newTheme);
  };

  const toggleTheme = () => {
    setThemeState(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('mindcare_language', lang);
  };

  const toggleHighContrast = () => setIsHighContrast(prev => !prev);
  const toggleLargeText = () => setIsLargeText(prev => !prev);

  const updateProfile = (newProfile: PatientProfile) => {
    storageService.saveProfile(newProfile);
    setProfile(newProfile);
  };

  // Emergency Contacts
  const addEmergencyContact = (contact: Omit<EmergencyContact, 'id'>) => {
    const created = storageService.addEmergencyContact(contact);
    setEmergencyContacts(storageService.getEmergencyContacts());
    return created;
  };

  const updateEmergencyContact = (id: string, updates: Partial<EmergencyContact>) => {
    storageService.updateEmergencyContact(id, updates);
    setEmergencyContacts(storageService.getEmergencyContacts());
  };

  const deleteEmergencyContact = (id: string) => {
    storageService.deleteEmergencyContact(id);
    setEmergencyContacts(storageService.getEmergencyContacts());
  };

  const setPrimaryContact = (id: string) => {
    storageService.setPrimaryContact(id);
    setEmergencyContacts(storageService.getEmergencyContacts());
  };

  const updateEmergencyHelpline = (updates: Partial<EmergencyHelpline>) => {
    const current = storageService.getEmergencyHelpline();
    const updated = { ...current, ...updates };
    storageService.saveEmergencyHelpline(updated);
    setEmergencyHelpline(updated);
  };

  const primaryContact = emergencyContacts.find(c => c.isPrimary) || emergencyContacts[0];

  // Routines actions
  const toggleRoutine = (id: string) => {
    const updated = storageService.toggleRoutine(id);
    setRoutines(updated);
  };

  const snoozeRoutine = (id: string, minutes = 15) => {
    const updated = storageService.snoozeRoutine(id, minutes);
    setRoutines(updated);
  };

  const addRoutine = (routine: Omit<RoutineItem, 'id' | 'completed'>) => {
    storageService.addRoutine(routine);
    setRoutines(storageService.getRoutines());
  };

  const updateRoutine = (id: string, updates: Partial<RoutineItem>) => {
    storageService.updateRoutine(id, updates);
    setRoutines(storageService.getRoutines());
  };

  const deleteRoutine = (id: string) => {
    storageService.deleteRoutine(id);
    setRoutines(storageService.getRoutines());
  };

  // Memories actions
  const addMemory = (memory: Omit<MemoryItem, 'id'>) => {
    storageService.addMemory(memory);
    setMemories(storageService.getMemories());
  };

  const updateMemory = (id: string, updates: Partial<MemoryItem>) => {
    storageService.updateMemory(id, updates);
    setMemories(storageService.getMemories());
  };

  const deleteMemory = (id: string) => {
    storageService.deleteMemory(id);
    setMemories(storageService.getMemories());
  };

  // Games & Adaptive actions
  const saveGameResult = (result: Omit<GameResult, 'id' | 'timestamp'>): GameResult => {
    const newRecord = storageService.saveGameResult(result);
    setGameResults(storageService.getGameResults());
    return newRecord;
  };

  const getDifficulty = (gameType: GameType): DifficultyLevel => {
    return storageService.getDifficulty(gameType);
  };

  const setDifficulty = (gameType: GameType, level: DifficultyLevel) => {
    storageService.saveDifficulty(gameType, level);
  };

  // Audio Speech
  const speak = (text: string, lang: Language = language) => {
    setIsSpeaking(true);
    speechService.speak(
      text,
      lang,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false),
      () => setIsSpeaking(false)
    );
  };

  const stopSpeaking = () => {
    speechService.stopSpeaking();
    setIsSpeaking(false);
  };

  // Explicit Demo actions
  const loadDemoData = () => {
    storageService.loadDemoData();
    setProfile(storageService.getProfile());
    setRoutines(storageService.getRoutines());
    setMemories(storageService.getMemories());
    setGameResults(storageService.getGameResults());
    setEmergencyContacts(storageService.getEmergencyContacts());
    setEmergencyHelpline(storageService.getEmergencyHelpline());
    setIsDemoData(true);
    setMetrics(storageService.getCognitiveMetrics());
  };

  const resetData = () => {
    storageService.resetData();
    setProfile(storageService.getProfile());
    setRoutines(storageService.getRoutines());
    setMemories(storageService.getMemories());
    setGameResults([]);
    setIsDemoData(false);
    setMetrics(storageService.getCognitiveMetrics());
  };

  return (
    <AppContext.Provider
      value={{
        profile,
        updateProfile,
        viewMode,
        setViewMode,
        theme,
        setTheme,
        toggleTheme,
        language,
        setLanguage,
        isHighContrast,
        toggleHighContrast,
        isLargeText,
        toggleLargeText,
        emergencyContacts,
        primaryContact,
        addEmergencyContact,
        updateEmergencyContact,
        deleteEmergencyContact,
        setPrimaryContact,
        emergencyHelpline,
        updateEmergencyHelpline,
        routines,
        toggleRoutine,
        snoozeRoutine,
        addRoutine,
        updateRoutine,
        deleteRoutine,
        memories,
        addMemory,
        updateMemory,
        deleteMemory,
        gameResults,
        saveGameResult,
        getDifficulty,
        setDifficulty,
        metrics,
        isDemoData,
        isSpeaking,
        speak,
        stopSpeaking,
        loadDemoData,
        resetData
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

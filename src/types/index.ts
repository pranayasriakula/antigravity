export type Language = 'en' | 'hi' | 'as'; // English, Hindi, Assamese

export type ThemeMode = 'light' | 'dark';

export type GameType = 'memory-match' | 'pattern-memory' | 'sequence-completion';

export type DifficultyLevel = 1 | 2 | 3; // 1: Gentle, 2: Moderate, 3: Active

export interface GameResult {
  id: string;
  gameType: GameType;
  gameName: string;
  score: number;
  accuracy: number; // 0 - 100%
  difficulty: DifficultyLevel;
  difficultyChange?: 'increased' | 'maintained' | 'decreased';
  moves?: number;
  timeSpentSeconds: number;
  timestamp: string; // ISO date string
  feedback: string;
  isDemo?: boolean;
  details?: Record<string, any>;
}

export type RoutineCategory = 'medicine' | 'hydration' | 'meal' | 'activity' | 'rest' | 'custom';

export interface RoutineItem {
  id: string;
  title: string;
  time: string; // e.g. "08:00 AM"
  category: RoutineCategory;
  description?: string;
  completed: boolean;
  completedAt?: string;
  snoozedUntil?: string;
  iconName?: string;
  isDemo?: boolean;
  regionalTitle?: {
    as?: string;
    hi?: string;
  };
}

export type MemoryCategory = 'person' | 'place' | 'activity' | 'milestone';

export interface MemoryItem {
  id: string;
  name: string;
  relationship?: string;
  memoryText: string;
  category: MemoryCategory;
  imageUrl?: string;
  dateInfo?: string;
  regionalContext?: string; // e.g. "Guwahati, Assam"
  isDemo?: boolean;
  regionalTranslations?: {
    as?: { name?: string; relationship?: string; text: string };
    hi?: { name?: string; relationship?: string; text: string };
  };
  audioNotes?: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  isPrimary: boolean;
  isDemo?: boolean;
}

export interface EmergencyHelpline {
  name: string;
  phone: string;
  isConfigured: boolean;
  isDemo?: boolean;
}

export type UserRole = 'patient' | 'caregiver' | null;

export interface CaregiverProfile {
  id: string;
  name: string;
  relationship: string; // e.g. Daughter, Son, Spouse, Care Specialist
  phone: string;
  email: string;
  notes?: string;
  createdAt?: string;
}

export interface PatientProfile {
  name: string;
  preferredName: string;
  age: number;
  gender: 'female' | 'male' | 'other';
  bloodType?: string; // e.g. O+, A+, B+, AB+, O-, A-, B-, AB-
  preferredLanguage?: Language;
  phone?: string;
  location: string;
  region: string;
  avatarUrl: string;
  primaryCaregiver: {
    name: string;
    relation: string;
    phone: string;
    email: string;
  };
  notes: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  language: Language;
  audioSpoken?: boolean;
}

export interface CognitiveMetrics {
  cognitiveActivityScore: number; // 0-100 overall composite index
  memoryPerformance: number; // 0-100%
  attentionPerformance: number; // 0-100%
  patternPerformance: number; // 0-100%
  routineAdherence: number; // 0-100%
  totalGamesPlayed: number;
  completedRoutinesCount: number;
  totalRoutinesCount: number;
  isDemoData: boolean;
  hasPlayedAnyGame: boolean;
  performanceTrend: {
    date: string;
    score: number;
    accuracy: number;
    gameType: string;
    isDemo?: boolean;
  }[];
}

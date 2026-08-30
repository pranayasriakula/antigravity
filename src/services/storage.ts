import { 
  GameResult, 
  GameType, 
  DifficultyLevel, 
  RoutineItem, 
  MemoryItem, 
  PatientProfile, 
  CaregiverProfile,
  UserRole,
  CognitiveMetrics,
  EmergencyContact,
  EmergencyHelpline,
  ThemeMode
} from '../types';

const STORAGE_KEYS = {
  ROLE: 'mindcare_user_role',
  PROFILE: 'mindcare_patient_profile',
  CAREGIVER_PROFILE: 'mindcare_caregiver_profile',
  GAMES: 'mindcare_game_results',
  ROUTINES: 'mindcare_routines',
  MEMORIES: 'mindcare_memories',
  DIFFICULTIES: 'mindcare_difficulties',
  LANGUAGE: 'mindcare_language',
  THEME: 'mindcare_theme',
  IS_DEMO: 'mindcare_is_demo_data',
  CONTACTS: 'mindcare_emergency_contacts',
  HELPLINE: 'mindcare_emergency_helpline',
  TEXT_SIZE: 'mindcare_large_text',
};

// In-memory fallback for SSR or environments where window.localStorage is unavailable
const memoryStorage: Record<string, string> = {};

const safeStorage = {
  getItem(key: string): string | null {
    try {
      if (typeof localStorage !== 'undefined') {
        return localStorage.getItem(key);
      }
      return memoryStorage[key] || null;
    } catch {
      return memoryStorage[key] || null;
    }
  },
  setItem(key: string, value: string): void {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(key, value);
      }
      memoryStorage[key] = value;
    } catch {
      memoryStorage[key] = value;
    }
  },
  removeItem(key: string): void {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem(key);
      }
      delete memoryStorage[key];
    } catch {
      delete memoryStorage[key];
    }
  }
};

// Default Patient Profile (Demo fallback)
export const DEFAULT_PATIENT_PROFILE: PatientProfile = {
  name: 'Lakshmi Baruah',
  preferredName: 'Lakshmi',
  age: 72,
  gender: 'female',
  bloodType: 'B+',
  preferredLanguage: 'as',
  phone: '+91 98640 11223',
  location: 'Guwahati, Assam',
  region: 'North Eastern Region (NER)',
  avatarUrl: 'https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?w=300&auto=format&fit=crop&q=80',
  primaryCaregiver: {
    name: 'Priya Baruah',
    relation: 'Daughter',
    phone: '+91 98640 12345',
    email: 'priya.baruah@mindcare.in'
  },
  notes: 'Responds warmly to Assamese folk songs and photos of grandchildren. Prefers morning cognitive exercises.'
};

// Default Caregiver Profile (Demo fallback)
export const DEFAULT_CAREGIVER_PROFILE: CaregiverProfile = {
  id: 'caregiver-1',
  name: 'Priya Baruah',
  relationship: 'Daughter (Primary Caregiver)',
  phone: '+91 98640 12345',
  email: 'priya.baruah@mindcare.in',
  notes: 'Living in Guwahati. Visits weekly to monitor medications and cognitive stimulation exercises.',
  createdAt: new Date().toISOString()
};

// Default Emergency Contacts
export const DEFAULT_EMERGENCY_CONTACTS: EmergencyContact[] = [
  {
    id: 'contact-1',
    name: 'Priya Baruah',
    relationship: 'Daughter (Primary Caregiver)',
    phone: '+91 98640 12345',
    isPrimary: true,
    isDemo: true
  },
  {
    id: 'contact-2',
    name: 'Rahul Baruah',
    relationship: 'Son',
    phone: '+91 98640 54321',
    isPrimary: false,
    isDemo: true
  }
];

export const DEFAULT_EMERGENCY_HELPLINE: EmergencyHelpline = {
  name: 'National Emergency Response (NER 108)',
  phone: '108',
  isConfigured: true,
  isDemo: true
};

// Default Core Memories
export const DEFAULT_MEMORIES: MemoryItem[] = [
  {
    id: 'mem-1',
    name: 'Priya',
    relationship: 'Daughter',
    memoryText: 'Priya visits every Sunday with sweet pithas and spends quality time talking.',
    category: 'person',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
    dateInfo: 'Visits every Sunday',
    regionalContext: 'Guwahati',
    regionalTranslations: {
      as: {
        name: 'প্ৰিয়া',
        relationship: 'জীয়াৰী (Daughter)',
        text: 'প্ৰিয়াই প্ৰতি দেওবাৰে দেখা কৰিবলৈ আহে আৰু মিঠা পিঠা লৈ আহে।'
      },
      hi: {
        name: 'प्रिया',
        relationship: 'बेटी (Daughter)',
        text: 'प्रिया हर रविवार मिलने आती है और साथ में मीठी पीठा लाती है।'
      }
    }
  },
  {
    id: 'mem-2',
    name: 'Rahul',
    relationship: 'Son',
    memoryText: 'Rahul called yesterday from Bengaluru to ask how you are doing.',
    category: 'person',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
    dateInfo: 'Called yesterday',
    regionalContext: 'Bengaluru / Guwahati',
    regionalTranslations: {
      as: {
        name: 'ৰাহুল',
        relationship: 'পুত্ৰ (Son)',
        text: 'ৰাহুলে কালি ফোন কৰি আপোনাৰ খবৰ লৈছিল।'
      },
      hi: {
        name: 'राहुल',
        relationship: 'बेटा (Son)',
        text: 'राहुल ने कल फोन करके आपका हालचाल पूछा था।'
      }
    }
  },
  {
    id: 'mem-3',
    name: 'Ananya',
    relationship: 'Granddaughter',
    memoryText: 'Ananya loves drawing colorful flowers, butterflies and nature scenery for you.',
    category: 'person',
    imageUrl: 'https://images.unsplash.com/photo-1543332164-6e82f355badc?w=300&auto=format&fit=crop&q=80',
    dateInfo: 'Age 7 • Loves Art',
    regionalContext: 'Guwahati',
    regionalTranslations: {
      as: {
        name: 'অনন্যা',
        relationship: 'নাতিনী (Granddaughter)',
        text: 'অনন্যাই ৰঙীন ফুল আৰু পখিলাৰ ছবি আঁকি বৰ ভাল পায়।'
      },
      hi: {
        name: 'अनन्या',
        relationship: 'पोती (Granddaughter)',
        text: 'अनन्या रंग-बिरंगे फूल और तितलियाँ बनाना बहुत पसंद करती है।'
      }
    }
  },
  {
    id: 'mem-4',
    name: 'Guwahati',
    relationship: 'Family Home',
    memoryText: 'Our serene family home in Silpukhuri, Guwahati, with flowering orchids and quiet Brahmaputra breezes.',
    category: 'place',
    imageUrl: 'https://images.unsplash.com/photo-1608958435020-e8a7109ba809?w=300&auto=format&fit=crop&q=80',
    dateInfo: 'Home since 1978',
    regionalContext: 'Silpukhuri, Guwahati, Assam',
    regionalTranslations: {
      as: {
        name: 'গুৱাহাটীৰ ঘৰ',
        relationship: 'পৰিয়ালৰ ঘৰ (Family Home)',
        text: 'গুৱাহাটীৰ শিলপুখুৰীত থকা আমাৰ মৰমৰ পৰিয়ালৰ ঘৰ।'
      },
      hi: {
        name: 'गुवाहाटी',
        relationship: 'पारिवारिक घर (Family Home)',
        text: 'गुवाहाटी के सिलपुखुरी में हमारा प्यारा पारिवारिक घर।'
      }
    }
  },
  {
    id: 'mem-5',
    name: 'Listening to Music',
    relationship: 'Favorite Activity',
    memoryText: 'Listening to classic melodies by Dr. Bhupen Hazarika and calming flute ragas in the afternoon.',
    category: 'activity',
    imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&auto=format&fit=crop&q=80',
    dateInfo: 'Daily Afternoon Favorite',
    regionalContext: 'Assamese Melodies',
    regionalTranslations: {
      as: {
        name: 'গান শুনা',
        relationship: 'প্ৰিয় কাম (Favorite Activity)',
        text: 'ড° ভূপেন হাজৰিকাৰ গান আৰু বাঁহীৰ সুৰ শুনাটো আপোনাৰ অতি প্ৰিয়।'
      },
      hi: {
        name: 'संगीत सुनना',
        relationship: 'पसंदीदा शौक (Favorite Activity)',
        text: 'डॉ. भूपेन हजारिका के मधुर गीत और बांसुरी की धुन सुनना आपको बहुत पसंद है।'
      }
    }
  },
  {
    id: 'mem-6',
    name: 'Morning Garden Walk & Assam Tea',
    relationship: 'Daily Joy',
    memoryText: 'Drinking a fresh, warm cup of Assam CTC tea while sitting on the verandah watching songbirds.',
    category: 'activity',
    imageUrl: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=300&auto=format&fit=crop&q=80',
    dateInfo: '7:30 AM Routine',
    regionalContext: 'Assam Tea Garden Joy',
    regionalTranslations: {
      as: {
        name: 'পুৱাৰ চাহ আৰু ফুলনি ফুৰা',
        relationship: 'দৈনন্দিন আনন্দ',
        text: 'বাৰাণ্ডাত বহি গৰম অসম চাহৰ কাপ খোৱা আৰু চৰাইৰ মাত শুনা।'
      },
      hi: {
        name: 'सुबह की चाय और बगीचा',
        relationship: 'दैनिक आनंद',
        text: 'सुबह बरामदे में बैठकर ताज़ा असम चाय पीना और पक्षियों को देखना।'
      }
    }
  }
];

// Default Core Routines (No fake completion times on fresh start)
export const DEFAULT_ROUTINES: RoutineItem[] = [
  {
    id: 'rout-1',
    title: 'Morning Medicine',
    time: '08:00 AM',
    category: 'medicine',
    description: 'Take your regular prescribed morning tablets with a glass of water.',
    completed: false,
    regionalTitle: {
      as: 'পুৱাৰ ঔষধ (08:00 AM)',
      hi: 'सुबह की दवाई (08:00 AM)'
    }
  },
  {
    id: 'rout-2',
    title: 'Hydration & Water Break',
    time: '10:00 AM',
    category: 'hydration',
    description: 'Drink a full glass of warm water or fresh lemon water.',
    completed: false,
    regionalTitle: {
      as: 'পানী খোৱা (10:00 AM)',
      hi: 'पानी पीना (10:00 AM)'
    }
  },
  {
    id: 'rout-3',
    title: 'Nutritious Lunch Meal',
    time: '01:00 PM',
    category: 'meal',
    description: 'Warm steamed rice, masor tenga (light fish curry) or fresh dal with vegetables.',
    completed: false,
    regionalTitle: {
      as: 'দুপৰীয়াৰ আহাৰ (01:00 PM)',
      hi: 'दोपहर का भोजन (01:00 PM)'
    }
  },
  {
    id: 'rout-4',
    title: 'Physical Activity & Verandah Walk',
    time: '04:00 PM',
    category: 'activity',
    description: 'Light 15-minute walk in the garden or gentle arm and leg stretching.',
    completed: false,
    regionalTitle: {
      as: 'হালকা খোজ কঢ়া আৰু ব্যায়াম (04:00 PM)',
      hi: 'हल्का टहलना और व्यायाम (04:00 PM)'
    }
  },
  {
    id: 'rout-5',
    title: 'Evening Medicine',
    time: '08:00 PM',
    category: 'medicine',
    description: 'Take your evening wellness tablets after dinner with warm milk or water.',
    completed: false,
    regionalTitle: {
      as: 'সন্ধিয়াৰ ঔষধ (08:00 PM)',
      hi: 'शाम की दवाई (08:00 PM)'
    }
  }
];

function getPastDate(daysAgo: number, hours = 10, minutes = 30): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  d.setHours(hours, minutes, 0, 0);
  return d.toISOString();
}

// 14-day sample records used ONLY when explicit "Load Demo Data" is clicked
export const DEMO_HISTORICAL_GAME_RESULTS: GameResult[] = [
  {
    id: 'demo-res-14',
    gameType: 'memory-match',
    gameName: 'Memory Match',
    score: 85,
    accuracy: 85,
    difficulty: 1,
    moves: 8,
    timeSpentSeconds: 42,
    timestamp: getPastDate(12, 10, 15),
    feedback: 'Great focus! Memory recall was prompt and steady.',
    isDemo: true
  },
  {
    id: 'demo-res-13',
    gameType: 'pattern-memory',
    gameName: 'Pattern Memory',
    score: 80,
    accuracy: 80,
    difficulty: 1,
    timeSpentSeconds: 38,
    timestamp: getPastDate(11, 11, 0),
    feedback: 'Wonderful sequence recall! Maintained high attention.',
    isDemo: true
  },
  {
    id: 'demo-res-12',
    gameType: 'sequence-completion',
    gameName: 'Sequence Completion',
    score: 75,
    accuracy: 75,
    difficulty: 1,
    timeSpentSeconds: 50,
    timestamp: getPastDate(10, 16, 20),
    feedback: 'Good logical association with daily patterns.',
    isDemo: true
  },
  {
    id: 'demo-res-11',
    gameType: 'memory-match',
    gameName: 'Memory Match',
    score: 90,
    accuracy: 90,
    difficulty: 2,
    moves: 12,
    timeSpentSeconds: 55,
    timestamp: getPastDate(9, 10, 30),
    feedback: 'High accuracy achieved at Moderate level!',
    isDemo: true
  },
  {
    id: 'demo-res-10',
    gameType: 'pattern-memory',
    gameName: 'Pattern Memory',
    score: 85,
    accuracy: 85,
    difficulty: 2,
    timeSpentSeconds: 44,
    timestamp: getPastDate(8, 11, 15),
    feedback: 'Sharp pattern recognition and quick response.',
    isDemo: true
  },
  {
    id: 'demo-res-9',
    gameType: 'sequence-completion',
    gameName: 'Sequence Completion',
    score: 80,
    accuracy: 80,
    difficulty: 2,
    timeSpentSeconds: 40,
    timestamp: getPastDate(7, 15, 45),
    feedback: 'Consistent problem solving on cultural patterns.',
    isDemo: true
  },
  {
    id: 'demo-res-8',
    gameType: 'memory-match',
    gameName: 'Memory Match',
    score: 70,
    accuracy: 70,
    difficulty: 2,
    moves: 14,
    timeSpentSeconds: 62,
    timestamp: getPastDate(6, 10, 0),
    feedback: 'Steady progress. Kept steady rhythm through the round.',
    isDemo: true
  },
  {
    id: 'demo-res-7',
    gameType: 'pattern-memory',
    gameName: 'Pattern Memory',
    score: 90,
    accuracy: 90,
    difficulty: 2,
    timeSpentSeconds: 41,
    timestamp: getPastDate(5, 11, 30),
    feedback: 'Outstanding visual recall!',
    isDemo: true
  },
  {
    id: 'demo-res-6',
    gameType: 'sequence-completion',
    gameName: 'Sequence Completion',
    score: 85,
    accuracy: 85,
    difficulty: 2,
    timeSpentSeconds: 38,
    timestamp: getPastDate(4, 16, 0),
    feedback: 'All daily progression sequences answered smoothly.',
    isDemo: true
  },
  {
    id: 'demo-res-5',
    gameType: 'memory-match',
    gameName: 'Memory Match',
    score: 92,
    accuracy: 92,
    difficulty: 3,
    moves: 18,
    timeSpentSeconds: 70,
    timestamp: getPastDate(3, 10, 45),
    feedback: 'Exceptional performance on 16-card layout!',
    isDemo: true
  },
  {
    id: 'demo-res-4',
    gameType: 'pattern-memory',
    gameName: 'Pattern Memory',
    score: 78,
    accuracy: 78,
    difficulty: 2,
    timeSpentSeconds: 46,
    timestamp: getPastDate(2, 11, 20),
    feedback: 'Comfortable pace maintained across multiple rounds.',
    isDemo: true
  },
  {
    id: 'demo-res-3',
    gameType: 'sequence-completion',
    gameName: 'Sequence Completion',
    score: 88,
    accuracy: 88,
    difficulty: 2,
    timeSpentSeconds: 35,
    timestamp: getPastDate(1, 15, 30),
    feedback: 'Quick and accurate sequence solving.',
    isDemo: true
  }
];

export const DEFAULT_DIFFICULTIES: Record<GameType, DifficultyLevel> = {
  'memory-match': 2,
  'pattern-memory': 2,
  'sequence-completion': 2,
};

export const storageService = {
  // Theme management
  getTheme(): ThemeMode {
    try {
      const stored = safeStorage.getItem(STORAGE_KEYS.THEME);
      return (stored === 'dark' || stored === 'light') ? stored : 'light';
    } catch {
      return 'light';
    }
  },

  saveTheme(theme: ThemeMode): void {
    safeStorage.setItem(STORAGE_KEYS.THEME, theme);
  },

  // Demo status tracking
  isDemoData(): boolean {
    return safeStorage.getItem(STORAGE_KEYS.IS_DEMO) === 'true';
  },

  setDemoData(isDemo: boolean): void {
    safeStorage.setItem(STORAGE_KEYS.IS_DEMO, isDemo ? 'true' : 'false');
  },

  // Role selection
  getUserRole(): UserRole {
    const role = safeStorage.getItem(STORAGE_KEYS.ROLE);
    if (role === 'patient' || role === 'caregiver') {
      return role;
    }
    return null;
  },

  saveUserRole(role: UserRole): void {
    if (role) {
      safeStorage.setItem(STORAGE_KEYS.ROLE, role);
    } else {
      safeStorage.removeItem(STORAGE_KEYS.ROLE);
    }
  },

  // Patient Profile
  hasProfile(): boolean {
    return safeStorage.getItem(STORAGE_KEYS.PROFILE) !== null || this.isDemoData();
  },

  getProfile(): PatientProfile | null {
    try {
      const data = safeStorage.getItem(STORAGE_KEYS.PROFILE);
      if (data) return JSON.parse(data);
      if (this.isDemoData()) return DEFAULT_PATIENT_PROFILE;
      return null;
    } catch {
      return this.isDemoData() ? DEFAULT_PATIENT_PROFILE : null;
    }
  },

  saveProfile(profile: PatientProfile): void {
    safeStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
  },

  deleteProfile(): void {
    safeStorage.removeItem(STORAGE_KEYS.PROFILE);
  },

  // Caregiver Profile
  hasCaregiverProfile(): boolean {
    return safeStorage.getItem(STORAGE_KEYS.CAREGIVER_PROFILE) !== null || this.isDemoData();
  },

  getCaregiverProfile(): CaregiverProfile | null {
    try {
      const data = safeStorage.getItem(STORAGE_KEYS.CAREGIVER_PROFILE);
      if (data) return JSON.parse(data);
      if (this.isDemoData()) return DEFAULT_CAREGIVER_PROFILE;
      return null;
    } catch {
      return this.isDemoData() ? DEFAULT_CAREGIVER_PROFILE : null;
    }
  },

  saveCaregiverProfile(profile: CaregiverProfile): void {
    safeStorage.setItem(STORAGE_KEYS.CAREGIVER_PROFILE, JSON.stringify(profile));
  },

  deleteCaregiverProfile(): void {
    safeStorage.removeItem(STORAGE_KEYS.CAREGIVER_PROFILE);
  },

  // Emergency Contacts
  getEmergencyContacts(): EmergencyContact[] {
    try {
      const data = safeStorage.getItem(STORAGE_KEYS.CONTACTS);
      return data ? JSON.parse(data) : DEFAULT_EMERGENCY_CONTACTS;
    } catch {
      return DEFAULT_EMERGENCY_CONTACTS;
    }
  },

  saveEmergencyContacts(contacts: EmergencyContact[]): void {
    safeStorage.setItem(STORAGE_KEYS.CONTACTS, JSON.stringify(contacts));
  },

  addEmergencyContact(contact: Omit<EmergencyContact, 'id'>): EmergencyContact {
    const list = this.getEmergencyContacts();
    const newContact: EmergencyContact = {
      ...contact,
      id: `contact-${Date.now()}`
    };
    let updated = [newContact, ...list];
    if (newContact.isPrimary) {
      updated = updated.map(c => c.id === newContact.id ? c : { ...c, isPrimary: false });
    }
    this.saveEmergencyContacts(updated);
    return newContact;
  },

  updateEmergencyContact(id: string, updates: Partial<EmergencyContact>): void {
    const list = this.getEmergencyContacts();
    let updated = list.map(c => c.id === id ? { ...c, ...updates } : c);
    if (updates.isPrimary) {
      updated = updated.map(c => c.id === id ? { ...c, isPrimary: true } : { ...c, isPrimary: false });
    }
    this.saveEmergencyContacts(updated);
  },

  deleteEmergencyContact(id: string): void {
    const list = this.getEmergencyContacts();
    const updated = list.filter(c => c.id !== id);
    if (updated.length > 0 && !updated.some(c => c.isPrimary)) {
      updated[0].isPrimary = true;
    }
    this.saveEmergencyContacts(updated);
  },

  setPrimaryContact(id: string): void {
    const list = this.getEmergencyContacts();
    const updated = list.map(c => ({
      ...c,
      isPrimary: c.id === id
    }));
    this.saveEmergencyContacts(updated);
  },

  // Emergency Helpline
  getEmergencyHelpline(): EmergencyHelpline {
    try {
      const data = safeStorage.getItem(STORAGE_KEYS.HELPLINE);
      return data ? JSON.parse(data) : DEFAULT_EMERGENCY_HELPLINE;
    } catch {
      return DEFAULT_EMERGENCY_HELPLINE;
    }
  },

  saveEmergencyHelpline(helpline: EmergencyHelpline): void {
    safeStorage.setItem(STORAGE_KEYS.HELPLINE, JSON.stringify(helpline));
  },

  // Memories
  getMemories(): MemoryItem[] {
    try {
      const data = safeStorage.getItem(STORAGE_KEYS.MEMORIES);
      return data ? JSON.parse(data) : DEFAULT_MEMORIES;
    } catch {
      return DEFAULT_MEMORIES;
    }
  },

  saveMemories(memories: MemoryItem[]): void {
    safeStorage.setItem(STORAGE_KEYS.MEMORIES, JSON.stringify(memories));
  },

  addMemory(memory: Omit<MemoryItem, 'id'>): MemoryItem {
    const memories = this.getMemories();
    const newMemory: MemoryItem = {
      ...memory,
      id: `mem-${Date.now()}`
    };
    const updated = [newMemory, ...memories];
    this.saveMemories(updated);
    return newMemory;
  },

  updateMemory(id: string, updates: Partial<MemoryItem>): void {
    const memories = this.getMemories();
    const updated = memories.map(m => m.id === id ? { ...m, ...updates } : m);
    this.saveMemories(updated);
  },

  deleteMemory(id: string): void {
    const memories = this.getMemories();
    const updated = memories.filter(m => m.id !== id);
    this.saveMemories(updated);
  },

  // Routines
  getRoutines(): RoutineItem[] {
    try {
      const data = safeStorage.getItem(STORAGE_KEYS.ROUTINES);
      return data ? JSON.parse(data) : DEFAULT_ROUTINES;
    } catch {
      return DEFAULT_ROUTINES;
    }
  },

  saveRoutines(routines: RoutineItem[]): void {
    safeStorage.setItem(STORAGE_KEYS.ROUTINES, JSON.stringify(routines));
  },

  toggleRoutine(id: string): RoutineItem[] {
    const routines = this.getRoutines();
    const updated = routines.map(r => {
      if (r.id === id) {
        const nextState = !r.completed;
        return {
          ...r,
          completed: nextState,
          completedAt: nextState ? new Date().toISOString() : undefined,
          snoozedUntil: undefined
        };
      }
      return r;
    });
    this.saveRoutines(updated);
    return updated;
  },

  snoozeRoutine(id: string, minutes: number = 15): RoutineItem[] {
    const routines = this.getRoutines();
    const snoozeTime = new Date(Date.now() + minutes * 60000);
    const updated = routines.map(r => {
      if (r.id === id) {
        return {
          ...r,
          snoozedUntil: snoozeTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
      }
      return r;
    });
    this.saveRoutines(updated);
    return updated;
  },

  addRoutine(routine: Omit<RoutineItem, 'id' | 'completed'>): RoutineItem {
    const routines = this.getRoutines();
    const newItem: RoutineItem = {
      ...routine,
      id: `rout-${Date.now()}`,
      completed: false
    };
    const updated = [...routines, newItem];
    this.saveRoutines(updated);
    return newItem;
  },

  updateRoutine(id: string, updates: Partial<RoutineItem>): void {
    const routines = this.getRoutines();
    const updated = routines.map(r => r.id === id ? { ...r, ...updates } : r);
    this.saveRoutines(updated);
  },

  deleteRoutine(id: string): void {
    const routines = this.getRoutines();
    const updated = routines.filter(r => r.id !== id);
    this.saveRoutines(updated);
  },

  // Game Results: DEFAULTS TO EMPTY ARRAY [] ON CLEAN START
  getGameResults(): GameResult[] {
    try {
      const data = safeStorage.getItem(STORAGE_KEYS.GAMES);
      return data ? JSON.parse(data) : []; // EMPTY on clean startup!
    } catch {
      return [];
    }
  },

  saveGameResult(result: Omit<GameResult, 'id' | 'timestamp'>): GameResult {
    const results = this.getGameResults();
    const currentDiff = this.getDifficulty(result.gameType);
    
    let nextDiff = currentDiff;
    let diffChange: 'increased' | 'maintained' | 'decreased' = 'maintained';
    
    if (result.accuracy >= 80) {
      if (currentDiff < 3) {
        nextDiff = (currentDiff + 1) as DifficultyLevel;
        diffChange = 'increased';
      }
    } else if (result.accuracy < 40) {
      if (currentDiff > 1) {
        nextDiff = (currentDiff - 1) as DifficultyLevel;
        diffChange = 'decreased';
      }
    }

    this.saveDifficulty(result.gameType, nextDiff);

    const newRecord: GameResult = {
      ...result,
      id: `res-${Date.now()}`,
      timestamp: new Date().toISOString(),
      difficulty: currentDiff,
      difficultyChange: diffChange,
      isDemo: false // Live gameplay is ALWAYS real!
    };

    const updated = [newRecord, ...results];
    safeStorage.setItem(STORAGE_KEYS.GAMES, JSON.stringify(updated));
    return newRecord;
  },

  getDifficulties(): Record<GameType, DifficultyLevel> {
    try {
      const data = safeStorage.getItem(STORAGE_KEYS.DIFFICULTIES);
      return data ? JSON.parse(data) : DEFAULT_DIFFICULTIES;
    } catch {
      return DEFAULT_DIFFICULTIES;
    }
  },

  getDifficulty(gameType: GameType): DifficultyLevel {
    const diffs = this.getDifficulties();
    return diffs[gameType] || 2;
  },

  saveDifficulty(gameType: GameType, level: DifficultyLevel): void {
    const diffs = this.getDifficulties();
    diffs[gameType] = level;
    safeStorage.setItem(STORAGE_KEYS.DIFFICULTIES, JSON.stringify(diffs));
  },

  // Calculate Cognitive Metrics
  getCognitiveMetrics(): CognitiveMetrics {
    const games = this.getGameResults();
    const routines = this.getRoutines();
    const isDemo = this.isDemoData();

    const completedRoutines = routines.filter(r => r.completed).length;
    const routineAdherence = routines.length > 0 ? Math.round((completedRoutines / routines.length) * 100) : 0;

    // Handle fresh state when no games have been played yet
    if (games.length === 0) {
      return {
        cognitiveActivityScore: routineAdherence > 0 ? Math.round(routineAdherence * 0.5) : 0,
        memoryPerformance: 0,
        attentionPerformance: 0,
        patternPerformance: 0,
        routineAdherence,
        totalGamesPlayed: 0,
        completedRoutinesCount: completedRoutines,
        totalRoutinesCount: routines.length,
        isDemoData: false,
        hasPlayedAnyGame: false,
        performanceTrend: []
      };
    }

    const memoryGames = games.filter(g => g.gameType === 'memory-match');
    const patternGames = games.filter(g => g.gameType === 'pattern-memory');
    const sequenceGames = games.filter(g => g.gameType === 'sequence-completion');

    const avgAccuracy = (list: GameResult[]): number => {
      if (!list.length) return 0;
      const sum = list.reduce((acc, curr) => acc + curr.accuracy, 0);
      return Math.round(sum / list.length);
    };

    const memoryPerf = avgAccuracy(memoryGames);
    const patternPerf = avgAccuracy(patternGames);
    const sequencePerf = avgAccuracy(sequenceGames);

    // Active domains count to compute fair average
    const activeDomains = [memoryPerf, patternPerf, sequencePerf].filter(score => score > 0);
    const gameScoreAvg = activeDomains.length > 0 
      ? Math.round(activeDomains.reduce((a, b) => a + b, 0) / activeDomains.length)
      : 0;

    const overallScore = Math.min(100, Math.round((gameScoreAvg * 0.8) + (routineAdherence * 0.2)));

    const sorted = [...games].reverse();
    const performanceTrend = sorted.map(g => ({
      date: new Date(g.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' }),
      score: g.score,
      accuracy: g.accuracy,
      gameType: g.gameName,
      isDemo: g.isDemo
    }));

    return {
      cognitiveActivityScore: overallScore,
      memoryPerformance: memoryPerf,
      attentionPerformance: patternPerf,
      patternPerformance: sequencePerf,
      routineAdherence,
      totalGamesPlayed: games.length,
      completedRoutinesCount: completedRoutines,
      totalRoutinesCount: routines.length,
      isDemoData: isDemo,
      hasPlayedAnyGame: true,
      performanceTrend
    };
  },

  // Explicit Load Demo Data
  loadDemoData(): void {
    safeStorage.setItem(STORAGE_KEYS.ROLE, 'patient');
    safeStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(DEFAULT_PATIENT_PROFILE));
    safeStorage.setItem(STORAGE_KEYS.CAREGIVER_PROFILE, JSON.stringify(DEFAULT_CAREGIVER_PROFILE));
    safeStorage.setItem(STORAGE_KEYS.MEMORIES, JSON.stringify(DEFAULT_MEMORIES));
    safeStorage.setItem(STORAGE_KEYS.ROUTINES, JSON.stringify(DEFAULT_ROUTINES));
    safeStorage.setItem(STORAGE_KEYS.GAMES, JSON.stringify(DEMO_HISTORICAL_GAME_RESULTS));
    safeStorage.setItem(STORAGE_KEYS.DIFFICULTIES, JSON.stringify(DEFAULT_DIFFICULTIES));
    safeStorage.setItem(STORAGE_KEYS.CONTACTS, JSON.stringify(DEFAULT_EMERGENCY_CONTACTS));
    safeStorage.setItem(STORAGE_KEYS.HELPLINE, JSON.stringify(DEFAULT_EMERGENCY_HELPLINE));
    this.setDemoData(true);
  },

  // Reset / Clear Data back to clean baseline
  resetData(): void {
    safeStorage.removeItem(STORAGE_KEYS.GAMES);
    safeStorage.removeItem(STORAGE_KEYS.IS_DEMO);
    safeStorage.removeItem(STORAGE_KEYS.ROLE);
    safeStorage.removeItem(STORAGE_KEYS.PROFILE);
    safeStorage.removeItem(STORAGE_KEYS.CAREGIVER_PROFILE);
    safeStorage.setItem(STORAGE_KEYS.MEMORIES, JSON.stringify(DEFAULT_MEMORIES));
    safeStorage.setItem(STORAGE_KEYS.ROUTINES, JSON.stringify(DEFAULT_ROUTINES));
    safeStorage.setItem(STORAGE_KEYS.DIFFICULTIES, JSON.stringify(DEFAULT_DIFFICULTIES));
    safeStorage.setItem(STORAGE_KEYS.CONTACTS, JSON.stringify(DEFAULT_EMERGENCY_CONTACTS));
    safeStorage.setItem(STORAGE_KEYS.HELPLINE, JSON.stringify(DEFAULT_EMERGENCY_HELPLINE));
  }
};

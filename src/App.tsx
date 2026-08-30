import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { Layout } from './components/layout/Layout';
import { RoleSelectionScreen } from './components/auth/RoleSelectionScreen';
import { PatientOnboardingScreen } from './components/profile/PatientOnboardingScreen';
import { CaregiverOnboardingScreen } from './components/profile/CaregiverOnboardingScreen';
import { HomePage } from './pages/HomePage';
import { GamesHubPage } from './pages/games/GamesHubPage';
import { MemoryMatchGame } from './pages/games/MemoryMatchGame';
import { PatternMemoryGame } from './pages/games/PatternMemoryGame';
import { SequenceCompletionGame } from './pages/games/SequenceCompletionGame';
import { MemoryCompanionPage } from './pages/MemoryCompanionPage';
import { RoutinePage } from './pages/RoutinePage';
import { DashboardPage } from './pages/DashboardPage';
import { CaregiverPage } from './pages/CaregiverPage';

const AppContent: React.FC = () => {
  const { 
    userRole, 
    setUserRole, 
    clearRole, 
    hasPatientProfile, 
    hasCaregiverProfile,
    viewMode
  } = useApp();

  // 1. Role Selection Screen if no role has been chosen yet
  if (!userRole) {
    return <RoleSelectionScreen onSelectRole={(role) => setUserRole(role)} />;
  }

  // 2. Patient Onboarding flow if Patient role is active but profile is missing
  if (userRole === 'patient' && !hasPatientProfile) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col justify-center p-4">
        <PatientOnboardingScreen
          onCompleted={() => {
            // Profile is now saved in state/localStorage
          }}
          onBack={() => clearRole()}
        />
      </div>
    );
  }

  // 3. Caregiver Onboarding flow if Caregiver role is active but caregiver profile is missing
  if (userRole === 'caregiver' && !hasCaregiverProfile) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col justify-center p-4">
        <CaregiverOnboardingScreen
          onCompleted={() => {
            // Caregiver profile is now saved in state/localStorage
          }}
          onBack={() => clearRole()}
        />
      </div>
    );
  }

  // 4. Main Application Workspace with Layout and Routes
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={viewMode === 'caregiver' ? <Navigate to="/caregiver" replace /> : <HomePage />} />
          <Route path="/games" element={<GamesHubPage />} />
          <Route path="/games/memory-match" element={<MemoryMatchGame />} />
          <Route path="/games/pattern-memory" element={<PatternMemoryGame />} />
          <Route path="/games/sequence-completion" element={<SequenceCompletionGame />} />
          <Route path="/companion" element={<MemoryCompanionPage />} />
          <Route path="/routine" element={<RoutinePage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/caregiver" element={<CaregiverPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;

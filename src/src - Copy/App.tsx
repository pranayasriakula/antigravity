import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { GamesHubPage } from './pages/games/GamesHubPage';
import { MemoryMatchGame } from './pages/games/MemoryMatchGame';
import { PatternMemoryGame } from './pages/games/PatternMemoryGame';
import { SequenceCompletionGame } from './pages/games/SequenceCompletionGame';
import { MemoryCompanionPage } from './pages/MemoryCompanionPage';
import { RoutinePage } from './pages/RoutinePage';
import { DashboardPage } from './pages/DashboardPage';
import { CaregiverPage } from './pages/CaregiverPage';

export function App() {
  return (
    <AppProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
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
    </AppProvider>
  );
}

export default App;

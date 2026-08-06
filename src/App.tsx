import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { BottomNav, TabType } from './components/BottomNav';
import { SplashScreen } from './screens/SplashScreen';
import { LoginScreen } from './screens/LoginScreen';
import { HomeScreen } from './screens/HomeScreen';
import { CandidatesScreen } from './screens/CandidatesScreen';
import { VotingScreen } from './screens/VotingScreen';
import { ResultsScreen } from './screens/ResultsScreen';
import { StudentProfileScreen } from './screens/StudentProfileScreen';
import { AdminDashboardScreen } from './screens/AdminDashboardScreen';
import { User, ElectionSettings } from './types';
import { dataService } from './services/dataService';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [settings, setSettings] = useState<ElectionSettings>(dataService.getSettings());
  const [votePositionFilter, setVotePositionFilter] = useState<string | undefined>(undefined);

  useEffect(() => {
    // Check existing login session
    const currentUser = dataService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    }
  }, []);

  // Update HTML theme class whenever themeMode changes
  useEffect(() => {
    if (settings.themeMode === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.themeMode]);

  const handleUpdateSettings = (newSettings: Partial<ElectionSettings>) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);
    dataService.updateSettings(newSettings);
  };

  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
    if (loggedInUser.role === 'admin') {
      setActiveTab('admin');
    } else {
      setActiveTab('home');
    }
  };

  const handleLogout = () => {
    dataService.setCurrentUser(null);
    setUser(null);
    setActiveTab('home');
  };

  const handleNavigateToVotePosition = (positionTitle?: string) => {
    setVotePositionFilter(positionTitle);
    setActiveTab('vote');
  };

  // 1. Show Splash Screen
  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  // 2. Show Login Screen if not authenticated
  if (!user) {
    return (
      <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors">
        <Navbar
          user={null}
          settings={settings}
          onUpdateSettings={handleUpdateSettings}
          onLogout={handleLogout}
          onOpenAdmin={() => {}}
        />
        <main className="max-w-md mx-auto pt-4 pb-8">
          <LoginScreen onLoginSuccess={handleLoginSuccess} soundEnabled={settings.soundEnabled} />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors">
      <Navbar
        user={user}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
        onLogout={handleLogout}
        onOpenAdmin={() => setActiveTab('admin')}
      />

      <main className="max-w-3xl mx-auto px-4 pt-6 pb-20">
        {activeTab === 'home' && (
          <HomeScreen
            user={user}
            settings={settings}
            onNavigateToTab={(tab) => {
              if (tab === 'vote') handleNavigateToVotePosition();
              else setActiveTab(tab);
            }}
          />
        )}

        {activeTab === 'candidates' && (
          <CandidatesScreen
            soundEnabled={settings.soundEnabled}
            onNavigateToVote={handleNavigateToVotePosition}
          />
        )}

        {activeTab === 'vote' && (
          <VotingScreen
            user={user}
            settings={settings}
            soundEnabled={settings.soundEnabled}
            initialPositionFilter={votePositionFilter}
            onVoteComplete={() => {
              // Refresh current user state from dataService
              const refreshedUser = dataService.getCurrentUser();
              if (refreshedUser) setUser(refreshedUser);
            }}
          />
        )}

        {activeTab === 'results' && (
          <ResultsScreen user={user} settings={settings} />
        )}

        {activeTab === 'profile' && (
          <StudentProfileScreen
            user={user}
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
            onLogout={handleLogout}
          />
        )}

        {activeTab === 'admin' && user.role === 'admin' && (
          <AdminDashboardScreen
            settings={settings}
            soundEnabled={settings.soundEnabled}
            onUpdateSettings={handleUpdateSettings}
            onLogout={handleLogout}
          />
        )}
      </main>

      <BottomNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        user={user}
        settings={settings}
      />
    </div>
  );
}

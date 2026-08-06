import React from 'react';
import { Home, Users, CheckCircle2, BarChart3, UserCheck, ShieldCheck } from 'lucide-react';
import { User, ElectionSettings } from '../types';

export type TabType = 'home' | 'candidates' | 'vote' | 'results' | 'profile' | 'admin';

interface BottomNavProps {
  activeTab: TabType;
  onSelectTab: (tab: TabType) => void;
  user: User | null;
  settings: ElectionSettings;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onSelectTab,
  user,
  settings,
}) => {
  const tabs = [
    { id: 'home' as TabType, label: 'Home', icon: Home },
    { id: 'candidates' as TabType, label: 'Candidates', icon: Users },
    {
      id: 'vote' as TabType,
      label: 'Vote',
      icon: CheckCircle2,
      badge: user?.role === 'student' && !user?.hasVoted ? 'NEW' : null,
    },
    {
      id: 'results' as TabType,
      label: 'Results',
      icon: BarChart3,
      badge: settings.resultPublished ? 'LIVE' : null,
    },
    {
      id: 'profile' as TabType,
      label: user?.role === 'admin' ? 'Admin' : 'Profile',
      icon: user?.role === 'admin' ? ShieldCheck : UserCheck,
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 shadow-lg">
      <div className="max-w-md mx-auto px-2 flex justify-around items-center h-16">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onSelectTab(tab.id)}
              className={`relative flex flex-col items-center justify-center w-16 h-12 rounded-2xl transition-all duration-200 ${
                isActive
                  ? 'text-blue-600 dark:text-blue-400 font-bold scale-105'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                {tab.badge && (
                  <span
                    className={`absolute -top-1 -right-3 px-1 py-0.2 text-[9px] font-extrabold rounded-full ${
                      tab.badge === 'LIVE'
                        ? 'bg-emerald-500 text-white animate-pulse'
                        : 'bg-blue-600 text-white'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </div>
              <span className="text-[11px] mt-1 tracking-tight leading-none">{tab.label}</span>
              {isActive && (
                <div className="absolute bottom-0.5 w-6 h-1 bg-blue-600 dark:bg-blue-400 rounded-full" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

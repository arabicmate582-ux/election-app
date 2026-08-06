import React from 'react';
import { Volume2, VolumeX, Moon, Sun, LogOut, ShieldCheck, User as UserIcon } from 'lucide-react';
import { User, ElectionSettings } from '../types';
import { audioService } from '../services/audioService';

interface NavbarProps {
  user: User | null;
  settings: ElectionSettings;
  onUpdateSettings: (newSettings: Partial<ElectionSettings>) => void;
  onLogout: () => void;
  onOpenAdmin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  user,
  settings,
  onUpdateSettings,
  onLogout,
  onOpenAdmin,
}) => {
  const toggleSound = () => {
    const next = !settings.soundEnabled;
    onUpdateSettings({ soundEnabled: next });
    audioService.playButtonClick(next);
  };

  const toggleTheme = () => {
    const next = settings.themeMode === 'light' ? 'dark' : 'light';
    onUpdateSettings({ themeMode: next });
    audioService.playButtonClick(settings.soundEnabled);
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/85 dark:bg-slate-900/85 border-b border-slate-200/80 dark:border-slate-800 transition-colors shadow-sm">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-700 to-blue-500 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
            <span className="font-extrabold text-sm tracking-wider">IAMS</span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="font-bold text-slate-900 dark:text-white text-base leading-tight tracking-tight">
                Smart Campus Election
              </h1>
              <span className="px-2 py-0.5 text-[10px] font-semibold bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300 rounded-full">
                IAMS
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              {settings.collegeName}
            </p>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            title={settings.soundEnabled ? 'Mute Sounds' : 'Enable EVM Sounds'}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            {settings.soundEnabled ? (
              <Volume2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            ) : (
              <VolumeX className="w-5 h-5 text-slate-400" />
            )}
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            title="Toggle Dark/Light Mode"
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            {settings.themeMode === 'light' ? (
              <Moon className="w-5 h-5" />
            ) : (
              <Sun className="w-5 h-5 text-amber-400" />
            )}
          </button>

          {/* User Status / Action */}
          {user ? (
            <div className="flex items-center gap-2 ml-1">
              {user.role === 'admin' ? (
                <button
                  onClick={onOpenAdmin}
                  className="px-3 py-1.5 rounded-xl bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20 text-xs font-semibold flex items-center gap-1.5 hover:bg-amber-500/20 transition"
                >
                  <ShieldCheck className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <span className="hidden sm:inline">Admin Dashboard</span>
                </button>
              ) : (
                <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs text-slate-700 dark:text-slate-300 font-medium">
                  <UserIcon className="w-3.5 h-3.5 text-blue-600" />
                  <span>{user.studentId}</span>
                </div>
              )}

              <button
                onClick={onLogout}
                title="Logout"
                className="p-2 rounded-xl text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
};

import React from 'react';
import { motion } from 'motion/react';
import { User, CheckCircle2, Clock, LogOut, Volume2, VolumeX, Shield, Building2, BookOpen } from 'lucide-react';
import { User as UserType, ElectionSettings } from '../types';
import { audioService } from '../services/audioService';

interface StudentProfileScreenProps {
  user: UserType | null;
  settings: ElectionSettings;
  onUpdateSettings: (newSettings: Partial<ElectionSettings>) => void;
  onLogout: () => void;
}

export const StudentProfileScreen: React.FC<StudentProfileScreenProps> = ({
  user,
  settings,
  onUpdateSettings,
  onLogout,
}) => {
  const toggleSound = () => {
    const next = !settings.soundEnabled;
    onUpdateSettings({ soundEnabled: next });
    audioService.playButtonClick(next);
  };

  if (!user) return null;

  return (
    <div className="space-y-6 pb-20">
      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-900 rounded-[26px] border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6"
      >
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
          <div className="relative">
            <img
              src={
                user.photo ||
                'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80'
              }
              alt={user.name}
              className="w-24 h-24 rounded-2xl object-cover border-4 border-blue-600/20 shadow-lg"
            />
            {user.role === 'admin' ? (
              <span className="absolute -bottom-2 -right-2 p-1.5 rounded-full bg-amber-500 text-white shadow">
                <Shield className="w-4 h-4" />
              </span>
            ) : user.hasVoted ? (
              <span className="absolute -bottom-2 -right-2 p-1.5 rounded-full bg-emerald-500 text-white shadow">
                <CheckCircle2 className="w-4 h-4" />
              </span>
            ) : null}
          </div>

          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 text-xs font-extrabold uppercase">
              {user.role === 'admin' ? 'Administrator' : `ID: ${user.studentId}`}
            </div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">{user.name}</h2>
            {user.role === 'student' && (
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {user.department} • {user.semester} Semester
              </p>
            )}
          </div>
        </div>

        {/* Voting Status Indicator */}
        {user.role === 'student' && (
          <div
            className={`p-4 rounded-2xl border flex items-center justify-between ${
              user.hasVoted
                ? 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900/40 text-emerald-900 dark:text-emerald-200'
                : 'bg-amber-50/80 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900/40 text-amber-900 dark:text-amber-200'
            }`}
          >
            <div className="flex items-center gap-3">
              {user.hasVoted ? (
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
              ) : (
                <Clock className="w-6 h-6 text-amber-600 shrink-0" />
              )}
              <div>
                <div className="font-bold text-sm">
                  {user.hasVoted ? 'Voting Status: VOTED' : 'Voting Status: PENDING'}
                </div>
                <div className="text-xs opacity-80">
                  {user.hasVoted
                    ? 'Your ballot has been securely verified in Firestore EVM.'
                    : 'You have not cast your ballot yet.'}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Student Information Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1 flex items-center gap-1">
              <Building2 className="w-3.5 h-3.5 text-blue-500" />
              Institution
            </div>
            <div className="text-xs font-extrabold text-slate-900 dark:text-white">IAMS Campus</div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1 flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5 text-blue-500" />
              Department
            </div>
            <div className="text-xs font-extrabold text-slate-900 dark:text-white">
              {user.department || 'IAMS Management'}
            </div>
          </div>
        </div>

        {/* App Settings Toggles */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
            <div className="flex items-center gap-2.5">
              {settings.soundEnabled ? (
                <Volume2 className="w-5 h-5 text-blue-600" />
              ) : (
                <VolumeX className="w-5 h-5 text-slate-400" />
              )}
              <div>
                <div className="font-bold text-xs text-slate-900 dark:text-white">EVM Beep & Sound Effects</div>
                <div className="text-[11px] text-slate-500">Enable realistic audio feedback during voting</div>
              </div>
            </div>

            <button
              onClick={toggleSound}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${
                settings.soundEnabled
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              {settings.soundEnabled ? 'ENABLED' : 'MUTED'}
            </button>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={onLogout}
          className="w-full py-3 px-4 bg-red-50 hover:bg-red-100 dark:bg-red-950/30 text-red-600 dark:text-red-400 font-extrabold text-xs rounded-xl transition flex items-center justify-center gap-2"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out of Account</span>
        </button>
      </motion.div>
    </div>
  );
};

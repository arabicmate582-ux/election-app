import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Vote, Calendar, Clock, Bell, ArrowRight, ShieldCheck, CheckCircle2, Megaphone, Sparkles, Award } from 'lucide-react';
import { User, ElectionSettings, Announcement } from '../types';
import { dataService } from '../services/dataService';
import { audioService } from '../services/audioService';

interface HomeScreenProps {
  user: User | null;
  settings: ElectionSettings;
  onNavigateToTab: (tab: 'vote' | 'candidates' | 'results' | 'profile') => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  user,
  settings,
  onNavigateToTab,
}) => {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [timeLeft, setTimeLeft] = useState({ hours: 6, minutes: 24, seconds: 45 });

  useEffect(() => {
    setAnnouncements(dataService.getAnnouncements());

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const totalStudents = dataService.getStudents().length; // 70
  const votedCount = dataService.getStudents().filter((s) => s.hasVoted).length;
  const turnoutPercent = Math.round((votedCount / totalStudents) * 100);

  return (
    <div className="space-y-6 pb-20">
      {/* Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white p-6 sm:p-8 shadow-xl"
      >
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-48 h-48 rounded-full bg-blue-500/20 blur-3xl" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-blue-200 border border-white/20 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                IAMS Campus Official Portal
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                {settings.votingOpen ? 'Active Voting' : 'Voting Closed'}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome, {user ? user.name : 'Student'}!
            </h2>

            <p className="text-sm text-blue-100/80 font-medium">
              {settings.electionName}
            </p>
          </div>

          {/* College Logo Badge */}
          <div className="shrink-0 flex items-center gap-3 bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/20">
            <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center font-black text-xl text-white shadow-inner">
              IAMS
            </div>
            <div>
              <div className="text-xs font-bold text-white">IAMS Campus</div>
              <div className="text-[11px] text-blue-200">70 Voter System</div>
            </div>
          </div>
        </div>

        {/* Election Status & Countdown Timer */}
        <div className="mt-6 pt-5 border-t border-white/15 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/10">
            <Calendar className="w-5 h-5 text-blue-300" />
            <div>
              <div className="text-[10px] text-blue-200 uppercase font-bold tracking-wider">Election Date</div>
              <div className="text-xs font-semibold text-white">{settings.electionDate}</div>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/10">
            <Clock className="w-5 h-5 text-amber-300" />
            <div>
              <div className="text-[10px] text-blue-200 uppercase font-bold tracking-wider">Voting Window</div>
              <div className="text-xs font-semibold text-white">
                {settings.votingStartTime} - {settings.votingEndTime}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between bg-blue-950/60 p-3 rounded-xl border border-blue-400/20">
            <div className="text-[10px] text-blue-200 uppercase font-bold tracking-wider">Time Remaining</div>
            <div className="font-mono font-bold text-sm text-amber-300 flex items-center gap-1">
              <span>{String(timeLeft.hours).padStart(2, '0')}h</span>:
              <span>{String(timeLeft.minutes).padStart(2, '0')}m</span>:
              <span>{String(timeLeft.seconds).padStart(2, '0')}s</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Primary Action Button (Vote Now / Status) */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        {user?.role === 'student' && user?.hasVoted ? (
          <div className="p-5 rounded-[20px] bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-lg shadow-emerald-600/20">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div>
                <h3 className="font-bold text-emerald-900 dark:text-emerald-200 text-base">
                  🎉 Vote Successfully Recorded!
                </h3>
                <p className="text-xs text-emerald-700 dark:text-emerald-400 font-medium mt-0.5">
                  Thank you for exercising your right at IAMS Campus.
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                audioService.playButtonClick(settings.soundEnabled);
                onNavigateToTab('results');
              }}
              className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center gap-1.5 shrink-0"
            >
              <span>View Results</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="p-6 rounded-[22px] bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/20 text-[11px] font-bold">
                <Sparkles className="w-3 h-3 text-amber-300" />
                <span>Your Voice Matters</span>
              </div>
              <h3 className="text-xl font-black">Ready to Cast Your Ballot?</h3>
              <p className="text-xs text-blue-100 font-medium">
                Vote for Chairman, Vice Chairman, Secretary, Treasurer & key campus heads.
              </p>
            </div>

            <button
              onClick={() => {
                audioService.playButtonClick(settings.soundEnabled);
                onNavigateToTab('vote');
              }}
              className="w-full sm:w-auto px-6 py-3.5 bg-white text-blue-700 hover:bg-blue-50 font-extrabold text-sm rounded-xl shadow-lg transition flex items-center justify-center gap-2 active:scale-95"
            >
              <Vote className="w-5 h-5 text-blue-600" />
              <span>VOTE NOW</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </motion.div>

      {/* Turnout & Quick Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-[18px] bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Total Voters</div>
          <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">70</div>
          <div className="text-[11px] text-blue-600 font-semibold mt-0.5">IAMS Students</div>
        </div>

        <div className="p-4 rounded-[18px] bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Votes Cast</div>
          <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">{votedCount}</div>
          <div className="text-[11px] text-emerald-600 font-semibold mt-0.5">{turnoutPercent}% Turnout</div>
        </div>

        <div className="p-4 rounded-[18px] bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Candidates</div>
          <div className="text-2xl font-black text-blue-600 dark:text-blue-400 mt-1">12</div>
          <div className="text-[11px] text-slate-500 font-semibold mt-0.5">Across 7 Roles</div>
        </div>

        <div className="p-4 rounded-[18px] bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Status</div>
          <div className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400 mt-2 flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4" />
            <span>{settings.votingOpen ? 'Voting Open' : 'Closed'}</span>
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">EVM Encrypted</div>
        </div>
      </div>

      {/* Notice Board / Announcements */}
      <div className="bg-white dark:bg-slate-900 rounded-[22px] border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
              <Megaphone className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
              Election Notice Board
            </h3>
          </div>
          <span className="text-xs font-semibold text-slate-400">IAMS Announcements</span>
        </div>

        <div className="space-y-3">
          {announcements.map((ann) => (
            <div
              key={ann.id}
              className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 transition hover:border-slate-200"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  {ann.title}
                  {ann.priority === 'urgent' && (
                    <span className="px-2 py-0.5 text-[9px] font-extrabold bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300 rounded-full animate-pulse">
                      URGENT
                    </span>
                  )}
                  {ann.priority === 'high' && (
                    <span className="px-2 py-0.5 text-[9px] font-extrabold bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300 rounded-full">
                      IMPORTANT
                    </span>
                  )}
                </span>
                <span className="text-[11px] text-slate-400 font-mono">{ann.date}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                {ann.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

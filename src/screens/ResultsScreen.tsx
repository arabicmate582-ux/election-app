import React from 'react';
import { motion } from 'motion/react';
import { Award, BarChart3, Lock, CheckCircle2, Trophy, Users, ShieldCheck } from 'lucide-react';
import { User, ElectionSettings } from '../types';
import { dataService } from '../services/dataService';

interface ResultsScreenProps {
  user: User | null;
  settings: ElectionSettings;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({ user, settings }) => {
  const isPublished = settings.resultPublished;
  const isAdminUser = user?.role === 'admin';

  const positions = dataService.getPositions();
  const candidates = dataService.getCandidates();
  const students = dataService.getStudents();
  const totalStudents = students.length; // 70
  const totalVotesCast = students.filter((s) => s.hasVoted).length;
  const turnoutPercent = Math.round((totalVotesCast / totalStudents) * 100);

  // If locked for regular students
  if (!isPublished && !isAdminUser) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6 bg-white dark:bg-slate-900 rounded-[26px] border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
          <Lock className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-black text-slate-900 dark:text-white">
          Results Under Compilation
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
          Official election results will be published by the IAMS Campus Election Board once voting concludes and counts are verified.
        </p>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300">
          <ShieldCheck className="w-4 h-4 text-blue-600" />
          <span>70 Student Turnout: {turnoutPercent}% ({totalVotesCast}/70 Voted)</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">
              Official Election Results
            </h2>
            {isPublished ? (
              <span className="px-2.5 py-0.5 text-[10px] font-extrabold bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 rounded-full flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                PUBLISHED
              </span>
            ) : (
              <span className="px-2.5 py-0.5 text-[10px] font-extrabold bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300 rounded-full">
                ADMIN PREVIEW
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">
            {settings.electionName} - Turnout & Position Standings
          </p>
        </div>

        {/* Turnout Pill */}
        <div className="px-4 py-2 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200/60 dark:border-blue-900/40 flex items-center gap-3">
          <div className="text-right">
            <div className="text-[10px] text-blue-600 dark:text-blue-400 font-extrabold uppercase">
              Turnout Rate
            </div>
            <div className="text-sm font-black text-blue-900 dark:text-blue-200">
              {totalVotesCast} / {totalStudents} ({turnoutPercent}%)
            </div>
          </div>
          <Users className="w-5 h-5 text-blue-600" />
        </div>
      </div>

      {/* Positions Results Breakdown */}
      <div className="space-y-6">
        {positions.map((pos) => {
          const candsForPos = candidates
            .filter((c) => c.position === pos.title)
            .sort((a, b) => b.votesCount - a.votesCount);

          const totalPosVotes = candsForPos.reduce((acc, c) => acc + c.votesCount, 0) || 1;
          const winner = candsForPos[0];

          return (
            <motion.div
              key={pos.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-slate-900 rounded-[22px] border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-4"
            >
              {/* Position Title & Winner Badge */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 gap-2">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-600">
                    Role Position
                  </span>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white">
                    {pos.title}
                  </h3>
                </div>

                {winner && winner.votesCount > 0 && (
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-300 text-xs font-bold">
                    <Trophy className="w-4 h-4 text-amber-500" />
                    <span>Winner: {winner.name}</span>
                  </div>
                )}
              </div>

              {/* Candidate Bars */}
              <div className="space-y-3">
                {candsForPos.map((cand, idx) => {
                  const percent = Math.round((cand.votesCount / totalPosVotes) * 100);
                  const isWinnerCandidate = idx === 0 && cand.votesCount > 0;

                  return (
                    <div
                      key={cand.id}
                      className={`p-3.5 rounded-xl border transition ${
                        isWinnerCandidate
                          ? 'bg-amber-50/50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900/40'
                          : 'bg-slate-50 dark:bg-slate-800/50 border-slate-100 dark:border-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <img
                            src={cand.photo}
                            alt={cand.name}
                            className="w-10 h-10 rounded-xl object-cover border border-slate-200/80"
                          />
                          <div>
                            <div className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                              {cand.name}
                              {isWinnerCandidate && (
                                <span className="px-1.5 py-0.2 text-[9px] font-extrabold bg-amber-500 text-white rounded">
                                  ELECTED
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-slate-500">{cand.department}</div>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="text-sm font-black text-slate-900 dark:text-white">
                            {cand.votesCount} votes
                          </span>
                          <span className="text-xs font-bold text-slate-400 block">{percent}%</span>
                        </div>
                      </div>

                      {/* Animated Progress Bar */}
                      <div className="w-full h-2.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${percent}%` }}
                          transition={{ duration: 0.8, ease: 'easeOut' }}
                          className={`h-full rounded-full ${
                            isWinnerCandidate
                              ? 'bg-gradient-to-r from-amber-500 to-amber-400'
                              : 'bg-gradient-to-r from-blue-600 to-blue-500'
                          }`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

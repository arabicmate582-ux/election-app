import React, { useState } from 'react';
import { motion } from 'motion/react';
import { UserCheck, Shield, KeyRound, AlertCircle, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { dataService } from '../services/dataService';
import { User, Student } from '../types';
import { audioService } from '../services/audioService';

interface LoginScreenProps {
  onLoginSuccess: (user: User) => void;
  soundEnabled: boolean;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess, soundEnabled }) => {
  const [loginType, setLoginType] = useState<'student' | 'admin'>('student');
  const [studentId, setStudentId] = useState('STU101');
  const [studentPass, setStudentPass] = useState('password123');
  const [adminEmail, setAdminEmail] = useState('admin@iamscampus.edu');
  const [adminPass, setAdminPass] = useState('admin123');
  const [errorMsg, setErrorMsg] = useState('');

  const sampleStudents = dataService.getStudents().slice(0, 6);

  const handleStudentLogin = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    audioService.playButtonClick(soundEnabled);
    setErrorMsg('');

    const student = dataService.loginStudent(studentId, studentPass);
    if (student) {
      const userObj: User = {
        id: student.id,
        role: 'student',
        studentId: student.studentId,
        name: student.name,
        department: student.department,
        semester: student.semester,
        photo: student.photo,
        hasVoted: student.hasVoted,
      };
      onLoginSuccess(userObj);
    } else {
      audioService.playErrorSound(soundEnabled);
      setErrorMsg('Invalid Student ID or password. Try STU101 with password123.');
    }
  };

  const handleAdminLogin = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    audioService.playButtonClick(soundEnabled);
    setErrorMsg('');

    const admin = dataService.loginAdmin(adminEmail, adminPass);
    if (admin) {
      onLoginSuccess(admin);
    } else {
      audioService.playErrorSound(soundEnabled);
      setErrorMsg('Invalid Admin Credentials. Try admin@iamscampus.edu with admin123.');
    }
  };

  const quickSelectStudent = (stu: Student) => {
    setStudentId(stu.studentId);
    setStudentPass('password123');
    setErrorMsg('');
    audioService.playButtonClick(soundEnabled);
  };

  return (
    <div className="min-h-[85vh] flex flex-col items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white dark:bg-slate-900 rounded-[22px] shadow-xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8"
      >
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-500/25 mb-3">
            {loginType === 'student' ? (
              <UserCheck className="w-7 h-7" />
            ) : (
              <Shield className="w-7 h-7" />
            )}
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {loginType === 'student' ? 'Student Login' : 'Admin Portal'}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            IAMS Campus Smart Election System
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl mb-6">
          <button
            type="button"
            onClick={() => {
              setLoginType('student');
              setErrorMsg('');
              audioService.playButtonClick(soundEnabled);
            }}
            className={`py-2 text-xs font-bold rounded-lg transition-all ${
              loginType === 'student'
                ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Student Access
          </button>
          <button
            type="button"
            onClick={() => {
              setLoginType('admin');
              setErrorMsg('');
              audioService.playButtonClick(soundEnabled);
            }}
            className={`py-2 text-xs font-bold rounded-lg transition-all ${
              loginType === 'admin'
                ? 'bg-white dark:bg-slate-900 text-amber-600 dark:text-amber-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Admin Access
          </button>
        </div>

        {/* Error Alert */}
        {errorMsg && (
          <div className="mb-5 p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Student Login Form */}
        {loginType === 'student' ? (
          <form onSubmit={handleStudentLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wider">
                Student ID
              </label>
              <div className="relative">
                <UserCheck className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
                <input
                  type="text"
                  required
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  placeholder="e.g. STU101"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wider">
                Password
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
                <input
                  type="password"
                  required
                  value={studentPass}
                  onChange={(e) => setStudentPass(e.target.value)}
                  placeholder="Enter password"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <p className="text-[11px] text-slate-400 mt-1">Default student password: password123</p>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 transition active:scale-[0.98]"
            >
              <span>Login as Student</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Quick Demo Selectors */}
            <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  Quick Demo Student Selector (70 Total):
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {sampleStudents.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => quickSelectStudent(s)}
                    className={`p-2 rounded-xl text-left border text-xs transition flex items-center justify-between ${
                      studentId === s.studentId
                        ? 'border-blue-500 bg-blue-50/80 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 font-bold'
                        : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-white">{s.studentId}</div>
                      <div className="text-[10px] text-slate-500 truncate">{s.name}</div>
                    </div>
                    {s.hasVoted ? (
                      <span className="text-[9px] px-1.5 py-0.5 bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 rounded font-bold">
                        Voted
                      </span>
                    ) : (
                      <span className="text-[9px] px-1.5 py-0.5 bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300 rounded font-bold">
                        Pending
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </form>
        ) : (
          /* Admin Login Form */
          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wider">
                Admin Email
              </label>
              <div className="relative">
                <Shield className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
                <input
                  type="email"
                  required
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  placeholder="admin@iamscampus.edu"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wider">
                Admin Password
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
                <input
                  type="password"
                  required
                  value={adminPass}
                  onChange={(e) => setAdminPass(e.target.value)}
                  placeholder="admin123"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-amber-500/25 flex items-center justify-center gap-2 transition active:scale-[0.98]"
            >
              <span>Access Admin Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="mt-4 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-900/40 text-xs text-amber-800 dark:text-amber-300">
              <span className="font-bold">Default Admin Credentials:</span>
              <p className="mt-1 font-mono">Email: admin@iamscampus.edu</p>
              <p className="font-mono">Password: admin123</p>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
};

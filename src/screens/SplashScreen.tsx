import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { Vote, ShieldCheck, Sparkles } from 'lucide-react';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2400);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900 text-white px-6">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="flex flex-col items-center text-center"
      >
        {/* Logo Badge */}
        <div className="relative mb-6">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
            className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-blue-500/30 to-emerald-400/30 blur-xl"
          />
          <div className="relative w-24 h-24 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center shadow-2xl">
            <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-lg">
              <Vote className="w-10 h-10" />
            </div>
          </div>
        </div>

        {/* Titles */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-blue-200 mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Secure EVM Voting System</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
            Smart Campus Election
          </h1>

          <p className="text-lg font-medium text-blue-200/90 tracking-wide">
            IAMS Campus
          </p>
        </motion.div>

        {/* Loading Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-10 w-48 h-1.5 bg-white/20 rounded-full overflow-hidden"
        >
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-full h-full bg-gradient-to-r from-emerald-400 to-blue-400 rounded-full"
          />
        </motion.div>

        <p className="mt-4 text-xs text-blue-300/70 flex items-center gap-1 font-mono">
          <Sparkles className="w-3 h-3 text-amber-400 animate-pulse" />
          Initializing 70 Campus Voters & Candidates...
        </p>
      </motion.div>

      {/* Footer Branding */}
      <div className="absolute bottom-8 text-center text-xs text-blue-300/50 font-medium">
        IAMS Campus Digital Voting Portal v2.0
      </div>
    </div>
  );
};

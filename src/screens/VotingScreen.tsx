import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Vote, CheckCircle2, ShieldAlert, ArrowRight, ArrowLeft, AlertTriangle, Sparkles, Lock } from 'lucide-react';
import { User, ElectionSettings, Candidate, Position } from '../types';
import { dataService } from '../services/dataService';
import { audioService } from '../services/audioService';

interface VotingScreenProps {
  user: User | null;
  settings: ElectionSettings;
  soundEnabled: boolean;
  initialPositionFilter?: string;
  onVoteComplete: () => void;
}

export const VotingScreen: React.FC<VotingScreenProps> = ({
  user,
  settings,
  soundEnabled,
  initialPositionFilter,
  onVoteComplete,
}) => {
  const positions = dataService.getPositions();
  const candidates = dataService.getCandidates();

  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [selectedVotes, setSelectedVotes] = useState<Record<string, string>>({}); // position -> candidateId
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasVotedSuccess, setHasVotedSuccess] = useState(user?.hasVoted || false);

  useEffect(() => {
    if (initialPositionFilter) {
      const idx = positions.findIndex((p) => p.title === initialPositionFilter);
      if (idx !== -1) setCurrentStepIndex(idx);
    }
  }, [initialPositionFilter, positions]);

  const currentPosition = positions[currentStepIndex];
  const candidatesForCurrentPos = candidates.filter((c) => c.position === currentPosition?.title);

  const handleSelectCandidate = (candidateId: string) => {
    if (!currentPosition) return;
    audioService.playButtonClick(soundEnabled);
    setSelectedVotes((prev) => ({
      ...prev,
      [currentPosition.title]: candidateId,
    }));
  };

  const handleNextStep = () => {
    audioService.playButtonClick(soundEnabled);
    if (currentStepIndex < positions.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    } else {
      setShowConfirmModal(true);
    }
  };

  const handlePrevStep = () => {
    audioService.playButtonClick(soundEnabled);
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
    }
  };

  const executeVoteSubmission = () => {
    if (!user || !user.studentId) return;

    setIsSubmitting(true);

    // Play EVM Confirmation beep sound (unique electronic voting tone)
    audioService.playVoteConfirmation(soundEnabled);

    setTimeout(() => {
      // Record in storage
      const success = dataService.submitVotes(user.studentId!, selectedVotes);

      if (success) {
        // Trigger celebratory audio and confetti
        audioService.playSuccessSound(soundEnabled);
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });

        setHasVotedSuccess(true);
        setShowConfirmModal(false);
        setIsSubmitting(false);
        onVoteComplete();
      } else {
        audioService.playErrorSound(soundEnabled);
        setIsSubmitting(false);
        setShowConfirmModal(false);
      }
    }, 700);
  };

  // If voting is closed by admin
  if (!settings.votingOpen) {
    return (
      <div className="p-8 text-center bg-white dark:bg-slate-900 rounded-[22px] border border-slate-200 dark:border-slate-800 space-y-4">
        <Lock className="w-12 h-12 text-amber-500 mx-auto" />
        <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">Voting Session Closed</h3>
        <p className="text-xs text-slate-500 max-w-sm mx-auto">
          The election administrator has closed the voting window. Stay tuned for published results!
        </p>
      </div>
    );
  }

  // If student has already voted
  if (user?.hasVoted || hasVotedSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="p-8 text-center bg-white dark:bg-slate-900 rounded-[26px] border border-emerald-200 dark:border-emerald-900/40 shadow-xl space-y-6"
      >
        <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle2 className="w-12 h-12 animate-bounce" />
        </div>

        <div className="space-y-2">
          <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300 text-xs font-extrabold">
            🎉 Thank You!
          </span>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">
            Your Vote Has Been Successfully Recorded
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed font-medium">
            Every vote counts towards shaping IAMS Campus. Your ballot is securely locked in Firestore EVM storage.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800 text-xs font-mono text-slate-500">
          Voter ID: <span className="font-bold text-slate-900 dark:text-white">{user?.studentId}</span> | EVM Status: Encrypted & Verified
        </div>
      </motion.div>
    );
  }

  // Voting Stepper Interface
  return (
    <div className="space-y-6 pb-20">
      {/* Header & Stepper Progress */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-[22px] border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              Position {currentStepIndex + 1} of {positions.length}
            </span>
            <h2 className="text-xl font-black text-slate-900 dark:text-white">
              {currentPosition?.title}
            </h2>
          </div>

          <div className="text-right">
            <span className="text-xs font-mono font-bold text-slate-500">
              {Object.keys(selectedVotes).length}/{positions.length} Selected
            </span>
          </div>
        </div>

        {/* Stepper Progress Bar */}
        <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden flex gap-1 p-0.5">
          {positions.map((pos, idx) => {
            const isFilled = !!selectedVotes[pos.title];
            const isCurrent = idx === currentStepIndex;

            return (
              <div
                key={pos.id}
                className={`h-full flex-1 rounded-full transition-all duration-300 ${
                  isCurrent
                    ? 'bg-blue-600 ring-2 ring-blue-400/50'
                    : isFilled
                    ? 'bg-emerald-500'
                    : 'bg-slate-200 dark:bg-slate-700'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Candidate Selection List */}
      <div className="space-y-3">
        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          Select 1 Candidate for {currentPosition?.title}:
        </p>

        {candidatesForCurrentPos.length === 0 ? (
          <div className="p-6 text-center text-xs text-slate-400 bg-white dark:bg-slate-900 rounded-2xl">
            No candidates registered for this position.
          </div>
        ) : (
          candidatesForCurrentPos.map((cand) => {
            const isSelected = selectedVotes[currentPosition?.title] === cand.id;

            return (
              <motion.div
                key={cand.id}
                whileTap={{ scale: 0.99 }}
                onClick={() => handleSelectCandidate(cand.id)}
                className={`p-4 rounded-[20px] border-2 cursor-pointer transition-all flex items-center justify-between ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50/80 dark:bg-blue-950/40 shadow-md ring-2 ring-blue-500/20'
                    : 'border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-4">
                  <img
                    src={cand.photo}
                    alt={cand.name}
                    className="w-14 h-14 rounded-xl object-cover border border-slate-200/80 dark:border-slate-700 shadow-sm"
                  />
                  <div>
                    <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                      {cand.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                      {cand.department}
                    </p>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1 line-clamp-1 italic">
                      "{cand.manifesto}"
                    </p>
                  </div>
                </div>

                <div
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    isSelected
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-300 dark:border-slate-700'
                  }`}
                >
                  {isSelected && <CheckCircle2 className="w-4 h-4" />}
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between pt-4">
        <button
          onClick={handlePrevStep}
          disabled={currentStepIndex === 0}
          className="px-4 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-xl disabled:opacity-40 transition flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>

        <button
          onClick={handleNextStep}
          disabled={!selectedVotes[currentPosition?.title]}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-blue-500/25 transition flex items-center gap-1.5 active:scale-95"
        >
          <span>
            {currentStepIndex === positions.length - 1 ? 'Review & Submit Vote' : 'Next Position'}
          </span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Confirm Vote Modal */}
      <AnimatePresence>
        {showConfirmModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white dark:bg-slate-900 w-full max-w-md rounded-[26px] p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-5"
            >
              <div className="text-center space-y-2">
                <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center mx-auto">
                  <Vote className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white">
                  Confirm Your Ballot
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Are you sure you want to submit your vote? Once confirmed, your ballot cannot be modified or recast.
                </p>
              </div>

              {/* Selected Summary */}
              <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl max-h-48 overflow-y-auto space-y-1.5 border border-slate-200/60 dark:border-slate-800">
                {positions.map((pos) => {
                  const candId = selectedVotes[pos.title];
                  const cand = candidates.find((c) => c.id === candId);

                  return (
                    <div key={pos.id} className="flex items-center justify-between text-xs py-1">
                      <span className="font-semibold text-slate-500">{pos.title}:</span>
                      <span className="font-extrabold text-slate-900 dark:text-white">
                        {cand ? cand.name : 'Not Voted'}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Buttons */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  onClick={() => setShowConfirmModal(false)}
                  disabled={isSubmitting}
                  className="py-3 px-4 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-xl"
                >
                  Cancel
                </button>

                <button
                  onClick={executeVoteSubmission}
                  disabled={isSubmitting}
                  className="py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-1.5"
                >
                  {isSubmitting ? 'Recording...' : 'CONFIRM VOTE'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

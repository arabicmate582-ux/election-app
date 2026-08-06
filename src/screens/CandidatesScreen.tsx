import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, Award, CheckCircle2, User, BookOpen, MessageSquare, X, ArrowRight, Vote } from 'lucide-react';
import { Candidate, Position } from '../types';
import { dataService } from '../services/dataService';
import { audioService } from '../services/audioService';

interface CandidatesScreenProps {
  soundEnabled: boolean;
  onNavigateToVote: (positionTitle?: string) => void;
}

export const CandidatesScreen: React.FC<CandidatesScreenProps> = ({
  soundEnabled,
  onNavigateToVote,
}) => {
  const candidates = dataService.getCandidates();
  const positions = dataService.getPositions();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPosition, setSelectedPosition] = useState<string>('ALL');
  const [activeCandidateModal, setActiveCandidateModal] = useState<Candidate | null>(null);

  const filteredCandidates = candidates.filter((cand) => {
    const matchesSearch =
      cand.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cand.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cand.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cand.manifesto.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesPos = selectedPosition === 'ALL' || cand.position === selectedPosition;

    return matchesSearch && matchesPos;
  });

  const openCandidate = (cand: Candidate) => {
    audioService.playButtonClick(soundEnabled);
    setActiveCandidateModal(cand);
  };

  const closeCandidate = () => {
    audioService.playButtonClick(soundEnabled);
    setActiveCandidateModal(null);
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Election Candidates
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">
            Meet the 12 candidates running for IAMS Campus Council positions
          </p>
        </div>

        {/* Position Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full no-scrollbar">
          <button
            onClick={() => {
              setSelectedPosition('ALL');
              audioService.playButtonClick(soundEnabled);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
              selectedPosition === 'ALL'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
            }`}
          >
            All Roles ({candidates.length})
          </button>
          {positions.map((pos) => (
            <button
              key={pos.id}
              onClick={() => {
                setSelectedPosition(pos.title);
                audioService.playButtonClick(soundEnabled);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                selectedPosition === pos.title
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
              }`}
            >
              {pos.title}
            </button>
          ))}
        </div>
      </div>

      {/* Search Input Bar */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by candidate name, department, manifesto keyword..."
          className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-xl text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
        />
        {searchTerm && (
          <button
            onClick={() => setSearchTerm('')}
            className="absolute right-3.5 top-3 text-xs text-slate-400 hover:text-slate-600 font-bold"
          >
            Clear
          </button>
        )}
      </div>

      {/* Candidates Grid */}
      {filteredCandidates.length === 0 ? (
        <div className="p-8 text-center bg-white dark:bg-slate-900 rounded-[22px] border border-slate-200 dark:border-slate-800">
          <User className="w-12 h-12 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-bold text-slate-700 dark:text-slate-300">No candidates match your search</p>
          <p className="text-xs text-slate-400 mt-1">Try resetting search filters or position filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredCandidates.map((cand) => (
            <motion.div
              key={cand.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-slate-900 rounded-[22px] border border-slate-200/80 dark:border-slate-800 p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                {/* Header Card Info */}
                <div className="flex items-start gap-4 mb-3">
                  <img
                    src={cand.photo}
                    alt={cand.name}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-blue-500/30 shadow-md shrink-0"
                  />
                  <div>
                    <span className="px-2.5 py-0.5 text-[10px] font-extrabold bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 rounded-full inline-block mb-1">
                      {cand.position}
                    </span>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-tight">
                      {cand.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                      Dept: {cand.department}
                    </p>
                  </div>
                </div>

                {/* Manifesto Snippet */}
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 line-clamp-3 mb-4 font-medium italic">
                  "{cand.manifesto}"
                </div>
              </div>

              {/* View Profile Button */}
              <button
                onClick={() => openCandidate(cand)}
                className="w-full py-2.5 px-4 bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 hover:text-white text-slate-800 dark:text-slate-200 font-bold text-xs rounded-xl transition flex items-center justify-center gap-1.5"
              >
                <span>View Full Manifesto & Profile</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </div>
      )}

      {/* Candidate Full Profile Modal */}
      <AnimatePresence>
        {activeCandidateModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-[26px] shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden max-h-[90vh] flex flex-col"
            >
              {/* Modal Header Image */}
              <div className="relative h-48 bg-gradient-to-r from-blue-900 to-indigo-900 p-6 flex items-end">
                <button
                  onClick={closeCandidate}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/40 text-white hover:bg-black/60 transition"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-4 relative z-10">
                  <img
                    src={activeCandidateModal.photo}
                    alt={activeCandidateModal.name}
                    className="w-20 h-20 rounded-2xl object-cover border-4 border-white dark:border-slate-900 shadow-xl"
                  />
                  <div className="text-white">
                    <span className="px-2.5 py-0.5 text-[10px] font-extrabold bg-blue-500 text-white rounded-full">
                      {activeCandidateModal.position}
                    </span>
                    <h3 className="text-xl font-black mt-1">{activeCandidateModal.name}</h3>
                    <p className="text-xs text-blue-200">{activeCandidateModal.department}</p>
                  </div>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-6 overflow-y-auto space-y-4 text-xs font-medium">
                {/* Manifesto Section */}
                <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200/60 dark:border-blue-900/40">
                  <h4 className="font-bold text-blue-900 dark:text-blue-200 text-xs flex items-center gap-1.5 mb-1.5 uppercase tracking-wider">
                    <BookOpen className="w-4 h-4 text-blue-600" />
                    Key Manifesto
                  </h4>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-xs">
                    {activeCandidateModal.manifesto}
                  </p>
                </div>

                {/* Achievements */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800">
                  <h4 className="font-bold text-slate-900 dark:text-slate-100 text-xs flex items-center gap-1.5 mb-1.5 uppercase tracking-wider">
                    <Award className="w-4 h-4 text-amber-500" />
                    Achievements & Leadership
                  </h4>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-xs">
                    {activeCandidateModal.achievements}
                  </p>
                </div>

                {/* Campaign Message */}
                <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200/60 dark:border-emerald-900/40">
                  <h4 className="font-bold text-emerald-900 dark:text-emerald-200 text-xs flex items-center gap-1.5 mb-1.5 uppercase tracking-wider">
                    <MessageSquare className="w-4 h-4 text-emerald-600" />
                    Campaign Message
                  </h4>
                  <p className="text-emerald-800 dark:text-emerald-300 leading-relaxed text-xs italic">
                    "{activeCandidateModal.campaignMessage}"
                  </p>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
                <button
                  onClick={closeCandidate}
                  className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold rounded-xl"
                >
                  Close
                </button>

                <button
                  onClick={() => {
                    closeCandidate();
                    onNavigateToVote(activeCandidateModal.position);
                  }}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold rounded-xl shadow-md flex items-center gap-1.5"
                >
                  <Vote className="w-4 h-4" />
                  <span>Vote for this Position</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

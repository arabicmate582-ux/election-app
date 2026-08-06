import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldCheck,
  Users,
  Vote,
  Award,
  CheckCircle2,
  Clock,
  RotateCcw,
  Plus,
  Trash2,
  Edit2,
  Megaphone,
  Settings as SettingsIcon,
  Search,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  X,
  AlertTriangle,
  UserCheck,
} from 'lucide-react';
import { Student, Candidate, Position, Announcement, ElectionSettings } from '../types';
import { dataService } from '../services/dataService';
import { audioService } from '../services/audioService';

interface AdminDashboardScreenProps {
  settings: ElectionSettings;
  soundEnabled: boolean;
  onUpdateSettings: (newSettings: Partial<ElectionSettings>) => void;
  onLogout: () => void;
}

export const AdminDashboardScreen: React.FC<AdminDashboardScreenProps> = ({
  settings,
  soundEnabled,
  onUpdateSettings,
  onLogout,
}) => {
  const [activeTab, setActiveTab] = useState<
    'overview' | 'students' | 'candidates' | 'positions' | 'announcements' | 'settings'
  >('overview');

  const [students, setStudents] = useState<Student[]>(dataService.getStudents());
  const [candidates, setCandidates] = useState<Candidate[]>(dataService.getCandidates());
  const [positions, setPositions] = useState<Position[]>(dataService.getPositions());
  const [announcements, setAnnouncements] = useState<Announcement[]>(dataService.getAnnouncements());

  // Search States
  const [studentSearch, setStudentSearch] = useState('');
  const [candidateSearch, setCandidateSearch] = useState('');

  // Modals & Reset Confirmation
  const [showResetModal, setShowResetModal] = useState(false);
  const [showAddStudentModal, setShowAddStudentModal] = useState(false);
  const [showAddCandidateModal, setShowAddCandidateModal] = useState(false);
  const [showAddPositionModal, setShowAddPositionModal] = useState(false);
  const [showAddAnnModal, setShowAddAnnModal] = useState(false);

  // Form States
  const [newStudent, setNewStudent] = useState({
    studentId: '',
    name: '',
    department: 'Computer Science',
    semester: '1st',
    photo: '',
  });

  const [newCandidate, setNewCandidate] = useState({
    name: '',
    position: 'Chairman',
    department: 'Computer Science',
    manifesto: '',
    campaignMessage: '',
    achievements: '',
    photo: '',
  });

  const [newPosTitle, setNewPosTitle] = useState('');
  const [newPosDesc, setNewPosDesc] = useState('');

  const [newAnn, setNewAnn] = useState({
    title: '',
    description: '',
    priority: 'normal' as 'normal' | 'high' | 'urgent',
  });

  // Turnout Calculations
  const totalStudents = students.length; // 70
  const votesCast = students.filter((s) => s.hasVoted).length;
  const pendingVotes = totalStudents - votesCast;
  const turnoutPercent = totalStudents > 0 ? Math.round((votesCast / totalStudents) * 100) : 0;

  // Handlers
  const handleToggleVotingOpen = () => {
    audioService.playButtonClick(soundEnabled);
    const next = !settings.votingOpen;
    onUpdateSettings({ votingOpen: next });
    dataService.updateSettings({ votingOpen: next });
  };

  const handleToggleResultPublished = () => {
    audioService.playButtonClick(soundEnabled);
    const next = !settings.resultPublished;
    onUpdateSettings({ resultPublished: next });
    dataService.updateSettings({ resultPublished: next });
  };

  const handleResetElection = () => {
    audioService.playButtonClick(soundEnabled);
    dataService.resetElection();
    setStudents(dataService.getStudents());
    setCandidates(dataService.getCandidates());
    setShowResetModal(false);
    audioService.playSuccessSound(soundEnabled);
  };

  // Student Add/Delete
  const handleCreateStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudent.studentId || !newStudent.name) return;
    dataService.addStudent({
      studentId: newStudent.studentId.toUpperCase(),
      name: newStudent.name,
      department: newStudent.department,
      semester: newStudent.semester,
      photo: newStudent.photo || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
    });
    setStudents(dataService.getStudents());
    setShowAddStudentModal(false);
    setNewStudent({ studentId: '', name: '', department: 'Computer Science', semester: '1st', photo: '' });
  };

  const handleDeleteStudent = (id: string) => {
    audioService.playButtonClick(soundEnabled);
    dataService.deleteStudent(id);
    setStudents(dataService.getStudents());
  };

  // Candidate Add/Delete
  const handleCreateCandidate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCandidate.name) return;
    dataService.addCandidate({
      name: newCandidate.name,
      position: newCandidate.position,
      department: newCandidate.department,
      manifesto: newCandidate.manifesto,
      campaignMessage: newCandidate.campaignMessage,
      achievements: newCandidate.achievements,
      photo: newCandidate.photo || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    });
    setCandidates(dataService.getCandidates());
    setShowAddCandidateModal(false);
    setNewCandidate({
      name: '',
      position: 'Chairman',
      department: 'Computer Science',
      manifesto: '',
      campaignMessage: '',
      achievements: '',
      photo: '',
    });
  };

  const handleDeleteCandidate = (id: string) => {
    audioService.playButtonClick(soundEnabled);
    dataService.deleteCandidate(id);
    setCandidates(dataService.getCandidates());
  };

  // Position Add/Delete
  const handleCreatePosition = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPosTitle) return;
    dataService.addPosition({
      title: newPosTitle,
      description: newPosDesc || 'Campus leadership position',
      order: positions.length + 1,
    });
    setPositions(dataService.getPositions());
    setShowAddPositionModal(false);
    setNewPosTitle('');
    setNewPosDesc('');
  };

  const handleDeletePosition = (id: string) => {
    audioService.playButtonClick(soundEnabled);
    dataService.deletePosition(id);
    setPositions(dataService.getPositions());
  };

  // Announcement Add/Delete
  const handleCreateAnn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAnn.title || !newAnn.description) return;
    dataService.addAnnouncement({
      title: newAnn.title,
      description: newAnn.description,
      priority: newAnn.priority,
      date: new Date().toISOString().split('T')[0],
    });
    setAnnouncements(dataService.getAnnouncements());
    setShowAddAnnModal(false);
    setNewAnn({ title: '', description: '', priority: 'normal' });
  };

  const handleDeleteAnn = (id: string) => {
    audioService.playButtonClick(soundEnabled);
    dataService.deleteAnnouncement(id);
    setAnnouncements(dataService.getAnnouncements());
  };

  const filteredStudents = students.filter(
    (s) =>
      s.studentId.toLowerCase().includes(studentSearch.toLowerCase()) ||
      s.name.toLowerCase().includes(studentSearch.toLowerCase()) ||
      s.department.toLowerCase().includes(studentSearch.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-20">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-blue-950 text-white rounded-[26px] p-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-amber-500 text-white shadow-lg">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-2xl font-black">Admin Management Dashboard</h2>
            <p className="text-xs text-slate-300 font-medium">IAMS Campus Smart Election Portal</p>
          </div>
        </div>

        {/* Quick Toggles */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleToggleVotingOpen}
            className={`px-3 py-2 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 ${
              settings.votingOpen
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/30'
                : 'bg-red-500/20 text-red-300 border-red-500/40 hover:bg-red-500/30'
            }`}
          >
            {settings.votingOpen ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
            <span>{settings.votingOpen ? 'Voting OPEN' : 'Voting CLOSED'}</span>
          </button>

          <button
            onClick={handleToggleResultPublished}
            className={`px-3 py-2 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 ${
              settings.resultPublished
                ? 'bg-blue-500/20 text-blue-300 border-blue-500/40'
                : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
            }`}
          >
            {settings.resultPublished ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            <span>{settings.resultPublished ? 'Results Published' : 'Results Hidden'}</span>
          </button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="p-4 rounded-[18px] bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="text-[10px] text-slate-400 font-extrabold uppercase">Total Students</div>
          <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">{totalStudents}</div>
          <div className="text-[10px] text-blue-600 font-bold mt-0.5">70 Registered</div>
        </div>

        <div className="p-4 rounded-[18px] bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="text-[10px] text-slate-400 font-extrabold uppercase">Candidates</div>
          <div className="text-2xl font-black text-blue-600 dark:text-blue-400 mt-1">{candidates.length}</div>
          <div className="text-[10px] text-slate-500 font-bold mt-0.5">Across {positions.length} Positions</div>
        </div>

        <div className="p-4 rounded-[18px] bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="text-[10px] text-slate-400 font-extrabold uppercase">Votes Cast</div>
          <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">{votesCast}</div>
          <div className="text-[10px] text-emerald-600 font-bold mt-0.5">Completed Ballots</div>
        </div>

        <div className="p-4 rounded-[18px] bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="text-[10px] text-slate-400 font-extrabold uppercase">Pending Votes</div>
          <div className="text-2xl font-black text-amber-600 dark:text-amber-400 mt-1">{pendingVotes}</div>
          <div className="text-[10px] text-amber-600 font-bold mt-0.5">Awaiting Turnout</div>
        </div>

        <div className="p-4 rounded-[18px] bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm col-span-2 sm:col-span-1">
          <div className="text-[10px] text-slate-400 font-extrabold uppercase">Turnout Rate</div>
          <div className="text-2xl font-black text-indigo-600 dark:text-indigo-400 mt-1">{turnoutPercent}%</div>
          <div className="text-[10px] text-indigo-600 font-bold mt-0.5">Voter Turnout</div>
        </div>
      </div>

      {/* Tabs Row */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        {[
          { id: 'overview', label: 'Overview & Actions' },
          { id: 'students', label: `Manage Students (${students.length})` },
          { id: 'candidates', label: `Manage Candidates (${candidates.length})` },
          { id: 'positions', label: `Positions (${positions.length})` },
          { id: 'announcements', label: `Announcements (${announcements.length})` },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id as any);
              audioService.playButtonClick(soundEnabled);
            }}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-md'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: OVERVIEW & SYSTEM ACTIONS */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="p-6 bg-white dark:bg-slate-900 rounded-[22px] border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-extrabold text-slate-900 dark:text-white text-base">
              System Control & Emergency Reset
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={handleToggleVotingOpen}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 hover:border-blue-500 text-left transition"
              >
                <div className="font-bold text-xs text-slate-900 dark:text-white flex items-center justify-between">
                  <span>Toggle Voting Window</span>
                  {settings.votingOpen ? <Unlock className="w-4 h-4 text-emerald-500" /> : <Lock className="w-4 h-4 text-red-500" />}
                </div>
                <p className="text-[11px] text-slate-500 mt-1">
                  Currently: <span className="font-bold">{settings.votingOpen ? 'OPEN' : 'CLOSED'}</span>
                </p>
              </button>

              <button
                onClick={handleToggleResultPublished}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 hover:border-blue-500 text-left transition"
              >
                <div className="font-bold text-xs text-slate-900 dark:text-white flex items-center justify-between">
                  <span>Publish Results</span>
                  {settings.resultPublished ? <Eye className="w-4 h-4 text-blue-500" /> : <EyeOff className="w-4 h-4 text-amber-500" />}
                </div>
                <p className="text-[11px] text-slate-500 mt-1">
                  Currently: <span className="font-bold">{settings.resultPublished ? 'PUBLISHED' : 'HIDDEN'}</span>
                </p>
              </button>

              <button
                onClick={() => setShowResetModal(true)}
                className="p-4 rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50/50 dark:bg-red-950/20 text-red-700 dark:text-red-400 hover:bg-red-100 text-left transition"
              >
                <div className="font-bold text-xs flex items-center justify-between">
                  <span>Reset All Votes</span>
                  <RotateCcw className="w-4 h-4" />
                </div>
                <p className="text-[11px] text-red-600/80 mt-1">Clears all ballots and candidate vote counts</p>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: STUDENT MANAGEMENT */}
      {activeTab === 'students' && (
        <div className="bg-white dark:bg-slate-900 rounded-[22px] border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
              <input
                type="text"
                value={studentSearch}
                onChange={(e) => setStudentSearch(e.target.value)}
                placeholder="Search STU101 - STU170..."
                className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold focus:outline-none"
              />
            </div>

            <button
              onClick={() => setShowAddStudentModal(true)}
              className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Add Student</span>
            </button>
          </div>

          <div className="overflow-x-auto max-h-[500px]">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 uppercase tracking-wider font-extrabold sticky top-0">
                <tr>
                  <th className="p-3">Student ID</th>
                  <th className="p-3">Name</th>
                  <th className="p-3">Department</th>
                  <th className="p-3">Semester</th>
                  <th className="p-3">Voting Status</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
                {filteredStudents.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-bold text-blue-600 dark:text-blue-400">{s.studentId}</td>
                    <td className="p-3 font-bold text-slate-900 dark:text-white">{s.name}</td>
                    <td className="p-3 text-slate-600 dark:text-slate-300">{s.department}</td>
                    <td className="p-3 text-slate-500">{s.semester}</td>
                    <td className="p-3">
                      {s.hasVoted ? (
                        <span className="px-2 py-0.5 text-[9px] font-extrabold bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 rounded-full">
                          VOTED
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 text-[9px] font-extrabold bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300 rounded-full">
                          PENDING
                        </span>
                      )}
                    </td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => handleDeleteStudent(s.id)}
                        className="p-1 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 rounded transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: CANDIDATE MANAGEMENT */}
      {activeTab === 'candidates' && (
        <div className="bg-white dark:bg-slate-900 rounded-[22px] border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-slate-900 dark:text-white text-base">Candidate Roster</h3>
            <button
              onClick={() => setShowAddCandidateModal(true)}
              className="px-4 py-2 bg-blue-600 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Add Candidate</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {candidates.map((c) => (
              <div
                key={c.id}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 flex items-start justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <img src={c.photo} alt={c.name} className="w-12 h-12 rounded-xl object-cover" />
                  <div>
                    <span className="px-2 py-0.5 text-[9px] font-extrabold bg-blue-100 text-blue-700 rounded-full">
                      {c.position}
                    </span>
                    <h4 className="font-extrabold text-sm text-slate-900 dark:text-white mt-1">{c.name}</h4>
                    <p className="text-[11px] text-slate-500">{c.department}</p>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs font-black text-slate-900 dark:text-white">{c.votesCount} Votes</div>
                  <button
                    onClick={() => handleDeleteCandidate(c.id)}
                    className="p-1 text-red-500 hover:bg-red-50 rounded mt-2 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: POSITIONS */}
      {activeTab === 'positions' && (
        <div className="bg-white dark:bg-slate-900 rounded-[22px] border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-slate-900 dark:text-white text-base">Election Positions</h3>
            <button
              onClick={() => setShowAddPositionModal(true)}
              className="px-4 py-2 bg-blue-600 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Add Position</span>
            </button>
          </div>

          <div className="space-y-2">
            {positions.map((p, idx) => (
              <div
                key={p.id}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-lg bg-blue-600 text-white font-bold text-xs flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <div>
                    <h4 className="font-extrabold text-xs text-slate-900 dark:text-white">{p.title}</h4>
                    <p className="text-[11px] text-slate-500">{p.description}</p>
                  </div>
                </div>

                <button onClick={() => handleDeletePosition(p.id)} className="p-1 text-red-500 hover:bg-red-50 rounded">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: ANNOUNCEMENTS */}
      {activeTab === 'announcements' && (
        <div className="bg-white dark:bg-slate-900 rounded-[22px] border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-slate-900 dark:text-white text-base">Notice Board Posts</h3>
            <button
              onClick={() => setShowAddAnnModal(true)}
              className="px-4 py-2 bg-blue-600 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Publish Notice</span>
            </button>
          </div>

          <div className="space-y-3">
            {announcements.map((a) => (
              <div
                key={a.id}
                className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 flex items-start justify-between"
              >
                <div>
                  <h4 className="font-extrabold text-xs text-slate-900 dark:text-white">{a.title}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{a.description}</p>
                </div>
                <button onClick={() => handleDeleteAnn(a.id)} className="p-1 text-red-500 hover:bg-red-50 rounded">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Reset Election Confirmation Modal */}
      <AnimatePresence>
        {showResetModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-[26px] p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-red-100 text-red-600 flex items-center justify-center mx-auto">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div className="text-center">
                <h3 className="text-lg font-black text-slate-900 dark:text-white">Reset Entire Election?</h3>
                <p className="text-xs text-slate-500 mt-1">
                  This will wipe all 70 student voting flags and clear all votes recorded. This action cannot be undone.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  onClick={() => setShowResetModal(false)}
                  className="py-2.5 bg-slate-100 dark:bg-slate-800 text-xs font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  onClick={handleResetElection}
                  className="py-2.5 bg-red-600 text-white text-xs font-extrabold rounded-xl shadow-lg shadow-red-500/20"
                >
                  Confirm Reset
                </button>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Student Modal */}
      <AnimatePresence>
        {showAddStudentModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <form
              onSubmit={handleCreateStudent}
              className="bg-white dark:bg-slate-900 w-full max-w-md rounded-[26px] p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-black text-slate-900 dark:text-white">Register Student</h3>
                <button type="button" onClick={() => setShowAddStudentModal(false)}>
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <input
                type="text"
                required
                placeholder="Student ID (e.g. STU171)"
                value={newStudent.studentId}
                onChange={(e) => setNewStudent({ ...newStudent, studentId: e.target.value })}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl text-xs uppercase font-bold"
              />
              <input
                type="text"
                required
                placeholder="Full Name"
                value={newStudent.name}
                onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl text-xs font-bold"
              />
              <input
                type="text"
                placeholder="Department"
                value={newStudent.department}
                onChange={(e) => setNewStudent({ ...newStudent, department: e.target.value })}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl text-xs"
              />

              <button type="submit" className="w-full py-2.5 bg-blue-600 text-white font-extrabold text-xs rounded-xl shadow-md">
                Save Student
              </button>
            </form>
          </div>
        )}
      </AnimatePresence>

      {/* Add Candidate Modal */}
      <AnimatePresence>
        {showAddCandidateModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <form
              onSubmit={handleCreateCandidate}
              className="bg-white dark:bg-slate-900 w-full max-w-md rounded-[26px] p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-3"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-black text-slate-900 dark:text-white">Add Candidate</h3>
                <button type="button" onClick={() => setShowAddCandidateModal(false)}>
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <input
                type="text"
                required
                placeholder="Candidate Full Name"
                value={newCandidate.name}
                onChange={(e) => setNewCandidate({ ...newCandidate, name: e.target.value })}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl text-xs font-bold"
              />

              <select
                value={newCandidate.position}
                onChange={(e) => setNewCandidate({ ...newCandidate, position: e.target.value })}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl text-xs font-bold"
              >
                {positions.map((p) => (
                  <option key={p.id} value={p.title}>
                    {p.title}
                  </option>
                ))}
              </select>

              <textarea
                placeholder="Manifesto..."
                value={newCandidate.manifesto}
                onChange={(e) => setNewCandidate({ ...newCandidate, manifesto: e.target.value })}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl text-xs h-20"
              />

              <button type="submit" className="w-full py-2.5 bg-blue-600 text-white font-extrabold text-xs rounded-xl shadow-md">
                Add Candidate
              </button>
            </form>
          </div>
        )}
      </AnimatePresence>

      {/* Add Position Modal */}
      <AnimatePresence>
        {showAddPositionModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <form
              onSubmit={handleCreatePosition}
              className="bg-white dark:bg-slate-900 w-full max-w-md rounded-[26px] p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-3"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-black text-slate-900 dark:text-white">Create New Position</h3>
                <button type="button" onClick={() => setShowAddPositionModal(false)}>
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <input
                type="text"
                required
                placeholder="Position Title (e.g. Sports Captain)"
                value={newPosTitle}
                onChange={(e) => setNewPosTitle(e.target.value)}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl text-xs font-bold"
              />

              <input
                type="text"
                placeholder="Description"
                value={newPosDesc}
                onChange={(e) => setNewPosDesc(e.target.value)}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl text-xs"
              />

              <button type="submit" className="w-full py-2.5 bg-blue-600 text-white font-extrabold text-xs rounded-xl shadow-md">
                Save Position
              </button>
            </form>
          </div>
        )}
      </AnimatePresence>

      {/* Add Announcement Modal */}
      <AnimatePresence>
        {showAddAnnModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <form
              onSubmit={handleCreateAnn}
              className="bg-white dark:bg-slate-900 w-full max-w-md rounded-[26px] p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-3"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-black text-slate-900 dark:text-white">Post Announcement</h3>
                <button type="button" onClick={() => setShowAddAnnModal(false)}>
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <input
                type="text"
                required
                placeholder="Notice Title"
                value={newAnn.title}
                onChange={(e) => setNewAnn({ ...newAnn, title: e.target.value })}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl text-xs font-bold"
              />

              <textarea
                required
                placeholder="Announcement details..."
                value={newAnn.description}
                onChange={(e) => setNewAnn({ ...newAnn, description: e.target.value })}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl text-xs h-20"
              />

              <button type="submit" className="w-full py-2.5 bg-blue-600 text-white font-extrabold text-xs rounded-xl shadow-md">
                Publish Notice
              </button>
            </form>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

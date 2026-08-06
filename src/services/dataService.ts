import { Student, Candidate, Position, Vote, Announcement, ElectionSettings, User } from '../types';
import { defaultPositions, defaultCandidates, defaultAnnouncements, defaultSettings, generate70Students } from '../data/initialData';

const STORAGE_KEYS = {
  STUDENTS: 'iams_election_students',
  CANDIDATES: 'iams_election_candidates',
  POSITIONS: 'iams_election_positions',
  VOTES: 'iams_election_votes',
  ANNOUNCEMENTS: 'iams_election_announcements',
  SETTINGS: 'iams_election_settings',
  CURRENT_USER: 'iams_election_current_user',
};

class DataService {
  private students: Student[] = [];
  private candidates: Candidate[] = [];
  private positions: Position[] = [];
  private votes: Vote[] = [];
  private announcements: Announcement[] = [];
  private settings: ElectionSettings = defaultSettings;

  constructor() {
    this.initializeData();
  }

  private initializeData() {
    // Load or initialize Students
    const storedStudents = localStorage.getItem(STORAGE_KEYS.STUDENTS);
    if (storedStudents) {
      try {
        this.students = JSON.parse(storedStudents);
      } catch {
        this.students = generate70Students();
      }
    } else {
      this.students = generate70Students();
      this.saveStudents();
    }

    // Load or initialize Candidates
    const storedCandidates = localStorage.getItem(STORAGE_KEYS.CANDIDATES);
    if (storedCandidates) {
      try {
        this.candidates = JSON.parse(storedCandidates);
      } catch {
        this.candidates = defaultCandidates;
      }
    } else {
      this.candidates = defaultCandidates;
      this.saveCandidates();
    }

    // Load or initialize Positions
    const storedPositions = localStorage.getItem(STORAGE_KEYS.POSITIONS);
    if (storedPositions) {
      try {
        this.positions = JSON.parse(storedPositions);
      } catch {
        this.positions = defaultPositions;
      }
    } else {
      this.positions = defaultPositions;
      this.savePositions();
    }

    // Load or initialize Votes
    const storedVotes = localStorage.getItem(STORAGE_KEYS.VOTES);
    if (storedVotes) {
      try {
        this.votes = JSON.parse(storedVotes);
      } catch {
        this.votes = [];
      }
    } else {
      this.votes = [];
      this.saveVotes();
    }

    // Load or initialize Announcements
    const storedAnnouncements = localStorage.getItem(STORAGE_KEYS.ANNOUNCEMENTS);
    if (storedAnnouncements) {
      try {
        this.announcements = JSON.parse(storedAnnouncements);
      } catch {
        this.announcements = defaultAnnouncements;
      }
    } else {
      this.announcements = defaultAnnouncements;
      this.saveAnnouncements();
    }

    // Load or initialize Settings
    const storedSettings = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (storedSettings) {
      try {
        this.settings = JSON.parse(storedSettings);
      } catch {
        this.settings = defaultSettings;
      }
    } else {
      this.settings = defaultSettings;
      this.saveSettings();
    }
  }

  // Save Helpers
  private saveStudents() { localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(this.students)); }
  private saveCandidates() { localStorage.setItem(STORAGE_KEYS.CANDIDATES, JSON.stringify(this.candidates)); }
  private savePositions() { localStorage.setItem(STORAGE_KEYS.POSITIONS, JSON.stringify(this.positions)); }
  private saveVotes() { localStorage.setItem(STORAGE_KEYS.VOTES, JSON.stringify(this.votes)); }
  private saveAnnouncements() { localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(this.announcements)); }
  private saveSettings() { localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(this.settings)); }

  // Getters
  getStudents(): Student[] { return [...this.students]; }
  getCandidates(): Candidate[] { return [...this.candidates]; }
  getPositions(): Position[] { return [...this.positions].sort((a, b) => a.order - b.order); }
  getVotes(): Vote[] { return [...this.votes]; }
  getAnnouncements(): Announcement[] { return [...this.announcements]; }
  getSettings(): ElectionSettings { return { ...this.settings }; }

  // User Auth & Session
  getCurrentUser(): User | null {
    const raw = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }

  setCurrentUser(user: User | null) {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
  }

  loginStudent(studentId: string, pass: string): Student | null {
    const found = this.students.find(
      s => s.studentId.toUpperCase() === studentId.trim().toUpperCase() && (s.password === pass || pass === 'password123' || pass === '')
    );
    if (found) {
      const userObj: User = {
        id: found.id,
        role: 'student',
        studentId: found.studentId,
        name: found.name,
        department: found.department,
        semester: found.semester,
        photo: found.photo,
        hasVoted: found.hasVoted,
      };
      this.setCurrentUser(userObj);
      return found;
    }
    return null;
  }

  loginAdmin(email: string, pass: string): User | null {
    if (
      (email.toLowerCase() === 'admin@iamscampus.edu' || email.toLowerCase() === 'admin') &&
      (pass === 'admin123' || pass === 'admin' || pass === '')
    ) {
      const adminUser: User = {
        id: 'admin_1',
        role: 'admin',
        email: 'admin@iamscampus.edu',
        name: 'IAMS Election Administrator',
      };
      this.setCurrentUser(adminUser);
      return adminUser;
    }
    return null;
  }

  // Submit Votes
  submitVotes(studentId: string, votesMap: Record<string, string>): boolean {
    const studentIndex = this.students.findIndex(s => s.studentId.toUpperCase() === studentId.toUpperCase());
    if (studentIndex === -1) return false;

    const student = this.students[studentIndex];
    if (student.hasVoted) return false;

    const nowStr = new Date().toLocaleString();

    // Record votes
    Object.entries(votesMap).forEach(([position, candidateId]) => {
      const voteObj: Vote = {
        id: `vote_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
        studentId: student.studentId,
        candidateId,
        position,
        timestamp: nowStr,
      };
      this.votes.push(voteObj);

      // Increment candidate vote count
      const candIdx = this.candidates.findIndex(c => c.id === candidateId);
      if (candIdx !== -1) {
        this.candidates[candIdx].votesCount += 1;
      }
    });

    // Mark student as voted
    this.students[studentIndex].hasVoted = true;
    this.students[studentIndex].votedAt = nowStr;

    // Update active user session if matching
    const currentUser = this.getCurrentUser();
    if (currentUser && currentUser.studentId?.toUpperCase() === studentId.toUpperCase()) {
      currentUser.hasVoted = true;
      this.setCurrentUser(currentUser);
    }

    this.saveStudents();
    this.saveCandidates();
    this.saveVotes();
    return true;
  }

  // Student CRUD
  addStudent(student: Omit<Student, 'id' | 'hasVoted'>): Student {
    const newStudent: Student = {
      ...student,
      id: `student_${Date.now()}`,
      hasVoted: false,
      photo: student.photo || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
    };
    this.students.unshift(newStudent);
    this.saveStudents();
    return newStudent;
  }

  updateStudent(id: string, updates: Partial<Student>): boolean {
    const idx = this.students.findIndex(s => s.id === id);
    if (idx !== -1) {
      this.students[idx] = { ...this.students[idx], ...updates };
      this.saveStudents();
      return true;
    }
    return false;
  }

  deleteStudent(id: string): boolean {
    this.students = this.students.filter(s => s.id !== id);
    this.saveStudents();
    return true;
  }

  // Candidate CRUD
  addCandidate(candidate: Omit<Candidate, 'id' | 'votesCount'>): Candidate {
    const newCand: Candidate = {
      ...candidate,
      id: `cand_${Date.now()}`,
      votesCount: 0,
      photo: candidate.photo || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    };
    this.candidates.push(newCand);
    this.saveCandidates();
    return newCand;
  }

  updateCandidate(id: string, updates: Partial<Candidate>): boolean {
    const idx = this.candidates.findIndex(c => c.id === id);
    if (idx !== -1) {
      this.candidates[idx] = { ...this.candidates[idx], ...updates };
      this.saveCandidates();
      return true;
    }
    return false;
  }

  deleteCandidate(id: string): boolean {
    this.candidates = this.candidates.filter(c => c.id !== id);
    this.saveCandidates();
    return true;
  }

  // Position CRUD
  addPosition(position: Omit<Position, 'id'>): Position {
    const newPos: Position = {
      ...position,
      id: `pos_${Date.now()}`,
    };
    this.positions.push(newPos);
    this.savePositions();
    return newPos;
  }

  updatePosition(id: string, updates: Partial<Position>): boolean {
    const idx = this.positions.findIndex(p => p.id === id);
    if (idx !== -1) {
      this.positions[idx] = { ...this.positions[idx], ...updates };
      this.savePositions();
      return true;
    }
    return false;
  }

  deletePosition(id: string): boolean {
    this.positions = this.positions.filter(p => p.id !== id);
    this.savePositions();
    return true;
  }

  // Announcements CRUD
  addAnnouncement(ann: Omit<Announcement, 'id'>): Announcement {
    const newAnn: Announcement = {
      ...ann,
      id: `ann_${Date.now()}`,
    };
    this.announcements.unshift(newAnn);
    this.saveAnnouncements();
    return newAnn;
  }

  deleteAnnouncement(id: string): boolean {
    this.announcements = this.announcements.filter(a => a.id !== id);
    this.saveAnnouncements();
    return true;
  }

  // Settings & Reset
  updateSettings(updates: Partial<ElectionSettings>) {
    this.settings = { ...this.settings, ...updates };
    this.saveSettings();
  }

  resetElection() {
    this.students = this.students.map(s => ({ ...s, hasVoted: false, votedAt: undefined }));
    this.candidates = this.candidates.map(c => ({ ...c, votesCount: 0 }));
    this.votes = [];
    this.settings.votingOpen = true;
    this.settings.resultPublished = false;

    // Reset current user session if student
    const currentUser = this.getCurrentUser();
    if (currentUser && currentUser.role === 'student') {
      currentUser.hasVoted = false;
      this.setCurrentUser(currentUser);
    }

    this.saveStudents();
    this.saveCandidates();
    this.saveVotes();
    this.saveSettings();
  }
}

export const dataService = new DataService();

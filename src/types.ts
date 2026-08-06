export interface Student {
  id: string;
  studentId: string; // e.g. STU101
  name: string;
  department: string;
  semester: string;
  password?: string;
  photo: string;
  hasVoted: boolean;
  votedAt?: string;
}

export interface Candidate {
  id: string;
  name: string;
  photo: string;
  position: string; // Title of position, e.g. "Chairman"
  department: string;
  manifesto: string;
  campaignMessage: string;
  achievements: string;
  votesCount: number;
}

export interface Position {
  id: string;
  title: string;
  description: string;
  order: number;
}

export interface Vote {
  id: string;
  studentId: string;
  candidateId: string;
  position: string;
  timestamp: string;
}

export interface Announcement {
  id: string;
  title: string;
  description: string;
  date: string;
  priority: 'normal' | 'high' | 'urgent';
}

export interface ElectionSettings {
  collegeName: string;
  collegeLogo: string;
  electionName: string;
  electionDate: string;
  votingStartTime: string;
  votingEndTime: string;
  votingOpen: boolean;
  resultPublished: boolean;
  soundEnabled: boolean;
  themeMode: 'light' | 'dark';
}

export interface User {
  id: string;
  role: 'student' | 'admin';
  studentId?: string;
  email?: string;
  name: string;
  department?: string;
  semester?: string;
  photo?: string;
  hasVoted?: boolean;
}

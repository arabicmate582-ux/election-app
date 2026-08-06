import { Student, Candidate, Position, Announcement, ElectionSettings } from '../types';

export const defaultPositions: Position[] = [
  { id: 'pos_1', title: 'Chairman', description: 'Lead student body and represent IAMS Campus', order: 1 },
  { id: 'pos_2', title: 'Vice Chairman', description: 'Assist Chairman & head student affairs', order: 2 },
  { id: 'pos_3', title: 'Secretary', description: 'Manage campus records, meetings, and communications', order: 3 },
  { id: 'pos_4', title: 'Treasurer', description: 'Manage student council funds and budgets', order: 4 },
  { id: 'pos_5', title: 'Media Head', description: 'Oversee campus publications, social media, and PR', order: 5 },
  { id: 'pos_6', title: 'Program Coordinator', description: 'Organize campus events, fests, and workshops', order: 6 },
  { id: 'pos_7', title: 'General Captain', description: 'Lead sports, discipline, and campus activities', order: 7 },
];

export const defaultCandidates: Candidate[] = [
  {
    id: 'cand_1',
    name: 'Ahmad Hassan',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    position: 'Chairman',
    department: 'Computer Science',
    manifesto: 'Transforming IAMS Campus into a tech-forward hub with 24/7 library access, upgraded high-speed Wi-Fi, and industry internship partnerships.',
    campaignMessage: 'A vote for Ahmad is a vote for student empowerment and modern campus amenities.',
    achievements: 'President of CS Society, 1st Place National Hackathon 2025, Organized TechFest 2025.',
    votesCount: 24,
  },
  {
    id: 'cand_2',
    name: 'Fatima Al-Zahra',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    position: 'Chairman',
    department: 'Business Administration',
    manifesto: 'Fostering transparency in student welfare, transparent budgeting, mental health support programs, and sustainable campus initiatives.',
    campaignMessage: 'Together for an inclusive, supportive, and active student body!',
    achievements: 'Student Advisory Council Representative, Organized Campus Charity Drive 2025.',
    votesCount: 21,
  },
  {
    id: 'cand_3',
    name: 'Zaid Malik',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    position: 'Vice Chairman',
    department: 'Electrical Engineering',
    manifesto: 'Bridge the gap between students and management, improve lab hardware, and setup peer mentoring circles.',
    campaignMessage: 'Action-oriented leadership for every student at IAMS Campus.',
    achievements: 'Robotics Club Lead, IEEE Student Member Lead.',
    votesCount: 28,
  },
  {
    id: 'cand_4',
    name: 'Maryam Khan',
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
    position: 'Vice Chairman',
    department: 'Biotechnology',
    manifesto: 'Promote interdisciplinary research projects, cleaner cafeteria options, and regular campus town halls.',
    campaignMessage: 'Your voice matters. Let us build a better campus together.',
    achievements: 'Science Journal Editor, Annual Biotech Expo Convenor.',
    votesCount: 18,
  },
  {
    id: 'cand_5',
    name: 'Omar Farooq',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    position: 'Secretary',
    department: 'Mass Communication',
    manifesto: 'Prompt publication of meeting minutes, transparent council communications, and open feedback portals.',
    campaignMessage: 'Timely updates and transparent student administration.',
    achievements: 'Chief Campus Newsletter Editor, Debating Society Champion.',
    votesCount: 26,
  },
  {
    id: 'cand_6',
    name: 'Ayesha Rahman',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
    position: 'Secretary',
    department: 'Software Engineering',
    manifesto: 'Digitalize campus petition systems and launch a mobile app for instant student announcements.',
    campaignMessage: 'Smart digital communication for a modern IAMS Campus.',
    achievements: 'Developer of Campus App Prototype, High Honors Student.',
    votesCount: 19,
  },
  {
    id: 'cand_7',
    name: 'Bilal Tariq',
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
    position: 'Treasurer',
    department: 'Business Administration',
    manifesto: 'Audited monthly financial statements, zero-waste budgeting, and funding for student startup projects.',
    campaignMessage: 'Financial integrity and maximum value for student activity funds.',
    achievements: 'Finance Club Captain, Certified Student Auditor.',
    votesCount: 25,
  },
  {
    id: 'cand_8',
    name: 'Sana Siddiqui',
    photo: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=600&q=80',
    position: 'Media Head',
    department: 'Mass Communication',
    manifesto: 'High-quality video coverage of campus events, podcast studio setup, and vibrant social media presence.',
    campaignMessage: 'Showcasing the talent and spirit of IAMS Campus to the world!',
    achievements: 'Campus Media Team Manager, Short Film Award Winner 2025.',
    votesCount: 30,
  },
  {
    id: 'cand_9',
    name: 'Hamza Noman',
    photo: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=80',
    position: 'Program Coordinator',
    department: 'Civil Engineering',
    manifesto: 'Memorable cultural festivals, tech expos, sports leagues, and career counseling summits.',
    campaignMessage: 'Energetic campus life full of opportunities and excitement.',
    achievements: 'Main Coordinator Campus Spring Fest 2025.',
    votesCount: 22,
  },
  {
    id: 'cand_10',
    name: 'Hina Parvez',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    position: 'Program Coordinator',
    department: 'Biotechnology',
    manifesto: 'Regular skill-building workshops, guest speaker sessions, and inter-college competitions.',
    campaignMessage: 'Growth, learning, and celebration for every student.',
    achievements: 'Workshop Director, Student Volunteer Leader.',
    votesCount: 20,
  },
  {
    id: 'cand_11',
    name: 'Usman Ghani',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
    position: 'General Captain',
    department: 'Physical Education / CS',
    manifesto: 'Upgraded sports equipment, annual intra-campus sports tournament, and student fitness incentives.',
    campaignMessage: 'Healthy body, focused mind, and campus victory!',
    achievements: 'University Football Team Captain, Athletics Champion.',
    votesCount: 27,
  },
  {
    id: 'cand_12',
    name: 'Zainab Qureshi',
    photo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
    position: 'General Captain',
    department: 'Electrical Engineering',
    manifesto: 'Promote women in campus sports, discipline guidelines, and vibrant student recreational zones.',
    campaignMessage: 'Discipline, sportsmanship, and student unity.',
    achievements: 'Badminton Tournament Gold Medalist, Discipline Squad Lead.',
    votesCount: 17,
  },
];

export const defaultAnnouncements: Announcement[] = [
  {
    id: 'ann_1',
    title: 'Smart Campus Election 2026 Voting Open!',
    description: 'Voting is officially open for all registered 70 IAMS Campus students. Please cast your vote carefully before 5:00 PM today. Every vote counts!',
    date: '2026-08-06',
    priority: 'urgent',
  },
  {
    id: 'ann_2',
    title: 'Candidate Debate & Manifestos Published',
    description: 'Check out the Candidates tab to read full manifestos, achievements, and campaign messages for all 12 candidates across 6 key positions.',
    date: '2026-08-05',
    priority: 'high',
  },
  {
    id: 'ann_3',
    title: 'Election Rules & Code of Conduct',
    description: 'Students can vote only once. Voting choices are strictly confidential and encrypted. Verification is tied to your Student ID.',
    date: '2026-08-04',
    priority: 'normal',
  },
];

export const defaultSettings: ElectionSettings = {
  collegeName: 'IAMS Campus',
  collegeLogo: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=200&q=80',
  electionName: 'Smart Campus Student Election 2026',
  electionDate: '2026-08-06',
  votingStartTime: '08:00 AM',
  votingEndTime: '05:00 PM',
  votingOpen: true,
  resultPublished: false,
  soundEnabled: true,
  themeMode: 'light',
};

// Generate 70 realistic students (STU101 to STU170)
const departments = [
  'Computer Science',
  'Business Administration',
  'Electrical Engineering',
  'Mass Communication',
  'Biotechnology',
  'Software Engineering',
  'Civil Engineering',
];

const firstNames = [
  'Muhammad', 'Ali', 'Ayesha', 'Fatima', 'Usman', 'Zainab', 'Bilal', 'Sana', 'Ahmad', 'Hassan',
  'Hamza', 'Hina', 'Omar', 'Maryam', 'Zaid', 'Sara', 'Tariq', 'Sadia', 'Noman', 'Khadija',
  'Mustafa', 'Amna', 'Yasir', 'Mehwish', 'Faisal', 'Rida', 'Adnan', 'Mahnoor', 'Kamran', 'Iqra',
  'Farhan', 'Bushra', 'Waqas', 'Rabia', 'Shahir', 'Zahra', 'Rehan', 'Laiba', 'Danish', 'Anum'
];

const lastNames = [
  'Khan', 'Malik', 'Ahmed', 'Siddiqui', 'Qureshi', 'Chaudhry', 'Bhatti', 'Raza', 'Shah', 'Hussain',
  'Rahman', 'Tariq', 'Farooq', 'Aziz', 'Mirza', 'Ghani', 'Iqbal', 'Niazi', 'Parvez', 'Al-Zahra'
];

export function generate70Students(): Student[] {
  const students: Student[] = [];
  
  for (let i = 1; i <= 70; i++) {
    const idNum = 100 + i;
    const studentId = `STU${idNum}`;
    const fn = firstNames[(i - 1) % firstNames.length];
    const ln = lastNames[(i * 3) % lastNames.length];
    const name = `${fn} ${ln}`;
    const dept = departments[(i - 1) % departments.length];
    const sem = `${((i % 8) + 1)}th`;
    
    // Set some students as already voted to make initial stats realistic (e.g. 45/70 voted)
    const hasVoted = i <= 45;
    
    students.push({
      id: `student_${i}`,
      studentId,
      name,
      department: dept,
      semester: sem,
      password: 'password123',
      photo: `https://images.unsplash.com/photo-${1500000000000 + (i * 1000000) % 50000000}?auto=format&fit=crop&w=300&q=80`,
      hasVoted,
      votedAt: hasVoted ? '2026-08-06 10:15 AM' : undefined,
    });
  }

  return students;
}

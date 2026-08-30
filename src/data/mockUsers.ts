import { UserAccount, ExamSubmission } from '../types';

export const DEFAULT_SCHOOLS: string[] = [
  'SMP Negeri 1 Weleri',
  'SMP Negeri 1 Wonosari',
  'SMP Negeri 2 Kendal',
  'MTs Negeri 1 Semarang',
  'SMP IT Al-Fityan',
  'SMP Negeri 3 Sukorejo'
];

export const INITIAL_USERS: UserAccount[] = [
  {
    id: 'usr-001',
    username: '20260101',
    password: 'password123',
    nik: '3324012908090001',
    fullName: 'Ahmad Fauzan Rabbani',
    schoolOrigin: 'SMP Negeri 1 Weleri',
    grade: 'IX-A',
    gender: 'L',
    birthDate: '2010-05-14',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    role: 'student',
    examSubject: 'Matematika - Fase D (Numerasi)'
  },
  {
    id: 'usr-002',
    username: '20260102',
    password: 'password123',
    nik: '3324015809100002',
    fullName: 'Siti Nur Aisyah',
    schoolOrigin: 'SMP Negeri 1 Weleri',
    grade: 'IX-B',
    gender: 'P',
    birthDate: '2010-09-18',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    role: 'student',
    examSubject: 'Matematika - Fase D (Numerasi)'
  },
  {
    id: 'usr-003',
    username: '20260201',
    password: 'password123',
    nik: '3324021404100003',
    fullName: 'Bima Satria Wicaksono',
    schoolOrigin: 'SMP Negeri 1 Wonosari',
    grade: 'IX-1',
    gender: 'L',
    birthDate: '2010-04-14',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    role: 'student',
    examSubject: 'Matematika - Fase D (Numerasi)'
  },
  {
    id: 'usr-004',
    username: '20260202',
    password: 'password123',
    nik: '3324026511100004',
    fullName: 'Dewi Sekar Arum',
    schoolOrigin: 'SMP Negeri 1 Wonosari',
    grade: 'IX-2',
    gender: 'P',
    birthDate: '2010-11-25',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    role: 'student',
    examSubject: 'Matematika - Fase D (Numerasi)'
  },
  {
    id: 'usr-005',
    username: '20260301',
    password: 'password123',
    nik: '3324031201100005',
    fullName: 'Muhammad Rizky Pratama',
    schoolOrigin: 'SMP Negeri 2 Kendal',
    grade: 'IX-C',
    gender: 'L',
    birthDate: '2010-01-12',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    role: 'student',
    examSubject: 'Matematika - Fase D (Numerasi)'
  },
  {
    id: 'usr-006',
    username: '20260401',
    password: 'password123',
    nik: '3324044503100006',
    fullName: 'Nabila Zahra Khairunnisa',
    schoolOrigin: 'MTs Negeri 1 Semarang',
    grade: 'IX-D',
    gender: 'P',
    birthDate: '2010-03-05',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    role: 'student',
    examSubject: 'Matematika - Fase D (Numerasi)'
  },
  {
    id: 'usr-admin',
    username: 'admin',
    password: 'admin123',
    nik: '198507202010011008',
    fullName: 'Administrator CBT ANBK',
    schoolOrigin: 'Dinas Pendidikan & Pusmendik',
    grade: 'Proktor / Teknisi',
    gender: 'L',
    role: 'admin',
    examSubject: 'Semua Mata Ujian'
  }
];

export const INITIAL_SUBMISSIONS: ExamSubmission[] = [
  {
    id: 'sub-001',
    studentNik: '3324012908090001',
    studentName: 'Ahmad Fauzan Rabbani',
    schoolOrigin: 'SMP Negeri 1 Weleri',
    grade: 'IX-A',
    gender: 'L',
    examSubject: 'Matematika - Fase D (Numerasi)',
    startedAt: '2026-08-30 07:30:00',
    submittedAt: '2026-08-30 09:15:22',
    durationSeconds: 6322,
    answers: {},
    totalScore: 88.5,
    maxScore: 100,
    percentageScore: 88.5,
    passed: true,
    correctCount: 31,
    incorrectCount: 4,
    domainScores: {
      'Bilangan': { correct: 6, total: 7, percentage: 85.7 },
      'Aljabar': { correct: 13, total: 14, percentage: 92.8 },
      'Geometri & Pengukuran': { correct: 10, total: 12, percentage: 83.3 },
      'Data & Peluang': { correct: 2, total: 2, percentage: 100 }
    },
    cognitiveScores: {
      'L1 (Knowing)': { correct: 13, total: 14, percentage: 92.8 },
      'L2 (Applying)': { correct: 11, total: 12, percentage: 91.6 },
      'L3 (Reasoning)': { correct: 7, total: 9, percentage: 77.7 }
    },
    syncedToSheets: true,
    syncTimestamp: '2026-08-30 09:15:30'
  },
  {
    id: 'sub-002',
    studentNik: '3324015809100002',
    studentName: 'Siti Nur Aisyah',
    schoolOrigin: 'SMP Negeri 1 Weleri',
    grade: 'IX-B',
    gender: 'P',
    examSubject: 'Matematika - Fase D (Numerasi)',
    startedAt: '2026-08-30 07:30:00',
    submittedAt: '2026-08-30 09:20:11',
    durationSeconds: 6611,
    answers: {},
    totalScore: 94.2,
    maxScore: 100,
    percentageScore: 94.2,
    passed: true,
    correctCount: 33,
    incorrectCount: 2,
    domainScores: {
      'Bilangan': { correct: 7, total: 7, percentage: 100 },
      'Aljabar': { correct: 14, total: 14, percentage: 100 },
      'Geometri & Pengukuran': { correct: 10, total: 12, percentage: 83.3 },
      'Data & Peluang': { correct: 2, total: 2, percentage: 100 }
    },
    cognitiveScores: {
      'L1 (Knowing)': { correct: 14, total: 14, percentage: 100 },
      'L2 (Applying)': { correct: 11, total: 12, percentage: 91.6 },
      'L3 (Reasoning)': { correct: 8, total: 9, percentage: 88.8 }
    },
    syncedToSheets: true,
    syncTimestamp: '2026-08-30 09:20:20'
  },
  {
    id: 'sub-003',
    studentNik: '3324021404100003',
    studentName: 'Bima Satria Wicaksono',
    schoolOrigin: 'SMP Negeri 1 Wonosari',
    grade: 'IX-1',
    gender: 'L',
    examSubject: 'Matematika - Fase D (Numerasi)',
    startedAt: '2026-08-30 07:30:00',
    submittedAt: '2026-08-30 09:10:45',
    durationSeconds: 6045,
    answers: {},
    totalScore: 82.8,
    maxScore: 100,
    percentageScore: 82.8,
    passed: true,
    correctCount: 29,
    incorrectCount: 6,
    domainScores: {
      'Bilangan': { correct: 6, total: 7, percentage: 85.7 },
      'Aljabar': { correct: 11, total: 14, percentage: 78.5 },
      'Geometri & Pengukuran': { correct: 10, total: 12, percentage: 83.3 },
      'Data & Peluang': { correct: 2, total: 2, percentage: 100 }
    },
    cognitiveScores: {
      'L1 (Knowing)': { correct: 12, total: 14, percentage: 85.7 },
      'L2 (Applying)': { correct: 10, total: 12, percentage: 83.3 },
      'L3 (Reasoning)': { correct: 7, total: 9, percentage: 77.7 }
    },
    syncedToSheets: true,
    syncTimestamp: '2026-08-30 09:11:00'
  },
  {
    id: 'sub-004',
    studentNik: '3324031201100005',
    studentName: 'Muhammad Rizky Pratama',
    schoolOrigin: 'SMP Negeri 2 Kendal',
    grade: 'IX-C',
    gender: 'L',
    examSubject: 'Matematika - Fase D (Numerasi)',
    startedAt: '2026-08-30 07:30:00',
    submittedAt: '2026-08-30 09:28:15',
    durationSeconds: 7095,
    answers: {},
    totalScore: 77.1,
    maxScore: 100,
    percentageScore: 77.1,
    passed: true,
    correctCount: 27,
    incorrectCount: 8,
    domainScores: {
      'Bilangan': { correct: 5, total: 7, percentage: 71.4 },
      'Aljabar': { correct: 11, total: 14, percentage: 78.5 },
      'Geometri & Pengukuran': { correct: 9, total: 12, percentage: 75.0 },
      'Data & Peluang': { correct: 2, total: 2, percentage: 100 }
    },
    cognitiveScores: {
      'L1 (Knowing)': { correct: 11, total: 14, percentage: 78.5 },
      'L2 (Applying)': { correct: 9, total: 12, percentage: 75.0 },
      'L3 (Reasoning)': { correct: 7, total: 9, percentage: 77.7 }
    },
    syncedToSheets: true,
    syncTimestamp: '2026-08-30 09:28:30'
  }
];

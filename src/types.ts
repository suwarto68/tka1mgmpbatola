export type QuestionType = 'single' | 'multiple' | 'true_false' | 'short_answer';

export type CognitiveLevel = 
  | 'L1 (Knowing)' 
  | 'L2 (Applying)' 
  | 'L3 (Reasoning)'
  | 'Level 1 (Pemahaman)'
  | 'Level 2 (Aplikasi)'
  | 'Level 3 (Penalaran)';

export type DomainElement = 'Bilangan' | 'Aljabar' | 'Geometri & Pengukuran' | 'Data & Peluang';

export interface TrueFalseStatement {
  id: string;
  statement: string;
  correctValue: boolean; // true = Benar, false = Salah
}

export interface Question {
  id: number;
  code: string;
  domain: DomainElement;
  subDomain: string;
  cognitiveLevel: CognitiveLevel;
  type: QuestionType;
  stimulusTitle: string;
  stimulusText: string;
  stimulusImage?: string;
  stimulusSvgType?: 
    | 'bar_chart' 
    | 'pie_chart' 
    | 'geometry_prisma' 
    | 'geometry_pythagoras' 
    | 'geometry_parallel_angles'
    | 'geometry_shadow_tree'
    | 'geometry_congruent_triangles'
    | 'geometry_combined_garden'
    | 'geometry_pool_tank'
    | 'geometry_hemisphere'
    | 'stat_bar_chart'
    | 'line_graph' 
    | 'coordinate_grid' 
    | 'table_prices' 
    | 'pattern_grid';
  tableData?: { headers: string[]; rows: (string | number)[][] };
  questionPrompt: string;
  options?: { key: string; text: string }[];
  correctAnswerSingle?: string; // 'A' | 'B' | 'C' | 'D'
  correctAnswerMultiple?: string[]; // ['A', 'C']
  trueFalseStatements?: TrueFalseStatement[];
  correctShortAnswer?: string | string[]; // e.g. "45" or ["45", "45 cm"]
  explanation: string;
  points: number;
}

export interface UserAccount {
  id: string;
  username: string;
  password?: string;
  nik: string;
  fullName: string;
  schoolOrigin: string;
  grade: string;
  gender: 'L' | 'P';
  birthDate?: string;
  avatarUrl?: string;
  role: 'student' | 'admin';
  examSubject: string;
}

export interface StudentAnswer {
  questionId: number;
  type: QuestionType;
  singleAnswer?: string;
  multipleAnswer?: string[];
  trueFalseAnswer?: Record<string, boolean>; // statement id -> true/false
  shortAnswer?: string;
  isDoubtful: boolean; // Ragu-ragu
  answeredAt?: string;
  isCorrect?: boolean;
  scoreEarned?: number;
}

export interface ExamSubmission {
  id: string;
  studentNik: string;
  studentName: string;
  schoolOrigin: string;
  grade: string;
  gender: 'L' | 'P';
  examSubject: string;
  startedAt: string;
  submittedAt: string;
  durationSeconds: number;
  answers: Record<number, StudentAnswer>;
  totalScore: number;
  maxScore: number;
  percentageScore: number;
  passed: boolean;
  correctCount: number;
  incorrectCount: number;
  domainScores: Record<DomainElement, { correct: number; total: number; percentage: number }>;
  cognitiveScores: Record<string, { correct: number; total: number; percentage: number }>;
  syncedToSheets: boolean;
  syncTimestamp?: string;
}

export interface SchoolAnalysis {
  schoolName: string;
  totalStudents: number;
  averageScore: number;
  highestScore: number;
  lowestScore: number;
  passingRate: number; // percentage >= KKM
  domainAverages: Record<DomainElement, number>;
  cognitiveAverages: Record<string, number>;
}

export interface AppSettings {
  appTitle: string;
  schoolLogoUrl: string;
  kkmScore: number;
  examDurationMinutes: number;
  randomizeQuestions: boolean;
  appsScriptUrl: string;
  spreadsheetId: string;
  examToken: string;
  discussionPasswordSecret: string;
  autoSync: boolean;
}

export interface ConnectionStatus {
  isOnline: boolean;
  sheetsConnected: boolean;
  lastChecked: string;
  isSyncing: boolean;
  pendingQueueCount: number;
  message: string;
}

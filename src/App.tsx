import React, { useState, useEffect, useCallback, useRef } from 'react';
import { UserAccount, Question, StudentAnswer, ExamSubmission, ConnectionStatus } from './types';
import { EXAM_QUESTIONS } from './data/questions';
import { SheetsService } from './services/sheetsService';

// Components
import { Header } from './components/Header';
import { LoginModal } from './components/LoginModal';
import { ExamScreen } from './components/ExamScreen';
import { QuestionNavModal } from './components/QuestionNavModal';
import { ConfirmFinishModal } from './components/ConfirmFinishModal';
import { ExamResultView } from './components/ExamResultView';
import { AdminDashboard } from './components/AdminDashboard';
import { DiscussionModal } from './components/DiscussionModal';
import { CanvaAiSyncModal } from './components/CanvaAiSyncModal';

export default function App() {
  const sheetsService = SheetsService.getInstance();
  const settings = sheetsService.getSettings();

  // Primary State
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
  const [currentView, setCurrentView] = useState<'login' | 'exam' | 'result' | 'admin'>('login');
  
  // Questions & Navigation
  const [questions, setQuestions] = useState<Question[]>(EXAM_QUESTIONS);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [studentAnswers, setStudentAnswers] = useState<Record<number, StudentAnswer>>({});
  
  // Timer State (in seconds)
  const [timeRemaining, setTimeRemaining] = useState<number>(settings.examDurationMinutes * 60);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // App Appearance
  const [fontSize, setFontSize] = useState<'small' | 'medium' | 'large'>('medium');

  // Connection & Submissions
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>(sheetsService.getConnectionStatus());
  const [lastSubmission, setLastSubmission] = useState<ExamSubmission | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Modals
  const [isQuestionNavOpen, setIsQuestionNavOpen] = useState(false);
  const [isConfirmFinishOpen, setIsConfirmFinishOpen] = useState(false);
  const [isDiscussionOpen, setIsDiscussionOpen] = useState(false);
  const [isCanvaSyncOpen, setIsCanvaSyncOpen] = useState(false);

  // Check connection to Google Apps Script on mount
  const refreshConnection = useCallback(async () => {
    const status = await sheetsService.testConnection();
    setConnectionStatus(status);
  }, [sheetsService]);

  useEffect(() => {
    refreshConnection();
  }, [refreshConnection]);

  // Timer Tick
  useEffect(() => {
    if (isTimerRunning && timeRemaining > 0) {
      timerRef.current = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            handleTimeExpired();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isTimerRunning, timeRemaining]);

  // Login Success Handler
  const handleLoginSuccess = (user: UserAccount) => {
    setCurrentUser(user);
    if (user.role === 'admin') {
      setCurrentView('admin');
      setIsTimerRunning(false);
    } else {
      // Initialize Exam for Student
      setStudentAnswers({});
      setCurrentIndex(0);
      setTimeRemaining(settings.examDurationMinutes * 60);
      setIsTimerRunning(true);
      setCurrentView('exam');
    }
  };

  // Logout Handler
  const handleLogout = () => {
    setIsTimerRunning(false);
    setCurrentUser(null);
    setCurrentView('login');
    setLastSubmission(null);
    setStudentAnswers({});
    setCurrentIndex(0);
  };

  // Answer Change Handler
  const handleAnswerChange = (questionId: number, newAnswer: Partial<StudentAnswer>) => {
    setStudentAnswers(prev => ({
      ...prev,
      [questionId]: {
        ...prev[questionId],
        questionId,
        type: questions.find(q => q.id === questionId)?.type || 'single',
        isDoubtful: prev[questionId]?.isDoubtful || false,
        ...newAnswer
      }
    }));
  };

  // Navigate Questions
  const handlePrevQuestion = () => {
    if (currentIndex > 0) setCurrentIndex(prev => prev - 1);
  };

  const handleNextQuestion = () => {
    if (currentIndex < questions.length - 1) setCurrentIndex(prev => prev + 1);
  };

  const handleJumpToQuestion = (index: number) => {
    if (index >= 0 && index < questions.length) {
      setCurrentIndex(index);
    }
  };

  // Submit Exam Flow
  const handleExecuteFinishExam = async () => {
    if (!currentUser) return;
    setIsSubmitting(true);

    try {
      const elapsedSeconds = (settings.examDurationMinutes * 60) - timeRemaining;
      const submission = await sheetsService.calculateAndSaveExamSubmission(
        currentUser,
        studentAnswers,
        elapsedSeconds
      );

      setLastSubmission(submission);
      setIsTimerRunning(false);
      setIsConfirmFinishOpen(false);
      setCurrentView('result');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Auto-submit on time expiry
  const handleTimeExpired = () => {
    alert('Waktu ujian telah habis! Jawaban Anda akan otomatis dikumpulkan ke database Google Spreadsheet.');
    handleExecuteFinishExam();
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 text-slate-900 font-sans antialiased selection:bg-blue-600 selection:text-white">
      {/* Top Application Header */}
      <Header
        currentUser={currentUser}
        timeRemainingSeconds={currentView === 'exam' ? timeRemaining : undefined}
        onOpenQuestionNav={() => setIsQuestionNavOpen(true)}
        onOpenDiscussion={() => setIsDiscussionOpen(true)}
        onOpenAdmin={() => setCurrentView('admin')}
        onLogout={handleLogout}
        fontSize={fontSize}
        onChangeFontSize={setFontSize}
        connectionStatus={connectionStatus}
        onRefreshConnection={refreshConnection}
        isExamMode={currentView === 'exam'}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {/* VIEW 1: LOGIN MODAL */}
        {currentView === 'login' && (
          <LoginModal
            onLoginSuccess={handleLoginSuccess}
            connectionStatus={connectionStatus}
            onRefreshConnection={refreshConnection}
            onOpenAdmin={() => {
              const admin = sheetsService.getUsers().find(u => u.role === 'admin') || {
                id: 'admin-1',
                username: 'proktor1',
                password: 'password123',
                nik: '3324000000000001',
                fullName: 'Proktor Utama ANBK',
                schoolOrigin: 'SMP Negeri 1 Weleri',
                grade: 'Pengawas',
                gender: 'L',
                role: 'admin'
              };
              setCurrentUser(admin);
              setCurrentView('admin');
            }}
            onOpenDiscussion={() => setIsDiscussionOpen(true)}
            onOpenCanvaSync={() => setIsCanvaSyncOpen(true)}
          />
        )}

        {/* VIEW 2: CBT EXAM SCREEN */}
        {currentView === 'exam' && currentUser && (
          <ExamScreen
            user={currentUser}
            questions={questions}
            currentIndex={currentIndex}
            answers={studentAnswers}
            onAnswerChange={handleAnswerChange}
            onPrev={handlePrevQuestion}
            onNext={handleNextQuestion}
            onJumpToQuestion={handleJumpToQuestion}
            onFinishExam={() => setIsConfirmFinishOpen(true)}
            onOpenQuestionNav={() => setIsQuestionNavOpen(true)}
            fontSize={fontSize}
          />
        )}

        {/* VIEW 3: EXAM RESULT VIEW */}
        {currentView === 'result' && lastSubmission && (
          <ExamResultView
            submission={lastSubmission}
            onOpenDiscussion={() => setIsDiscussionOpen(true)}
            onLogout={handleLogout}
          />
        )}

        {/* VIEW 4: ADMIN / PROCTOR DASHBOARD */}
        {currentView === 'admin' && currentUser && (
          <AdminDashboard
            currentUser={currentUser}
            onClose={() => {
              if (currentUser.role === 'admin') {
                setCurrentView('login');
                setCurrentUser(null);
              } else {
                setCurrentView('exam');
              }
            }}
            connectionStatus={connectionStatus}
            onRefreshConnection={refreshConnection}
            onOpenCanvaSync={() => setIsCanvaSyncOpen(true)}
            onOpenDiscussion={() => setIsDiscussionOpen(true)}
          />
        )}
      </main>

      {/* MODAL 1: DAFTAR SOAL (35 Questions Grid) */}
      <QuestionNavModal
        isOpen={isQuestionNavOpen}
        onClose={() => setIsQuestionNavOpen(false)}
        questions={questions}
        currentIndex={currentIndex}
        answers={studentAnswers}
        onSelectQuestion={handleJumpToQuestion}
      />

      {/* MODAL 2: CONFIRM FINISH EXAM */}
      <ConfirmFinishModal
        isOpen={isConfirmFinishOpen}
        onClose={() => setIsConfirmFinishOpen(false)}
        onConfirm={handleExecuteFinishExam}
        questions={questions}
        answers={studentAnswers}
        timeRemainingSeconds={timeRemaining}
        isSubmitting={isSubmitting}
      />

      {/* MODAL 3: PASSWORD-PROTECTED DISCUSSION [ANBK2026] */}
      <DiscussionModal
        isOpen={isDiscussionOpen}
        onClose={() => setIsDiscussionOpen(false)}
        defaultPasswordSecret={settings.discussionPasswordSecret}
      />

      {/* MODAL 4: CANVA AI DATA INGESTION */}
      <CanvaAiSyncModal
        isOpen={isCanvaSyncOpen}
        onClose={() => setIsCanvaSyncOpen(false)}
        onUserAdded={(newUser) => {
          handleLoginSuccess(newUser);
        }}
      />
    </div>
  );
}

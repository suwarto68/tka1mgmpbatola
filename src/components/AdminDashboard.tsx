import React, { useState, useMemo } from 'react';
import { UserAccount, ExamSubmission, SchoolAnalysis, AppSettings, ConnectionStatus, Question } from '../types';
import { SheetsService } from '../services/sheetsService';
import { GOOGLE_APPS_SCRIPT_CODE, APPS_SCRIPT_INSTRUCTIONS } from '../data/appscriptCode';
import { EXAM_QUESTIONS } from '../data/questions';
import { DEFAULT_SCHOOLS } from '../data/mockUsers';
import { ImportFromSheetModal } from './ImportFromSheetModal';
import { SvgDiagram } from './SvgDiagram';
import { 
  Users, 
  FileSpreadsheet, 
  BarChart3, 
  Settings, 
  Code, 
  BookOpen, 
  Download, 
  Plus, 
  Trash2, 
  Search, 
  CheckCircle, 
  AlertCircle, 
  ExternalLink, 
  Copy, 
  Check, 
  RefreshCw, 
  Database,
  Building2,
  Award,
  Lock,
  Unlock,
  KeyRound,
  Eye,
  EyeOff,
  Filter,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Link as LinkIcon,
  CheckSquare,
  Square,
  AlertTriangle,
  UserMinus,
  X
} from 'lucide-react';

interface AdminDashboardProps {
  currentUser: UserAccount;
  onClose: () => void;
  connectionStatus: ConnectionStatus;
  onRefreshConnection: () => void;
  onOpenCanvaSync: () => void;
  onOpenDiscussion: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  currentUser,
  onClose,
  connectionStatus,
  onRefreshConnection,
  onOpenCanvaSync,
  onOpenDiscussion
}) => {
  const sheetsService = SheetsService.getInstance();

  const [activeTab, setActiveTab] = useState<'users' | 'results' | 'analytics' | 'appscript' | 'questions' | 'settings'>('analytics');
  const [users, setUsers] = useState<UserAccount[]>(sheetsService.getUsers());
  const [submissions, setSubmissions] = useState<ExamSubmission[]>(sheetsService.getSubmissions());
  const [schoolAnalytics, setSchoolAnalytics] = useState<SchoolAnalysis[]>(sheetsService.getSchoolAnalysis());
  const [settings, setSettings] = useState<AppSettings>(sheetsService.getSettings());

  // Search & Filter
  const [userSearch, setUserSearch] = useState('');
  const [schoolFilter, setSchoolFilter] = useState('all');
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [savedSettingsSuccess, setSavedSettingsSuccess] = useState(false);

  // Selection and Delete state
  const [selectedUserIds, setSelectedUserIds] = useState<string[]>([]);
  const [deleteModalState, setDeleteModalState] = useState<{
    isOpen: boolean;
    type: 'single' | 'selected' | 'all';
    targetUser?: UserAccount;
  }>({ isOpen: false, type: 'single' });
  const [userNotice, setUserNotice] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  // Synchronized available schools from users database
  const availableSchools = useMemo(() => {
    const list = new Set<string>();
    users.forEach(u => {
      if (u.schoolOrigin && u.schoolOrigin.trim() && u.schoolOrigin !== 'Dinas Pendidikan & Pusmendik' && u.schoolOrigin !== 'Pusat Asesmen Pendidikan') {
        list.add(u.schoolOrigin.trim());
      }
    });
    DEFAULT_SCHOOLS.forEach(s => list.add(s));
    return Array.from(list);
  }, [users]);

  // New Student Form State
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [showImportSheetModal, setShowImportSheetModal] = useState(false);
  const [newFullName, setNewFullName] = useState('');
  const [newNik, setNewNik] = useState('');
  const [newSchool, setNewSchool] = useState(DEFAULT_SCHOOLS[0]);
  const [newGrade, setNewGrade] = useState('IX-A');
  const [newGender, setNewGender] = useState<'L' | 'P'>('L');

  // Bank Soal & Pembahasan Password Protection State
  const [isQuestionsUnlocked, setIsQuestionsUnlocked] = useState<boolean>(false);
  const [questionsPasswordInput, setQuestionsPasswordInput] = useState<string>('');
  const [showQuestionsPassword, setShowQuestionsPassword] = useState<boolean>(false);
  const [questionsErrorMsg, setQuestionsErrorMsg] = useState<string | null>(null);
  const [selectedQuestionDetail, setSelectedQuestionDetail] = useState<Question | null>(null);
  const [bankDomainFilter, setBankDomainFilter] = useState<string>('all');
  const [bankCognitiveFilter, setBankCognitiveFilter] = useState<string>('all');
  const [bankSearch, setBankSearch] = useState<string>('');

  const showNotice = (msg: string, type: 'success' | 'info' = 'success') => {
    setUserNotice({ message: msg, type });
    setTimeout(() => setUserNotice(null), 3500);
  };

  // Unlock Bank Soal Handler
  const handleUnlockBankSoal = (e: React.FormEvent) => {
    e.preventDefault();
    setQuestionsErrorMsg(null);
    const cleaned = questionsPasswordInput.trim();
    if (
      cleaned === '[ANBK2026]' ||
      cleaned === 'ANBK2026' ||
      cleaned.toLowerCase() === 'anbk2026' ||
      cleaned.toLowerCase() === '[anbk2026]'
    ) {
      setIsQuestionsUnlocked(true);
      setQuestionsPasswordInput('');
      setQuestionsErrorMsg(null);
      showNotice('Akses Bank Soal & Pembahasan berhasil dibuka!', 'success');
    } else {
      setQuestionsErrorMsg('Password salah! Silakan masukkan kata sandi rahasia: [ANBK2026]');
    }
  };

  const handleLockBankSoal = () => {
    setIsQuestionsUnlocked(false);
    setSelectedQuestionDetail(null);
    setQuestionsPasswordInput('');
    setQuestionsErrorMsg(null);
    showNotice('Menu Bank Soal & Pembahasan telah dikunci kembali.', 'info');
  };

  // Add Student Handler
  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFullName.trim()) return;

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const newUsername = `2026${randomSuffix}`;
    const dummyNik = newNik.trim() || `33240${Math.floor(10000000000 + Math.random() * 90000000000)}`;

    const newUser: UserAccount = {
      id: `usr-${Date.now()}`,
      username: newUsername,
      password: 'password123',
      nik: dummyNik,
      fullName: newFullName,
      schoolOrigin: newSchool,
      grade: newGrade,
      gender: newGender,
      role: 'student',
      examSubject: 'Matematika - Fase D (Numerasi)',
      avatarUrl: newGender === 'L' 
        ? 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80'
        : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
    };

    sheetsService.addUser(newUser);
    setUsers(sheetsService.getUsers());
    setShowAddUserModal(false);
    setNewFullName('');
    setNewNik('');
    showNotice(`Siswa "${newUser.fullName}" berhasil ditambahkan.`);
  };

  const handleOpenDeleteSingle = (u: UserAccount) => {
    setDeleteModalState({
      isOpen: true,
      type: 'single',
      targetUser: u
    });
  };

  const handleOpenDeleteSelected = () => {
    if (selectedUserIds.length === 0) return;
    setDeleteModalState({
      isOpen: true,
      type: 'selected'
    });
  };

  const handleOpenDeleteAll = () => {
    const studentCount = users.filter(u => u.role !== 'admin').length;
    if (studentCount === 0) {
      showNotice('Tidak ada data peserta/siswa untuk dihapus.', 'info');
      return;
    }
    setDeleteModalState({
      isOpen: true,
      type: 'all'
    });
  };

  const handleConfirmDelete = () => {
    if (deleteModalState.type === 'single' && deleteModalState.targetUser) {
      sheetsService.deleteUser(deleteModalState.targetUser.id);
      const updated = sheetsService.getUsers();
      setUsers(updated);
      setSelectedUserIds(prev => prev.filter(id => id !== deleteModalState.targetUser!.id));
      showNotice(`Data peserta "${deleteModalState.targetUser.fullName}" berhasil dihapus.`);
    } else if (deleteModalState.type === 'selected') {
      const res = sheetsService.deleteUsers(selectedUserIds);
      const updated = sheetsService.getUsers();
      setUsers(updated);
      setSelectedUserIds([]);
      showNotice(`Sebanyak ${res.removedCount} data peserta terpilih berhasil dihapus.`);
    } else if (deleteModalState.type === 'all') {
      const res = sheetsService.deleteAllStudents();
      const updated = sheetsService.getUsers();
      setUsers(updated);
      setSelectedUserIds([]);
      showNotice(`Seluruh data peserta (${res.removedCount} siswa) berhasil dibersihkan.`);
    }
    setDeleteModalState({ isOpen: false, type: 'single' });
  };

  const toggleSelectUser = (id: string) => {
    setSelectedUserIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const toggleSelectAllFiltered = () => {
    const nonAdminFilteredIds = filteredUsers.filter(u => u.role !== 'admin').map(u => u.id);
    const allSelected = nonAdminFilteredIds.length > 0 && nonAdminFilteredIds.every(id => selectedUserIds.includes(id));
    if (allSelected) {
      setSelectedUserIds(prev => prev.filter(id => !nonAdminFilteredIds.includes(id)));
    } else {
      setSelectedUserIds(prev => Array.from(new Set([...prev, ...nonAdminFilteredIds])));
    }
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    sheetsService.saveSettings(settings);
    setSavedSettingsSuccess(true);
    setTimeout(() => setSavedSettingsSuccess(false), 3000);
    onRefreshConnection();
  };

  const handleCopyAppsScript = () => {
    navigator.clipboard.writeText(GOOGLE_APPS_SCRIPT_CODE);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  const handleCopyCsvLink = () => {
    const link = settings.appsScriptUrl ? `${settings.appsScriptUrl}?action=exportCsv&sheet=JawabanUjian` : 'https://script.google.com/macros/s/AKfycbz_SAMPLE_DEPLOYMENT_ID/exec?action=exportCsv&sheet=JawabanUjian';
    navigator.clipboard.writeText(link);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const filteredUsers = users.filter(u => {
    const matchName = u.fullName.toLowerCase().includes(userSearch.toLowerCase()) || u.username.includes(userSearch) || u.nik.includes(userSearch);
    const matchSchool = schoolFilter === 'all' || u.schoolOrigin === schoolFilter;
    return matchName && matchSchool;
  });

  const filteredSubmissions = submissions.filter(s => {
    return schoolFilter === 'all' || s.schoolOrigin === schoolFilter;
  });

  return (
    <div id="cbt-admin-dashboard" className="min-h-[calc(100vh-60px)] bg-slate-100 py-6 px-4">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Top Header Card */}
        <div className="bg-[#0B3B60] text-white rounded-2xl shadow-xl p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs text-amber-300 font-bold mb-1">
              <span>PANEL KONTROL PROKTOR & ADMINISTRATOR</span>
              <span>•</span>
              <span>PUSMENDIK KEMENDIKBUDRISTEK</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">
              Dashboard Administrasi CBT ANBK & Analisis
            </h2>
            <p className="text-xs text-blue-200 mt-0.5">
              Kelola Pengguna, Rekap Jawaban Spreadsheet, Kode Apps Script, dan Analisis Asal Sekolah
            </p>
          </div>

          <div className="flex items-center space-x-3">
            {/* Connection Indicator in Admin */}
            <div className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
              connectionStatus?.sheetsConnected ? 'bg-emerald-900/80 text-emerald-300 border border-emerald-400/40' : 'bg-amber-900/80 text-amber-300 border border-amber-400/40'
            }`}>
              <Database className="w-3.5 h-3.5" />
              <span>{connectionStatus?.sheetsConnected ? 'Spreadsheet Terhubung' : 'Penyimpanan Lokal'}</span>
            </div>

            <button
              onClick={onClose}
              className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-bold rounded-xl shadow transition-colors"
            >
              Tutup Panel
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center space-x-2 overflow-x-auto bg-white p-2 rounded-2xl shadow-sm border border-slate-200 text-xs sm:text-sm">
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-4 py-2.5 rounded-xl font-bold transition-all flex items-center space-x-2 whitespace-nowrap ${
              activeTab === 'analytics' ? 'bg-[#0B3B60] text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <BarChart3 className="w-4 h-4 text-amber-400" />
            <span>4. Analisis Asal Sekolah</span>
          </button>

          <button
            onClick={() => setActiveTab('results')}
            className={`px-4 py-2.5 rounded-xl font-bold transition-all flex items-center space-x-2 whitespace-nowrap ${
              activeTab === 'results' ? 'bg-[#0B3B60] text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
            <span>Hasil Ujian (JawabanUjian)</span>
          </button>

          <button
            onClick={() => setActiveTab('users')}
            className={`px-4 py-2.5 rounded-xl font-bold transition-all flex items-center space-x-2 whitespace-nowrap ${
              activeTab === 'users' ? 'bg-[#0B3B60] text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Users className="w-4 h-4 text-blue-400" />
            <span>Data Pengguna (UserLogin)</span>
          </button>

          <button
            onClick={() => setActiveTab('appscript')}
            className={`px-4 py-2.5 rounded-xl font-bold transition-all flex items-center space-x-2 whitespace-nowrap ${
              activeTab === 'appscript' ? 'bg-[#0B3B60] text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Code className="w-4 h-4 text-purple-400" />
            <span>1-3. Kode Apps Script & CSV</span>
          </button>

          <button
            onClick={() => setActiveTab('questions')}
            className={`px-4 py-2.5 rounded-xl font-bold transition-all flex items-center space-x-2 whitespace-nowrap ${
              activeTab === 'questions' ? 'bg-[#0B3B60] text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {isQuestionsUnlocked ? (
              <Unlock className="w-4 h-4 text-emerald-400" />
            ) : (
              <Lock className="w-4 h-4 text-amber-400" />
            )}
            <span>5. Bank Soal & Pembahasan</span>
            {!isQuestionsUnlocked && (
              <span className="text-[10px] bg-amber-500/20 text-amber-300 font-mono px-1.5 py-0.5 rounded ml-1 border border-amber-400/30">
                🔒
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2.5 rounded-xl font-bold transition-all flex items-center space-x-2 whitespace-nowrap ${
              activeTab === 'settings' ? 'bg-[#0B3B60] text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Settings className="w-4 h-4 text-slate-400" />
            <span>Pengaturan CBT</span>
          </button>
        </div>

        {/* TAB 1: ANALISIS ASAL SEKOLAH (User Query #4) */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
                <div>
                  <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-blue-700" />
                    <span>Laporan Analisis Hasil Ujian Berdasarkan Asal Sekolah</span>
                  </h3>
                  <p className="text-xs text-slate-500">
                    Statistik agregat nilai rata-rata, tingkat kelulusan KKM (75), skor tertinggi/terendah, dan capaian elemen kognitif.
                  </p>
                </div>
                <button
                  onClick={() => sheetsService.exportSubmissionsToCSV()}
                  className="bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 shadow"
                >
                  <Download className="w-4 h-4" />
                  <span>Ekspor Rekap Lengkap (CSV)</span>
                </button>
              </div>

              {/* School Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                {schoolAnalytics.map((sch, idx) => (
                  <div key={sch.schoolName} className="bg-slate-50 rounded-xl border border-slate-200 p-4 space-y-3 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between">
                      <div className="space-y-0.5">
                        <span className="text-[10px] uppercase font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded">
                          Peringkat #{idx + 1}
                        </span>
                        <h4 className="font-bold text-sm text-slate-900 leading-tight">
                          {sch.schoolName}
                        </h4>
                      </div>
                      <span className="text-xs text-slate-500 font-mono font-semibold">
                        {sch.totalStudents} Siswa
                      </span>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-3 gap-2 text-center bg-white p-2.5 rounded-lg border border-slate-200 text-xs">
                      <div>
                        <span className="text-[10px] text-slate-400 block font-semibold">RATA-RATA</span>
                        <strong className="text-blue-900 text-base font-bold">{sch.averageScore}</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block font-semibold">TERTINGGI</span>
                        <strong className="text-emerald-700 text-base font-bold">{sch.highestScore}</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block font-semibold">% LULUS</span>
                        <strong className="text-purple-700 text-base font-bold">{sch.passingRate}%</strong>
                      </div>
                    </div>

                    {/* Domain Breakdown Progress Mini */}
                    <div className="space-y-1.5 text-[11px] pt-1">
                      <div className="text-slate-600 font-bold text-[10px] uppercase">Capaian Elemen Materi:</div>
                      {Object.entries(sch.domainAverages || {}).map(([dom, val]) => (
                        <div key={dom} className="space-y-0.5">
                          <div className="flex justify-between text-slate-600">
                            <span className="truncate max-w-[150px]">{dom}</span>
                            <span className="font-bold text-slate-800">{val}%</span>
                          </div>
                          <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-blue-600 h-full rounded-full" style={{ width: `${val}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: HASIL UJIAN (Sheet JawabanUjian) */}
        {activeTab === 'results' && (
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-slate-200">
              <div>
                <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                  <FileSpreadsheet className="w-5 h-5 text-emerald-700" />
                  <span>Rekapitulasi Lembar Jawaban Ujian Siswa (Sheet: JawabanUjian)</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Data otomatis disinkronkan ke Google Spreadsheet dengan rincian jawaban butir 1 s.d 35.
                </p>
              </div>

              <div className="flex items-center space-x-2">
                <select
                  value={schoolFilter}
                  onChange={(e) => setSchoolFilter(e.target.value)}
                  className="text-xs font-semibold px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                >
                  <option value="all">Semua Sekolah ({submissions.length})</option>
                  {DEFAULT_SCHOOLS.map(sch => (
                    <option key={sch} value={sch}>{sch}</option>
                  ))}
                </select>

                <button
                  onClick={() => sheetsService.exportSubmissionsToCSV()}
                  className="bg-emerald-700 hover:bg-emerald-800 text-white px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download CSV</span>
                </button>
              </div>
            </div>

            {/* Table of Submissions */}
            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="min-w-full text-xs text-left divide-y divide-slate-200">
                <thead className="bg-slate-100 text-slate-700 font-bold">
                  <tr>
                    <th className="px-3 py-2.5">No</th>
                    <th className="px-3 py-2.5">Nama Peserta</th>
                    <th className="px-3 py-2.5">NIK</th>
                    <th className="px-3 py-2.5">Asal Sekolah</th>
                    <th className="px-3 py-2.5">Kelas</th>
                    <th className="px-3 py-2.5">Waktu Submit</th>
                    <th className="px-3 py-2.5 text-center">Skor Akhir</th>
                    <th className="px-3 py-2.5 text-center">Status</th>
                    <th className="px-3 py-2.5 text-center">Spreadsheet</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {filteredSubmissions.map((sub, idx) => (
                    <tr key={sub.id} className="hover:bg-slate-50">
                      <td className="px-3 py-2.5 text-slate-500 font-mono">{idx + 1}</td>
                      <td className="px-3 py-2.5 font-bold text-slate-800">{sub.studentName}</td>
                      <td className="px-3 py-2.5 text-slate-600 font-mono">{sub.studentNik}</td>
                      <td className="px-3 py-2.5 text-slate-700">{sub.schoolOrigin}</td>
                      <td className="px-3 py-2.5 text-slate-600">{sub.grade}</td>
                      <td className="px-3 py-2.5 text-slate-500 font-mono">{sub.submittedAt}</td>
                      <td className="px-3 py-2.5 text-center font-mono font-bold text-blue-900 text-sm">{sub.totalScore.toFixed(1)}</td>
                      <td className="px-3 py-2.5 text-center">
                        <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                          sub.passed ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                        }`}>
                          {sub.passed ? 'LULUS' : 'REMIDI'}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 text-center">
                        <span className="px-2 py-0.5 bg-blue-50 text-blue-800 text-[10px] font-semibold rounded">
                          {sub.syncedToSheets ? '✓ Sync Live' : 'Lokal'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: DATA PENGGUNA (Sheet UserLogin & Canva AI) */}
        {activeTab === 'users' && (
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
            
            {/* Notice Toast */}
            {userNotice && (
              <div className={`p-3 rounded-xl border flex items-center justify-between gap-2 text-xs font-semibold ${
                userNotice.type === 'success' 
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900' 
                  : 'bg-blue-50 border-blue-200 text-blue-900'
              }`}>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{userNotice.message}</span>
                </div>
                <button 
                  onClick={() => setUserNotice(null)} 
                  className="p-1 text-slate-400 hover:text-slate-600 rounded"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-slate-200">
              <div>
                <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-700" />
                  <span>Data Akun Peserta Ujian (Sheet: UserLogin)</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Kelola username, password, NIK, dan asal sekolah siswa untuk autentikasi login CBT.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setShowImportSheetModal(true)}
                  className="bg-emerald-700 hover:bg-emerald-800 text-white px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow"
                  title="Tarik & Hubungkan Data Pengguna dari link URL Google Spreadsheet"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  <span>Tarik dari Sheet</span>
                </button>

                <button
                  onClick={onOpenCanvaSync}
                  className="bg-purple-700 hover:bg-purple-800 text-white px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Input Canva AI</span>
                </button>

                <button
                  onClick={() => setShowAddUserModal(true)}
                  className="bg-[#0B3B60] hover:bg-[#082944] text-white px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah Siswa</span>
                </button>

                <button
                  onClick={() => sheetsService.exportUsersToCSV()}
                  className="bg-slate-800 hover:bg-slate-900 text-white px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow"
                  title="Ekspor CSV Siswa (NIK, Nama, JK, Mata Ujian)"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Ekspor CSV</span>
                </button>

                {users.some(u => u.role !== 'admin') && (
                  <button
                    onClick={handleOpenDeleteAll}
                    className="bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors"
                    title="Hapus semua data siswa non-admin"
                  >
                    <UserMinus className="w-3.5 h-3.5 text-rose-600" />
                    <span>Hapus Semua Siswa</span>
                  </button>
                )}
              </div>
            </div>

            {/* Bulk Selection Bar */}
            {selectedUserIds.length > 0 && (
              <div className="bg-rose-50 border border-rose-200 p-3 rounded-xl flex items-center justify-between gap-3 text-xs animate-fadeIn">
                <div className="flex items-center space-x-2 text-rose-900 font-bold">
                  <CheckSquare className="w-4 h-4 text-rose-700" />
                  <span>{selectedUserIds.length} Siswa Terpilih</span>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => setSelectedUserIds([])}
                    className="px-3 py-1.5 bg-white text-slate-700 border border-slate-300 font-semibold rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    Batal Pilih
                  </button>
                  <button
                    type="button"
                    onClick={handleOpenDeleteSelected}
                    className="px-3.5 py-1.5 bg-rose-700 hover:bg-rose-800 text-white font-bold rounded-lg shadow-sm flex items-center gap-1.5 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Hapus {selectedUserIds.length} Siswa Terpilih</span>
                  </button>
                </div>
              </div>
            )}

            {/* User Search & Filter */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  placeholder="Cari berdasarkan nama, username, atau NIK..."
                  className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                />
              </div>

              <select
                value={schoolFilter}
                onChange={(e) => setSchoolFilter(e.target.value)}
                className="w-full text-xs font-semibold px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-800"
              >
                <option value="all">Semua Sekolah ({users.length} Akun)</option>
                {availableSchools.map(sch => (
                  <option key={sch} value={sch}>{sch}</option>
                ))}
              </select>
            </div>

            {/* Users Table */}
            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="min-w-full text-xs text-left divide-y divide-slate-200">
                <thead className="bg-slate-100 text-slate-700 font-bold">
                  <tr>
                    <th className="px-3 py-2.5 text-center w-10">
                      <input
                        type="checkbox"
                        checked={
                          filteredUsers.filter(u => u.role !== 'admin').length > 0 &&
                          filteredUsers.filter(u => u.role !== 'admin').every(u => selectedUserIds.includes(u.id))
                        }
                        onChange={toggleSelectAllFiltered}
                        className="rounded text-blue-600 cursor-pointer"
                        title="Pilih Semua Siswa"
                      />
                    </th>
                    <th className="px-3 py-2.5">Foto</th>
                    <th className="px-3 py-2.5">Nama Peserta</th>
                    <th className="px-3 py-2.5">NIK</th>
                    <th className="px-3 py-2.5">Username</th>
                    <th className="px-3 py-2.5">Password</th>
                    <th className="px-3 py-2.5">Asal Sekolah</th>
                    <th className="px-3 py-2.5">Kelas</th>
                    <th className="px-3 py-2.5">JK</th>
                    <th className="px-3 py-2.5 text-center">Aksi Hapus</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {filteredUsers.length === 0 ? (
                    <tr>
                      <td colSpan={10} className="px-4 py-8 text-center text-slate-500 italic">
                        Tidak ada data siswa yang cocok dengan filter.
                      </td>
                    </tr>
                  ) : (
                    filteredUsers.map((u) => {
                      const isSelected = selectedUserIds.includes(u.id);
                      return (
                        <tr key={u.id} className={`hover:bg-slate-50 transition-colors ${isSelected ? 'bg-blue-50/40' : ''}`}>
                          <td className="px-3 py-2 text-center">
                            {u.role !== 'admin' ? (
                              <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={() => toggleSelectUser(u.id)}
                                className="rounded text-blue-600 cursor-pointer"
                              />
                            ) : (
                              <span className="text-[10px] text-slate-400 font-semibold">Admin</span>
                            )}
                          </td>
                          <td className="px-3 py-2">
                            <img
                              src={u.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
                              alt={u.fullName}
                              className="w-7 h-7 rounded-full object-cover border border-slate-300"
                            />
                          </td>
                          <td className="px-3 py-2 font-bold text-slate-800">{u.fullName}</td>
                          <td className="px-3 py-2 font-mono text-slate-600">{u.nik}</td>
                          <td className="px-3 py-2 font-mono font-bold text-blue-900 bg-blue-50/60 rounded px-1.5">{u.username}</td>
                          <td className="px-3 py-2 font-mono text-slate-500">{u.password || 'password123'}</td>
                          <td className="px-3 py-2 text-slate-700">{u.schoolOrigin}</td>
                          <td className="px-3 py-2 text-slate-600 font-semibold">{u.grade}</td>
                          <td className="px-3 py-2 text-slate-600">{u.gender}</td>
                          <td className="px-3 py-2 text-center">
                            {u.role !== 'admin' ? (
                              <button
                                type="button"
                                onClick={() => handleOpenDeleteSingle(u)}
                                className="px-2.5 py-1 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold rounded-lg border border-rose-200 inline-flex items-center gap-1 text-[11px] transition-colors shadow-2xs cursor-pointer"
                                title={`Hapus data peserta ${u.fullName}`}
                              >
                                <Trash2 className="w-3.5 h-3.5 text-rose-600" />
                                <span>Hapus</span>
                              </button>
                            ) : (
                              <span className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded text-[10px] font-semibold">
                                Terlindungi
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: KODE APPS SCRIPT & CSV INTEGRATION (User Query #1, #2, #3) */}
        {activeTab === 'appscript' && (
          <div className="space-y-6">
            {/* Top CSV Export Link Panel (User Query #3) */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <div className="flex items-center space-x-2 text-blue-900 font-bold text-base">
                <LinkIcon className="w-5 h-5 text-blue-700" />
                <h4>Link Sambungan Data Siswa & Ekspor CSV Google Spreadsheet</h4>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Data siswa berupa isian NIK, Nama Peserta, Jenis Kelamin, dan Mata Ujian dikirim ke Google Spreadsheet dan dapat langsung diunduh dalam format CSV melalui URL endpoint API Apps Script berikut:
              </p>

              <div className="p-3 bg-slate-50 border border-slate-300 rounded-xl flex items-center justify-between gap-3">
                <div className="font-mono text-xs text-blue-900 truncate">
                  {settings.appsScriptUrl ? `${settings.appsScriptUrl}?action=exportCsv&sheet=JawabanUjian` : 'https://script.google.com/macros/s/AKfycbz_DEPLOYMENT_ID/exec?action=exportCsv&sheet=JawabanUjian'}
                </div>
                <button
                  type="button"
                  onClick={handleCopyCsvLink}
                  className="px-3 py-1.5 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded-lg text-xs flex items-center gap-1.5 flex-shrink-0"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedLink ? 'Tersalin!' : 'Salin Link CSV'}</span>
                </button>
              </div>
            </div>

            {/* Full Apps Script Code Box (User Query #1 & #2) */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200">
                <div>
                  <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                    <Code className="w-5 h-5 text-purple-700" />
                    <span>Kode Google Apps Script Lengkap (Code.gs)</span>
                  </h3>
                  <p className="text-xs text-slate-500">
                    Salin seluruh kode ini ke Apps Script Spreadsheet Anda untuk mengaktifkan otomatisasi penuh.
                  </p>
                </div>

                <button
                  id="btn-copy-full-appscript"
                  onClick={handleCopyAppsScript}
                  className="bg-purple-700 hover:bg-purple-800 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 shadow"
                >
                  {copiedCode ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedCode ? 'Kode Berhasil Disalin!' : 'Salin Seluruh Code.gs'}</span>
                </button>
              </div>

              {/* Code Display */}
              <div className="relative">
                <pre className="p-4 bg-slate-900 text-emerald-400 font-mono text-xs rounded-xl overflow-x-auto max-h-[400px] leading-relaxed select-all">
                  {GOOGLE_APPS_SCRIPT_CODE}
                </pre>
              </div>

              {/* 6 Steps Installation Guide */}
              <div className="mt-6 pt-4 border-t border-slate-200">
                <h4 className="font-bold text-slate-800 text-sm mb-3">
                  Panduan 6 Langkah Penerapan (Deploy) Google Apps Script:
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  {APPS_SCRIPT_INSTRUCTIONS.map((step) => (
                    <div key={step.step} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                      <div className="flex items-center space-x-2 font-bold text-blue-900">
                        <span className="w-5 h-5 rounded-full bg-blue-700 text-white flex items-center justify-center text-[10px]">
                          {step.step}
                        </span>
                        <span>{step.title}</span>
                      </div>
                      <p className="text-slate-600 pl-7 text-[11px] leading-relaxed">{step.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: BANK SOAL & PEMBAHASAN (User Query #5 - Password Protected [ANBK2026]) */}
        {activeTab === 'questions' && (
          <div className="space-y-4">
            {!isQuestionsUnlocked ? (
              /* Security Lock Card */
              <div className="bg-white p-8 sm:p-12 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center justify-center text-center space-y-5">
                <div className="w-20 h-20 bg-amber-100 text-amber-800 rounded-full flex items-center justify-center shadow-inner border-2 border-amber-200">
                  <Lock className="w-10 h-10 text-amber-700" />
                </div>

                <div className="max-w-lg space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-900 border border-amber-300 rounded-full text-xs font-bold">
                    <KeyRound className="w-3.5 h-3.5 text-amber-700" />
                    <span>Akses Menu Terproteksi Sandi</span>
                  </div>
                  <h3 className="font-extrabold text-2xl text-slate-900 tracking-tight">
                    Menu "Bank Soal dan Pembahasan" Terkunci
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Akses terhadap naskah lengkap 35 butir soal, kunci jawaban resmi, dan pembahasan matematis step-by-step dilindungi oleh kata sandi rahasia proktor/guru.
                  </p>
                </div>

                <form onSubmit={handleUnlockBankSoal} className="w-full max-w-sm space-y-4 pt-2">
                  <div className="space-y-1.5 text-left">
                    <label className="block text-xs font-bold text-slate-700">
                      Kata Sandi Akses Bank Soal & Pembahasan
                    </label>
                    <div className="relative">
                      <input
                        id="input-admin-bank-password"
                        type={showQuestionsPassword ? 'text' : 'password'}
                        value={questionsPasswordInput}
                        onChange={(e) => setQuestionsPasswordInput(e.target.value)}
                        placeholder="••••••••"
                        autoFocus
                        className="w-full text-center text-base font-mono font-bold tracking-widest pl-4 pr-11 py-3 bg-slate-50 border-2 border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-none transition-all shadow-inner"
                      />
                      <button
                        type="button"
                        onClick={() => setShowQuestionsPassword(!showQuestionsPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1.5 rounded-lg transition-colors"
                        title={showQuestionsPassword ? 'Sembunyikan password' : 'Lihat password'}
                      >
                        {showQuestionsPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500 pt-0.5">
                      <span>Password tersembunyi</span>
                      <span className="font-mono text-amber-800 font-bold bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">
                        Sandi: [ANBK2026]
                      </span>
                    </div>
                  </div>

                  {questionsErrorMsg && (
                    <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 font-semibold flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                      <span>{questionsErrorMsg}</span>
                    </div>
                  )}

                  <button
                    id="btn-unlock-admin-bank"
                    type="submit"
                    className="w-full py-3 px-4 bg-[#0B3B60] hover:bg-[#072740] text-white font-bold rounded-xl text-xs sm:text-sm shadow-md transition-all flex items-center justify-center space-x-2"
                  >
                    <Unlock className="w-4 h-4 text-amber-400" />
                    <span>Buka Kunci Bank Soal & Pembahasan</span>
                  </button>
                </form>
              </div>
            ) : (
              /* Unlocked Bank Soal & Pembahasan Dashboard */
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-5 animate-fadeIn">
                {/* Header Unlocked Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-800 border border-emerald-300 rounded-md text-[11px] font-bold flex items-center gap-1">
                        <Unlock className="w-3 h-3 text-emerald-600" />
                        <span>Akses Terbuka</span>
                      </span>
                      <span className="text-xs text-slate-400">•</span>
                      <span className="text-xs text-slate-600 font-semibold">TKA Matematika SMP (Fase D)</span>
                    </div>
                    <h3 className="font-black text-xl text-slate-900 flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-rose-600" />
                      <span>Bank Soal & Pembahasan Lengkap (35 Butir)</span>
                    </h3>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={onOpenDiscussion}
                      className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-3.5 py-2 rounded-xl text-xs shadow flex items-center gap-1.5 transition-colors"
                    >
                      <BookOpen className="w-4 h-4 text-slate-950" />
                      <span>Dialog Mode Pembahasan</span>
                    </button>

                    <button
                      onClick={handleLockBankSoal}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-3.5 py-2 rounded-xl text-xs border border-slate-300 flex items-center gap-1.5 transition-colors"
                      title="Kunci kembali menu ini"
                    >
                      <Lock className="w-3.5 h-3.5 text-slate-600" />
                      <span>Kunci Kembali</span>
                    </button>
                  </div>
                </div>

                {/* Distribution Summary */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-center">
                    <span className="text-[10px] text-blue-700 block font-bold uppercase">Bilangan (1-7)</span>
                    <strong className="text-blue-950 text-base font-bold">7 Soal (20%)</strong>
                  </div>
                  <div className="p-3 bg-indigo-50 border border-indigo-200 rounded-xl text-center">
                    <span className="text-[10px] text-indigo-700 block font-bold uppercase">Aljabar (8-21)</span>
                    <strong className="text-indigo-950 text-base font-bold">14 Soal (40%)</strong>
                  </div>
                  <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-center">
                    <span className="text-[10px] text-emerald-700 block font-bold uppercase">Geometri (22-33)</span>
                    <strong className="text-emerald-950 text-base font-bold">12 Soal (34.3%)</strong>
                  </div>
                  <div className="p-3 bg-purple-50 border border-purple-200 rounded-xl text-center">
                    <span className="text-[10px] text-purple-700 block font-bold uppercase">Data & Peluang (34-35)</span>
                    <strong className="text-purple-950 text-base font-bold">2 Soal (5.7%)</strong>
                  </div>
                </div>

                {/* Filters and Search Bar */}
                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex flex-wrap items-center gap-2.5 flex-1 min-w-[280px]">
                    <div className="relative flex-1 min-w-[180px]">
                      <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        value={bankSearch}
                        onChange={(e) => setBankSearch(e.target.value)}
                        placeholder="Cari kode, submateri, stimulus..."
                        className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>

                    <div className="flex items-center space-x-1">
                      <Filter className="w-3.5 h-3.5 text-slate-500" />
                      <select
                        value={bankDomainFilter}
                        onChange={(e) => setBankDomainFilter(e.target.value)}
                        className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg font-medium text-xs text-slate-700"
                      >
                        <option value="all">Semua Elemen Materi</option>
                        <option value="Bilangan">Bilangan</option>
                        <option value="Aljabar">Aljabar</option>
                        <option value="Geometri & Pengukuran">Geometri & Pengukuran</option>
                        <option value="Data & Peluang">Data & Peluang</option>
                      </select>
                    </div>

                    <select
                      value={bankCognitiveFilter}
                      onChange={(e) => setBankCognitiveFilter(e.target.value)}
                      className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg font-medium text-xs text-slate-700"
                    >
                      <option value="all">Semua Tingkat Kognitif</option>
                      <option value="L1">Level 1 (Pemahaman)</option>
                      <option value="L2">Level 2 (Aplikasi)</option>
                      <option value="L3">Level 3 (Penalaran)</option>
                    </select>
                  </div>

                  <div className="text-slate-500 font-semibold text-[11px]">
                    Menampilkan {
                      EXAM_QUESTIONS.filter(q => {
                        const matchDomain = bankDomainFilter === 'all' || q.domain === bankDomainFilter;
                        const matchCognitive =
                          bankCognitiveFilter === 'all' ||
                          (bankCognitiveFilter === 'L1' && (q.cognitiveLevel.includes('1') || q.cognitiveLevel.includes('Pemahaman'))) ||
                          (bankCognitiveFilter === 'L2' && (q.cognitiveLevel.includes('2') || q.cognitiveLevel.includes('Aplikasi'))) ||
                          (bankCognitiveFilter === 'L3' && (q.cognitiveLevel.includes('3') || q.cognitiveLevel.includes('Penalaran')));
                        const matchSearch =
                          !bankSearch.trim() ||
                          q.subDomain.toLowerCase().includes(bankSearch.toLowerCase()) ||
                          q.code.toLowerCase().includes(bankSearch.toLowerCase()) ||
                          q.stimulusTitle.toLowerCase().includes(bankSearch.toLowerCase()) ||
                          String(q.id).includes(bankSearch.trim());
                        return matchDomain && matchCognitive && matchSearch;
                      }).length
                    } dari 35 butir soal
                  </div>
                </div>

                {/* Questions Table with Inline Details Expansion */}
                <div className="overflow-x-auto border border-slate-200 rounded-xl">
                  <table className="min-w-full text-xs text-left divide-y divide-slate-200">
                    <thead className="bg-slate-100 text-slate-700 font-bold">
                      <tr>
                        <th className="px-3 py-2.5">No</th>
                        <th className="px-3 py-2.5">Elemen & Submateri</th>
                        <th className="px-3 py-2.5">Tingkat Kognitif</th>
                        <th className="px-3 py-2.5">Bentuk Soal</th>
                        <th className="px-3 py-2.5">Kunci Jawaban</th>
                        <th className="px-3 py-2.5 text-center">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {EXAM_QUESTIONS.filter(q => {
                        const matchDomain = bankDomainFilter === 'all' || q.domain === bankDomainFilter;
                        const matchCognitive =
                          bankCognitiveFilter === 'all' ||
                          (bankCognitiveFilter === 'L1' && (q.cognitiveLevel.includes('1') || q.cognitiveLevel.includes('Pemahaman'))) ||
                          (bankCognitiveFilter === 'L2' && (q.cognitiveLevel.includes('2') || q.cognitiveLevel.includes('Aplikasi'))) ||
                          (bankCognitiveFilter === 'L3' && (q.cognitiveLevel.includes('3') || q.cognitiveLevel.includes('Penalaran')));
                        const matchSearch =
                          !bankSearch.trim() ||
                          q.subDomain.toLowerCase().includes(bankSearch.toLowerCase()) ||
                          q.code.toLowerCase().includes(bankSearch.toLowerCase()) ||
                          q.stimulusTitle.toLowerCase().includes(bankSearch.toLowerCase()) ||
                          String(q.id).includes(bankSearch.trim());
                        return matchDomain && matchCognitive && matchSearch;
                      }).map((q) => {
                        const isExpanded = selectedQuestionDetail?.id === q.id;
                        return (
                          <React.Fragment key={q.id}>
                            <tr className={`hover:bg-slate-50 transition-colors ${isExpanded ? 'bg-blue-50/50' : ''}`}>
                              <td className="px-3 py-2.5 font-bold text-blue-900 font-mono">
                                #{q.id}
                              </td>
                              <td className="px-3 py-2.5">
                                <div className="font-semibold text-slate-800">{q.domain}</div>
                                <div className="text-[11px] text-slate-500">{q.subDomain}</div>
                              </td>
                              <td className="px-3 py-2.5">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                  q.cognitiveLevel.includes('1') || q.cognitiveLevel.includes('Pemahaman') || q.cognitiveLevel.includes('Knowing')
                                    ? 'bg-emerald-100 text-emerald-800' 
                                    : q.cognitiveLevel.includes('2') || q.cognitiveLevel.includes('Aplikasi') || q.cognitiveLevel.includes('Applying')
                                    ? 'bg-sky-100 text-sky-800' 
                                    : 'bg-purple-100 text-purple-800'
                                }`}>
                                  {q.cognitiveLevel}
                                </span>
                              </td>
                              <td className="px-3 py-2.5 text-slate-600 font-medium">
                                {q.type === 'single' && 'Pilihan Ganda'}
                                {q.type === 'multiple' && 'PG Kompleks (MCMA)'}
                                {q.type === 'true_false' && 'Kategori (B/S)'}
                                {q.type === 'short_answer' && 'Isian Singkat'}
                              </td>
                              <td className="px-3 py-2.5 font-mono font-bold text-blue-900">
                                {q.correctAnswerSingle || q.correctAnswerMultiple?.join(', ') || (Array.isArray(q.correctShortAnswer) ? q.correctShortAnswer[0] : q.correctShortAnswer) || 'Tabel Benar/Salah'}
                              </td>
                              <td className="px-3 py-2.5 text-center">
                                <button
                                  onClick={() => setSelectedQuestionDetail(isExpanded ? null : q)}
                                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors inline-flex items-center gap-1 ${
                                    isExpanded 
                                      ? 'bg-blue-700 text-white' 
                                      : 'bg-blue-50 text-blue-800 hover:bg-blue-100 border border-blue-200'
                                  }`}
                                >
                                  <span>{isExpanded ? 'Tutup' : 'Lihat Pembahasan'}</span>
                                  {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                                </button>
                              </td>
                            </tr>

                            {/* Detailed Explanation Drawer Row */}
                            {isExpanded && (
                              <tr className="bg-slate-50/90 border-b-2 border-blue-200">
                                <td colSpan={6} className="p-4 sm:p-6 space-y-4">
                                  <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-3">
                                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200">
                                      <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                                        <BookOpen className="w-4 h-4 text-blue-700" />
                                        <span>{q.stimulusTitle}</span>
                                      </h4>
                                      <span className="text-[11px] text-slate-500 font-mono">Kode: {q.code} • Bobot: {q.points} Poin</span>
                                    </div>

                                    {/* Stimulus Text */}
                                    <div className="text-xs text-slate-700 leading-relaxed whitespace-pre-line bg-slate-50 p-3 rounded-lg border border-slate-200">
                                      {q.stimulusText}
                                    </div>

                                    {/* Diagram SVG if available */}
                                    {q.stimulusSvgType && (
                                      <div className="my-2">
                                        <SvgDiagram type={q.stimulusSvgType} />
                                      </div>
                                    )}

                                    {/* Table Data if available */}
                                    {q.tableData && (
                                      <div className="my-2 overflow-x-auto">
                                        <table className="min-w-full text-xs border border-slate-300">
                                          <thead className="bg-slate-100">
                                            <tr>
                                              {q.tableData.headers.map((h, i) => (
                                                <th key={i} className="px-2.5 py-1.5 border border-slate-300 text-left font-bold">{h}</th>
                                              ))}
                                            </tr>
                                          </thead>
                                          <tbody>
                                            {q.tableData.rows.map((row, rIdx) => (
                                              <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                                                {row.map((cell, cIdx) => (
                                                  <td key={cIdx} className="px-2.5 py-1 border border-slate-300">{cell}</td>
                                                ))}
                                              </tr>
                                            ))}
                                          </tbody>
                                        </table>
                                      </div>
                                    )}

                                    {/* Question Prompt */}
                                    <div className="font-bold text-xs text-slate-900 pt-1">
                                      {q.questionPrompt}
                                    </div>

                                    {/* Options / Statements */}
                                    {q.options && (
                                      <div className="space-y-1.5 pt-1">
                                        {q.options.map((opt) => {
                                          const isOptionCorrect = 
                                            q.correctAnswerSingle === opt.key || 
                                            q.correctAnswerMultiple?.includes(opt.key);
                                          return (
                                            <div 
                                              key={opt.key} 
                                              className={`p-2 rounded-lg text-xs flex items-center justify-between border ${
                                                isOptionCorrect 
                                                  ? 'bg-emerald-50 text-emerald-900 border-emerald-300 font-semibold' 
                                                  : 'bg-white text-slate-700 border-slate-200'
                                              }`}
                                            >
                                              <div className="flex items-center space-x-2">
                                                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                                                  isOptionCorrect ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700'
                                                }`}>
                                                  {opt.key}
                                                </span>
                                                <span>{opt.text}</span>
                                              </div>
                                              {isOptionCorrect && (
                                                <span className="text-[10px] px-1.5 py-0.5 bg-emerald-200 text-emerald-800 rounded font-bold">
                                                  Kunci Benar
                                                </span>
                                              )}
                                            </div>
                                          );
                                        })}
                                      </div>
                                    )}

                                    {/* True/False Statements Table */}
                                    {q.trueFalseStatements && (
                                      <div className="space-y-1.5 pt-1">
                                        {q.trueFalseStatements.map((st, sIdx) => (
                                          <div key={st.id || sIdx} className="p-2 bg-white border border-slate-200 rounded-lg text-xs flex items-center justify-between">
                                            <span className="text-slate-800">{st.statement}</span>
                                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                              st.correctValue ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                                            }`}>
                                              Kunci: {st.correctValue ? 'BENAR' : 'SALAH'}
                                            </span>
                                          </div>
                                        ))}
                                      </div>
                                    )}

                                    {/* Mathematical Step-by-Step Explanation Box */}
                                    <div className="mt-3 p-3.5 bg-amber-50/80 border border-amber-300 rounded-xl space-y-1.5">
                                      <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
                                        <Award className="w-4 h-4 text-amber-700" />
                                        <span>Pembahasan Matematis & Kunci Jawaban Lengkap:</span>
                                      </div>
                                      <pre className="text-xs text-slate-800 font-sans whitespace-pre-wrap leading-relaxed">
                                        {q.explanation}
                                      </pre>
                                    </div>
                                  </div>
                                </td>
                              </tr>
                            )}
                          </React.Fragment>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 6: PENGATURAN CBT */}
        {activeTab === 'settings' && (
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
            <h3 className="font-bold text-lg text-slate-900 pb-3 border-b border-slate-200 flex items-center gap-2">
              <Settings className="w-5 h-5 text-slate-700" />
              <span>Konfigurasi Sistem CBT & Google Spreadsheet</span>
            </h3>

            <form onSubmit={handleSaveSettings} className="space-y-4 max-w-2xl text-xs">
              {savedSettingsSuccess && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  <span>Pengaturan berhasil disimpan dan diterapkan!</span>
                </div>
              )}

              {/* Apps Script Web App URL */}
              <div className="space-y-1">
                <label className="font-bold text-slate-700">URL Web App Google Apps Script (/exec)</label>
                <input
                  type="url"
                  value={settings.appsScriptUrl}
                  onChange={(e) => setSettings({ ...settings, appsScriptUrl: e.target.value })}
                  placeholder="https://script.google.com/macros/s/.../exec"
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl font-mono text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                />
                <span className="text-[11px] text-slate-500">
                  Dapatkan URL ini setelah melakukan Penerapan (Deploy as Web App) dengan akses "Siapa saja".
                </span>
              </div>

              {/* Durasi & KKM */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Durasi Ujian (Menit)</label>
                  <input
                    type="number"
                    value={settings.examDurationMinutes}
                    onChange={(e) => setSettings({ ...settings, examDurationMinutes: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Nilai KKM Kelulusan</label>
                  <input
                    type="number"
                    value={settings.kkmScore}
                    onChange={(e) => setSettings({ ...settings, kkmScore: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-800"
                  />
                </div>
              </div>

              {/* Token Ujian */}
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Token Ujian CBT ANBK</label>
                <input
                  type="text"
                  value={settings.examToken}
                  onChange={(e) => setSettings({ ...settings, examToken: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-mono font-bold uppercase"
                />
              </div>

              {/* Password Pembahasan */}
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Password Pembahasan Soal</label>
                <input
                  type="text"
                  value={settings.discussionPasswordSecret}
                  onChange={(e) => setSettings({ ...settings, discussionPasswordSecret: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-mono font-bold"
                />
                <span className="text-[11px] text-slate-500">Default: [ANBK2026]</span>
              </div>

              <button
                type="submit"
                className="py-2.5 px-6 bg-[#0B3B60] hover:bg-[#072740] text-white font-bold rounded-xl text-xs shadow-md transition-all"
              >
                SIMPAN PENGATURAN
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Modal Add Student */}
      {showAddUserModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-6 space-y-4">
            <h4 className="font-bold text-base text-slate-900">Tambah Akun Siswa Baru</h4>
            <form onSubmit={handleAddStudent} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700">Nama Lengkap Siswa</label>
                <input
                  type="text"
                  value={newFullName}
                  onChange={(e) => setNewFullName(e.target.value)}
                  placeholder="Contoh: Farhan Alamsyah"
                  required
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700">Nomor Induk Kependudukan (NIK)</label>
                <input
                  type="text"
                  value={newNik}
                  onChange={(e) => setNewNik(e.target.value)}
                  placeholder="33240..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-700">Kelas</label>
                  <input
                    type="text"
                    value={newGrade}
                    onChange={(e) => setNewGrade(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700">Jenis Kelamin</label>
                  <select
                    value={newGender}
                    onChange={(e) => setNewGender(e.target.value as 'L' | 'P')}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
                  >
                    <option value="L">Laki-laki (L)</option>
                    <option value="P">Perempuan (P)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700">Asal Sekolah</label>
                <select
                  value={newSchool}
                  onChange={(e) => setNewSchool(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg font-semibold text-slate-800"
                >
                  {availableSchools.map(sch => (
                    <option key={sch} value={sch}>{sch}</option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddUserModal(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#0B3B60] hover:bg-[#072740] text-white font-bold rounded-lg shadow"
                >
                  Simpan Siswa
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Konfirmasi Hapus Data Pengguna */}
      {deleteModalState.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="bg-rose-50 border-b border-rose-100 p-5 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-rose-100 border border-rose-200 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5 text-rose-700" />
              </div>
              <div>
                <h4 className="font-bold text-base text-rose-950">Konfirmasi Hapus Data Peserta</h4>
                <p className="text-xs text-rose-700">Tindakan ini akan menghapus data secara permanen dari sistem</p>
              </div>
            </div>

            <div className="p-5 space-y-3 text-xs text-slate-700">
              {deleteModalState.type === 'single' && deleteModalState.targetUser && (
                <div className="space-y-2">
                  <p>
                    Apakah Anda yakin ingin menghapus data siswa berikut?
                  </p>
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1 font-medium">
                    <p><strong className="text-slate-900">Nama:</strong> {deleteModalState.targetUser.fullName}</p>
                    <p><strong className="text-slate-900">Username:</strong> <span className="font-mono text-blue-900 bg-blue-50 px-1 rounded">{deleteModalState.targetUser.username}</span></p>
                    <p><strong className="text-slate-900">NIK:</strong> <span className="font-mono">{deleteModalState.targetUser.nik}</span></p>
                    <p><strong className="text-slate-900">Asal Sekolah:</strong> {deleteModalState.targetUser.schoolOrigin}</p>
                    <p><strong className="text-slate-900">Kelas:</strong> {deleteModalState.targetUser.grade}</p>
                  </div>
                </div>
              )}

              {deleteModalState.type === 'selected' && (
                <div className="space-y-2">
                  <p>
                    Apakah Anda yakin ingin menghapus <strong className="text-rose-700 font-bold">{selectedUserIds.length} data siswa</strong> yang telah dipilih?
                  </p>
                  <p className="text-slate-500">
                    Akun peserta yang terpilih tidak akan dapat digunakan lagi untuk login ujian CBT.
                  </p>
                </div>
              )}

              {deleteModalState.type === 'all' && (
                <div className="space-y-2">
                  <p className="font-bold text-rose-900">
                    Peringatan: Anda akan menghapus SELURUH akun peserta/siswa!
                  </p>
                  <p className="text-slate-600">
                    Semua akun siswa akan dibersihkan dari database lokal. Akun Proktor & Administrator Pusmendik akan tetap aman tersimpan.
                  </p>
                </div>
              )}
            </div>

            <div className="bg-slate-50 px-5 py-3.5 border-t border-slate-200 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleteModalState({ isOpen: false, type: 'single' })}
                className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 font-semibold rounded-xl text-xs transition-colors"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-4 py-2 bg-rose-700 hover:bg-rose-800 text-white font-bold rounded-xl text-xs shadow transition-colors flex items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Ya, Hapus Sekarang</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Tarik Data dari Spreadsheet */}
      <ImportFromSheetModal
        isOpen={showImportSheetModal}
        onClose={() => setShowImportSheetModal(false)}
        onSuccess={(newUsers) => {
          setUsers(newUsers);
          showNotice(`Berhasil menyinkronkan data pengguna dari spreadsheet.`);
          onRefreshConnection();
        }}
        currentSettings={settings}
      />
    </div>
  );
};

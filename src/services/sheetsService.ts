import { ExamSubmission, UserAccount, SchoolAnalysis, ConnectionStatus, AppSettings, StudentAnswer } from '../types';
import { INITIAL_USERS, INITIAL_SUBMISSIONS, DEFAULT_SCHOOLS } from '../data/mockUsers';
import { EXAM_QUESTIONS } from '../data/questions';

const STORAGE_KEYS = {
  USERS: 'cbt_anbk_users',
  SUBMISSIONS: 'cbt_anbk_submissions',
  SETTINGS: 'cbt_anbk_settings',
  QUEUE: 'cbt_anbk_sync_queue',
  CANVA_PARTICIPANTS: 'cbt_anbk_canva_participants'
};

export const DEFAULT_SETTINGS: AppSettings = {
  appTitle: 'CBT ANBK KEMENDIKBUDRISTEK',
  schoolLogoUrl: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=100&auto=format&fit=crop&q=80',
  kkmScore: 75,
  examDurationMinutes: 120,
  randomizeQuestions: false,
  appsScriptUrl: '',
  spreadsheetId: '',
  examToken: 'ANBK-SMP-2026',
  discussionPasswordSecret: 'ANBK2026',
  autoSync: true
};

export class SheetsService {
  private static instance: SheetsService;

  private constructor() {
    this.initStorage();
  }

  public static getInstance(): SheetsService {
    if (!SheetsService.instance) {
      SheetsService.instance = new SheetsService();
    }
    return SheetsService.instance;
  }

  private initStorage() {
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(INITIAL_USERS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.SUBMISSIONS)) {
      localStorage.setItem(STORAGE_KEYS.SUBMISSIONS, JSON.stringify(INITIAL_SUBMISSIONS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.SETTINGS)) {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(DEFAULT_SETTINGS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.QUEUE)) {
      localStorage.setItem(STORAGE_KEYS.QUEUE, JSON.stringify([]));
    }
  }

  // Get Settings
  public getSettings(): AppSettings {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return data ? { ...DEFAULT_SETTINGS, ...JSON.parse(data) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  }

  public saveSettings(settings: AppSettings): void {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  }

  // Initial connection status
  public getConnectionStatus(): ConnectionStatus {
    const queue = this.getSyncQueue();
    return {
      isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
      sheetsConnected: false,
      lastChecked: new Date().toLocaleTimeString('id-ID'),
      isSyncing: false,
      pendingQueueCount: queue.length,
      message: 'Menghubungkan ke Google Spreadsheet...'
    };
  }

  // Test Ping Connection to Google Apps Script
  public async pingConnection(): Promise<ConnectionStatus> {
    const settings = this.getSettings();
    const queue = this.getSyncQueue();
    const isOnline = navigator.onLine;

    if (!settings.appsScriptUrl || settings.appsScriptUrl.trim() === '') {
      return {
        isOnline,
        sheetsConnected: false,
        lastChecked: new Date().toLocaleTimeString('id-ID'),
        isSyncing: false,
        pendingQueueCount: queue.length,
        message: 'Google Apps Script URL belum dikonfigurasi (Mode Offline Siap Simpan)'
      };
    }

    try {
      const url = settings.appsScriptUrl.includes('?') 
        ? `${settings.appsScriptUrl}&action=ping` 
        : `${settings.appsScriptUrl}?action=ping`;

      const response = await fetch(url, { method: 'GET', mode: 'cors' });
      if (response.ok) {
        const json = await response.json();
        return {
          isOnline: true,
          sheetsConnected: true,
          lastChecked: new Date().toLocaleTimeString('id-ID'),
          isSyncing: false,
          pendingQueueCount: queue.length,
          message: json.message || 'Google Spreadsheet Terhubung Aktif'
        };
      }
      throw new Error('Respon tidak valid');
    } catch {
      return {
        isOnline,
        sheetsConnected: false,
        lastChecked: new Date().toLocaleTimeString('id-ID'),
        isSyncing: false,
        pendingQueueCount: queue.length,
        message: 'Tidak dapat menghubungi Apps Script (Data tetap aman tersimpan lokal)'
      };
    }
  }

  public async testConnection(): Promise<ConnectionStatus> {
    return this.pingConnection();
  }

  // Verify Student Login
  public async verifyLogin(username: string, password: string, schoolOrigin: string): Promise<{ success: boolean; user?: UserAccount; message?: string }> {
    const users = this.getUsers();
    const matchedUser = users.find(u => 
      u.username.trim().toLowerCase() === username.trim().toLowerCase() &&
      u.password === password &&
      (!schoolOrigin || u.schoolOrigin.trim().toLowerCase() === schoolOrigin.trim().toLowerCase())
    );

    if (matchedUser) {
      return { success: true, user: matchedUser };
    }

    // Try remote Apps Script if configured
    const settings = this.getSettings();
    if (settings.appsScriptUrl && navigator.onLine) {
      try {
        const res = await fetch(settings.appsScriptUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            action: 'login',
            username,
            password,
            schoolOrigin
          })
        });
        const data = await res.json();
        if (data.status === 'success' && data.user) {
          this.addUser(data.user);
          return { success: true, user: data.user };
        }
      } catch (err) {
        console.warn('Apps Script Login fallback to local check', err);
      }
    }

    return { success: false, message: 'Username, Password, atau Asal Sekolah tidak cocok!' };
  }

  // Get Users
  public getUsers(): UserAccount[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.USERS);
      return data ? JSON.parse(data) : INITIAL_USERS;
    } catch {
      return INITIAL_USERS;
    }
  }

  public addUser(user: UserAccount): void {
    const users = this.getUsers();
    const existingIdx = users.findIndex(u => u.id === user.id || u.username === user.username);
    if (existingIdx >= 0) {
      users[existingIdx] = user;
    } else {
      users.unshift(user);
    }
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  }

  public deleteUser(userId: string): void {
    const users = this.getUsers().filter(u => u.id !== userId);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  }

  public deleteUsers(userIds: string[]): { removedCount: number } {
    const targetSet = new Set(userIds);
    const prevUsers = this.getUsers();
    const filtered = prevUsers.filter(u => !targetSet.has(u.id) || u.role === 'admin');
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(filtered));
    return { removedCount: prevUsers.length - filtered.length };
  }

  public deleteAllStudents(): { removedCount: number } {
    const prevUsers = this.getUsers();
    const adminOnly = prevUsers.filter(u => u.role === 'admin');
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(adminOnly));
    return { removedCount: prevUsers.length - adminOnly.length };
  }

  // Get dynamically aggregated list of unique schools from current users database
  public getAvailableSchools(): string[] {
    const users = this.getUsers();
    const schoolSet = new Set<string>();
    
    // Add non-empty schools from all existing users in the database
    users.forEach(u => {
      const sch = u.schoolOrigin?.trim();
      if (sch && sch !== 'Dinas Pendidikan & Pusmendik' && sch !== 'Pusat Asesmen Pendidikan') {
        schoolSet.add(sch);
      }
    });

    // Also include defaults if empty or to ensure standard schools are available
    DEFAULT_SCHOOLS.forEach(s => schoolSet.add(s));

    return Array.from(schoolSet);
  }

  // Save Imported Users (Replace or Merge mode)
  public saveImportedUsers(newUsers: UserAccount[], mode: 'replace' | 'merge' = 'merge'): { total: number; added: number; updated: number } {
    const currentUsers = this.getUsers();
    let added = 0;
    let updated = 0;

    if (mode === 'replace') {
      // Keep admin accounts
      const adminUsers = currentUsers.filter(u => u.role === 'admin');
      const finalUsers = [...adminUsers, ...newUsers];
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(finalUsers));
      return { total: finalUsers.length, added: newUsers.length, updated: 0 };
    }

    // Merge mode
    const userMap = new Map<string, UserAccount>();
    currentUsers.forEach(u => userMap.set(u.username.toLowerCase(), u));

    newUsers.forEach(u => {
      const key = u.username.toLowerCase();
      if (userMap.has(key)) {
        const existing = userMap.get(key)!;
        userMap.set(key, { ...existing, ...u });
        updated++;
      } else {
        userMap.set(key, u);
        added++;
      }
    });

    const merged = Array.from(userMap.values());
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(merged));
    return { total: merged.length, added, updated };
  }

  // Fetch Users from Google Spreadsheet URL / Apps Script URL / CSV
  public async fetchUsersFromSpreadsheet(inputUrl: string, sheetName: string = 'UserLogin'): Promise<{
    success: boolean;
    users: UserAccount[];
    message: string;
    source: 'appscript' | 'sheet_csv' | 'gviz';
    rawCount: number;
  }> {
    const cleanUrl = inputUrl.trim();
    if (!cleanUrl) {
      throw new Error('URL Spreadsheet atau Google Apps Script tidak boleh kosong');
    }

    // 1. If it's a Google Apps Script Web App URL (script.google.com)
    if (cleanUrl.includes('script.google.com/macros/s/')) {
      try {
        const fetchUrl = cleanUrl.includes('?') 
          ? `${cleanUrl}&action=getUsers` 
          : `${cleanUrl}?action=getUsers`;
        
        const res = await fetch(fetchUrl, { method: 'GET', mode: 'cors' });
        if (res.ok) {
          const json = await res.json();
          if (json.status === 'success' && Array.isArray(json.users)) {
            const parsed = json.users.map((item: any, idx: number) => this.normalizeUserAccount(item, idx));
            return {
              success: true,
              users: parsed,
              message: `Berhasil menarik ${parsed.length} data siswa via Google Apps Script`,
              source: 'appscript',
              rawCount: parsed.length
            };
          }
        }
      } catch (err) {
        console.warn('Apps Script GET failed, trying POST...', err);
        try {
          const resPost = await fetch(cleanUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({ action: 'getUsers' })
          });
          if (resPost.ok) {
            const jsonPost = await resPost.json();
            if (jsonPost.status === 'success' && Array.isArray(jsonPost.users)) {
              const parsed = jsonPost.users.map((item: any, idx: number) => this.normalizeUserAccount(item, idx));
              return {
                success: true,
                users: parsed,
                message: `Berhasil menarik ${parsed.length} data siswa via Google Apps Script (POST)`,
                source: 'appscript',
                rawCount: parsed.length
              };
            }
          }
        } catch (errPost) {
          console.warn('Apps Script POST also failed', errPost);
        }
      }
    }

    // 2. If it's a Google Spreadsheet URL (docs.google.com/spreadsheets/d/ID/...)
    let spreadsheetId = '';
    const sheetIdMatch = cleanUrl.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
    if (sheetIdMatch && sheetIdMatch[1]) {
      spreadsheetId = sheetIdMatch[1];
    }

    if (spreadsheetId) {
      const gvizUrl = `https://docs.google.com/spreadsheets/d/${spreadsheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(sheetName)}`;
      const exportCsvUrl = `https://docs.google.com/spreadsheets/d/${spreadsheetId}/export?format=csv&sheet=${encodeURIComponent(sheetName)}`;
      const fallbackUrl = `https://docs.google.com/spreadsheets/d/${spreadsheetId}/gviz/tq?tqx=out:csv`;

      const candidateUrls = [gvizUrl, exportCsvUrl, fallbackUrl];

      for (const url of candidateUrls) {
        try {
          const response = await fetch(url);
          if (response.ok) {
            const csvText = await response.text();
            if (csvText && csvText.trim().length > 0 && !csvText.includes('<!DOCTYPE html>')) {
              const users = this.parseUsersFromCSV(csvText);
              if (users.length > 0) {
                return {
                  success: true,
                  users,
                  message: `Berhasil menarik ${users.length} akun siswa dari sheet "${sheetName}"`,
                  source: 'sheet_csv',
                  rawCount: users.length
                };
              }
            }
          }
        } catch (err) {
          console.warn(`Failed fetching from ${url}`, err);
        }
      }
    }

    // 3. Fallback: Direct CSV URL
    try {
      const response = await fetch(cleanUrl);
      if (response.ok) {
        const text = await response.text();
        if (text.trim().startsWith('{') || text.trim().startsWith('[')) {
          const json = JSON.parse(text);
          const list = Array.isArray(json) ? json : (json.users || json.data || []);
          if (Array.isArray(list) && list.length > 0) {
            const users = list.map((item, idx) => this.normalizeUserAccount(item, idx));
            return {
              success: true,
              users,
              message: `Berhasil memuat ${users.length} akun siswa dari JSON URL`,
              source: 'appscript',
              rawCount: users.length
            };
          }
        } else {
          const users = this.parseUsersFromCSV(text);
          if (users.length > 0) {
            return {
              success: true,
              users,
              message: `Berhasil memuat ${users.length} akun siswa dari CSV URL`,
              source: 'sheet_csv',
              rawCount: users.length
            };
          }
        }
      }
    } catch (directErr) {
      console.warn('Direct fetch failed', directErr);
    }

    throw new Error(
      'Gagal menarik data dari URL Spreadsheet tersebut. Pastikan akses Google Spreadsheet diatur ke "Siapa saja yang memiliki link dapat melihat" (Public/Viewer) atau gunakan URL Web App Google Apps Script.'
    );
  }

  // Parse CSV into UserAccount array
  private parseUsersFromCSV(csvText: string): UserAccount[] {
    const rows = this.parseCSVText(csvText);
    if (rows.length < 2) return [];

    const headerRow = rows[0].map(h => h.toLowerCase().trim());
    
    // Identify column indices
    let userIdx = headerRow.findIndex(h => /^(username|user|no(\.|\s)?peserta|nomor(\s)?peserta|nisn|id)$/i.test(h));
    let passIdx = headerRow.findIndex(h => /^(password|pass|pin|kata(\s)?sandi|sandi)$/i.test(h));
    let nameIdx = headerRow.findIndex(h => /^(nama(\s)?lengkap|nama(\s)?peserta|nama|fullname|student(\s)?name|siswa)$/i.test(h));
    let nikIdx = headerRow.findIndex(h => /^(nik|no(\.|\s)?ktp|no(\.|\s)?induk|nomor(\s)?induk|nis)$/i.test(h));
    let schoolIdx = headerRow.findIndex(h => /^(asal(\s)?sekolah|sekolah|school|unit|instansi)$/i.test(h));
    let gradeIdx = headerRow.findIndex(h => /^(kelas|grade|rombel|tingkat|ruang)$/i.test(h));
    let genderIdx = headerRow.findIndex(h => /^(jenis(\s)?kelamin|jk|gender|kelamin|l\/p)$/i.test(h));
    let roleIdx = headerRow.findIndex(h => /^(role|peran|tipe|level)$/i.test(h));

    // Fallback if exact matching wasn't matched
    if (userIdx === -1) userIdx = headerRow.findIndex(h => h.includes('user') || h.includes('peserta'));
    if (nameIdx === -1) nameIdx = headerRow.findIndex(h => h.includes('nama'));
    if (nikIdx === -1) nikIdx = headerRow.findIndex(h => h.includes('nik') || h.includes('induk'));
    if (schoolIdx === -1) schoolIdx = headerRow.findIndex(h => h.includes('sekolah'));
    if (gradeIdx === -1) gradeIdx = headerRow.findIndex(h => h.includes('kelas') || h.includes('grade'));
    if (genderIdx === -1) genderIdx = headerRow.findIndex(h => h.includes('jk') || h.includes('kelamin') || h.includes('gender'));
    if (passIdx === -1) passIdx = headerRow.findIndex(h => h.includes('pass') || h.includes('sandi'));

    const parsedUsers: UserAccount[] = [];

    for (let i = 1; i < rows.length; i++) {
      const row = rows[i];
      if (!row || row.length === 0 || row.every(c => !c.trim())) continue;

      const rawName = (nameIdx >= 0 && row[nameIdx]) ? row[nameIdx].trim() : '';
      const rawUser = (userIdx >= 0 && row[userIdx]) ? row[userIdx].trim() : '';
      const rawNik = (nikIdx >= 0 && row[nikIdx]) ? row[nikIdx].trim() : '';
      
      // Must have at least a name or username
      if (!rawName && !rawUser && !rawNik) continue;

      const fullName = rawName || (rawUser ? `Peserta ${rawUser}` : `Siswa ${i}`);
      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      const username = rawUser || (rawNik ? rawNik.slice(-6) : `2026${randomSuffix}`);
      const password = (passIdx >= 0 && row[passIdx]) ? row[passIdx].trim() : 'password123';
      const nik = rawNik || `33240${Math.floor(10000000000 + Math.random() * 90000000000)}`;
      const schoolOrigin = (schoolIdx >= 0 && row[schoolIdx]) ? row[schoolIdx].trim() : 'SMP Negeri 1 Weleri';
      const grade = (gradeIdx >= 0 && row[gradeIdx]) ? row[gradeIdx].trim() : 'IX-A';
      
      let genderRaw = (genderIdx >= 0 && row[genderIdx]) ? row[genderIdx].trim().toUpperCase() : 'L';
      let gender: 'L' | 'P' = 'L';
      if (genderRaw.startsWith('P') || genderRaw.includes('PEREMPUAN') || genderRaw.includes('FEMALE')) {
        gender = 'P';
      }

      const role = (roleIdx >= 0 && row[roleIdx] && row[roleIdx].toLowerCase().includes('admin')) ? 'admin' : 'student';

      parsedUsers.push({
        id: `usr-sheet-${Date.now()}-${i}`,
        username,
        password,
        nik,
        fullName,
        schoolOrigin,
        grade,
        gender,
        role,
        examSubject: 'Matematika - Fase D (Numerasi)',
        avatarUrl: gender === 'L'
          ? 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80'
          : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
      });
    }

    return parsedUsers;
  }

  // Parse raw CSV string to 2D array
  private parseCSVText(text: string): string[][] {
    const rows: string[][] = [];
    let currentRow: string[] = [];
    let currentCell = '';
    let insideQuotes = false;

    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      const nextChar = text[i + 1];

      if (char === '"') {
        if (insideQuotes && nextChar === '"') {
          currentCell += '"';
          i++; // skip escaped quote
        } else {
          insideQuotes = !insideQuotes;
        }
      } else if ((char === ',' || char === '\t' || (char === ';' && !insideQuotes)) && !insideQuotes) {
        currentRow.push(currentCell.trim());
        currentCell = '';
      } else if ((char === '\r' || char === '\n') && !insideQuotes) {
        if (char === '\r' && nextChar === '\n') {
          i++;
        }
        currentRow.push(currentCell.trim());
        if (currentRow.some(c => c.length > 0)) {
          rows.push(currentRow);
        }
        currentRow = [];
        currentCell = '';
      } else {
        currentCell += char;
      }
    }

    if (currentCell.length > 0 || currentRow.length > 0) {
      currentRow.push(currentCell.trim());
      if (currentRow.some(c => c.length > 0)) {
        rows.push(currentRow);
      }
    }

    return rows;
  }

  // Normalize single user object from JSON
  private normalizeUserAccount(item: any, idx: number): UserAccount {
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const username = String(item.username || item.noPeserta || item.user || `2026${randomSuffix}`).trim();
    const password = String(item.password || item.pass || item.pin || 'password123').trim();
    const nik = String(item.nik || item.noInduk || `33240${Math.floor(10000000000 + Math.random() * 90000000000)}`).trim();
    const fullName = String(item.fullName || item.nama || item.name || `Siswa Peserta ${idx + 1}`).trim();
    const schoolOrigin = String(item.schoolOrigin || item.school || item.asalSekolah || 'SMP Negeri 1 Weleri').trim();
    const grade = String(item.grade || item.kelas || 'IX-A').trim();
    
    let gender: 'L' | 'P' = 'L';
    const genStr = String(item.gender || item.jk || 'L').toUpperCase().trim();
    if (genStr.startsWith('P') || genStr.includes('PEREMPUAN') || genStr.includes('FEMALE')) {
      gender = 'P';
    }

    const role = (item.role && String(item.role).toLowerCase().includes('admin')) ? 'admin' : 'student';

    return {
      id: `usr-remote-${Date.now()}-${idx}`,
      username,
      password,
      nik,
      fullName,
      schoolOrigin,
      grade,
      gender,
      role,
      examSubject: 'Matematika - Fase D (Numerasi)',
      avatarUrl: gender === 'L'
        ? 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80'
        : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
    };
  }

  // Save Canva AI Participant Data
  public async saveCanvaAIParticipant(data: {
    fullName: string;
    grade: string;
    gender: 'L' | 'P';
    birthDate: string;
    schoolOrigin: string;
  }): Promise<{ success: boolean; user: UserAccount }> {
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const newUsername = `2026${randomSuffix}`;
    const dummyNik = `33240${Math.floor(10000000000 + Math.random() * 90000000000)}`;

    const newUser: UserAccount = {
      id: `usr-canva-${Date.now()}`,
      username: newUsername,
      password: 'password123',
      nik: dummyNik,
      fullName: data.fullName,
      schoolOrigin: data.schoolOrigin || 'SMP Negeri 1 Weleri',
      grade: data.grade || 'IX-A',
      gender: data.gender || 'L',
      birthDate: data.birthDate,
      role: 'student',
      examSubject: 'Matematika - Fase D (Numerasi)',
      avatarUrl: data.gender === 'L'
        ? 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80'
        : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
    };

    this.addUser(newUser);

    // Save to sync queue / trigger remote call
    const settings = this.getSettings();
    if (settings.appsScriptUrl && navigator.onLine) {
      try {
        await fetch(settings.appsScriptUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            action: 'saveCanvaAIData',
            data: {
              fullName: data.fullName,
              grade: data.grade,
              gender: data.gender,
              birthDate: data.birthDate,
              schoolOrigin: data.schoolOrigin
            }
          })
        });
      } catch (err) {
        console.warn('Queued Canva AI sync', err);
      }
    }

    return { success: true, user: newUser };
  }

  // Get Exam Submissions
  public getSubmissions(): ExamSubmission[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SUBMISSIONS);
      return data ? JSON.parse(data) : INITIAL_SUBMISSIONS;
    } catch {
      return INITIAL_SUBMISSIONS;
    }
  }

  // Calculate & Save Exam Submission
  public async calculateAndSaveExamSubmission(
    user: UserAccount,
    answers: Record<number, StudentAnswer>,
    durationSeconds: number
  ): Promise<ExamSubmission> {
    let correctCount = 0;
    let incorrectCount = 0;

    const domainTracker: Record<string, { total: number; correct: number }> = {
      'Bilangan': { total: 0, correct: 0 },
      'Aljabar': { total: 0, correct: 0 },
      'Geometri & Pengukuran': { total: 0, correct: 0 },
      'Data & Peluang': { total: 0, correct: 0 }
    };

    const cognitiveTracker: Record<string, { total: number; correct: number }> = {};

    EXAM_QUESTIONS.forEach(q => {
      if (!domainTracker[q.domain]) domainTracker[q.domain] = { total: 0, correct: 0 };
      domainTracker[q.domain].total++;

      const cogKey = q.cognitiveLevel;
      if (!cognitiveTracker[cogKey]) cognitiveTracker[cogKey] = { total: 0, correct: 0 };
      cognitiveTracker[cogKey].total++;

      const studentAns = answers[q.id];
      let isCorrect = false;

      if (studentAns) {
        if (q.type === 'single') {
          if (studentAns.singleAnswer && studentAns.singleAnswer.trim().toUpperCase() === q.correctAnswerSingle?.trim().toUpperCase()) {
            isCorrect = true;
          }
        } else if (q.type === 'multiple') {
          const studentArr = (studentAns.multipleAnswer || []).map((s: string) => s.trim().toUpperCase()).sort();
          const correctArr = (q.correctAnswerMultiple || []).map((s: string) => s.trim().toUpperCase()).sort();
          if (studentArr.length === correctArr.length && studentArr.every((val: string, idx: number) => val === correctArr[idx])) {
            isCorrect = true;
          }
        } else if (q.type === 'true_false') {
          const studentTf = studentAns.trueFalseAnswer || {};
          const allCorrect = (q.trueFalseStatements || []).every(stmt => studentTf[stmt.id] === stmt.correctValue);
          if (allCorrect && (q.trueFalseStatements || []).length > 0) {
            isCorrect = true;
          }
        } else if (q.type === 'short_answer') {
          const studentShort = (studentAns.shortAnswer || '').toString().trim().toLowerCase().replace(/\s+/g, '');
          if (Array.isArray(q.correctShortAnswer)) {
            isCorrect = q.correctShortAnswer.some(ans => ans.toString().trim().toLowerCase().replace(/\s+/g, '') === studentShort);
          } else if (q.correctShortAnswer) {
            isCorrect = q.correctShortAnswer.toString().trim().toLowerCase().replace(/\s+/g, '') === studentShort;
          }
        }
      }

      if (isCorrect) {
        correctCount++;
        domainTracker[q.domain].correct++;
        cognitiveTracker[q.cognitiveLevel].correct++;
      } else {
        incorrectCount++;
      }
    });

    const totalQuestions = EXAM_QUESTIONS.length;
    const finalScore = Number(((correctCount / totalQuestions) * 100).toFixed(1));
    const settings = this.getSettings();
    const passed = finalScore >= (settings.kkmScore || 75);

    const domainScores: Record<string, { total: number; correct: number; percentage: number }> = {};
    Object.keys(domainTracker).forEach(d => {
      const item = domainTracker[d];
      domainScores[d] = {
        total: item.total,
        correct: item.correct,
        percentage: item.total > 0 ? Number(((item.correct / item.total) * 100).toFixed(1)) : 0
      };
    });

    const cognitiveScores: Record<string, { total: number; correct: number; percentage: number }> = {};
    Object.keys(cognitiveTracker).forEach(c => {
      const item = cognitiveTracker[c];
      cognitiveScores[c] = {
        total: item.total,
        correct: item.correct,
        percentage: item.total > 0 ? Number(((item.correct / item.total) * 100).toFixed(1)) : 0
      };
    });

    const submission: ExamSubmission = {
      id: `sub-${Date.now()}`,
      studentNik: user.nik,
      studentName: user.fullName,
      schoolOrigin: user.schoolOrigin,
      grade: user.grade,
      gender: user.gender,
      examSubject: user.examSubject || 'Matematika - Fase D (Numerasi)',
      startedAt: new Date(Date.now() - durationSeconds * 1000).toLocaleString('id-ID'),
      submittedAt: new Date().toLocaleString('id-ID'),
      durationSeconds,
      answers,
      totalScore: finalScore,
      maxScore: 100,
      percentageScore: finalScore,
      correctCount,
      incorrectCount,
      passed,
      domainScores: domainScores as any,
      cognitiveScores,
      syncedToSheets: false
    };

    await this.saveSubmission(submission);
    return submission;
  }

  // Save Exam Submission (Auto save & sync to Google Sheets)
  public async saveSubmission(submission: ExamSubmission): Promise<{ success: boolean; synced: boolean }> {
    const submissions = this.getSubmissions();
    submissions.unshift(submission);
    localStorage.setItem(STORAGE_KEYS.SUBMISSIONS, JSON.stringify(submissions));

    const settings = this.getSettings();
    let synced = false;

    if (settings.appsScriptUrl && navigator.onLine) {
      try {
        const answersMap: Record<number, string> = {};
        Object.keys(submission.answers).forEach(qId => {
          const ans = submission.answers[Number(qId)];
          if (ans.type === 'single') answersMap[Number(qId)] = ans.singleAnswer || '-';
          else if (ans.type === 'multiple') answersMap[Number(qId)] = (ans.multipleAnswer || []).join(';');
          else if (ans.type === 'true_false') answersMap[Number(qId)] = JSON.stringify(ans.trueFalseAnswer || {});
          else if (ans.type === 'short_answer') answersMap[Number(qId)] = ans.shortAnswer || '-';
        });

        const payload = {
          action: 'saveExamResult',
          data: {
            nik: submission.studentNik,
            name: submission.studentName,
            school: submission.schoolOrigin,
            grade: submission.grade,
            gender: submission.gender,
            subject: submission.examSubject,
            durationSeconds: submission.durationSeconds,
            finalScore: submission.totalScore,
            correctCount: submission.correctCount,
            incorrectCount: submission.incorrectCount,
            answers: answersMap
          }
        };

        const res = await fetch(settings.appsScriptUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload)
        });

        if (res.ok) {
          synced = true;
          submission.syncedToSheets = true;
          submission.syncTimestamp = new Date().toLocaleString('id-ID');
          localStorage.setItem(STORAGE_KEYS.SUBMISSIONS, JSON.stringify(submissions));
        }
      } catch (err) {
        console.warn('Offline: Submission queued for background sync', err);
        this.addToQueue(submission);
      }
    } else {
      this.addToQueue(submission);
    }

    return { success: true, synced };
  }

  // Queue Management
  private addToQueue(item: ExamSubmission): void {
    const queue = this.getSyncQueue();
    queue.push(item);
    localStorage.setItem(STORAGE_KEYS.QUEUE, JSON.stringify(queue));
  }

  public getSyncQueue(): ExamSubmission[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.QUEUE);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  // Calculate School-based Analysis
  public getSchoolAnalysis(): SchoolAnalysis[] {
    const submissions = this.getSubmissions();
    const settings = this.getSettings();
    const kkm = settings.kkmScore || 75;

    const schoolGroups: Record<string, ExamSubmission[]> = {};

    submissions.forEach(sub => {
      const school = sub.schoolOrigin || 'Sekolah Lain';
      if (!schoolGroups[school]) {
        schoolGroups[school] = [];
      }
      schoolGroups[school].push(sub);
    });

    const analysisList: SchoolAnalysis[] = Object.keys(schoolGroups).map(schoolName => {
      const list = schoolGroups[schoolName];
      const count = list.length;
      const scores = list.map(s => s.totalScore);
      const totalScore = scores.reduce((acc, v) => acc + v, 0);
      const avg = count > 0 ? Number((totalScore / count).toFixed(1)) : 0;
      const max = Math.max(...scores, 0);
      const min = Math.min(...scores, 0);
      const passedCount = list.filter(s => s.totalScore >= kkm).length;
      const passRate = count > 0 ? Number(((passedCount / count) * 100).toFixed(1)) : 0;

      const domainAverages: Record<string, number> = {
        'Bilangan': 0,
        'Aljabar': 0,
        'Geometri & Pengukuran': 0,
        'Data & Peluang': 0
      };

      list.forEach(sub => {
        if (sub.domainScores) {
          Object.entries(sub.domainScores).forEach(([dom, scoreObj]) => {
            domainAverages[dom] = (domainAverages[dom] || 0) + (scoreObj.percentage || 0);
          });
        }
      });

      Object.keys(domainAverages).forEach(dom => {
        domainAverages[dom] = count > 0 ? Number((domainAverages[dom] / count).toFixed(1)) : 0;
      });

      const cognitiveAverages: Record<string, number> = {
        'L1 (Knowing)': 0,
        'L2 (Applying)': 0,
        'L3 (Reasoning)': 0
      };

      list.forEach(sub => {
        if (sub.cognitiveScores) {
          Object.entries(sub.cognitiveScores).forEach(([cog, scoreObj]) => {
            cognitiveAverages[cog] = (cognitiveAverages[cog] || 0) + (scoreObj.percentage || 0);
          });
        }
      });

      Object.keys(cognitiveAverages).forEach(cog => {
        cognitiveAverages[cog] = count > 0 ? Number((cognitiveAverages[cog] / count).toFixed(1)) : 0;
      });

      return {
        schoolName,
        totalStudents: count,
        averageScore: avg,
        highestScore: max,
        lowestScore: min,
        passingRate: passRate,
        domainAverages: domainAverages as any,
        cognitiveAverages
      };
    });

    return analysisList.sort((a, b) => b.averageScore - a.averageScore);
  }

  // Export CSV Helper
  public exportSubmissionsToCSV(): void {
    const submissions = this.getSubmissions();
    const headers = [
      'ID', 'NIK', 'Nama Peserta', 'Asal Sekolah', 'Kelas', 'Jenis Kelamin',
      'Mata Ujian', 'Waktu Mulai', 'Waktu Selesai', 'Durasi (Detik)', 'Total Skor', 'Status', 'Sync Spreadsheet'
    ];

    const rows = submissions.map(s => [
      s.id,
      `"${s.studentNik}"`,
      `"${s.studentName}"`,
      `"${s.schoolOrigin}"`,
      `"${s.grade}"`,
      `"${s.gender}"`,
      `"${s.examSubject}"`,
      `"${s.startedAt}"`,
      `"${s.submittedAt}"`,
      s.durationSeconds,
      s.totalScore,
      s.passed ? 'LULUS' : 'REMIDI',
      s.syncedToSheets ? 'TERHUBUNG' : 'LOKAL'
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + 
      [headers.join(','), ...rows.map(e => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Hasil_Ujian_CBT_ANBK_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  // Export Users CSV Helper (Format NIK, Nama, JK, Mata Ujian)
  public exportUsersToCSV(): void {
    const users = this.getUsers().filter(u => u.role === 'student');
    const headers = ['NIK', 'Nama Peserta', 'Jenis Kelamin', 'Mata Ujian', 'Asal Sekolah', 'Kelas', 'Username', 'Password'];

    const rows = users.map(u => [
      `"${u.nik}"`,
      `"${u.fullName}"`,
      `"${u.gender === 'L' ? 'Laki-laki' : 'Perempuan'}"`,
      `"${u.examSubject || 'Matematika - Fase D'}"`,
      `"${u.schoolOrigin}"`,
      `"${u.grade}"`,
      `"${u.username}"`,
      `"${u.password || 'password123'}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' +
      [headers.join(','), ...rows.map(e => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Data_Siswa_CBT_ANBK_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}

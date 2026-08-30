export const GOOGLE_APPS_SCRIPT_CODE = `/**
 * =========================================================================
 * CBT ANBK MATEMATIKA SMP FASE D - GOOGLE APPS SCRIPT BACKEND
 * =========================================================================
 * File: Code.gs
 * Description: API Gateway & Data Storage for CBT ANBK Examination System
 * Features:
 *  1. User Authentication (Sheet: UserLogin)
 *  2. Exam Submission & Scoring (Sheet: JawabanUjian)
 *  3. Canva AI Data Ingestion (Sheet: CanvaAI_Peserta)
 *  4. Direct CSV Export Link & Endpoint (?action=exportCsv)
 *  5. School-based Exam Analytics (?action=getSchoolAnalytics)
 *  6. Connection Health Check Ping (?action=ping)
 * =========================================================================
 */

// Spreadsheet Sheets Configuration
const SPREADSHEET_ID = ""; // Kosongkan jika script di-bind pada spreadsheet, atau isi ID Spreadsheet Anda
const SHEET_LOGIN = "UserLogin";
const SHEET_JAWABAN = "JawabanUjian";
const SHEET_CANVA = "CanvaAI_Peserta";
const SHEET_ANALISIS = "AnalisisSekolah";

/**
 * Mendapatkan Spreadsheet yang aktif
 */
function getTargetSpreadsheet() {
  if (SPREADSHEET_ID && SPREADSHEET_ID.trim() !== "") {
    return SpreadsheetApp.openById(SPREADSHEET_ID);
  }
  return SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.create("CBT_ANBK_Matematika_FaseD_Database");
}

/**
 * Handler HTTP GET: Health check, Ambil Data User, Export CSV, Analisis
 */
function doGet(e) {
  try {
    initDatabaseSheets();
    const action = (e && e.parameter && e.parameter.action) ? e.parameter.action : "ping";
    
    // 1. Connection Ping Test (Indikator Koneksi)
    if (action === "ping") {
      return jsonResponse({
        status: "success",
        connected: true,
        message: "Google Apps Script CBT ANBK Database Terhubung!",
        timestamp: new Date().toISOString(),
        serverTime: Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd HH:mm:ss")
      });
    }

    // 2. Export CSV Langsung via Link
    if (action === "exportCsv") {
      const targetSheetName = (e.parameter && e.parameter.sheet) ? e.parameter.sheet : SHEET_JAWABAN;
      return exportSheetToCsv(targetSheetName);
    }

    // 3. Ambil Semua User Login untuk Sinkronisasi
    if (action === "getUsers") {
      const ss = getTargetSpreadsheet();
      const sheet = ss.getSheetByName(SHEET_LOGIN);
      const data = sheet.getDataRange().getValues();
      const headers = data[0];
      const users = [];
      
      for (let i = 1; i < data.length; i++) {
        const row = data[i];
        if (row[0]) {
          users.push({
            username: String(row[0]),
            password: String(row[1]),
            nik: String(row[2]),
            fullName: String(row[3]),
            schoolOrigin: String(row[4]),
            grade: String(row[5]),
            gender: String(row[6]),
            role: String(row[7] || "student")
          });
        }
      }
      return jsonResponse({ status: "success", count: users.length, users: users });
    }

    // 4. Analisis Berdasarkan Asal Sekolah
    if (action === "getSchoolAnalytics") {
      const analytics = calculateSchoolAnalytics();
      return jsonResponse({ status: "success", analytics: analytics });
    }

    return jsonResponse({ status: "error", message: "Action not recognized" });
  } catch (error) {
    return jsonResponse({ status: "error", error: error.toString() });
  }
}

/**
 * Handler HTTP POST: Login Siswa, Simpan Jawaban, Data Canva AI
 */
function doPost(e) {
  try {
    initDatabaseSheets();
    const contents = e.postData ? e.postData.contents : "{}";
    const body = JSON.parse(contents);
    const action = body.action || "saveExamResult";

    // 1. Simpan Hasil Ujian Siswa (Sheet: JawabanUjian)
    if (action === "saveExamResult") {
      const result = saveExamResult(body.data);
      return jsonResponse({ status: "success", message: "Hasil ujian berhasil disimpan!", data: result });
    }

    // 2. Simpan Data Peserta dari Canva AI (Sheet: CanvaAI_Peserta & UserLogin)
    if (action === "saveCanvaAIData") {
      const result = saveCanvaAIParticipant(body.data);
      return jsonResponse({ status: "success", message: "Data Canva AI & Akun Siswa berhasil disimpan!", data: result });
    }

    // 3. Verifikasi Login Siswa
    if (action === "login") {
      const loginResult = verifyStudentLogin(body.username, body.password, body.schoolOrigin);
      return jsonResponse(loginResult);
    }

    return jsonResponse({ status: "error", message: "Unknown POST action: " + action });
  } catch (error) {
    return jsonResponse({ status: "error", error: error.toString() });
  }
}

/**
 * Inisialisasi Sheet & Header jika belum ada
 */
function initDatabaseSheets() {
  const ss = getTargetSpreadsheet();

  // Sheet 1: UserLogin
  let sheetLogin = ss.getSheetByName(SHEET_LOGIN);
  if (!sheetLogin) {
    sheetLogin = ss.insertSheet(SHEET_LOGIN);
    sheetLogin.appendRow(["Username", "Password", "NIK", "Nama Lengkap", "Asal Sekolah", "Kelas", "Jenis Kelamin", "Role"]);
    sheetLogin.getRange(1, 1, 1, 8).setBackground("#1E40AF").setFontColor("#FFFFFF").setFontWeight("bold");
    
    // Sample Data
    sheetLogin.appendRow(["20260101", "password123", "3324012908090001", "Ahmad Fauzan Rabbani", "SMP Negeri 1 Weleri", "IX-A", "L", "student"]);
    sheetLogin.appendRow(["20260102", "password123", "3324015809100002", "Siti Nur Aisyah", "SMP Negeri 1 Weleri", "IX-B", "P", "student"]);
    sheetLogin.appendRow(["admin", "admin123", "198507202010011008", "Administrator CBT ANBK", "Dinas Pendidikan", "Proktor", "L", "admin"]);
  }

  // Sheet 2: JawabanUjian (Dengan kolom 1-35)
  let sheetJawaban = ss.getSheetByName(SHEET_JAWABAN);
  if (!sheetJawaban) {
    sheetJawaban = ss.insertSheet(SHEET_JAWABAN);
    const header = [
      "Timestamp", "NIK", "Nama Peserta", "Asal Sekolah", "Kelas", "Jenis Kelamin",
      "Mata Ujian", "Durasi (Detik)", "Skor Akhir", "Jumlah Benar", "Jumlah Salah", "Status Kelulusan"
    ];
    // Tambahkan kolom untuk Jawaban Soal 1 s.d 35
    for (let i = 1; i <= 35; i++) {
      header.push("No_" + i);
    }
    sheetJawaban.appendRow(header);
    sheetJawaban.getRange(1, 1, 1, header.length).setBackground("#047857").setFontColor("#FFFFFF").setFontWeight("bold");
  }

  // Sheet 3: CanvaAI_Peserta
  let sheetCanva = ss.getSheetByName(SHEET_CANVA);
  if (!sheetCanva) {
    sheetCanva = ss.insertSheet(SHEET_CANVA);
    sheetCanva.appendRow(["Timestamp", "Nama Peserta", "Kelas", "Jenis Kelamin", "Tanggal Lahir", "Asal Sekolah", "Status Akun"]);
    sheetCanva.getRange(1, 1, 1, 7).setBackground("#7C3AED").setFontColor("#FFFFFF").setFontWeight("bold");
  }
}

/**
 * Menyimpan Hasil Ujian Siswa
 */
function saveExamResult(payload) {
  const ss = getTargetSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_JAWABAN);
  
  const timestamp = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd HH:mm:ss");
  const row = [
    timestamp,
    payload.nik || "-",
    payload.name || "-",
    payload.school || "-",
    payload.grade || "-",
    payload.gender || "-",
    payload.subject || "Matematika - Fase D",
    payload.durationSeconds || 0,
    payload.finalScore || 0,
    payload.correctCount || 0,
    payload.incorrectCount || 0,
    (payload.finalScore >= 75) ? "LULUS" : "REMIDI"
  ];

  // Masukkan jawaban tiap butir soal nomor 1-35
  const answers = payload.answers || {};
  for (let i = 1; i <= 35; i++) {
    const ans = answers[i] || "-";
    row.push(typeof ans === 'object' ? JSON.stringify(ans) : String(ans));
  }

  sheet.appendRow(row);
  return { saved: true, rowNumber: sheet.getLastRow() };
}

/**
 * Menyimpan Data Siswa dari Canva AI & Membuatkan Akun Login
 */
function saveCanvaAIParticipant(data) {
  const ss = getTargetSpreadsheet();
  const sheetCanva = ss.getSheetByName(SHEET_CANVA);
  const sheetLogin = ss.getSheetByName(SHEET_LOGIN);
  
  const timestamp = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd HH:mm:ss");
  
  // 1. Simpan ke CanvaAI_Peserta
  sheetCanva.appendRow([
    timestamp,
    data.fullName || "-",
    data.grade || "-",
    data.gender || "-",
    data.birthDate || "-",
    data.schoolOrigin || "SMP Negeri 1 Weleri",
    "AKTIF"
  ]);

  // 2. Generate Username & Password otomatis ke UserLogin
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const generatedUsername = "2026" + randomSuffix;
  const defaultPassword = "password123";
  const dummyNik = "33240" + Math.floor(10000000000 + Math.random() * 90000000000);

  sheetLogin.appendRow([
    generatedUsername,
    defaultPassword,
    dummyNik,
    data.fullName,
    data.schoolOrigin || "SMP Negeri 1 Weleri",
    data.grade,
    data.gender,
    "student"
  ]);

  return {
    success: true,
    username: generatedUsername,
    password: defaultPassword,
    nik: dummyNik
  };
}

/**
 * Verifikasi Login
 */
function verifyStudentLogin(username, password, schoolOrigin) {
  const ss = getTargetSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_LOGIN);
  const data = sheet.getDataRange().getValues();

  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    const u = String(row[0]).trim();
    const p = String(row[1]).trim();
    const s = String(row[4]).trim();

    if (u === String(username).trim() && p === String(password).trim()) {
      if (!schoolOrigin || s.toLowerCase() === String(schoolOrigin).trim().toLowerCase()) {
        return {
          status: "success",
          user: {
            username: u,
            nik: String(row[2]),
            fullName: String(row[3]),
            schoolOrigin: s,
            grade: String(row[5]),
            gender: String(row[6]),
            role: String(row[7] || "student")
          }
        };
      }
    }
  }

  return { status: "error", message: "Username, Password, atau Asal Sekolah tidak sesuai!" };
}

/**
 * Menghitung Analisis Ujian Berdasarkan Asal Sekolah
 */
function calculateSchoolAnalytics() {
  const ss = getTargetSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_JAWABAN);
  if (!sheet) return [];

  const data = sheet.getDataRange().getValues();
  if (data.length <= 1) return [];

  const schoolMap = {};

  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    const school = String(row[3] || "Tidak Terdaftar");
    const score = Number(row[8]) || 0;

    if (!schoolMap[school]) {
      schoolMap[school] = {
        schoolName: school,
        totalStudents: 0,
        totalScore: 0,
        highestScore: score,
        lowestScore: score,
        passedCount: 0
      };
    }

    const item = schoolMap[school];
    item.totalStudents += 1;
    item.totalScore += score;
    if (score > item.highestScore) item.highestScore = score;
    if (score < item.lowestScore) item.lowestScore = score;
    if (score >= 75) item.passedCount += 1;
  }

  const result = [];
  for (const key in schoolMap) {
    const s = schoolMap[key];
    result.push({
      schoolName: s.schoolName,
      totalStudents: s.totalStudents,
      averageScore: Number((s.totalScore / s.totalStudents).toFixed(1)),
      highestScore: s.highestScore,
      lowestScore: s.lowestScore,
      passingRate: Number(((s.passedCount / s.totalStudents) * 100).toFixed(1))
    });
  }

  return result;
}

/**
 * Export Sheet ke Format CSV
 */
function exportSheetToCsv(sheetName) {
  const ss = getTargetSpreadsheet();
  const sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    return ContentService.createTextOutput("Sheet not found").setMimeType(ContentService.MimeType.TEXT);
  }

  const data = sheet.getDataRange().getValues();
  let csv = "";
  for (let r = 0; r < data.length; r++) {
    const row = data[r];
    const escapedRow = row.map(cell => {
      let str = String(cell).replace(/"/g, '""');
      if (str.search(/("|,|\\n)/g) >= 0) {
        str = '"' + str + '"';
      }
      return str;
    });
    csv += escapedRow.join(",") + "\\r\\n";
  }

  return ContentService.createTextOutput(csv)
    .setMimeType(ContentService.MimeType.CSV)
    .downloadAsFile(sheetName + "_Export_" + Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyyMMdd_HHmm") + ".csv");
}

/**
 * Helper JSON Response
 */
function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
`;

export const APPS_SCRIPT_INSTRUCTIONS = [
  {
    step: 1,
    title: 'Buka Google Spreadsheet Baru',
    desc: 'Buka https://sheets.new pada browser Anda dan beri nama Spreadsheet, misalnya "Database CBT ANBK Matematika SMP".'
  },
  {
    step: 2,
    title: 'Buka Apps Script Editor',
    desc: 'Klik menu "Ekstensi" (Extensions) > pilih "Apps Script".'
  },
  {
    step: 3,
    title: 'Tempel Kode Code.gs',
    desc: 'Hapus kode bawaan di file Code.gs, lalu paste seluruh kode Google Apps Script di atas.'
  },
  {
    step: 4,
    title: 'Terapkan sebagai Aplikasi Web (Deploy as Web App)',
    desc: 'Klik tombol biru "Terapkan" (Deploy) > "Penerapan Baru" (New Deployment) > Pilih jenis "Aplikasi Web" (Web app).'
  },
  {
    step: 5,
    title: 'Atur Hak Akses ke "Siapa Saja" (Anyone)',
    desc: 'Pada kolom "Jalankan sebagai" (Execute as): pilih "Saya" (Me). Pada "Siapa yang memiliki akses" (Who has access): WAJIB pilih "Siapa saja" (Anyone).'
  },
  {
    step: 6,
    title: 'Salin URL Aplikasi Web ke Pengaturan CBT',
    desc: 'Klik Terapkan > Salin "URL Aplikasi Web" yang berakhiran /exec > Tempelkan URL tersebut ke tab Pengaturan Aplikasi ini!'
  }
];

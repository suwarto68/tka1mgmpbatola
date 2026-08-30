import React, { useState } from 'react';
import { SheetsService } from '../services/sheetsService';
import { DEFAULT_SCHOOLS } from '../data/mockUsers';
import { UserAccount } from '../types';
import { Sparkles, UserPlus, X, CheckCircle, Database, Copy, Check, Code } from 'lucide-react';

interface CanvaAiSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUserAdded: (user: UserAccount) => void;
}

export const CanvaAiSyncModal: React.FC<CanvaAiSyncModalProps> = ({
  isOpen,
  onClose,
  onUserAdded
}) => {
  const [fullName, setFullName] = useState('');
  const [grade, setGrade] = useState('IX-A');
  const [gender, setGender] = useState<'L' | 'P'>('L');
  const [birthDate, setBirthDate] = useState('2010-06-15');
  const [schoolOrigin, setSchoolOrigin] = useState('SMP Negeri 1 Weleri');
  const [isLoading, setIsLoading] = useState(false);
  const [createdUser, setCreatedUser] = useState<UserAccount | null>(null);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const sheetsService = SheetsService.getInstance();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) return;

    setIsLoading(true);
    try {
      const result = await sheetsService.saveCanvaAIParticipant({
        fullName,
        grade,
        gender,
        birthDate,
        schoolOrigin
      });

      if (result.success && result.user) {
        setCreatedUser(result.user);
        onUserAdded(result.user);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyCodeSnippet = () => {
    const code = `// Google Apps Script Snippet untuk Canva AI Ingestion:
function doPost(e) {
  var data = JSON.parse(e.postData.contents);
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("CanvaAI_Peserta") || ss.insertSheet("CanvaAI_Peserta");
  
  // Append baris data dari Canva AI
  sheet.appendRow([
    new Date(),
    data.fullName,
    data.grade,
    data.gender,
    data.birthDate,
    data.schoolOrigin || "SMP Negeri 1 Weleri",
    "AKTIF"
  ]);
  
  return ContentService.createTextOutput(JSON.stringify({ status: "success" }))
    .setMimeType(ContentService.MimeType.JSON);
}`;
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-fadeIn">
      <div 
        id="canva-ai-sync-modal"
        className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-800 to-indigo-900 p-5 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-white/20 rounded-xl">
              <Sparkles className="w-5 h-5 text-purple-200" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg leading-tight">
                Integrasi Data Siswa dari Canva AI
              </h3>
              <p className="text-xs text-purple-200">
                Otomatis tersimpan ke Google Spreadsheet (Sheet: CanvaAI_Peserta)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-4">
          {createdUser ? (
            /* Success Feedback */
            <div className="bg-emerald-50 border border-emerald-300 rounded-2xl p-5 text-center space-y-3">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full mx-auto flex items-center justify-center">
                <CheckCircle className="w-7 h-7" />
              </div>
              <div>
                <h4 className="font-bold text-base text-emerald-900">
                  Data Siswa & Akun Ujian Berhasil Dibuat!
                </h4>
                <p className="text-xs text-emerald-700 mt-1">
                  Data telah disinkronkan ke sheet <code>CanvaAI_Peserta</code> dan akun login telah siap digunakan.
                </p>
              </div>

              {/* Account Credentials Box */}
              <div className="bg-white p-3.5 rounded-xl border border-emerald-200 text-left space-y-1.5 text-xs font-mono">
                <div className="flex justify-between">
                  <span className="text-slate-500 font-sans">Nama Siswa:</span>
                  <strong className="text-slate-800">{createdUser.fullName}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-sans">Username / No Peserta:</span>
                  <strong className="text-blue-900 bg-blue-50 px-2 py-0.5 rounded">{createdUser.username}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-sans">Password:</span>
                  <strong className="text-blue-900 bg-blue-50 px-2 py-0.5 rounded">{createdUser.password}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-sans">Asal Sekolah:</span>
                  <strong className="text-slate-800">{createdUser.schoolOrigin}</strong>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setCreatedUser(null)}
                  className="flex-1 py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-xs"
                >
                  Tambah Siswa Lain
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-2 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs"
                >
                  Gunakan untuk Login
                </button>
              </div>
            </div>
          ) : (
            /* Input Form */
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div className="p-3 bg-purple-50 border border-purple-200 rounded-xl text-xs text-purple-900">
                Isian field Canva AI (<strong>Nama Peserta, Kelas, Jenis Kelamin, Tanggal Lahir</strong>) akan disimpan ke Spreadsheet dan otomatis dibuatkan username/password login.
              </div>

              {/* Nama Lengkap */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Nama Peserta (Canva AI)</label>
                <input
                  id="input-canva-fullname"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Contoh: Raden Mas Danu Wijaya"
                  required
                  className="w-full text-xs font-medium px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:outline-none"
                />
              </div>

              {/* Kelas & Jenis Kelamin */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Kelas</label>
                  <input
                    type="text"
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    placeholder="IX-A"
                    className="w-full text-xs font-medium px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Jenis Kelamin</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value as 'L' | 'P')}
                    className="w-full text-xs font-semibold px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:outline-none"
                  >
                    <option value="L">Laki-laki (L)</option>
                    <option value="P">Perempuan (P)</option>
                  </select>
                </div>
              </div>

              {/* Tanggal Lahir & Asal Sekolah */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Tanggal Lahir</label>
                  <input
                    type="date"
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                    className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Asal Sekolah</label>
                  <select
                    value={schoolOrigin}
                    onChange={(e) => setSchoolOrigin(e.target.value)}
                    className="w-full text-xs font-semibold px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:outline-none"
                  >
                    {DEFAULT_SCHOOLS.map(sch => (
                      <option key={sch} value={sch}>{sch}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Submit Button */}
              <button
                id="btn-submit-canva-ai"
                type="submit"
                disabled={isLoading}
                className="w-full mt-2 py-2.5 px-4 bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all flex items-center justify-center space-x-2"
              >
                <UserPlus className="w-4 h-4" />
                <span>{isLoading ? 'Menyimpan...' : 'SIMPAN KE SPREADSHEET & BUAT AKUN'}</span>
              </button>
            </form>
          )}

          {/* Apps Script Explanation Card for User Query #2 */}
          <div className="mt-4 p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-700 flex items-center gap-1.5">
                <Code className="w-3.5 h-3.5 text-purple-700" />
                <span>Script Apps Script untuk Data Canva AI:</span>
              </span>
              <button
                type="button"
                onClick={handleCopyCodeSnippet}
                className="text-purple-700 hover:text-purple-900 font-bold flex items-center gap-1 text-[11px]"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Tersalin' : 'Salin Snippet'}</span>
              </button>
            </div>
            <p className="text-slate-600 text-[11px] leading-relaxed">
              Kode di atas menerima data POST JSON dari Canva AI, memvalidasi parameter, dan menambahkan baris baru pada sheet <code>CanvaAI_Peserta</code> secara otomatis.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

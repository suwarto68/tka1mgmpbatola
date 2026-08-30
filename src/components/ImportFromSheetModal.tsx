import React, { useState } from 'react';
import { UserAccount, AppSettings } from '../types';
import { SheetsService } from '../services/sheetsService';
import { 
  FileSpreadsheet, 
  Download, 
  Upload, 
  CheckCircle, 
  AlertCircle, 
  X, 
  RefreshCw, 
  ExternalLink, 
  Copy, 
  Check, 
  HelpCircle, 
  Database,
  ArrowRight,
  Sparkles,
  Users
} from 'lucide-react';

interface ImportFromSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (newUsers: UserAccount[]) => void;
  currentSettings: AppSettings;
}

export const ImportFromSheetModal: React.FC<ImportFromSheetModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  currentSettings
}) => {
  const sheetsService = SheetsService.getInstance();

  // Initial spreadsheet / script URL from settings if available
  const initialUrl = currentSettings.appsScriptUrl || (currentSettings.spreadsheetId ? `https://docs.google.com/spreadsheets/d/${currentSettings.spreadsheetId}/edit` : '');

  const [sheetUrl, setSheetUrl] = useState(initialUrl);
  const [sheetName, setSheetName] = useState('UserLogin');
  const [importMode, setImportMode] = useState<'merge' | 'replace'>('merge');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  
  const [previewUsers, setPreviewUsers] = useState<UserAccount[]>([]);
  const [sourceType, setSourceType] = useState<'appscript' | 'sheet_csv' | 'gviz' | null>(null);
  const [showGuide, setShowGuide] = useState(false);
  const [copiedTemplate, setCopiedTemplate] = useState(false);

  if (!isOpen) return null;

  const handleFetchData = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setPreviewUsers([]);

    if (!sheetUrl.trim()) {
      setErrorMsg('Masukkan URL Google Spreadsheet atau Web App Apps Script terlebih dahulu');
      return;
    }

    setIsLoading(true);
    try {
      const result = await sheetsService.fetchUsersFromSpreadsheet(sheetUrl.trim(), sheetName.trim() || 'UserLogin');
      if (result.success && result.users.length > 0) {
        setPreviewUsers(result.users);
        setSourceType(result.source);
        setSuccessMsg(`Berhasil membaca ${result.users.length} akun peserta dari spreadsheet.`);
      } else {
        setErrorMsg('Tidak ada baris data siswa yang ditemukan pada spreadsheet.');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Gagal menarik data dari URL Spreadsheet.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveToDatabase = () => {
    if (previewUsers.length === 0) return;

    try {
      const result = sheetsService.saveImportedUsers(previewUsers, importMode);
      
      // Also update settings with spreadsheet URL if it was a new URL
      if (sheetUrl.includes('/spreadsheets/d/')) {
        const idMatch = sheetUrl.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
        if (idMatch && idMatch[1]) {
          sheetsService.saveSettings({
            ...currentSettings,
            spreadsheetId: idMatch[1]
          });
        }
      } else if (sheetUrl.includes('script.google.com')) {
        sheetsService.saveSettings({
          ...currentSettings,
          appsScriptUrl: sheetUrl
        });
      }

      onSuccess(sheetsService.getUsers());
      onClose();
    } catch (err: any) {
      setErrorMsg(`Gagal menyimpan data: ${err.message}`);
    }
  };

  const handleCopyTemplate = () => {
    const header = "Username,Password,Nama Lengkap,NIK,Asal Sekolah,Kelas,Jenis Kelamin,Role\n20261001,pass123,Ahmad Fauzi,3324010101080001,SMP Negeri 1 Weleri,IX-A,L,student\n20261002,pass123,Siti Rahmawati,3324010101080002,SMP Negeri 1 Weleri,IX-A,P,student";
    navigator.clipboard.writeText(header);
    setCopiedTemplate(true);
    setTimeout(() => setCopiedTemplate(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-6">
        
        {/* Header */}
        <div className="bg-[#0B3B60] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center">
              <FileSpreadsheet className="w-6 h-6 text-emerald-300" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg">Tarik Data Pengguna dari Spreadsheet</h3>
              <p className="text-xs text-blue-200">
                Hubungkan dan impor data login siswa langsung dari Link URL Google Spreadsheet
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-300 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          
          {/* Input Form */}
          <form onSubmit={handleFetchData} className="space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-800 flex items-center justify-between">
                <span>Link URL Google Spreadsheet atau Web App Apps Script:</span>
                <button
                  type="button"
                  onClick={() => setShowGuide(!showGuide)}
                  className="text-blue-700 hover:text-blue-900 text-[11px] font-semibold flex items-center gap-1"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>{showGuide ? 'Tutup Panduan' : 'Lihat Format Kolom'}</span>
                </button>
              </label>
              <input
                type="text"
                value={sheetUrl}
                onChange={(e) => setSheetUrl(e.target.value)}
                placeholder="Contoh: https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/edit"
                className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-mono text-slate-900 focus:ring-2 focus:ring-blue-600 focus:outline-none"
              />
              <p className="text-[11px] text-slate-500">
                Bisa berupa link URL share Google Spreadsheet (Edit/View) atau link Web App Apps Script (<code className="text-slate-700">/exec</code>).
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Nama Tab Sheet:
                </label>
                <input
                  type="text"
                  value={sheetName}
                  onChange={(e) => setSheetName(e.target.value)}
                  placeholder="UserLogin"
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-medium text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                />
              </div>

              <div className="pt-5">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-2.5 px-4 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl text-xs shadow flex items-center justify-center space-x-2 transition-colors disabled:opacity-50"
                >
                  {isLoading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Sedang Menarik Data...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      <span>Tarik & Pratinjau Data Siswa</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>

          {/* Guide Dropdown */}
          {showGuide && (
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-xs space-y-3 text-blue-950">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-blue-900 flex items-center gap-1.5">
                  <Database className="w-4 h-4 text-blue-700" />
                  Format Kolom Google Spreadsheet (Sheet: UserLogin)
                </h4>
                <button
                  type="button"
                  onClick={handleCopyTemplate}
                  className="px-2.5 py-1 bg-white text-blue-800 hover:bg-blue-100 rounded-lg font-semibold text-[11px] border border-blue-300 flex items-center gap-1 shadow-sm"
                >
                  {copiedTemplate ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedTemplate ? 'Tersalin!' : 'Salin Header CSV'}</span>
                </button>
              </div>

              <div className="overflow-x-auto bg-white rounded-lg border border-blue-200 p-2 font-mono text-[11px]">
                <table className="min-w-full divide-y divide-blue-100 text-left">
                  <thead className="bg-blue-100/70 font-bold text-blue-900">
                    <tr>
                      <th className="p-1.5">Username</th>
                      <th className="p-1.5">Password</th>
                      <th className="p-1.5">Nama Lengkap</th>
                      <th className="p-1.5">NIK</th>
                      <th className="p-1.5">Asal Sekolah</th>
                      <th className="p-1.5">Kelas</th>
                      <th className="p-1.5">Jenis Kelamin</th>
                      <th className="p-1.5">Role</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-blue-50 text-slate-700">
                    <tr>
                      <td className="p-1.5">20261001</td>
                      <td className="p-1.5">pass123</td>
                      <td className="p-1.5">Ahmad Fauzi</td>
                      <td className="p-1.5">3324010101080001</td>
                      <td className="p-1.5">SMP Negeri 1 Weleri</td>
                      <td className="p-1.5">IX-A</td>
                      <td className="p-1.5">L</td>
                      <td className="p-1.5">student</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="text-[11px] text-blue-800 space-y-1">
                <p>💡 <strong>Tips Akses:</strong> Pada Google Spreadsheet, klik menu <strong>Bagikan (Share)</strong> ➔ Ubah Akses Umum menjadi <strong>"Siapa saja yang memiliki link"</strong> dengan peran <strong>Pelihat (Viewer)</strong> agar sistem dapat menarik data tanpa kendala izin.</p>
              </div>
            </div>
          )}

          {/* Feedback messages */}
          {errorMsg && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Gagal Menarik Data</p>
                <p>{errorMsg}</p>
              </div>
            </div>
          )}

          {successMsg && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="font-semibold">{successMsg}</span>
            </div>
          )}

          {/* Preview Section */}
          {previewUsers.length > 0 && (
            <div className="space-y-3 pt-2">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-100 p-3 rounded-xl border border-slate-200">
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4 text-blue-700" />
                  <span className="text-xs font-bold text-slate-800">
                    Pratinjau Data Siswa ({previewUsers.length} Peserta)
                  </span>
                </div>

                <div className="flex items-center space-x-4 text-xs">
                  <span className="text-slate-600 font-semibold">Mode Impor:</span>
                  <label className="flex items-center space-x-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="importMode"
                      checked={importMode === 'merge'}
                      onChange={() => setImportMode('merge')}
                      className="text-blue-600"
                    />
                    <span className="text-slate-700">Gabungkan (Merge & Update)</span>
                  </label>
                  <label className="flex items-center space-x-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="importMode"
                      checked={importMode === 'replace'}
                      onChange={() => setImportMode('replace')}
                      className="text-blue-600"
                    />
                    <span className="text-slate-700">Ganti Semua (Replace)</span>
                  </label>
                </div>
              </div>

              {/* Table Preview */}
              <div className="overflow-x-auto border border-slate-200 rounded-xl max-h-56">
                <table className="min-w-full text-xs text-left divide-y divide-slate-200">
                  <thead className="bg-slate-100 text-slate-700 font-bold sticky top-0">
                    <tr>
                      <th className="px-3 py-2">No</th>
                      <th className="px-3 py-2">Nama Lengkap</th>
                      <th className="px-3 py-2">NIK</th>
                      <th className="px-3 py-2">Username</th>
                      <th className="px-3 py-2">Password</th>
                      <th className="px-3 py-2">Asal Sekolah</th>
                      <th className="px-3 py-2">Kelas</th>
                      <th className="px-3 py-2">JK</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {previewUsers.slice(0, 15).map((u, i) => (
                      <tr key={u.id} className="hover:bg-slate-50">
                        <td className="px-3 py-1.5 text-slate-500 font-mono">{i + 1}</td>
                        <td className="px-3 py-1.5 font-bold text-slate-800">{u.fullName}</td>
                        <td className="px-3 py-1.5 font-mono text-slate-600">{u.nik}</td>
                        <td className="px-3 py-1.5 font-mono text-blue-800 bg-blue-50/50">{u.username}</td>
                        <td className="px-3 py-1.5 font-mono text-slate-500">{u.password}</td>
                        <td className="px-3 py-1.5 text-slate-700">{u.schoolOrigin}</td>
                        <td className="px-3 py-1.5 text-slate-600">{u.grade}</td>
                        <td className="px-3 py-1.5 text-slate-600">{u.gender}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {previewUsers.length > 15 && (
                <p className="text-[11px] text-slate-500 text-center italic">
                  Menampilkan 15 dari total {previewUsers.length} baris siswa yang siap diimpor.
                </p>
              )}
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 font-semibold rounded-xl text-xs transition-colors"
          >
            Batal
          </button>

          <button
            type="button"
            onClick={handleSaveToDatabase}
            disabled={previewUsers.length === 0}
            className="px-5 py-2.5 bg-[#0B3B60] hover:bg-[#072740] text-white font-bold rounded-xl text-xs shadow-md transition-all flex items-center space-x-2 disabled:opacity-50"
          >
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            <span>Simpan {previewUsers.length > 0 ? `${previewUsers.length} Siswa ` : ''}ke Database CBT</span>
          </button>
        </div>

      </div>
    </div>
  );
};

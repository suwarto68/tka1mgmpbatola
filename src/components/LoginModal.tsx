import React, { useState, useEffect } from 'react';
import { UserAccount, ConnectionStatus } from '../types';
import { DEFAULT_SCHOOLS } from '../data/mockUsers';
import { SheetsService } from '../services/sheetsService';
import { LogIn, KeyRound, Building2, UserCircle, ShieldCheck, AlertCircle, Sparkles, Check, Database, RefreshCw, Key } from 'lucide-react';

interface LoginModalProps {
  onLoginSuccess: (user: UserAccount) => void;
  connectionStatus?: ConnectionStatus;
  onRefreshConnection?: () => void;
  onOpenCanvaSync: () => void;
  onOpenDiscussion: () => void;
  onOpenAdmin: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  onLoginSuccess,
  connectionStatus,
  onRefreshConnection,
  onOpenCanvaSync,
  onOpenDiscussion,
  onOpenAdmin
}) => {
  const sheetsService = SheetsService.getInstance();
  const [availableSchools, setAvailableSchools] = useState<string[]>(() => sheetsService.getAvailableSchools());
  
  const [username, setUsername] = useState('20260101');
  const [password, setPassword] = useState('password123');
  const [schoolOrigin, setSchoolOrigin] = useState<string>(() => {
    const schools = sheetsService.getAvailableSchools();
    return schools.length > 0 ? schools[0] : 'SMP Negeri 1 Weleri';
  });
  const [tokenInput, setTokenInput] = useState('ANBK-SMP-2026');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Synchronize dynamic school origins from database (e.g. after pulling sheet data)
  useEffect(() => {
    const freshSchools = sheetsService.getAvailableSchools();
    setAvailableSchools(freshSchools);
    if (freshSchools.length > 0 && !freshSchools.includes(schoolOrigin) && schoolOrigin !== 'Dinas Pendidikan & Pusmendik') {
      setSchoolOrigin(freshSchools[0]);
    }
  }, [connectionStatus?.lastChecked]);

  const isSheetsConnected = connectionStatus?.sheetsConnected ?? false;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!username.trim() || !password.trim()) {
      setErrorMessage('Harap masukkan Username dan Password!');
      return;
    }

    setIsLoading(true);
    try {
      const result = await sheetsService.verifyLogin(username, password, schoolOrigin);
      if (result.success && result.user) {
        onLoginSuccess(result.user);
      } else {
        setErrorMessage(result.message || 'Login gagal! Periksa kembali Username, Password, dan Asal Sekolah.');
      }
    } catch {
      setErrorMessage('Terjadi kendala saat memverifikasi data login.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickFill = (userType: 'student1' | 'student2' | 'student3' | 'admin') => {
    setErrorMessage(null);
    if (userType === 'student1') {
      setUsername('20260101');
      setPassword('password123');
      setSchoolOrigin('SMP Negeri 1 Weleri');
    } else if (userType === 'student2') {
      setUsername('20260102');
      setPassword('password123');
      setSchoolOrigin('SMP Negeri 1 Weleri');
    } else if (userType === 'student3') {
      setUsername('20260201');
      setPassword('password123');
      setSchoolOrigin('SMP Negeri 1 Wonosari');
    } else if (userType === 'admin') {
      setUsername('admin');
      setPassword('admin123');
      setSchoolOrigin('Dinas Pendidikan & Pusmendik');
    }
  };

  return (
    <div id="cbt-login-view" className="min-h-[calc(100vh-60px)] flex flex-col items-center justify-center p-4 bg-gradient-to-b from-slate-100 to-slate-200">
      {/* Top ANBK Title Banner */}
      <div className="w-full max-w-md text-center mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-900 rounded-full text-xs font-semibold mb-2 border border-blue-200">
          <ShieldCheck className="w-3.5 h-3.5 text-blue-700" />
          <span>Sistem Asesmen Nasional Berbasis Komputer</span>
        </div>
        <h2 className="text-2xl font-black text-slate-800 tracking-tight">
          CBT ANBK MATEMATIKA
        </h2>
        <p className="text-xs text-slate-600 font-medium">
          Tes Kemampuan Akademik (TKA Numerasi) SMP/MTs Fase D
        </p>
      </div>

      {/* Main Login Card with White Background & Shadow */}
      <div id="cbt-login-box" className="w-full max-w-md bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden">
        {/* Card Header with Blue Gradient */}
        <div className="bg-gradient-to-r from-[#0B3B60] to-[#144A7E] p-5 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-white p-1.5 rounded-lg shadow-sm">
              <img 
                src="https://ibb.co.com/S4095CCm" 
                alt="Logo Sekolah CBT" 
                className="w-10 h-10 object-contain"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>
            <div>
              <h3 className="font-bold text-base leading-tight">Konfirmasi Masuk Peserta</h3>
              <p className="text-xs text-blue-200">Masukkan akun terdaftar pada lembar data</p>
            </div>
          </div>

          <div className="text-right">
            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-blue-900/60 rounded text-blue-200 border border-blue-400/20">
              TA 2026/2027
            </span>
          </div>
        </div>

        {/* Database Connection Indicator Ribbon */}
        <div className={`px-4 py-2 text-xs flex items-center justify-between border-b ${
          isSheetsConnected 
            ? 'bg-emerald-50 text-emerald-800 border-emerald-200' 
            : 'bg-amber-50 text-amber-900 border-amber-200'
        }`}>
          <div className="flex items-center space-x-1.5 font-medium">
            <Database className={`w-3.5 h-3.5 ${isSheetsConnected ? 'text-emerald-600' : 'text-amber-600'}`} />
            <span>Database: {isSheetsConnected ? 'Google Spreadsheet Aktif' : 'Penyimpanan Lokal'}</span>
          </div>
          {onRefreshConnection && (
            <button 
              type="button" 
              onClick={onRefreshConnection}
              className="text-[11px] underline hover:opacity-80 flex items-center gap-1 font-semibold"
              title="Cek ulang status koneksi Google Apps Script"
            >
              <RefreshCw className="w-3 h-3" /> Cek Koneksi
            </button>
          )}
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="p-6 space-y-4">
          {errorMessage && (
            <div id="login-error-alert" className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-800 flex items-start space-x-2 animate-shake">
              <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="font-bold">Gagal Masuk: </strong>
                <span>{errorMessage}</span>
              </div>
            </div>
          )}

          {/* Asal Sekolah */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-blue-700" />
              <span>Asal Sekolah</span>
            </label>
            <div className="relative">
              <select
                id="input-school-origin"
                value={schoolOrigin}
                onChange={(e) => setSchoolOrigin(e.target.value)}
                className="w-full text-xs font-semibold px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none text-slate-800"
              >
                {availableSchools.map((sch) => (
                  <option key={sch} value={sch}>
                    {sch}
                  </option>
                ))}
                <option value="Dinas Pendidikan & Pusmendik">Dinas Pendidikan & Pusmendik (Admin)</option>
              </select>
            </div>
          </div>

          {/* Username */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <UserCircle className="w-3.5 h-3.5 text-blue-700" />
              <span>Username / Nomor Peserta (dari UserLogin)</span>
            </label>
            <input
              id="input-username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Contoh: 20260101"
              required
              className="w-full text-xs font-mono font-medium px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none text-slate-800"
            />
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <KeyRound className="w-3.5 h-3.5 text-blue-700" />
              <span>Password</span>
            </label>
            <input
              id="input-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full text-xs font-mono px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none text-slate-800"
            />
          </div>

          {/* Token Ujian (Default CBT ANBK) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Key className="w-3.5 h-3.5 text-amber-600" />
                <span>Token Ujian (Diberikan Proktor)</span>
              </label>
              <span className="text-[10px] text-emerald-700 font-bold bg-emerald-100 px-1.5 py-0.5 rounded">
                VALID
              </span>
            </div>
            <input
              id="input-exam-token"
              type="text"
              value={tokenInput}
              onChange={(e) => setTokenInput(e.target.value.toUpperCase())}
              className="w-full text-xs font-mono font-bold tracking-widest px-3 py-2 bg-amber-50/50 border border-amber-300 rounded-lg text-slate-800 uppercase focus:ring-2 focus:ring-amber-500 focus:outline-none"
            />
          </div>

          {/* Submit Button */}
          <button
            id="btn-login-submit"
            type="submit"
            disabled={isLoading}
            className="w-full mt-2 bg-[#0B3B60] hover:bg-[#082944] text-white font-bold py-2.5 px-4 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2 text-sm disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Memverifikasi Akun...</span>
              </>
            ) : (
              <>
                <LogIn className="w-4 h-4" />
                <span>MASUK KE RUANG UJIAN</span>
              </>
            )}
          </button>
        </form>

        {/* Quick Demo Fill & Canva AI Shortcut Buttons */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-3">
          <div className="text-[11px] font-bold text-slate-600 uppercase tracking-wider flex items-center justify-between">
            <span>Pilih Akun Demo Pengujian:</span>
            <button
              onClick={onOpenCanvaSync}
              className="text-purple-700 hover:text-purple-900 font-bold flex items-center gap-1 text-[11px]"
              title="Isi Data Siswa dari Canva AI"
            >
              <Sparkles className="w-3 h-3 text-purple-600" /> Input Canva AI
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              type="button"
              id="demo-student-1"
              onClick={() => handleQuickFill('student1')}
              className="p-2 text-left bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-300 rounded-lg transition-colors shadow-xs"
            >
              <div className="font-bold text-slate-800 truncate">Ahmad Fauzan</div>
              <div className="text-[10px] text-slate-500 truncate">SMPN 1 Weleri (IX-A)</div>
            </button>

            <button
              type="button"
              id="demo-student-2"
              onClick={() => handleQuickFill('student2')}
              className="p-2 text-left bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-300 rounded-lg transition-colors shadow-xs"
            >
              <div className="font-bold text-slate-800 truncate">Siti Nur Aisyah</div>
              <div className="text-[10px] text-slate-500 truncate">SMPN 1 Weleri (IX-B)</div>
            </button>

            <button
              type="button"
              id="demo-student-3"
              onClick={() => handleQuickFill('student3')}
              className="p-2 text-left bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-300 rounded-lg transition-colors shadow-xs"
            >
              <div className="font-bold text-slate-800 truncate">Bima Satria</div>
              <div className="text-[10px] text-slate-500 truncate">SMPN 1 Wonosari (IX-1)</div>
            </button>

            <button
              type="button"
              id="demo-admin-login"
              onClick={() => handleQuickFill('admin')}
              className="p-2 text-left bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-lg transition-colors shadow-xs"
            >
              <div className="font-bold text-amber-900 truncate">Admin / Proktor</div>
              <div className="text-[10px] text-amber-700 truncate">admin / admin123</div>
            </button>
          </div>

          {/* Locked Discussion & Admin Shortcut Links */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-xs">
            <button
              type="button"
              onClick={onOpenDiscussion}
              className="text-slate-600 hover:text-blue-700 font-semibold flex items-center gap-1 text-[11px]"
            >
              <KeyRound className="w-3 h-3 text-amber-500" />
              <span>Buka Pembahasan Soal</span>
            </button>

            <button
              type="button"
              onClick={onOpenAdmin}
              className="text-blue-700 hover:underline font-bold text-[11px]"
            >
              Panel Proktor & Database →
            </button>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="text-center text-xs text-slate-500 mt-6">
        <p>© 2026 CBT Asesmen Nasional • Terintegrasi Google Spreadsheet & Apps Script</p>
      </div>
    </div>
  );
};

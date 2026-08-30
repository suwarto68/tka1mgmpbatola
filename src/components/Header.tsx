import React from 'react';
import { UserAccount, ConnectionStatus } from '../types';
import { Clock, LogOut, User, CheckCircle2, AlertCircle, Wifi, WifiOff, RefreshCw, ZoomIn, ZoomOut } from 'lucide-react';

interface HeaderProps {
  user?: UserAccount | null;
  currentUser?: UserAccount | null;
  timeRemainingSeconds?: number;
  onLogout: () => void;
  onOpenQuestionNav?: () => void;
  isExamMode?: boolean;
  connectionStatus?: ConnectionStatus;
  fontSize: 'small' | 'medium' | 'large';
  setFontSize?: (size: 'small' | 'medium' | 'large') => void;
  onChangeFontSize?: (size: 'small' | 'medium' | 'large') => void;
  onOpenDiscussion?: () => void;
  onOpenAdmin?: () => void;
  onRefreshConnection?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  user,
  currentUser,
  timeRemainingSeconds,
  onLogout,
  onOpenQuestionNav,
  isExamMode = false,
  connectionStatus,
  fontSize,
  setFontSize,
  onChangeFontSize,
  onOpenDiscussion,
  onOpenAdmin,
  onRefreshConnection
}) => {
  const activeUser = user || currentUser;
  const setFont = setFontSize || onChangeFontSize || (() => {});

  // Format Timer
  const formatTime = (seconds?: number) => {
    if (seconds === undefined) return '--:--:--';
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const isTimeLow = (timeRemainingSeconds || 0) < 600 && (timeRemainingSeconds || 0) > 0; // < 10 mins
  const isConnected = connectionStatus?.sheetsConnected ?? false;

  return (
    <header id="cbt-main-header" className="bg-[#0B3B60] text-white shadow-md select-none sticky top-0 z-40">
      {/* Top Banner Ribbon */}
      <div className="bg-[#072740] px-4 py-1 flex items-center justify-between text-xs border-b border-blue-900/50">
        <div className="flex items-center space-x-3">
          <span className="font-semibold tracking-wider text-amber-400">PUSMENDIK - BSKAP KEMENDIKBUDRISTEK</span>
          <span className="hidden md:inline text-blue-200">|</span>
          <span className="hidden md:inline text-blue-200">CBT ANBK MATEMATIKA FASE D (SMP/MTs)</span>
        </div>

        {/* Connection Status Pill */}
        <div className="flex items-center space-x-2">
          {connectionStatus && (
            <div 
              id="header-connection-status"
              className={`flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium transition-all ${
                isConnected 
                  ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/40'
                  : 'bg-amber-950/80 text-amber-300 border border-amber-500/40'
              }`}
              title={connectionStatus.message || 'Status Koneksi'}
            >
              {isConnected ? (
                <>
                  <Wifi className="w-3 h-3 text-emerald-400" />
                  <span className="hidden sm:inline">Spreadsheet Terhubung</span>
                  <span className="sm:hidden">Online</span>
                </>
              ) : (
                <>
                  <WifiOff className="w-3 h-3 text-amber-400" />
                  <span className="hidden sm:inline">Mode Lokal (Offline Sync)</span>
                  <span className="sm:hidden">Lokal</span>
                </>
              )}
            </div>
          )}

          {/* Quick Access Menu for Admin / Pembahasan */}
          {activeUser?.role === 'admin' ? (
            <button
              id="header-btn-admin-active"
              onClick={onOpenAdmin}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-2 py-0.5 rounded text-[11px] transition-colors"
            >
              Panel Admin
            </button>
          ) : (
            <button
              id="header-btn-kunci-pembahasan"
              onClick={onOpenDiscussion}
              className="text-amber-300 hover:text-amber-200 underline text-[11px] ml-2"
              title="Kunci & Pembahasan Soal"
            >
              Kunci Pembahasan [🔒]
            </button>
          )}
        </div>
      </div>

      {/* Main Header Body */}
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between">
        {/* Left: Application Logo & Institution Info */}
        <div className="flex items-center space-x-3">
          <div className="relative flex items-center justify-center bg-white p-1 rounded shadow-sm">
            {/* Logo image with fallback graphic */}
            <img 
              id="cbt-app-logo"
              src="https://ibb.co.com/S4095CCm" 
              alt="Logo CBT ANBK" 
              onError={(e) => {
                // Fallback to official ANBK education SVG badge if direct ibb link requires proxy
                (e.target as HTMLElement).style.display = 'none';
                const parent = (e.target as HTMLElement).parentElement;
                if (parent && !parent.querySelector('.logo-fallback')) {
                  const fallback = document.createElement('div');
                  fallback.className = 'logo-fallback flex items-center justify-center w-9 h-9 bg-blue-700 text-white font-black text-sm rounded';
                  fallback.innerText = 'CBT';
                  parent.appendChild(fallback);
                }
              }}
              className="h-9 w-auto max-w-[120px] object-contain rounded"
            />
          </div>

          <div>
            <h1 className="text-base sm:text-lg font-bold tracking-tight leading-tight flex items-center gap-2">
              <span>CBT ASESMEN NASIONAL</span>
              <span className="text-xs font-semibold px-2 py-0.5 bg-blue-700/60 rounded border border-blue-400/30 text-blue-100 hidden sm:inline-block">
                FASE D SMP
              </span>
            </h1>
            <p className="text-xs text-blue-200 leading-none mt-0.5">
              {activeUser ? activeUser.schoolOrigin : 'Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi'}
            </p>
          </div>
        </div>

        {/* Center: Exam Timer (if exam in progress) */}
        {isExamMode && timeRemainingSeconds !== undefined && (
          <div id="cbt-timer-container" className="hidden sm:flex flex-col items-center justify-center bg-[#072740] px-4 py-1.5 rounded-lg border border-blue-800 shadow-inner">
            <span className="text-[10px] uppercase font-bold text-blue-300 tracking-wider flex items-center gap-1">
              <Clock className="w-3 h-3 text-amber-400" /> Sisa Waktu Ujian
            </span>
            <div className={`font-mono text-xl sm:text-2xl font-black tracking-widest ${isTimeLow ? 'text-rose-400 animate-pulse' : 'text-amber-300'}`}>
              {formatTime(timeRemainingSeconds)}
            </div>
          </div>
        )}

        {/* Right: Font Controls, Student Photo, Logout */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          {/* Font Resizer */}
          {isExamMode && (
            <div className="flex items-center bg-[#072740] p-1 rounded-md border border-blue-900/60 space-x-1">
              <button
                id="btn-font-small"
                onClick={() => setFont('small')}
                className={`px-2 py-1 text-xs font-bold rounded ${fontSize === 'small' ? 'bg-blue-600 text-white' : 'text-blue-300 hover:text-white'}`}
                title="Ukuran Huruf Kecil"
              >
                A-
              </button>
              <button
                id="btn-font-medium"
                onClick={() => setFont('medium')}
                className={`px-2 py-1 text-xs font-bold rounded ${fontSize === 'medium' ? 'bg-blue-600 text-white' : 'text-blue-300 hover:text-white'}`}
                title="Ukuran Huruf Standar"
              >
                A
              </button>
              <button
                id="btn-font-large"
                onClick={() => setFont('large')}
                className={`px-2 py-1 text-xs font-bold rounded ${fontSize === 'large' ? 'bg-blue-600 text-white' : 'text-blue-300 hover:text-white'}`}
                title="Ukuran Huruf Besar"
              >
                A+
              </button>
            </div>
          )}

          {/* Question Navigator Button */}
          {isExamMode && onOpenQuestionNav && (
            <button
              id="btn-open-daftar-soal-header"
              onClick={onOpenQuestionNav}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-3 py-1.5 rounded text-xs sm:text-sm shadow flex items-center gap-1.5 transition-colors"
            >
              <span>DAFTAR SOAL</span>
            </button>
          )}

          {/* User Info / Profile Avatar */}
          {activeUser ? (
            <div className="flex items-center space-x-3 pl-2 border-l border-blue-800">
              <div className="hidden lg:block text-right leading-tight">
                <div className="font-semibold text-xs sm:text-sm text-white truncate max-w-[140px]">
                  {activeUser.fullName}
                </div>
                <div className="text-[11px] text-blue-200">
                  {activeUser.grade} • {activeUser.gender === 'L' ? 'Laki-laki' : 'Perempuan'}
                </div>
              </div>

              {/* Student Photo */}
              <div className="relative group">
                <img
                  id="user-avatar-photo"
                  src={activeUser.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
                  alt={activeUser.fullName}
                  className="w-9 h-9 rounded-full object-cover border-2 border-amber-400 shadow-sm"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=' + encodeURIComponent(activeUser.fullName) + '&background=1E40AF&color=fff';
                  }}
                />
              </div>

              {/* Logout Button */}
              <button
                id="btn-header-logout"
                onClick={onLogout}
                className="bg-rose-600 hover:bg-rose-700 text-white p-2 rounded-md transition-colors shadow"
                title="Keluar / Logout Akun"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : null}
        </div>
      </div>

      {/* Mobile Timer Bar (visible only when screen is small and in exam mode) */}
      {isExamMode && timeRemainingSeconds !== undefined && (
        <div className="sm:hidden bg-[#072740] px-4 py-1.5 flex items-center justify-between border-t border-blue-900 text-xs">
          <span className="text-blue-300 flex items-center gap-1 font-semibold">
            <Clock className="w-3.5 h-3.5 text-amber-400" /> Sisa Waktu:
          </span>
          <span className={`font-mono text-base font-black ${isTimeLow ? 'text-rose-400 animate-pulse' : 'text-amber-300'}`}>
            {formatTime(timeRemainingSeconds)}
          </span>
        </div>
      )}
    </header>
  );
};

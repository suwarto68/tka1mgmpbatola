import React from 'react';
import { ExamSubmission } from '../types';
import { Award, CheckCircle2, XCircle, Clock, BookOpen, KeyRound, Building2, User, Database, ArrowRight, Share2, Printer } from 'lucide-react';

interface ExamResultViewProps {
  submission: ExamSubmission;
  onOpenDiscussion: () => void;
  onLogout: () => void;
}

export const ExamResultView: React.FC<ExamResultViewProps> = ({
  submission,
  onOpenDiscussion,
  onLogout
}) => {
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins} menit ${secs} detik`;
  };

  return (
    <div id="cbt-result-view" className="min-h-[calc(100vh-80px)] bg-slate-100 py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Top Success Banner */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          <div className={`p-6 text-white text-center ${
            submission.passed ? 'bg-gradient-to-r from-blue-800 to-indigo-900' : 'bg-gradient-to-r from-amber-700 to-amber-900'
          }`}>
            <div className="inline-flex items-center justify-center p-3 bg-white/10 rounded-full mb-3 backdrop-blur-xs">
              <Award className="w-10 h-10 text-amber-300" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-1">
              TES ASESMEN NASIONAL SELESAI
            </h2>
            <p className="text-xs sm:text-sm text-blue-200">
              Jawaban Anda telah tersimpan secara resmi di Google Spreadsheet Database (Sheet: JawabanUjian)
            </p>
          </div>

          {/* Student Profile & Main Score Bar */}
          <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Student Info Card */}
            <div className="md:col-span-7 space-y-3">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 bg-blue-100 text-blue-900 rounded-xl font-bold text-sm">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900 leading-tight">
                    {submission.studentName}
                  </h3>
                  <p className="text-xs text-slate-500 font-mono">
                    NIK: {submission.studentNik} • Kelas: {submission.grade} ({submission.gender === 'L' ? 'Laki-laki' : 'Perempuan'})
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs pt-2">
                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Asal Sekolah</span>
                  <strong className="text-slate-800 font-semibold truncate block">{submission.schoolOrigin}</strong>
                </div>

                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Waktu Pengerjaan</span>
                  <strong className="text-slate-800 font-semibold">{formatDuration(submission.durationSeconds)}</strong>
                </div>
              </div>

              {/* Sheets Sync Confirmation Badge */}
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between text-xs text-emerald-900">
                <div className="flex items-center space-x-2">
                  <Database className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Status Sync Spreadsheet: <strong>{submission.syncedToSheets ? 'Tersimpan & Terhubung' : 'Tersimpan di Cache Lokal'}</strong></span>
                </div>
                <span className="font-mono text-[11px] text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                  {submission.syncTimestamp || 'Live'}
                </span>
              </div>
            </div>

            {/* Score Big Display */}
            <div className="md:col-span-5 bg-gradient-to-b from-slate-50 to-slate-100 p-5 rounded-2xl border-2 border-slate-200 text-center flex flex-col items-center justify-center">
              <span className="text-xs uppercase font-bold text-slate-500 tracking-wider">
                Nilai Akhir Ujian (Skor)
              </span>
              <div className="text-5xl font-black text-blue-900 my-2 font-mono tracking-tight">
                {submission.totalScore.toFixed(1)}
              </div>
              
              <div className="flex items-center space-x-2 mt-1">
                <span className={`px-3 py-1 rounded-full text-xs font-black tracking-wide ${
                  submission.passed 
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' 
                    : 'bg-amber-100 text-amber-800 border border-amber-300'
                }`}>
                  {submission.passed ? 'MEMENUHI KKM (≥ 75)' : 'BELUM MEMENUHI KKM'}
                </span>
              </div>

              <div className="mt-3 text-xs text-slate-600 flex justify-center gap-4">
                <span className="text-emerald-700 font-bold">✓ Benar: {submission.correctCount}</span>
                <span className="text-rose-700 font-bold">✗ Salah: {submission.incorrectCount}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Breakdown per Domain & Cognitive Level */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Domain Breakdown */}
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
            <h4 className="font-bold text-slate-800 text-sm mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-blue-700" />
              <span>Capaian Berdasarkan Elemen Kisi-Kisi</span>
            </h4>

            <div className="space-y-3 text-xs">
              {Object.entries(submission.domainScores || {}).map(([domain, dataAny]) => {
                const data = dataAny as { total: number; correct: number; percentage: number };
                return (
                  <div key={domain} className="space-y-1">
                    <div className="flex justify-between font-semibold text-slate-700">
                      <span>{domain} ({data.total} Soal)</span>
                      <strong className="text-blue-900">{data.correct} / {data.total} ({data.percentage.toFixed(0)}%)</strong>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
                      <div
                        className="bg-blue-600 h-full rounded-full"
                        style={{ width: `${data.percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Cognitive Level Breakdown */}
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
            <h4 className="font-bold text-slate-800 text-sm mb-3 flex items-center gap-2">
              <Award className="w-4 h-4 text-purple-700" />
              <span>Capaian Tingkat Kognitif (TKA)</span>
            </h4>

            <div className="space-y-3 text-xs">
              {Object.entries(submission.cognitiveScores || {}).map(([level, dataAny]) => {
                const data = dataAny as { total: number; correct: number; percentage: number };
                return (
                  <div key={level} className="space-y-1">
                    <div className="flex justify-between font-semibold text-slate-700">
                      <span>{level} ({data.total} Soal)</span>
                      <strong className="text-purple-900">{data.correct} / {data.total} ({data.percentage.toFixed(0)}%)</strong>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
                      <div
                        className="bg-purple-600 h-full rounded-full"
                        style={{ width: `${data.percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Action Buttons: Unlock Discussion & Return */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h5 className="font-bold text-slate-800 text-sm">Pembahasan & Kunci Jawaban Lengkap</h5>
            <p className="text-xs text-slate-500">
              Akses pembahasan dan kunci jawaban 35 butir soal dilindungi kata sandi.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              id="btn-open-discussion-from-result"
              onClick={onOpenDiscussion}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2 rounded-lg text-xs sm:text-sm shadow flex items-center space-x-1.5 transition-colors"
            >
              <KeyRound className="w-4 h-4" />
              <span>BUKA PEMBAHASAN SOAL</span>
            </button>

            <button
              onClick={onLogout}
              className="bg-slate-800 hover:bg-slate-900 text-white font-bold px-4 py-2 rounded-lg text-xs sm:text-sm shadow transition-colors"
            >
              SELESAI & KELUAR
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Question, StudentAnswer } from '../types';
import { AlertTriangle, CheckCircle2, ShieldAlert, Clock, Database, Loader2 } from 'lucide-react';

interface ConfirmFinishModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  questions: Question[];
  answers: Record<number, StudentAnswer>;
  timeRemainingSeconds?: number;
  isSubmitting?: boolean;
}

export const ConfirmFinishModal: React.FC<ConfirmFinishModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  questions,
  answers,
  timeRemainingSeconds,
  isSubmitting = false
}) => {
  const [agreementChecked, setAgreementChecked] = useState(false);

  if (!isOpen) return null;

  // Counts
  let answeredCount = 0;
  let doubtfulCount = 0;
  let unansweredCount = 0;

  questions.forEach(q => {
    const ans = answers[q.id];
    if (!ans) {
      unansweredCount++;
      return;
    }
    if (ans.isDoubtful) {
      doubtfulCount++;
      return;
    }
    if (ans.type === 'single' && ans.singleAnswer) answeredCount++;
    else if (ans.type === 'multiple' && ans.multipleAnswer && ans.multipleAnswer.length > 0) answeredCount++;
    else if (ans.type === 'true_false' && ans.trueFalseAnswer && Object.keys(ans.trueFalseAnswer).length > 0) answeredCount++;
    else if (ans.type === 'short_answer' && ans.shortAnswer && ans.shortAnswer.trim() !== '') answeredCount++;
    else unansweredCount++;
  });

  const formatTimer = (secs?: number) => {
    if (!secs) return '00:00';
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m} menit ${s} detik`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-fadeIn">
      <div 
        id="cbt-confirm-finish-modal"
        className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
      >
        {/* Header */}
        <div className="bg-[#0B3B60] p-5 text-white flex items-center space-x-3">
          <div className="p-2 bg-amber-500/20 text-amber-300 rounded-lg border border-amber-400/30">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-lg leading-tight">Konfirmasi Selesai Ujian</h3>
            <p className="text-xs text-blue-200">Asesmen Nasional CBT Matematika SMP</p>
          </div>
        </div>

        {/* Body Status */}
        <div className="p-6 space-y-4">
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            Apakah Anda yakin ingin mengakhiri sesi tes ini? Jawaban Anda akan dihitung dan dikirim langsung ke database Google Spreadsheet.
          </p>

          {/* Status Breakdown Box */}
          <div className="grid grid-cols-3 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200 text-center">
            <div className="p-2 bg-white rounded-lg border border-slate-200 shadow-2xs">
              <span className="text-[10px] text-slate-500 block uppercase font-semibold">Sudah Dijawab</span>
              <strong className="text-emerald-700 text-base font-bold">{answeredCount}</strong>
            </div>

            <div className="p-2 bg-white rounded-lg border border-slate-200 shadow-2xs">
              <span className="text-[10px] text-slate-500 block uppercase font-semibold">Ragu-Ragu</span>
              <strong className={`text-base font-bold ${doubtfulCount > 0 ? 'text-amber-600' : 'text-slate-700'}`}>
                {doubtfulCount}
              </strong>
            </div>

            <div className="p-2 bg-white rounded-lg border border-slate-200 shadow-2xs">
              <span className="text-[10px] text-slate-500 block uppercase font-semibold">Belum Dijawab</span>
              <strong className={`text-base font-bold ${unansweredCount > 0 ? 'text-rose-600' : 'text-slate-700'}`}>
                {unansweredCount}
              </strong>
            </div>
          </div>

          {/* Remaining Time Notice */}
          <div className="flex items-center space-x-2 text-xs text-slate-600 bg-blue-50/70 p-2.5 rounded-lg border border-blue-200">
            <Clock className="w-4 h-4 text-blue-700 flex-shrink-0" />
            <span>Sisa waktu pengerjaan Anda: <strong>{formatTimer(timeRemainingSeconds)}</strong></span>
          </div>

          {/* Warnings if doubtful or unanswered */}
          {(doubtfulCount > 0 || unansweredCount > 0) && (
            <div className="p-3 bg-amber-50 border border-amber-300 rounded-lg text-xs text-amber-900 flex items-start space-x-2">
              <ShieldAlert className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <span>
                Peringatan: Masih ada <strong>{doubtfulCount} soal ragu-ragu</strong> dan <strong>{unansweredCount} soal belum dijawab</strong>. Jawaban kosong akan dinilai 0.
              </span>
            </div>
          )}

          {/* Step 2: Checkbox Agreement */}
          <div className="pt-2 border-t border-slate-200">
            <label className="flex items-start space-x-2.5 cursor-pointer bg-slate-50 p-3 rounded-xl border border-slate-300 hover:bg-slate-100 transition-colors">
              <input
                id="checkbox-confirm-finish"
                type="checkbox"
                checked={agreementChecked}
                onChange={(e) => setAgreementChecked(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500 mt-0.5 cursor-pointer"
              />
              <span className="text-xs font-semibold text-slate-800 leading-snug">
                Saya telah memeriksa kembali seluruh jawaban dan menyatakan selesai mengerjakan tes ini secara sadar dan mandiri.
              </span>
            </label>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="bg-slate-100 p-4 border-t border-slate-200 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="px-4 py-2 bg-white hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm rounded-lg border border-slate-300 transition-colors"
          >
            KEMBALI KE SOAL
          </button>

          <button
            id="btn-final-submit-exam"
            type="button"
            disabled={!agreementChecked || isSubmitting}
            onClick={onConfirm}
            className={`px-5 py-2.5 rounded-lg font-bold text-xs sm:text-sm text-white shadow-md flex items-center space-x-2 transition-all ${
              agreementChecked && !isSubmitting
                ? 'bg-emerald-600 hover:bg-emerald-700 active:scale-95'
                : 'bg-slate-400 cursor-not-allowed opacity-60'
            }`}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Menyimpan ke Spreadsheet...</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>YA, SELESAI & KUMPULKAN</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

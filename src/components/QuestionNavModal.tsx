import React from 'react';
import { Question, StudentAnswer } from '../types';
import { X, CheckCircle, HelpCircle, Circle } from 'lucide-react';

interface QuestionNavModalProps {
  isOpen: boolean;
  onClose: () => void;
  questions: Question[];
  currentIndex: number;
  answers: Record<number, StudentAnswer>;
  onSelectQuestion: (index: number) => void;
}

export const QuestionNavModal: React.FC<QuestionNavModalProps> = ({
  isOpen,
  onClose,
  questions,
  currentIndex,
  answers,
  onSelectQuestion
}) => {
  if (!isOpen) return null;

  // Helper to determine status
  const getStatus = (questionId: number) => {
    const ans = answers[questionId];
    if (!ans) return 'unanswered';
    if (ans.isDoubtful) return 'doubtful';

    if (ans.type === 'single' && ans.singleAnswer) return 'answered';
    if (ans.type === 'multiple' && ans.multipleAnswer && ans.multipleAnswer.length > 0) return 'answered';
    if (ans.type === 'true_false' && ans.trueFalseAnswer && Object.keys(ans.trueFalseAnswer).length > 0) return 'answered';
    if (ans.type === 'short_answer' && ans.shortAnswer && ans.shortAnswer.trim() !== '') return 'answered';

    return 'unanswered';
  };

  const answeredCount = questions.filter(q => getStatus(q.id) === 'answered').length;
  const doubtfulCount = questions.filter(q => getStatus(q.id) === 'doubtful').length;
  const unansweredCount = questions.filter(q => getStatus(q.id) === 'unanswered').length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div 
        id="cbt-daftar-soal-modal"
        className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Modal Header */}
        <div className="bg-[#0B3B60] px-5 py-4 text-white flex items-center justify-between">
          <div>
            <h3 className="font-bold text-base sm:text-lg leading-tight flex items-center gap-2">
              <span>DAFTAR NOMOR SOAL UJIAN</span>
            </h3>
            <p className="text-xs text-blue-200">Klik pada nomor untuk langsung berpindah soal</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-blue-900/60 hover:bg-blue-800 text-blue-200 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Status Legend Bar */}
        <div className="bg-slate-50 px-5 py-3 border-b border-slate-200 grid grid-cols-3 gap-2 text-xs">
          <div className="flex items-center space-x-2 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs">
            <div className="w-4 h-4 rounded bg-[#0B3B60] text-white flex items-center justify-center text-[10px] font-bold">✓</div>
            <div>
              <span className="text-slate-500 text-[10px] block leading-none">Sudah Dijawab</span>
              <strong className="text-slate-800 font-bold">{answeredCount} Soal</strong>
            </div>
          </div>

          <div className="flex items-center space-x-2 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs">
            <div className="w-4 h-4 rounded bg-[#EAB308] text-slate-900 flex items-center justify-center text-[10px] font-bold">?</div>
            <div>
              <span className="text-slate-500 text-[10px] block leading-none">Ragu-Ragu</span>
              <strong className="text-amber-800 font-bold">{doubtfulCount} Soal</strong>
            </div>
          </div>

          <div className="flex items-center space-x-2 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs">
            <div className="w-4 h-4 rounded bg-white border-2 border-slate-400 text-slate-600 flex items-center justify-center text-[10px] font-bold">○</div>
            <div>
              <span className="text-slate-500 text-[10px] block leading-none">Belum Dijawab</span>
              <strong className="text-slate-800 font-bold">{unansweredCount} Soal</strong>
            </div>
          </div>
        </div>

        {/* 35 Questions Grid (5 columns on mobile, 7 columns on desktop) */}
        <div className="p-5 overflow-y-auto flex-1">
          <div className="grid grid-cols-5 sm:grid-cols-7 gap-2.5 sm:gap-3">
            {questions.map((q, idx) => {
              const status = getStatus(q.id);
              const isCurrent = idx === currentIndex;

              // Styles based on status
              let bgClass = 'bg-white text-slate-700 border-2 border-slate-300 hover:border-blue-400';
              let badgeText = '';

              if (status === 'answered') {
                bgClass = 'bg-[#0B3B60] text-white border-2 border-[#0B3B60] hover:bg-[#144A7E]';
                // Show chosen option if single
                const ans = answers[q.id];
                if (ans?.type === 'single' && ans.singleAnswer) {
                  badgeText = ans.singleAnswer;
                } else if (ans?.type === 'short_answer' && ans.shortAnswer) {
                  badgeText = '⌨';
                } else {
                  badgeText = '✓';
                }
              } else if (status === 'doubtful') {
                bgClass = 'bg-[#EAB308] text-slate-950 border-2 border-amber-500 font-black hover:bg-yellow-400';
                badgeText = '?';
              }

              return (
                <button
                  key={q.id}
                  id={`btn-jump-to-q-${q.id}`}
                  onClick={() => {
                    onSelectQuestion(idx);
                    onClose();
                  }}
                  className={`relative p-2 sm:p-2.5 rounded-xl text-center flex flex-col items-center justify-center transition-all cursor-pointer ${bgClass} ${
                    isCurrent ? 'ring-4 ring-blue-400 ring-offset-2 scale-105 shadow-md' : 'shadow-2xs'
                  }`}
                >
                  <span className="text-xs sm:text-sm font-bold">{q.id}</span>
                  {badgeText && (
                    <span className="text-[10px] font-mono mt-0.5 opacity-90 block">
                      {badgeText}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-100 px-5 py-3 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs sm:text-sm rounded-lg transition-colors"
          >
            Tutup Daftar Soal
          </button>
        </div>
      </div>
    </div>
  );
};

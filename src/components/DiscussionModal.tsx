import React, { useState } from 'react';
import { Question } from '../types';
import { EXAM_QUESTIONS } from '../data/questions';
import { SvgDiagram } from './SvgDiagram';
import { Lock, Unlock, KeyRound, X, CheckCircle, HelpCircle, BookOpen, Search, Filter, Eye, EyeOff } from 'lucide-react';

interface DiscussionModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultPasswordSecret?: string;
}

export const DiscussionModal: React.FC<DiscussionModalProps> = ({
  isOpen,
  onClose,
  defaultPasswordSecret = 'ANBK2026'
}) => {
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [selectedQuestionIndex, setSelectedQuestionIndex] = useState(0);
  const [filterDomain, setFilterDomain] = useState<string>('all');

  if (!isOpen) return null;

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const cleanedInput = passwordInput.trim();
    // Accept [ANBK2026] or ANBK2026 or configured secret (case-insensitive)
    if (
      cleanedInput === '[ANBK2026]' ||
      cleanedInput === 'ANBK2026' ||
      cleanedInput.toLowerCase() === defaultPasswordSecret.toLowerCase() ||
      cleanedInput.toLowerCase() === `[${defaultPasswordSecret.toLowerCase()}]`
    ) {
      setIsUnlocked(true);
    } else {
      setErrorMsg('Password salah! Silakan periksa kembali kata sandi yang Anda masukkan.');
    }
  };

  const filteredQuestions = EXAM_QUESTIONS.filter(q => {
    if (filterDomain === 'all') return true;
    return q.domain === filterDomain;
  });

  const activeQuestion = filteredQuestions[selectedQuestionIndex] || filteredQuestions[0] || EXAM_QUESTIONS[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs animate-fadeIn">
      <div 
        id="cbt-discussion-modal"
        className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]"
      >
        {/* Header */}
        <div className="bg-[#0B3B60] px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-amber-500/20 text-amber-300 rounded-lg">
              {isUnlocked ? <Unlock className="w-5 h-5 text-emerald-400" /> : <Lock className="w-5 h-5 text-amber-400" />}
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg leading-tight">
                Kunci Jawaban & Pembahasan Lengkap 35 Soal
              </h3>
              <p className="text-xs text-blue-200">
                {isUnlocked ? 'Mode Guru / Pembahasan Aktif' : 'Akses Terkunci (Password Protected)'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-blue-900/60 hover:bg-blue-800 text-blue-200 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* CONTENT */}
        {!isUnlocked ? (
          /* Password Input Prompt */
          <div className="p-8 sm:p-12 flex flex-col items-center justify-center text-center space-y-5">
            <div className="w-16 h-16 bg-amber-100 text-amber-800 rounded-full flex items-center justify-center shadow-inner">
              <KeyRound className="w-8 h-8" />
            </div>

            <div className="max-w-md space-y-2">
              <h4 className="font-bold text-xl text-slate-800">
                Masukkan Password Pembahasan Soal
              </h4>
              <p className="text-xs text-slate-600">
                Kunci jawaban dan pembahasan step-by-step 35 soal TKA Matematika Fase D hanya dapat dibuka menggunakan kata sandi khusus.
              </p>
            </div>

            <form onSubmit={handleUnlock} className="w-full max-w-sm space-y-4">
              <div className="space-y-1 text-left">
                <label className="block text-xs font-semibold text-slate-700">
                  Kata Sandi Akses
                </label>
                <div className="relative">
                  <input
                    id="input-discussion-password"
                    type={showPassword ? 'text' : 'password'}
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="Masukkan password..."
                    autoFocus
                    className="w-full text-center text-sm font-mono font-bold tracking-widest pl-4 pr-11 py-3 bg-slate-50 border-2 border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1 rounded-md"
                    title={showPassword ? 'Sembunyikan password' : 'Lihat password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {errorMsg && (
                <div className="p-2.5 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-800 font-medium">
                  {errorMsg}
                </div>
              )}

              <button
                id="btn-unlock-discussion"
                type="submit"
                className="w-full py-3 px-4 bg-[#0B3B60] hover:bg-[#072740] text-white font-bold rounded-xl text-xs shadow-md transition-all flex items-center justify-center space-x-2"
              >
                <KeyRound className="w-4 h-4" />
                <span>Buka Pembahasan</span>
              </button>
            </form>
          </div>
        ) : (
          /* Unlocked Discussion Explorer */
          <div className="flex-1 overflow-hidden flex flex-col md:flex-row">
            {/* Sidebar Question List */}
            <div className="w-full md:w-64 bg-slate-50 border-r border-slate-200 p-3 overflow-y-auto flex-shrink-0">
              <div className="mb-3 space-y-1.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                  Filter Elemen Materi:
                </label>
                <select
                  value={filterDomain}
                  onChange={(e) => {
                    setFilterDomain(e.target.value);
                    setSelectedQuestionIndex(0);
                  }}
                  className="w-full text-xs font-semibold px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg"
                >
                  <option value="all">Semua Elemen (35 Soal)</option>
                  <option value="Bilangan">Bilangan (7 Soal)</option>
                  <option value="Aljabar">Aljabar (14 Soal)</option>
                  <option value="Geometri & Pengukuran">Geometri & Pengukuran (12 Soal)</option>
                  <option value="Data & Peluang">Data & Peluang (2 Soal)</option>
                </select>
              </div>

              <div className="space-y-1 max-h-[50vh] md:max-h-[70vh] overflow-y-auto pr-1">
                {filteredQuestions.map((q, idx) => (
                  <button
                    key={q.id}
                    onClick={() => setSelectedQuestionIndex(idx)}
                    className={`w-full text-left p-2 rounded-lg text-xs transition-all flex items-center justify-between ${
                      idx === selectedQuestionIndex
                        ? 'bg-[#0B3B60] text-white font-bold shadow-xs'
                        : 'bg-white hover:bg-blue-50 text-slate-700 border border-slate-200'
                    }`}
                  >
                    <div className="flex items-center space-x-1.5 truncate">
                      <span className="font-mono text-xs">#{q.id}</span>
                      <span className="truncate">{q.subDomain}</span>
                    </div>
                    <span className="text-[10px] opacity-80">{q.cognitiveLevel.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Main Question & Step-by-Step Explanation View */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4">
              {/* Question Meta Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 text-xs">
                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-1 bg-[#0B3B60] text-white font-bold rounded">
                    Soal Nomor {activeQuestion.id}
                  </span>
                  <span className="px-2 py-0.5 bg-blue-100 text-blue-900 font-semibold rounded">
                    {activeQuestion.domain} • {activeQuestion.subDomain}
                  </span>
                  <span className="px-2 py-0.5 bg-purple-100 text-purple-900 font-semibold rounded">
                    {activeQuestion.cognitiveLevel}
                  </span>
                </div>
                <span className="font-mono text-slate-400">Kode: {activeQuestion.code}</span>
              </div>

              {/* Stimulus */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                <h5 className="font-bold text-sm text-slate-900">{activeQuestion.stimulusTitle}</h5>
                <p className="text-xs text-slate-700 whitespace-pre-line leading-relaxed">
                  {activeQuestion.stimulusText}
                </p>
                {activeQuestion.stimulusSvgType && (
                  <SvgDiagram type={activeQuestion.stimulusSvgType} />
                )}
                <div className="pt-2 font-semibold text-xs text-slate-900 border-t border-slate-200">
                  Pertanyaan: {activeQuestion.questionPrompt}
                </div>
              </div>

              {/* Kunci Jawaban Resmi */}
              <div className="p-3 bg-emerald-50 border border-emerald-300 rounded-xl flex items-start space-x-2.5 text-xs text-emerald-950">
                <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="font-bold text-emerald-900 block mb-0.5">Kunci Jawaban Resmi:</strong>
                  {activeQuestion.type === 'single' && (
                    <span>Pilihan <strong>{activeQuestion.correctAnswerSingle}</strong> ({activeQuestion.options?.find(o => o.key === activeQuestion.correctAnswerSingle)?.text})</span>
                  )}
                  {activeQuestion.type === 'multiple' && (
                    <span>Pilihan <strong>{activeQuestion.correctAnswerMultiple?.join(', ')}</strong></span>
                  )}
                  {activeQuestion.type === 'true_false' && (
                    <div className="space-y-0.5 mt-1">
                      {activeQuestion.trueFalseStatements?.map((s, idx) => (
                        <div key={s.id}>
                          Pernyataan {idx + 1}: <strong>{s.correctValue ? 'BENAR' : 'SALAH'}</strong> ({s.statement})
                        </div>
                      ))}
                    </div>
                  )}
                  {activeQuestion.type === 'short_answer' && (
                    <span>Nilai: <strong>{Array.isArray(activeQuestion.correctShortAnswer) ? activeQuestion.correctShortAnswer.join(' atau ') : activeQuestion.correctShortAnswer}</strong></span>
                  )}
                </div>
              </div>

              {/* Pembahasan Step-by-Step Detail */}
              <div className="p-4 bg-blue-50/70 border border-blue-200 rounded-xl space-y-2">
                <h5 className="font-bold text-xs uppercase tracking-wider text-blue-900 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-blue-700" />
                  <span>Langkah Penyelesaian & Pembahasan Matematis:</span>
                </h5>
                <div className="text-xs text-slate-800 whitespace-pre-line leading-relaxed font-sans bg-white/60 p-3 rounded-lg border border-blue-100">
                  {activeQuestion.explanation}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="bg-slate-100 px-6 py-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi • Kisi-Kisi TKA Fase D</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-lg transition-colors"
          >
            Tutup Pembahasan
          </button>
        </div>
      </div>
    </div>
  );
};

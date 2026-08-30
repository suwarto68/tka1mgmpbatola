import React from 'react';
import { Question, StudentAnswer, UserAccount } from '../types';
import { SvgDiagram } from './SvgDiagram';
import { ArrowLeft, ArrowRight, HelpCircle, CheckSquare, ListOrdered, CheckCircle2, Award, ChevronRight } from 'lucide-react';

interface ExamScreenProps {
  user: UserAccount;
  questions: Question[];
  currentIndex: number;
  answers: Record<number, StudentAnswer>;
  onAnswerChange: (questionId: number, newAnswer: Partial<StudentAnswer>) => void;
  onPrev: () => void;
  onNext: () => void;
  onJumpToQuestion: (index: number) => void;
  onFinishExam: () => void;
  onOpenQuestionNav: () => void;
  fontSize: 'small' | 'medium' | 'large';
}

export const ExamScreen: React.FC<ExamScreenProps> = ({
  user,
  questions,
  currentIndex,
  answers,
  onAnswerChange,
  onPrev,
  onNext,
  onJumpToQuestion,
  onFinishExam,
  onOpenQuestionNav,
  fontSize
}) => {
  const currentQuestion = questions[currentIndex];
  const currentAnswer = answers[currentQuestion.id] || {
    questionId: currentQuestion.id,
    type: currentQuestion.type,
    isDoubtful: false
  };

  const isFirstQuestion = currentIndex === 0;
  const isLastQuestion = currentIndex === questions.length - 1;

  // Calculate Progress
  const answeredCount = Object.values(answers).filter((a: StudentAnswer) => {
    if (a.type === 'single') return !!a.singleAnswer;
    if (a.type === 'multiple') return (a.multipleAnswer && a.multipleAnswer.length > 0);
    if (a.type === 'true_false') return a.trueFalseAnswer && Object.keys(a.trueFalseAnswer).length > 0;
    if (a.type === 'short_answer') return !!a.shortAnswer && a.shortAnswer.trim() !== '';
    return false;
  }).length;

  const progressPercent = Math.round((answeredCount / questions.length) * 100);

  // Font size classes
  const textClass = fontSize === 'small' ? 'text-xs sm:text-sm leading-relaxed' : fontSize === 'large' ? 'text-base sm:text-lg leading-loose' : 'text-sm sm:text-base leading-normal';
  const headingClass = fontSize === 'small' ? 'text-sm font-bold' : fontSize === 'large' ? 'text-xl font-bold' : 'text-base font-bold';

  // Toggle Single Option
  const handleSelectSingle = (key: string) => {
    onAnswerChange(currentQuestion.id, {
      type: 'single',
      singleAnswer: key,
      answeredAt: new Date().toISOString()
    });
  };

  // Toggle Multiple Option (MCMA)
  const handleToggleMultiple = (key: string) => {
    const prev = currentAnswer.multipleAnswer || [];
    let updated: string[];
    if (prev.includes(key)) {
      updated = prev.filter(k => k !== key);
    } else {
      updated = [...prev, key];
    }
    onAnswerChange(currentQuestion.id, {
      type: 'multiple',
      multipleAnswer: updated,
      answeredAt: new Date().toISOString()
    });
  };

  // Toggle True/False Statement
  const handleSelectTrueFalse = (statementId: string, value: boolean) => {
    const prev = currentAnswer.trueFalseAnswer || {};
    const updated = { ...prev, [statementId]: value };
    onAnswerChange(currentQuestion.id, {
      type: 'true_false',
      trueFalseAnswer: updated,
      answeredAt: new Date().toISOString()
    });
  };

  // Handle Short Answer Input
  const handleShortAnswerChange = (val: string) => {
    onAnswerChange(currentQuestion.id, {
      type: 'short_answer',
      shortAnswer: val,
      answeredAt: new Date().toISOString()
    });
  };

  // Toggle Ragu-Ragu (Doubtful status)
  const handleToggleDoubtful = () => {
    onAnswerChange(currentQuestion.id, {
      isDoubtful: !currentAnswer.isDoubtful
    });
  };

  return (
    <div id="cbt-exam-workspace" className="min-h-[calc(100vh-100px)] flex flex-col bg-slate-100 pb-20 sm:pb-24">
      {/* Top Status & Progress Bar Strip */}
      <div className="bg-white border-b border-slate-200 shadow-xs px-4 py-2">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
          {/* Question Number Badge */}
          <div className="flex items-center space-x-2">
            <div className="bg-[#0B3B60] text-white px-3 py-1 rounded font-bold text-sm shadow-xs flex items-center gap-1.5">
              <span>SOAL NOMOR</span>
              <span className="text-amber-300 text-base">{currentQuestion.id}</span>
              <span className="text-blue-200">/ {questions.length}</span>
            </div>

            {/* Badges for Cognitive Level & Domain */}
            <span className="hidden sm:inline-block px-2.5 py-1 bg-blue-50 text-blue-800 font-semibold rounded border border-blue-200 text-xs">
              {currentQuestion.domain} • {currentQuestion.subDomain}
            </span>
            <span className={`px-2.5 py-1 rounded text-xs font-bold border shadow-2xs ${
              currentQuestion.cognitiveLevel.includes('1') || currentQuestion.cognitiveLevel.includes('Pemahaman') || currentQuestion.cognitiveLevel.includes('Knowing')
                ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                : currentQuestion.cognitiveLevel.includes('2') || currentQuestion.cognitiveLevel.includes('Aplikasi') || currentQuestion.cognitiveLevel.includes('Applying')
                ? 'bg-sky-50 text-sky-800 border-sky-300'
                : 'bg-purple-50 text-purple-800 border-purple-300'
            }`}>
              {currentQuestion.cognitiveLevel}
            </span>
          </div>

          {/* Progress bar counter */}
          <div className="flex items-center space-x-3">
            <div className="text-right">
              <span className="text-slate-600 font-semibold">Kemajuan: </span>
              <strong className="text-blue-900 font-bold">{answeredCount} dari {questions.length}</strong>
              <span className="text-slate-400"> ({progressPercent}%)</span>
            </div>
            <div className="w-28 sm:w-36 bg-slate-200 rounded-full h-2.5 overflow-hidden border border-slate-300">
              <div
                className="bg-blue-600 h-full transition-all duration-300 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Split Body: Left Stimulus, Right Answer Sheet */}
      <div className="max-w-7xl mx-auto w-full px-3 sm:px-4 py-4 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 h-full">
          
          {/* Left Column: Stimulus & Context Information */}
          <div id="pane-stimulus" className="lg:col-span-7 bg-white rounded-xl shadow-sm border border-slate-200 p-5 sm:p-6 overflow-y-auto flex flex-col justify-between">
            <div>
              {/* Question Type Notice Banner */}
              <div className="mb-3 flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <ListOrdered className="w-3.5 h-3.5 text-blue-600" />
                  {currentQuestion.type === 'single' && 'Pilihan Ganda (Pilih 1 Jawaban Benar)'}
                  {currentQuestion.type === 'multiple' && 'Pilihan Ganda Kompleks (Jawaban > 1)'}
                  {currentQuestion.type === 'true_false' && 'Kategori Benar - Salah (Pilih Pada Tiap Pernyataan)'}
                  {currentQuestion.type === 'short_answer' && 'Isian Singkat (Ketik Jawaban Angka/Teks)'}
                </span>
                <span className="text-xs text-slate-400 font-mono">ID: {currentQuestion.code}</span>
              </div>

              {/* Stimulus Title */}
              <h3 className={`${headingClass} text-slate-900 mb-3 text-[#0B3B60]`}>
                {currentQuestion.stimulusTitle}
              </h3>

              {/* Stimulus Paragraphs */}
              <div className={`${textClass} text-slate-800 whitespace-pre-line space-y-3 font-normal leading-relaxed text-justify`}>
                {currentQuestion.stimulusText}
              </div>

              {/* Optional Table Stimulus */}
              {currentQuestion.tableData && (
                <div className="my-4 overflow-x-auto border border-slate-300 rounded-lg shadow-2xs">
                  <table className="min-w-full text-xs sm:text-sm text-left divide-y divide-slate-200">
                    <thead className="bg-slate-100 text-slate-800 font-bold">
                      <tr>
                        {currentQuestion.tableData.headers.map((h, idx) => (
                          <th key={idx} className="px-3 py-2 border-r border-slate-200 last:border-r-0">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {currentQuestion.tableData.rows.map((row, rIdx) => (
                        <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-slate-50' : 'bg-white'}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="px-3 py-2 border-r border-slate-200 last:border-r-0 text-slate-700">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Optional SVG Diagram Stimulus */}
              {currentQuestion.stimulusSvgType && (
                <SvgDiagram type={currentQuestion.stimulusSvgType} />
              )}

              {/* Main Question Prompt */}
              <div className="mt-4 p-3.5 bg-blue-50/70 border-l-4 border-blue-700 rounded-r-lg">
                <p className={`${textClass} font-semibold text-slate-900`}>
                  {currentQuestion.questionPrompt}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Answer Sheet Options */}
          <div id="pane-answer-sheet" className="lg:col-span-5 bg-white rounded-xl shadow-sm border border-slate-200 p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200">
                <h4 className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
                  <CheckSquare className="w-4 h-4 text-blue-700" />
                  <span>LEMBAR PILIHAN JAWABAN</span>
                </h4>
                {currentAnswer.isDoubtful && (
                  <span className="px-2 py-0.5 bg-amber-100 text-amber-900 border border-amber-300 font-bold text-[11px] rounded flex items-center gap-1">
                    <HelpCircle className="w-3 h-3 text-amber-600" /> Status: Ragu-Ragu
                  </span>
                )}
              </div>

              {/* TYPE 1: Single Choice (Pilihan Ganda Biasa) */}
              {currentQuestion.type === 'single' && currentQuestion.options && (
                <div className="space-y-3">
                  {currentQuestion.options.map((opt) => {
                    const isSelected = currentAnswer.singleAnswer === opt.key;
                    return (
                      <button
                        key={opt.key}
                        id={`option-${currentQuestion.id}-${opt.key}`}
                        type="button"
                        onClick={() => handleSelectSingle(opt.key)}
                        className={`w-full p-3.5 text-left rounded-xl border transition-all flex items-start space-x-3 cursor-pointer ${
                          isSelected
                            ? 'bg-blue-50/90 border-blue-600 ring-2 ring-blue-600/30 text-blue-950 font-medium shadow-xs'
                            : 'bg-slate-50/60 border-slate-300 hover:border-blue-400 hover:bg-slate-100 text-slate-800'
                        }`}
                      >
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0 transition-colors ${
                            isSelected
                              ? 'bg-blue-700 text-white shadow-sm'
                              : 'bg-white text-slate-700 border border-slate-300'
                          }`}
                        >
                          {opt.key}
                        </div>
                        <div className={`${textClass} pt-0.5 text-slate-900`}>
                          {opt.text}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* TYPE 2: Multiple Choice (Pilihan Ganda Kompleks MCMA) */}
              {currentQuestion.type === 'multiple' && currentQuestion.options && (
                <div className="space-y-3">
                  <div className="text-xs text-blue-700 font-medium italic bg-blue-50 p-2 rounded border border-blue-200">
                    ℹ️ Anda dapat memilih lebih dari satu jawaban yang benar.
                  </div>
                  {currentQuestion.options.map((opt) => {
                    const isChecked = (currentAnswer.multipleAnswer || []).includes(opt.key);
                    return (
                      <button
                        key={opt.key}
                        id={`mcma-option-${currentQuestion.id}-${opt.key}`}
                        type="button"
                        onClick={() => handleToggleMultiple(opt.key)}
                        className={`w-full p-3.5 text-left rounded-xl border transition-all flex items-start space-x-3 cursor-pointer ${
                          isChecked
                            ? 'bg-blue-50/90 border-blue-600 ring-2 ring-blue-600/30 text-blue-950 font-medium shadow-xs'
                            : 'bg-slate-50/60 border-slate-300 hover:border-blue-400 hover:bg-slate-100 text-slate-800'
                        }`}
                      >
                        <div
                          className={`w-7 h-7 rounded-md flex items-center justify-center font-bold text-xs flex-shrink-0 transition-colors ${
                            isChecked
                              ? 'bg-blue-700 text-white shadow-sm'
                              : 'bg-white text-slate-700 border border-slate-300'
                          }`}
                        >
                          {isChecked ? '✓' : opt.key}
                        </div>
                        <div className={`${textClass} pt-0.5 text-slate-900`}>
                          {opt.text}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* TYPE 3: True / False Statements (Kategori Benar - Salah) */}
              {currentQuestion.type === 'true_false' && currentQuestion.trueFalseStatements && (
                <div className="space-y-4">
                  <div className="text-xs text-slate-600 italic">
                    Tentukan pilihan "Benar" atau "Salah" pada masing-masing pernyataan berikut:
                  </div>

                  <div className="border border-slate-300 rounded-xl overflow-hidden shadow-2xs">
                    <div className="grid grid-cols-12 bg-slate-100 p-2.5 text-xs font-bold text-slate-800 border-b border-slate-300">
                      <div className="col-span-8">Pernyataan</div>
                      <div className="col-span-2 text-center text-emerald-700">BENAR</div>
                      <div className="col-span-2 text-center text-rose-700">SALAH</div>
                    </div>

                    <div className="divide-y divide-slate-200">
                      {currentQuestion.trueFalseStatements.map((stmt, sIdx) => {
                        const currentVal = currentAnswer.trueFalseAnswer?.[stmt.id];
                        return (
                          <div key={stmt.id} className="grid grid-cols-12 p-3 items-center hover:bg-slate-50">
                            <div className="col-span-8 text-xs sm:text-sm text-slate-800 pr-2">
                              <span className="font-bold text-slate-500 mr-1">{sIdx + 1}.</span> {stmt.statement}
                            </div>

                            {/* Option Benar */}
                            <div className="col-span-2 flex justify-center">
                              <label className="cursor-pointer flex flex-col items-center">
                                <input
                                  type="radio"
                                  name={`tf-${stmt.id}`}
                                  checked={currentVal === true}
                                  onChange={() => handleSelectTrueFalse(stmt.id, true)}
                                  className="w-4 h-4 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                                />
                              </label>
                            </div>

                            {/* Option Salah */}
                            <div className="col-span-2 flex justify-center">
                              <label className="cursor-pointer flex flex-col items-center">
                                <input
                                  type="radio"
                                  name={`tf-${stmt.id}`}
                                  checked={currentVal === false}
                                  onChange={() => handleSelectTrueFalse(stmt.id, false)}
                                  className="w-4 h-4 text-rose-600 focus:ring-rose-500 cursor-pointer"
                                />
                              </label>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* TYPE 4: Short Answer (Isian Singkat) */}
              {currentQuestion.type === 'short_answer' && (
                <div className="space-y-4">
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900">
                    💡 Ketikkan nilai numerik atau jawaban singkat hasil perhitungan Anda pada kotak di bawah.
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700">Jawaban Anda:</label>
                    <input
                      id={`input-short-answer-${currentQuestion.id}`}
                      type="text"
                      value={currentAnswer.shortAnswer || ''}
                      onChange={(e) => handleShortAnswerChange(e.target.value)}
                      placeholder="Contoh: 150 atau 315000"
                      className="w-full text-base sm:text-lg font-mono font-bold px-4 py-3 bg-slate-50 border-2 border-blue-600/40 rounded-xl focus:border-blue-700 focus:ring-2 focus:ring-blue-500/20 focus:outline-none text-slate-900"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Quick Answer Summary in Right Pane */}
            <div className="mt-6 pt-4 border-t border-slate-200 text-xs text-slate-500 flex items-center justify-between">
              <span>Status Pengerjaan:</span>
              <span className={`font-bold px-2 py-0.5 rounded ${
                currentAnswer.singleAnswer || (currentAnswer.multipleAnswer && currentAnswer.multipleAnswer.length > 0) || (currentAnswer.trueFalseAnswer && Object.keys(currentAnswer.trueFalseAnswer).length > 0) || currentAnswer.shortAnswer
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-slate-100 text-slate-600'
              }`}>
                {currentAnswer.singleAnswer || (currentAnswer.multipleAnswer && currentAnswer.multipleAnswer.length > 0) || (currentAnswer.trueFalseAnswer && Object.keys(currentAnswer.trueFalseAnswer).length > 0) || currentAnswer.shortAnswer
                  ? '✓ Jawaban Terisi'
                  : '○ Belum Diisi'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* CBT Fixed Bottom Navigation Bar */}
      <nav id="cbt-bottom-nav-bar" className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-slate-300 shadow-2xl z-30 py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
          {/* 1. Merah: SOAL SEBELUMNYA */}
          <button
            id="btn-nav-prev-soal"
            type="button"
            onClick={onPrev}
            disabled={isFirstQuestion}
            className={`px-4 sm:px-6 py-2.5 rounded-lg font-bold text-xs sm:text-sm text-white shadow transition-all flex items-center space-x-1.5 ${
              isFirstQuestion
                ? 'bg-slate-300 cursor-not-allowed opacity-60 text-slate-600'
                : 'bg-[#DC2626] hover:bg-[#B91C1C] active:scale-95'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">SOAL SEBELUMNYA</span>
            <span className="sm:hidden">SEBELUMNYA</span>
          </button>

          {/* 2. Kuning: RAGU-RAGU */}
          <button
            id="btn-nav-ragu-ragu"
            type="button"
            onClick={handleToggleDoubtful}
            className={`px-4 sm:px-6 py-2.5 rounded-lg font-bold text-xs sm:text-sm shadow transition-all flex items-center space-x-2 border cursor-pointer ${
              currentAnswer.isDoubtful
                ? 'bg-[#EAB308] hover:bg-[#CA8A04] text-slate-950 border-amber-600 ring-2 ring-amber-400'
                : 'bg-[#FEF08A] hover:bg-[#FDE047] text-slate-900 border-amber-400'
            }`}
          >
            <input
              type="checkbox"
              checked={currentAnswer.isDoubtful}
              onChange={() => {}} // Handled by button click
              className="w-4 h-4 text-amber-600 rounded cursor-pointer pointer-events-none"
            />
            <span>RAGU-RAGU</span>
          </button>

          {/* 3. Biru: SOAL BERIKUTNYA / SELESAI TES */}
          {isLastQuestion ? (
            <button
              id="btn-nav-selesai-ujian"
              type="button"
              onClick={onFinishExam}
              className="px-5 sm:px-7 py-2.5 rounded-lg font-extrabold text-xs sm:text-sm text-white bg-emerald-600 hover:bg-emerald-700 active:scale-95 shadow-md flex items-center space-x-1.5 animate-pulse"
            >
              <span>SELESAI TES</span>
              <CheckCircle2 className="w-4 h-4 text-white" />
            </button>
          ) : (
            <button
              id="btn-nav-next-soal"
              type="button"
              onClick={onNext}
              className="px-4 sm:px-6 py-2.5 rounded-lg font-bold text-xs sm:text-sm text-white bg-[#1D4ED8] hover:bg-[#1E40AF] active:scale-95 shadow transition-all flex items-center space-x-1.5"
            >
              <span className="hidden sm:inline">SOAL BERIKUTNYA</span>
              <span className="sm:hidden">BERIKUTNYA</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </nav>
    </div>
  );
};

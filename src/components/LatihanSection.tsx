import { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Award,
  HelpCircle,
} from 'lucide-react';
import { EXERCISE_QUESTIONS } from '../data/siklusAirData';
import { ExerciseQuestionType } from '../types/learning';

interface LatihanSectionProps {
  onGoToKuis: () => void;
}

const TYPE_LABELS: Record<ExerciseQuestionType, string> = {
  pilihan_ganda: 'Pilihan Ganda',
  benar_salah: 'Benar atau Salah',
  lengkapi_kalimat: 'Melengkapi Kalimat',
};

export default function LatihanSection({ onGoToKuis }: LatihanSectionProps) {
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<string, string>
  >({});
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});

  const totalQuestions = EXERCISE_QUESTIONS.length;
  const checkedCount = Object.values(checkedMap).filter(Boolean).length;
  const correctCount = EXERCISE_QUESTIONS.filter(
    (q) => checkedMap[q.id] && selectedAnswers[q.id] === q.correctAnswer
  ).length;
  const progressPercent = Math.round((checkedCount / totalQuestions) * 100);

  const handleSelectOption = (questionId: string, option: string) => {
    if (checkedMap[questionId]) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: option,
    }));
  };

  const handleCheckAnswer = (questionId: string) => {
    if (!selectedAnswers[questionId]) return;
    setCheckedMap((prev) => ({
      ...prev,
      [questionId]: true,
    }));
  };

  const handleResetAll = () => {
    setSelectedAnswers({});
    setCheckedMap({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6 pb-8">
      <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-700">
              <span>Latihan Mandiri</span>
              <span aria-hidden="true">·</span>
              <span>{totalQuestions} Soal Bervariasi</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Latihan Soal Siklus Air
            </h1>
            <p className="text-sm sm:text-base text-slate-600">
              Pilih jawabanmu, lalu klik tombol{' '}
              <strong className="text-slate-900">Cek Jawaban</strong> untuk
              melihat pembahasan di setiap nomor.
            </p>
          </div>

          <button
            type="button"
            onClick={handleResetAll}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-colors cursor-pointer self-start md:self-auto whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Ulangi Latihan</span>
          </button>
        </div>

        <div className="pt-2 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
            <span className="text-slate-700 font-mono-num">
              Progres: {checkedCount} / {totalQuestions} soal dicek
            </span>
            <span className="text-emerald-700 font-mono-num">
              Jawaban Benar: {correctCount} dari {checkedCount}
            </span>
          </div>
          <div
            className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200"
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progres pengerjaan latihan soal"
          >
            <div
              className="h-full bg-sky-600 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </section>

      <div className="space-y-5">
        {EXERCISE_QUESTIONS.map((q, index) => {
          const chosen = selectedAnswers[q.id] ?? '';
          const isChecked = Boolean(checkedMap[q.id]);
          const isCorrect = isChecked && chosen === q.correctAnswer;

          return (
            <article
              key={q.id}
              className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                  <span className="font-mono-num text-sky-700">
                    Soal {index + 1}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{TYPE_LABELS[q.type]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{q.topic}</span>
                </div>

                {isChecked && (
                  <div
                    className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                      isCorrect ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        <span>Jawaban Benar</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Kurang Tepat</span>
                      </>
                    )}
                  </div>
                )}
              </div>

              {q.type === 'lengkapi_kalimat' ? (
                <div className="space-y-3">
                  <p className="text-sm font-medium text-slate-600">
                    {q.question}
                  </p>
                  <p className="text-base sm:text-lg font-semibold text-slate-900 leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-4">
                    {q.sentenceBefore}{' '}
                    <span
                      className={`inline-block min-w-[110px] px-3 py-0.5 mx-1 text-center rounded-lg border-b-2 font-bold ${
                        !chosen
                          ? 'bg-white border-sky-400 text-slate-400'
                          : isChecked
                          ? isCorrect
                            ? 'bg-emerald-100 border-emerald-600 text-emerald-900'
                            : 'bg-rose-100 border-rose-600 text-rose-900'
                          : 'bg-sky-100 border-sky-600 text-sky-900'
                      }`}
                    >
                      {chosen || '.........'}
                    </span>
                    {q.sentenceAfter}
                  </p>
                </div>
              ) : (
                <h2 className="font-display text-base sm:text-lg font-semibold text-slate-900 leading-snug">
                  {q.question}
                </h2>
              )}

              <div
                className={`grid gap-2.5 ${
                  q.type === 'benar_salah'
                    ? 'grid-cols-2'
                    : q.type === 'lengkapi_kalimat'
                    ? 'grid-cols-2 sm:grid-cols-4'
                    : 'grid-cols-1 sm:grid-cols-2'
                }`}
              >
                {q.options.map((option) => {
                  const isSelected = chosen === option;
                  const isOptionRight =
                    isChecked && option === q.correctAnswer;
                  const isOptionWrongSelected =
                    isChecked && isSelected && option !== q.correctAnswer;

                  let btnClass =
                    'bg-slate-50 border-slate-200 text-slate-800 hover:bg-sky-50 hover:border-sky-300';
                  if (isOptionRight) {
                    btnClass =
                      'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                  } else if (isOptionWrongSelected) {
                    btnClass =
                      'bg-rose-50 border-rose-400 text-rose-900 font-semibold';
                  } else if (isSelected) {
                    btnClass =
                      'bg-sky-600 border-sky-600 text-white font-semibold';
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={isChecked}
                      onClick={() => handleSelectOption(q.id, option)}
                      className={`min-h-[46px] px-4 py-3 rounded-xl border text-sm text-left transition-colors flex items-center justify-between gap-2 ${btnClass} ${
                        isChecked ? 'cursor-default' : 'cursor-pointer'
                      }`}
                    >
                      <span>{option}</span>
                      {isOptionRight && (
                        <CheckCircle2
                          className="w-4 h-4 text-emerald-600 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      {isOptionWrongSelected && (
                        <XCircle
                          className="w-4 h-4 text-rose-600 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {!isChecked ? (
                <div className="pt-1 flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">
                    {chosen
                      ? 'Sudah dipilih. Klik tombol untuk memeriksa jawaban.'
                      : 'Pilih salah satu jawaban di atas terlebih dahulu.'}
                  </span>
                  <button
                    type="button"
                    disabled={!chosen}
                    onClick={() => handleCheckAnswer(q.id)}
                    className="px-4 py-2.5 text-sm font-semibold rounded-xl bg-sky-600 hover:bg-sky-700 disabled:bg-slate-200 disabled:text-slate-500 text-white transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
                  >
                    Cek Jawaban
                  </button>
                </div>
              ) : (
                <div
                  aria-live="polite"
                  className={`p-4 rounded-xl border text-sm leading-relaxed space-y-1 ${
                    isCorrect
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-amber-50 border-amber-200 text-amber-950'
                  }`}
                >
                  <div className="font-bold flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      {isCorrect
                        ? 'Hebat! Jawabanmu sudah tepat.'
                        : `Jawaban yang benar adalah "${q.correctAnswer}".`}
                    </span>
                  </div>
                  <p>{q.explanation}</p>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {checkedCount === totalQuestions && (
        <section className="bg-sky-50 border border-sky-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Latihan Selesai! Skor Latihan: {correctCount} / {totalQuestions}
            </h2>
            <p className="text-sm text-slate-700">
              Kamu sudah mencoba seluruh soal latihan. Siap menguji kemampuanmu
              di Kuis Evaluasi?
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleResetAll}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Ulangi Latihan</span>
            </button>
            <button
              type="button"
              onClick={onGoToKuis}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl cursor-pointer whitespace-nowrap"
            >
              <Award className="w-4 h-4" aria-hidden="true" />
              <span>Lanjut ke Kuis</span>
            </button>
          </div>
        </section>
      )}
    </div>
  );
}

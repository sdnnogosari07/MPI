import { useEffect, useState } from 'react';
import {
  Award,
  Clock,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  RotateCcw,
  BookOpen,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/siklusAirData';
import { QuizQuestion } from '../types/learning';

interface KuisSectionProps {
  onGoToMateri: () => void;
}

type QuizPhase = 'intro' | 'active' | 'result';

const QUIZ_DURATION_SECONDS = 300; // 5 menit opsional

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function KuisSection({ onGoToMateri }: KuisSectionProps) {
  const [phase, setPhase] = useState<QuizPhase>('intro');
  const [useTimer, setUseTimer] = useState(true);
  const [questions, setQuestions] = useState<QuizQuestion[]>(() =>
    shuffleArray(QUIZ_QUESTIONS)
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [timeLeft, setTimeLeft] = useState(QUIZ_DURATION_SECONDS);
  const [timedOut, setTimedOut] = useState(false);

  useEffect(() => {
    if (phase !== 'active' || !useTimer) return;

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setTimedOut(true);
          setPhase('result');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [phase, useTimer]);

  const startQuiz = () => {
    setQuestions(shuffleArray(QUIZ_QUESTIONS));
    setCurrentIndex(0);
    setAnswers({});
    setTimeLeft(QUIZ_DURATION_SECONDS);
    setTimedOut(false);
    setPhase('active');
  };

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const handleFinishQuiz = () => {
    setPhase('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Result calculations
  const totalQuestions = questions.length;
  const correctCount = questions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;
  const wrongCount = totalQuestions - correctCount;
  const score = Math.round((correctCount / totalQuestions) * 100);
  const answeredCount = Object.keys(answers).length;

  const wrongQuestions = questions.filter(
    (q) => answers[q.id] !== q.correctIndex
  );

  const getAppreciation = (value: number) => {
    if (value >= 90) {
      return {
        title: 'Luar Biasa! Kamu Bintang Siklus Air!',
        message:
          'Pemahamanmu tentang tahapan siklus air dan pelestarian air sangat kuat. Pertahankan prestasimu!',
        toneClass: 'bg-emerald-50 border-emerald-200 text-emerald-950',
      };
    }
    if (value >= 70) {
      return {
        title: 'Hebat! Nilai Kamu Sudah Bagus!',
        message:
          'Kamu sudah menguasai sebagian besar materi siklus air. Periksa beberapa pembahasan di bawah agar makin sempurna.',
        toneClass: 'bg-sky-50 border-sky-200 text-sky-950',
      };
    }
    if (value >= 50) {
      return {
        title: 'Cukup Baik! Ayo Terus Berlatih!',
        message:
          'Kamu sudah memahami dasar siklus air, namun masih ada beberapa tahapan yang perlu dipelajari ulang.',
        toneClass: 'bg-amber-50 border-amber-200 text-amber-950',
      };
    }
    return {
      title: 'Tetap Semangat! Jangan Menyerah!',
      message:
        'Ayo baca kembali bagian Materi dan coba Simulasi Animasi, lalu mainkan kuis ini lagi untuk nilai yang lebih tinggi!',
      toneClass: 'bg-rose-50 border-rose-200 text-rose-950',
    };
  };

  if (phase === 'intro') {
    return (
      <div className="max-w-2xl mx-auto py-4 pb-10">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-700">
              <span>Evaluasi Belajar</span>
              <span aria-hidden="true">·</span>
              <span>10 Soal Pilihan Ganda Acak</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Kuis Interaktif Siklus Air
            </h1>
            <p className="text-slate-600 text-base leading-relaxed">
              Uji pemahamanmu tentang evaporasi, transpirasi, kondensasi,
              presipitasi, infiltrasi, dan cara menjaga kelestarian air bersih.
              Urutan soal akan diacak setiap kali kamu bermain!
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setUseTimer(true)}
              className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                useTimer
                  ? 'bg-sky-50 border-sky-500 text-sky-950'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <div className="flex items-center gap-2 font-display font-bold text-sm mb-1">
                <Clock className="w-4 h-4 text-sky-600" aria-hidden="true" />
                <span>Pakai Timer (5 Menit)</span>
              </div>
              <p className="text-xs text-slate-600">
                Melatih ketepatan dan kecepatan menjawab soal evaluasi.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setUseTimer(false)}
              className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                !useTimer
                  ? 'bg-sky-50 border-sky-500 text-sky-950'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <div className="flex items-center gap-2 font-display font-bold text-sm mb-1">
                <Award className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                <span>Mode Santai (Tanpa Timer)</span>
              </div>
              <p className="text-xs text-slate-600">
                Cocok untuk berpikir tenang tanpa batas waktu pengerjaan.
              </p>
            </button>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-slate-500">
              Nilai maksimal: 100 poin (10 poin tiap soal benar)
            </span>
            <button
              type="button"
              onClick={startQuiz}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Mulai Kuis Sekarang</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'active') {
    const currentQ = questions[currentIndex];
    const selectedOption = answers[currentQ.id];
    const progressPct = Math.round(
      ((currentIndex + 1) / totalQuestions) * 100
    );

    return (
      <div className="max-w-3xl mx-auto space-y-5 pb-10">
        {/* Quiz Progress & Timer Header */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-800 font-mono-num">
              <span>
                Soal {currentIndex + 1} dari {totalQuestions}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="text-sky-700">
                {answeredCount} terjawab
              </span>
            </div>

            {useTimer && (
              <div
                className={`inline-flex items-center gap-1.5 text-sm font-bold font-mono-num px-3 py-1 rounded-lg border ${
                  timeLeft <= 60
                    ? 'bg-rose-50 border-rose-200 text-rose-700'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <Clock className="w-4 h-4" aria-hidden="true" />
                <span>{formatTime(timeLeft)}</span>
              </div>
            )}
          </div>

          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
            <div
              className="h-full bg-sky-600 transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {/* Quick Question Number Selector */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {questions.map((q, idx) => {
              const isCurrent = idx === currentIndex;
              const isAnswered = answers[q.id] !== undefined;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Buka soal nomor ${idx + 1}`}
                  className={`w-8 h-8 rounded-lg text-xs font-bold font-mono-num border transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-sky-600 text-white border-sky-600'
                      : isAnswered
                      ? 'bg-sky-50 text-sky-800 border-sky-300'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-semibold text-sky-700">
              Topik: {currentQ.topic}
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
              {currentQ.question}
            </h2>
          </div>

          <div className="space-y-3">
            {currentQ.options.map((option, optIdx) => {
              const letter = String.fromCharCode(65 + optIdx);
              const isSelected = selectedOption === optIdx;
              return (
                <button
                  key={optIdx}
                  type="button"
                  onClick={() => handleSelectOption(currentQ.id, optIdx)}
                  className={`w-full min-h-[52px] p-4 rounded-xl border text-left flex items-center gap-3.5 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-sky-600 border-sky-600 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-sky-50 hover:border-sky-300'
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold shrink-0 font-mono-num ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-white text-slate-700 border border-slate-200'
                    }`}
                  >
                    {letter}
                  </span>
                  <span className="text-sm sm:text-base font-medium leading-snug">
                    {option}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Sebelumnya</span>
            </button>

            {currentIndex < totalQuestions - 1 ? (
              <button
                type="button"
                onClick={() =>
                  setCurrentIndex((prev) =>
                    Math.min(totalQuestions - 1, prev + 1)
                  )
                }
                className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold rounded-xl bg-sky-600 hover:bg-sky-700 text-white cursor-pointer whitespace-nowrap"
              >
                <span>Berikutnya</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinishQuiz}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer whitespace-nowrap"
              >
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>Selesai &amp; Lihat Nilai</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Result phase
  const appreciation = getAppreciation(score);

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-10">
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
        {timedOut && (
          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-900">
            Waktu pengerjaan 5 menit telah habis. Berikut adalah hasil evaluasimu!
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-700">
              <span>Hasil Kuis Evaluasi</span>
              <span aria-hidden="true">·</span>
              <span>IPAS Kelas 5 SD</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Skor Akhir Kamu
            </h1>
          </div>

          <div className="px-6 py-4 rounded-2xl bg-sky-50 border border-sky-200 text-center shrink-0">
            <div className="text-xs font-semibold text-sky-700">Nilai</div>
            <div className="font-display font-mono-num text-4xl sm:text-5xl font-bold text-sky-800">
              {score}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-3">
            <CheckCircle2
              className="w-6 h-6 text-emerald-600 shrink-0"
              aria-hidden="true"
            />
            <div>
              <div className="text-xs font-semibold text-emerald-800">
                Jawaban Benar
              </div>
              <div className="font-mono-num text-2xl font-bold text-emerald-950">
                {correctCount} Soal
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 flex items-center gap-3">
            <XCircle
              className="w-6 h-6 text-rose-600 shrink-0"
              aria-hidden="true"
            />
            <div>
              <div className="text-xs font-semibold text-rose-800">
                Perlu Diperbaiki
              </div>
              <div className="font-mono-num text-2xl font-bold text-rose-950">
                {wrongCount} Soal
              </div>
            </div>
          </div>
        </div>

        <div className={`p-5 rounded-xl border space-y-1.5 ${appreciation.toneClass}`}>
          <h2 className="font-display text-lg font-bold">
            {appreciation.title}
          </h2>
          <p className="text-sm leading-relaxed">{appreciation.message}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={startQuiz}
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Mainkan Lagi</span>
          </button>

          <button
            type="button"
            onClick={onGoToMateri}
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>Baca Materi Lagi</span>
          </button>
        </div>
      </section>

      {wrongQuestions.length > 0 ? (
        <section className="space-y-4">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Ringkasan Pembahasan Soal yang Masih Keliru ({wrongQuestions.length})
            </h2>
            <p className="text-sm text-slate-600">
              Pelajari kembali soal di bawah ini agar pemahamanmu semakin kuat.
            </p>
          </div>

          <div className="space-y-3.5">
            {wrongQuestions.map((q, idx) => {
              const userOptionIdx = answers[q.id];
              const userAnswerText =
                userOptionIdx !== undefined
                  ? q.options[userOptionIdx]
                  : 'Tidak dijawab';
              const correctAnswerText = q.options[q.correctIndex];

              return (
                <article
                  key={q.id}
                  className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3"
                >
                  <div className="text-xs font-semibold text-slate-500">
                    <span>Kekeliruan #{idx + 1}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{q.topic}</span>
                  </div>

                  <h3 className="font-display text-base font-bold text-slate-900">
                    {q.question}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-900">
                      <span className="font-bold block text-xs mb-0.5">
                        Jawaban Kamu:
                      </span>
                      {userAnswerText}
                    </div>
                    <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900">
                      <span className="font-bold block text-xs mb-0.5">
                        Jawaban Benar:
                      </span>
                      {correctAnswerText}
                    </div>
                  </div>

                  <p className="text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-3.5 leading-relaxed">
                    <strong className="text-slate-900">Pembahasan: </strong>
                    {q.explanation}
                  </p>
                </article>
              );
            })}
          </div>
        </section>
      ) : (
        <section className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-2">
          <h2 className="font-display text-xl font-bold text-emerald-950">
            Sempurna! Tidak Ada Jawaban yang Keliru!
          </h2>
          <p className="text-sm text-emerald-900">
            Kamu menjawab seluruh {totalQuestions} soal dengan tepat. Kamu siap
            menjelaskan proses siklus air kepada teman-temanmu!
          </p>
        </section>
      )}
    </div>
  );
}

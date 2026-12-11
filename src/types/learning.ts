export type AppSection = 'materi' | 'animasi' | 'latihan' | 'kuis';

export type CycleStageId =
  | 'evaporasi'
  | 'transpirasi'
  | 'kondensasi'
  | 'presipitasi'
  | 'infiltrasi';

export type AnimationFocusStage = 'semua' | CycleStageId;

export interface CycleStageInfo {
  id: CycleStageId;
  order: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  summary: string;
  processDetail: string;
  everydayExample: string;
  keyFact: string;
  accentHex: string;
  softBgClass: string;
  textAccentClass: string;
  borderAccentClass: string;
}

export interface ConservationPoint {
  id: string;
  title: string;
  description: string;
  type: 'faktor' | 'pelestarian';
}

export type ExerciseQuestionType = 'pilihan_ganda' | 'benar_salah' | 'lengkapi_kalimat';

export interface ExerciseQuestion {
  id: string;
  type: ExerciseQuestionType;
  topic: string;
  question: string;
  sentenceBefore?: string;
  sentenceAfter?: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface QuizQuestion {
  id: string;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

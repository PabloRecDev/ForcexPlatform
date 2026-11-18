export type QuestionDifficulty = 'facil' | 'media' | 'dificil';
export type QuestionOrigin = 'FORCEX' | 'OFICIAL';
export type ReviewStatus = 'auto_aprobada' | 'revision_manual' | 'rechazada' | 'oficial_verificada';

export type QuestionOption = {
  id: 'A' | 'B' | 'C' | 'D';
  text: string;
};

export type QuestionSource = {
  tema: number;
  bloque: string;
  norma: string;
  articulo: string;
  apartado?: string;
  sourceKind: 'official_norm' | 'official_exam';
  sourceLabel: string;
};

export type OfficialExamMeta = {
  year: number;
  convocatoria?: string;
  model?: string;
  questionNumber?: number;
  answerKeyVerified: boolean;
};

export type QualityFlag =
  | 'ambiguous'
  | 'weak_distractor'
  | 'duplicate'
  | 'unsupported_claim'
  | 'answer_pattern'
  | 'outdated_norm'
  | 'format_error'
  | 'too_easy'
  | 'too_hard';

export type QuestionQuality = {
  normative: number;
  wording: number;
  distractors: number;
  uniqueness: number;
  explanation: number;
  total: number;
  flags: QualityFlag[];
};

export type TestQuestion = {
  id: string;
  origin: QuestionOrigin;
  difficulty: QuestionDifficulty;
  statement: string;
  options: QuestionOption[];
  correctOption: QuestionOption['id'];
  explanation: string;
  source: QuestionSource;
  official?: OfficialExamMeta;
  trapType:
    | 'literalidad'
    | 'organo'
    | 'plazo'
    | 'cifra'
    | 'mayoria'
    | 'negacion'
    | 'excepcion'
    | 'competencia'
    | 'comparacion'
    | 'definicion';
  quality: QuestionQuality;
  reviewStatus: ReviewStatus;
};

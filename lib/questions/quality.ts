import type {QuestionDifficulty, QuestionQuality, ReviewStatus, TestQuestion} from './types';

export function difficultyLabel(difficulty: QuestionDifficulty) {
  if (difficulty === 'facil') return 'FÁCIL';
  if (difficulty === 'media') return 'MEDIA';
  return 'DIFÍCIL';
}

export function difficultyClass(difficulty: QuestionDifficulty) {
  if (difficulty === 'facil') return 'difficultyEasy';
  if (difficulty === 'media') return 'difficultyMedium';
  return 'difficultyHard';
}

export function computeQualityScore(parts: Omit<QuestionQuality,'total'|'flags'>, flags: QuestionQuality['flags']) {
  const weighted =
    parts.normative * 0.30 +
    parts.wording * 0.20 +
    parts.distractors * 0.20 +
    parts.uniqueness * 0.15 +
    parts.explanation * 0.15;
  const penalty = flags.length * 4;
  return Math.max(0, Math.min(100, Math.round(weighted - penalty)));
}

export function triageQuestion(question: TestQuestion): ReviewStatus {
  if (question.origin === 'OFICIAL' && question.official?.answerKeyVerified) return 'oficial_verificada';
  if (question.quality.flags.includes('unsupported_claim') || question.quality.flags.includes('outdated_norm')) return 'rechazada';
  if (question.quality.total >= 94 && question.quality.flags.length === 0) return 'auto_aprobada';
  if (question.quality.total >= 90 && question.quality.flags.length <= 1) return 'auto_aprobada';
  if (question.quality.total < 78) return 'rechazada';
  return 'revision_manual';
}

export function reviewReason(question: TestQuestion) {
  if (question.reviewStatus === 'auto_aprobada') return 'Supera los controles normativo, lingüístico, de distractores y originalidad.';
  if (question.reviewStatus === 'oficial_verificada') return 'Pregunta oficial preservada sin reescritura y con plantilla de respuesta verificada.';
  if (question.reviewStatus === 'rechazada') return 'No alcanza el umbral de seguridad editorial o contiene una incidencia crítica.';
  return 'Presenta alguna señal que merece una comprobación humana antes de publicar.';
}

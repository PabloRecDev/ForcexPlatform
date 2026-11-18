'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ListChecks,
  PlayCircle,
  RotateCcw,
  TriangleAlert,
  X,
} from 'lucide-react';
import { theme1Blocks, theme1Questions, getTheme1BlockTitle } from '../lib/questions/theme1';
import { theme2Blocks, theme2Questions, getTheme2BlockTitle } from '../lib/questions/theme2';
import { theme3Blocks, theme3Questions, getTheme3BlockTitle } from '../lib/questions/theme3';
import { theme4Blocks, theme4Questions, getTheme4BlockTitle } from '../lib/questions/theme4';
import { theme5Blocks, theme5Questions, getTheme5BlockTitle } from '../lib/questions/theme5';
import { theme6Blocks, theme6Questions, getTheme6BlockTitle } from '../lib/questions/theme6';
import { theme7Blocks, theme7Questions, getTheme7BlockTitle } from '../lib/questions/theme7';
import { theme8Blocks, theme8Questions, getTheme8BlockTitle } from '../lib/questions/theme8';
import { difficultyLabel } from '../lib/questions/quality';
import type { QuestionDifficulty, TestQuestion } from '../lib/questions/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { cn } from '@/lib/utils';

type AnswerMap = Record<string, string>;
type Mode = 'tema' | 'bloques' | 'fallos';
type ThemeId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
const BLANK = '__blank__';

const themes: { id: ThemeId; title: string }[] = [
  { id: 1, title: 'Derechos Humanos' },
  { id: 2, title: 'Igualdad efectiva de mujeres y hombres' },
  { id: 3, title: 'Prevención de Riesgos Laborales' },
  { id: 4, title: 'Derecho Constitucional' },
  { id: 5, title: 'Derecho de la Unión Europea' },
  { id: 6, title: 'Instituciones Internacionales' },
  { id: 7, title: 'Derecho Civil' },
  { id: 8, title: 'Derecho Penal' },
];

function shuffle<T>(items: T[]) {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function loadList(key: string) {
  if (typeof window === 'undefined') return [] as string[];
  try {
    return JSON.parse(localStorage.getItem(key) || '[]') as string[];
  } catch {
    return [];
  }
}

function saveList(key: string, ids: string[]) {
  if (typeof window !== 'undefined') localStorage.setItem(key, JSON.stringify([...new Set(ids)]));
}

function difficultyTone(difficulty: QuestionDifficulty) {
  if (difficulty === 'facil') return 'border-transparent bg-emerald-50 text-emerald-700';
  if (difficulty === 'media') return 'border-transparent bg-amber-50 text-amber-700';
  return 'border-transparent bg-rose-50 text-rose-700';
}

function theme3Anchor(question: TestQuestion) {
  const value = question.source.articulo.trim();
  const block = question.source.bloque;
  const prefix =
    block === '3.1' || block === '3.2' || block === '3.3' || block === '3.4'
      ? 'lprl-'
      : block === '3.5' || block === '3.6'
        ? 'rd67-'
        : 'rd179-';
  if (/^\d+\s*bis$/i.test(value)) return prefix + 'art-' + value.toLowerCase().replace(/\s+/g, '-');
  if (/^\d+/.test(value)) return prefix + 'art-' + (value.match(/^\d+/)?.[0] || '');
  const da = value.match(/^DA\s*(\d+)/i);
  if (da) return prefix + 'da-' + da[1];
  const dt = value.match(/^DT\s*(\d+)/i);
  if (dt) return prefix + 'dt-' + dt[1];
  if (/^DD/i.test(value)) return prefix + 'dd-unica';
  if (/^Anexo\s*I$/i.test(value)) return prefix + 'anexo-i';
  if (/^Anexo\s*II$/i.test(value)) return prefix + 'anexo-ii';
  return block.replace('.', '-');
}

function theme4Anchor(question: TestQuestion) {
  const raw = question.source.articulo.trim();
  const block = question.source.bloque;
  if (block === '4.10') {
    const da = raw.match(/^DA\s*(\d+)/i);
    if (da) return 'ce-da-' + da[1];
    const dt = raw.match(/^DT\s*(\d+)/i);
    if (dt) return 'ce-dt-' + dt[1];
    if (/^DD/i.test(raw)) return 'ce-dd';
    if (/^DF/i.test(raw)) return 'ce-df';
    return 'ce-df';
  }
  if (block === '4.11' || block === '4.12' || block === '4.13') {
    if (/^DF/i.test(raw)) return 'dp-df-unica';
    const n = raw.match(/^\d+/)?.[0];
    return n ? 'dp-art-' + n : 'comprobacion';
  }
  if (block === '4.14') {
    const n = raw.match(/^\d+/)?.[0];
    const dt = raw.match(/^DT\s*(\d+)/i);
    if (dt) return 'lo1-dt-' + dt[1];
    return n ? 'lo1-art-' + n : 'comprobacion';
  }
  const n = raw.match(/^\d+/)?.[0];
  return n ? 'ce-art-' + n : 'comprobacion';
}

function theoryHref(question: TestQuestion) {
  if (question.source.tema === 8) {
    const block = question.source.bloque;
    const route =
      block === '8.1' ? '/app/temario/tema-8' : `/app/temario/tema-8/${block.replace('.', '-')}`;
    return route + '#' + (question.source.apartado || 'comprobacion');
  }
  if (question.source.tema === 7) {
    const block = question.source.bloque;
    const route =
      block === '7.1' ? '/app/temario/tema-7' : `/app/temario/tema-7/${block.replace('.', '-')}`;
    return route + '#' + (question.source.apartado || 'comprobacion');
  }
  if (question.source.tema === 6) {
    const block = question.source.bloque;
    const route =
      block === '6.1' ? '/app/temario/tema-6' : `/app/temario/tema-6/${block.replace('.', '-')}`;
    const slug = block.replace('.', '-');
    const section = question.source.articulo.toLocaleLowerCase('es');
    const anchor = section.includes('hist')
      ? `${slug}-historia`
      : section.includes('ámb') || section.includes('amb')
        ? `${slug}-ambito`
        : section.includes('estruct')
          ? `${slug}-estructura`
          : section.includes('func')
            ? `${slug}-funciones`
            : 'comprobacion';
    return route + '#' + anchor;
  }
  if (question.source.tema === 5) {
    const block = question.source.bloque;
    const route =
      block === '5.1' ? '/app/temario/tema-5' : `/app/temario/tema-5/${block.replace('.', '-')}`;
    const prefix = Number(block.split('.')[1]) <= 5 ? 'tue' : 'tfue';
    const article = question.source.articulo.match(/^\d+/)?.[0];
    return route + (article ? '#' + prefix + '-art-' + article : '#comprobacion');
  }
  if (question.source.tema === 4) {
    const block = question.source.bloque;
    const route =
      block === '4.1' ? '/app/temario/tema-4' : `/app/temario/tema-4/${block.replace('.', '-')}`;
    return route + '#' + theme4Anchor(question);
  }
  if (question.source.tema === 3) {
    return '/app/temario/tema-3#' + theme3Anchor(question);
  }
  if (question.source.tema === 2) {
    const first = (question.source.articulo.trim().toLowerCase().match(/^\d+/)?.[0] || '').trim();
    return first ? '/app/temario/tema-2#art-' + first : '/app/temario/tema-2';
  }
  const block = question.source.bloque;
  const route =
    block === '1.1' ? '/app/temario/tema-1' : `/app/temario/tema-1/${block.replace('.', '-')}`;
  const raw = question.source.articulo.trim().toLowerCase();
  if (block === '1.7' && /^\d+$/.test(raw)) return route + '#par-' + raw;
  const first = (raw.match(/^\d+(?:\s*bis|\s*ter)?/i)?.[0] || '').trim();
  if (first) {
    const anchor = 'art-' + first.replace(/[^a-z0-9]+/g, '-');
    return route + '#' + anchor;
  }
  return route + '#mapa';
}

export default function TestRunner() {
  const [theme, setTheme] = useState<ThemeId>(1);
  const [mode, setMode] = useState<Mode>('tema');
  const [selectedBlocks, setSelectedBlocks] = useState<string[]>([]);
  const [difficulty, setDifficulty] = useState<'todas' | QuestionDifficulty>('todas');
  const [count, setCount] = useState(20);
  const [showOptions, setShowOptions] = useState(false);
  const [started, setStarted] = useState(false);
  const [launching, setLaunching] = useState(false);
  const [index, setIndex] = useState(0);
  const sessionRef = useRef<HTMLDivElement>(null);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [finished, setFinished] = useState(false);
  const [testQuestions, setTestQuestions] = useState<TestQuestion[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [failures, setFailures] = useState<string[]>([]);

  const themeQuestions =
    theme === 1
      ? theme1Questions
      : theme === 2
        ? theme2Questions
        : theme === 3
          ? theme3Questions
          : theme === 4
            ? theme4Questions
            : theme === 5
              ? theme5Questions
              : theme === 6
                ? theme6Questions
                : theme === 7
                  ? theme7Questions
                  : theme8Questions;
  const themeBlocks =
    theme === 1
      ? theme1Blocks
      : theme === 2
        ? theme2Blocks
        : theme === 3
          ? theme3Blocks
          : theme === 4
            ? theme4Blocks
            : theme === 5
              ? theme5Blocks
              : theme === 6
                ? theme6Blocks
                : theme === 7
                  ? theme7Blocks
                  : theme8Blocks;
  const themeTitle =
    theme === 1
      ? 'Derechos Humanos'
      : theme === 2
        ? 'Igualdad efectiva de mujeres y hombres'
        : theme === 3
          ? 'Prevención de Riesgos Laborales'
          : theme === 4
            ? 'Derecho Constitucional'
            : theme === 5
              ? 'Derecho de la Unión Europea'
              : theme === 6
                ? 'Instituciones Internacionales'
                : theme === 7
                  ? 'Derecho Civil'
                  : 'Derecho Penal';

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const requested = new URLSearchParams(window.location.search).get('tema');
    if (requested === '2') setTheme(2);
    if (requested === '3') setTheme(3);
    if (requested === '4') setTheme(4);
    if (requested === '5') setTheme(5);
    if (requested === '6') setTheme(6);
    if (requested === '7') setTheme(7);
    if (requested === '8') setTheme(8);
  }, []);

  useEffect(() => {
    if (!launching) return;
    const done = window.setTimeout(() => {
      setLaunching(false);
      setStarted(true);
    }, 1400);
    return () => window.clearTimeout(done);
  }, [launching]);

  useEffect(() => {
    const active = launching || started;
    if (!active) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const node = sessionRef.current;
    const requestFs = async () => {
      try {
        if (node && !document.fullscreenElement && node.requestFullscreen) {
          await node.requestFullscreen();
        }
      } catch {
        // Si el navegador bloquea fullscreen, el overlay fixed ya cubre toda la app.
      }
    };
    // Solo al entrar en sesión (launching), no en cada cambio de pregunta.
    if (launching) void requestFs();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (document.fullscreenElement) {
          void document.exitFullscreen().catch(() => undefined);
        }
        setStarted(false);
        setLaunching(false);
        setFinished(false);
        setAnswers({});
        setIndex(0);
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [launching, started]);

  const currentQuestion = testQuestions[index];
  const score = useMemo(
    () => testQuestions.filter((x) => answers[x.id] === x.correctOption).length,
    [answers, testQuestions]
  );
  const blankCount = useMemo(
    () =>
      testQuestions.filter((x) => answers[x.id] === BLANK || answers[x.id] === undefined).length,
    [answers, testQuestions]
  );
  const wrongCount = useMemo(
    () =>
      testQuestions.filter(
        (x) =>
          answers[x.id] !== undefined &&
          answers[x.id] !== BLANK &&
          answers[x.id] !== x.correctOption
      ).length,
    [answers, testQuestions]
  );

  function leaveFullscreen() {
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => undefined);
    }
  }

  function exitSession() {
    leaveFullscreen();
    setStarted(false);
    setLaunching(false);
    setFinished(false);
    setAnswers({});
    setIndex(0);
  }

  function changeTheme(next: ThemeId) {
    setTheme(next);
    setMode('tema');
    setSelectedBlocks([]);
    setDifficulty('todas');
    setStarted(false);
    setLaunching(false);
    setFinished(false);
    setTestQuestions([]);
    setAnswers({});
    setIndex(0);
  }
  function selectBlock(id: string) {
    setSelectedBlocks(id ? [id] : []);
  }

  function filteredPool() {
    let pool = [...themeQuestions];
    if (mode === 'bloques') pool = pool.filter((x) => selectedBlocks.includes(x.source.bloque));
    if (mode === 'fallos') {
      const currentFailures = loadList('forcex-test-failures');
      pool = pool.filter((x) => currentFailures.includes(x.id));
    }
    if (difficulty !== 'todas') pool = pool.filter((x) => x.difficulty === difficulty);
    return pool;
  }
  function buildTest() {
    const currentFailures = loadList('forcex-test-failures');
    setFailures(currentFailures);
    setFavorites(loadList('forcex-test-favorites'));
    const pool = filteredPool();
    const selected = shuffle(pool).slice(0, Math.min(count, pool.length));
    if (selected.length === 0) return;
    setTestQuestions(selected);
    setAnswers({});
    setIndex(0);
    setFinished(false);
    setLaunching(true);
  }
  function answer(question: TestQuestion, option: string) {
    const next = { ...answers, [question.id]: option };
    setAnswers(next);
    const current = loadList('forcex-test-failures').filter((id) => id !== question.id);
    if (option !== question.correctOption && option !== BLANK) current.push(question.id);
    saveList('forcex-test-failures', current);
    setFailures([...new Set(current)]);
  }
  function leaveBlank() {
    if (!currentQuestion) return;
    setAnswers((current) => ({ ...current, [currentQuestion.id]: BLANK }));
    const current = loadList('forcex-test-failures').filter((id) => id !== currentQuestion.id);
    saveList('forcex-test-failures', current);
    setFailures(current);
  }
  function toggleFavorite(id: string) {
    const next = favorites.includes(id) ? favorites.filter((x) => x !== id) : [...favorites, id];
    setFavorites(next);
    saveList('forcex-test-favorites', next);
  }
  function goNext() {
    if (index === testQuestions.length - 1) setFinished(true);
    else setIndex(index + 1);
  }
  function goPrevious() {
    if (index > 0) setIndex(index - 1);
  }
  function getBlockTitle(block: string) {
    return theme === 1
      ? getTheme1BlockTitle(block)
      : theme === 2
        ? getTheme2BlockTitle(block)
        : theme === 3
          ? getTheme3BlockTitle(block)
          : theme === 4
            ? getTheme4BlockTitle(block)
            : theme === 5
              ? getTheme5BlockTitle(block)
              : theme === 6
                ? getTheme6BlockTitle(block)
                : theme === 7
                  ? getTheme7BlockTitle(block)
                  : getTheme8BlockTitle(block);
  }

  if (launching || started) {
    const sessionChrome = (
      <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 md:px-6">
        <div className="min-w-0">
          <p className="truncate font-brand text-sm font-semibold text-zinc-950">{themeTitle}</p>
          <p className="text-xs text-zinc-400">
            {testQuestions.length} preguntas
            {started && !finished && !launching
              ? ` · ${index + 1} de ${testQuestions.length}`
              : null}
          </p>
        </div>
        <button
          type="button"
          onClick={exitSession}
          className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
          aria-label="Salir del test"
        >
          <X className="size-4" />
          Salir
        </button>
      </div>
    );

    let sessionBody: React.ReactNode = null;

    if (launching) {
      sessionBody = (
        <div className="flex flex-1 items-center justify-center px-6">
          <div className="fx-intro-copy max-w-lg text-center">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-400">Test</p>
            <h2 className="mt-3 font-brand text-3xl font-semibold tracking-tight text-zinc-950 md:text-4xl">
              {themeTitle}
            </h2>
            <div className="fx-intro-line mx-auto mt-6 h-px w-24 bg-zinc-300" />
            <p className="mt-6 text-sm text-zinc-500">
              {testQuestions.length} preguntas · sin cronómetro
            </p>
          </div>
        </div>
      );
    } else if (testQuestions.length === 0) {
      sessionBody = (
        <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-4 py-8">
          <Card>
            <CardContent className="flex flex-col items-start gap-3 p-6">
              <TriangleAlert className="size-6 text-zinc-400" />
              <div>
                <h2 className="text-lg font-semibold">No hay preguntas para este filtro</h2>
                <p className="mt-1 text-sm text-zinc-500">
                  Cambia bloques, dificultad o bolsa de fallos.
                </p>
              </div>
              <Button onClick={exitSession}>
                Volver
              </Button>
            </CardContent>
          </Card>
        </div>
      );
    } else if (finished) {
      const answeredCount = testQuestions.length - blankCount;
      const precision = answeredCount ? Math.round((score / answeredCount) * 100) : 0;
      const diffStats = (['facil', 'media', 'dificil'] as QuestionDifficulty[])
        .map((d) => {
          const qs = testQuestions.filter((x) => x.difficulty === d);
          const ok = qs.filter((x) => answers[x.id] === x.correctOption).length;
          return { d, total: qs.length, ok };
        })
        .filter((x) => x.total);

      sessionBody = (
        <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center overflow-y-auto px-4 py-8">
          <Card>
            <CardHeader>
              <CardDescription>Resultado</CardDescription>
              <div className="mt-2 text-4xl font-semibold tracking-tight">
                {score}/{testQuestions.length}
              </div>
              <CardTitle className="mt-2 text-xl">
                {precision >= 90
                  ? 'Dominio muy alto'
                  : precision >= 75
                    ? 'Buen nivel'
                    : 'Necesita repaso dirigido'}
              </CardTitle>
              <p className="text-sm text-zinc-500">
                Precisión sobre preguntas contestadas: {precision}%.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-2">
                {[
                  ['Aciertos', score],
                  ['Errores', wrongCount],
                  ['En blanco', blankCount],
                ].map(([label, value]) => (
                  <div
                    key={String(label)}
                    className="rounded-xl border border-zinc-200 bg-zinc-50 p-3"
                  >
                    <p className="text-[11px] text-zinc-500">{label}</p>
                    <p className="mt-0.5 text-lg font-semibold">{value}</p>
                  </div>
                ))}
              </div>

              {diffStats.length ? (
                <div className="flex flex-wrap gap-3">
                  {diffStats.map((x) => (
                    <div key={x.d} className="flex items-center gap-2 text-sm">
                      <Badge className={difficultyTone(x.d)}>{difficultyLabel(x.d)}</Badge>
                      <span className="font-medium">
                        {x.ok}/{x.total}
                      </span>
                    </div>
                  ))}
                </div>
              ) : null}

              <div className="flex flex-wrap gap-2">
                <Button onClick={buildTest}>
                  <RotateCcw />
                  Repetir con estos filtros
                </Button>
                <Button variant="secondary" onClick={exitSession}>
                  Salir al menú
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      );
    } else {
      const selected = answers[currentQuestion.id];
      const answered = selected !== undefined;
      const isBlank = selected === BLANK;
      const blockTitle = getBlockTitle(currentQuestion.source.bloque);

      sessionBody = (
        <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col overflow-y-auto px-4 py-5 md:px-6 md:py-8">
          <Card className="test-run-enter flex-1 ">
            <CardHeader className="space-y-3 pb-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className={difficultyTone(currentQuestion.difficulty)}>
                    {difficultyLabel(currentQuestion.difficulty)}
                  </Badge>
                  <span className="text-xs text-zinc-500">
                    Tema {currentQuestion.source.tema} · {currentQuestion.source.bloque}
                  </span>
                  <span className="text-xs text-zinc-400">{blockTitle}</span>
                </div>
                <strong className="text-sm font-semibold text-zinc-900">
                  {index + 1} / {testQuestions.length}
                </strong>
              </div>
              <Progress value={((index + 1) / testQuestions.length) * 100} className="h-1.5" />
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-zinc-400">{currentQuestion.source.sourceLabel}</span>
                <button
                  type="button"
                  onClick={() => toggleFavorite(currentQuestion.id)}
                  className={cn(
                    'inline-flex items-center gap-1.5 text-xs transition-colors',
                    favorites.includes(currentQuestion.id)
                      ? 'text-zinc-900'
                      : 'text-zinc-400 hover:text-zinc-700'
                  )}
                >
                  <Bookmark className="size-3.5" />
                  {favorites.includes(currentQuestion.id) ? 'Guardada' : 'Guardar'}
                </button>
              </div>
            </CardHeader>

            <CardContent className="space-y-4 pb-6">
              <div>
                <p className="text-xs font-medium text-zinc-400">Pregunta {index + 1}</p>
                <h2 className="mt-1 text-lg font-semibold leading-snug tracking-tight text-zinc-950 md:text-xl">
                  {currentQuestion.statement}
                </h2>
              </div>

              <div className="space-y-2">
                {currentQuestion.options.map((opt) => {
                  const isCorrect =
                    answered && !isBlank && opt.id === currentQuestion.correctOption;
                  const isWrong =
                    answered && opt.id === selected && opt.id !== currentQuestion.correctOption;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={answered}
                      onClick={() => answer(currentQuestion, opt.id)}
                      className={cn(
                        'flex w-full items-start gap-3 rounded-xl border px-3.5 py-3.5 text-left shadow-fx transition-colors',
                        isCorrect && 'border-emerald-300 bg-emerald-50',
                        isWrong && 'border-rose-300 bg-rose-50',
                        !isCorrect &&
                          !isWrong &&
                          'border-zinc-200 bg-white hover:border-zinc-300 hover:bg-zinc-50',
                        answered && 'cursor-default'
                      )}
                    >
                      <span
                        className={cn(
                          'flex size-6 shrink-0 items-center justify-center rounded-lg border text-xs font-semibold',
                          isCorrect && 'border-emerald-400 bg-emerald-100 text-emerald-800',
                          isWrong && 'border-rose-400 bg-rose-100 text-rose-800',
                          !isCorrect && !isWrong && 'border-zinc-200 bg-zinc-50 text-zinc-600'
                        )}
                      >
                        {opt.id}
                      </span>
                      <span className="pt-0.5 text-sm text-zinc-800">{opt.text}</span>
                    </button>
                  );
                })}
              </div>

              {!answered ? (
                <button
                  type="button"
                  onClick={leaveBlank}
                  className="text-xs text-zinc-400 transition-colors hover:text-zinc-700"
                >
                  Dejar esta pregunta en blanco
                </button>
              ) : null}

              {answered ? (
                <div
                  className={cn(
                    'space-y-3 rounded-xl border p-4',
                    isBlank
                      ? 'border-zinc-200 bg-zinc-50'
                      : selected === currentQuestion.correctOption
                        ? 'border-emerald-200 bg-emerald-50/50'
                        : 'border-rose-200 bg-rose-50/40'
                  )}
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900">
                    {isBlank ? (
                      <>
                        <TriangleAlert className="size-4" /> Pregunta dejada en blanco
                      </>
                    ) : selected === currentQuestion.correctOption ? (
                      <>
                        <CheckCircle2 className="size-4 text-emerald-600" /> Respuesta correcta
                      </>
                    ) : (
                      <>
                        <TriangleAlert className="size-4 text-rose-600" /> Respuesta incorrecta
                      </>
                    )}
                  </div>

                  <div className="grid gap-3 md:grid-cols-2">
                    <div className="rounded-xl border border-zinc-200 bg-white p-3">
                      <p className="text-[10px] font-medium uppercase tracking-wide text-zinc-400">
                        Respuesta correcta
                      </p>
                      <p className="mt-1 text-sm font-medium text-zinc-900">
                        {currentQuestion.correctOption} ·{' '}
                        {
                          currentQuestion.options.find((o) => o.id === currentQuestion.correctOption)
                            ?.text
                        }
                      </p>
                    </div>
                    <div className="rounded-xl border border-zinc-200 bg-white p-3">
                      <p className="text-[10px] font-medium uppercase tracking-wide text-zinc-400">
                        Retroalimentación
                      </p>
                      <p className="mt-1 text-sm text-zinc-600">{currentQuestion.explanation}</p>
                    </div>
                    {!isBlank && selected !== currentQuestion.correctOption ? (
                      <div className="rounded-xl border border-rose-200 bg-white p-3 md:col-span-2">
                        <p className="text-[10px] font-medium uppercase tracking-wide text-rose-500">
                          Por qué has fallado
                        </p>
                        <p className="mt-1 text-sm text-zinc-600">
                          Has marcado la opción {selected}. La clave está en{' '}
                          <b>{currentQuestion.source.sourceLabel}</b> y en distinguir correctamente
                          una trampa de tipo <b>{currentQuestion.trapType}</b>.
                        </p>
                      </div>
                    ) : null}
                    {isBlank ? (
                      <div className="rounded-xl border border-zinc-200 bg-white p-3 md:col-span-2">
                        <p className="text-[10px] font-medium uppercase tracking-wide text-zinc-400">
                          En blanco
                        </p>
                        <p className="mt-1 text-sm text-zinc-600">
                          No suma acierto ni error. Revisa el punto antes de continuar si quieres
                          fijar el concepto.
                        </p>
                      </div>
                    ) : null}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200/80 pt-3">
                    <div>
                      <p className="text-[10px] text-zinc-400">Referencia</p>
                      <p className="text-sm font-medium text-zinc-800">
                        {currentQuestion.source.sourceLabel}
                      </p>
                    </div>
                    <Link
                      href={theoryHref(currentQuestion)}
                      className="inline-flex items-center gap-1 text-xs text-zinc-500 transition-colors hover:text-zinc-900"
                    >
                      Ir exactamente al punto del temario
                      <ChevronRight className="size-3.5" />
                    </Link>
                  </div>
                </div>
              ) : null}

              <div className="flex flex-col gap-3 border-t border-zinc-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <Button
                  variant="secondary"
                  disabled={index === 0}
                  onClick={goPrevious}
                >
                  <ChevronLeft />
                  Anterior
                </Button>

                <div className="flex flex-wrap justify-center gap-1">
                  {testQuestions.map((item, i) => {
                    const a = answers[item.id];
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setIndex(i)}
                        aria-label={'Ir a pregunta ' + (i + 1)}
                        className={cn(
                          'flex size-7 items-center justify-center rounded-lg text-[11px] font-medium transition-colors',
                          i === index && 'bg-zinc-900 text-white',
                          i !== index && a === BLANK && 'bg-zinc-100 text-zinc-500',
                          i !== index &&
                            a !== undefined &&
                            a !== BLANK &&
                            'bg-emerald-50 text-emerald-700',
                          i !== index && a === undefined && 'text-zinc-400 hover:bg-zinc-100'
                        )}
                      >
                        {i + 1}
                      </button>
                    );
                  })}
                </div>

                <Button onClick={goNext}>
                  {index === testQuestions.length - 1
                    ? 'Ver resultado'
                    : answered
                      ? 'Siguiente pregunta'
                      : 'Siguiente'}
                  <ChevronRight />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      );
    }

    return (
      <div
        ref={sessionRef}
        className="fixed inset-0 z-[100] flex flex-col bg-[#eceef2] text-zinc-950"
      >
        <style>{`
          @keyframes fx-intro-fade {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes fx-intro-line {
            from { transform: scaleX(0); opacity: .35; }
            to { transform: scaleX(1); opacity: 1; }
          }
          @keyframes test-run-enter {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .fx-intro-copy { animation: fx-intro-fade .75s cubic-bezier(.22,1,.36,1) both; }
          .fx-intro-line { animation: fx-intro-line 1s cubic-bezier(.22,1,.36,1) .12s both; transform-origin: center; }
          .test-run-enter { animation: test-run-enter .4s cubic-bezier(.22,1,.36,1) both; }
        `}</style>
        {sessionChrome}
        {sessionBody}
      </div>
    );
  }


  if (!started) {
    const allFailures = typeof window === 'undefined' ? failures : loadList('forcex-test-failures');
    const failureCount = themeQuestions.filter((question) =>
      allFailures.includes(question.id)
    ).length;
    const available = filteredPool().length;
    const canCreate = mode !== 'bloques' || selectedBlocks.length > 0;
    const readyCount = Math.min(count, available);
    const modeLabel =
      mode === 'tema'
        ? 'tema completo'
        : mode === 'fallos'
          ? 'tus fallos'
          : selectedBlocks.length
            ? `${selectedBlocks.length} bloques`
            : 'bloques';

    function selectMode(nextMode: Mode) {
      setMode(nextMode);
      if (nextMode !== 'bloques') setSelectedBlocks([]);
    }

    return (
      <div className="space-y-4">
        <Card className="rounded-2xl">
          <CardContent className="space-y-4 p-5 md:p-6">
            <div>
              <p className="text-xs font-medium text-[#2F9E6B]">Paso 1</p>
              <h2 className="mt-1 font-brand text-lg font-semibold tracking-tight text-zinc-950">
                ¿Qué tema quieres practicar?
              </h2>
            </div>
            <RadioGroup
              value={String(theme)}
              onValueChange={(value) => changeTheme(Number(value) as ThemeId)}
              className="grid grid-cols-1 gap-3 sm:grid-cols-2"
            >
              {themes.map((item, index) => {
                const itemId = `theme-${item.id}`;
                const letter = String.fromCharCode(65 + index);

                return (
                  <Label
                    key={item.id}
                    htmlFor={itemId}
                    className={cn(
                      'flex cursor-pointer items-center gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3.5 shadow-fx transition-colors',
                      'hover:bg-zinc-50/80',
                      '[&:has([data-state=checked])]:border-[#2F9E6B]/40 [&:has([data-state=checked])]:bg-[#2F9E6B]/8'
                    )}
                  >
                    <RadioGroupItem value={String(item.id)} id={itemId} />
                    <span className="min-w-0 flex-1 truncate text-sm font-medium text-zinc-950">
                      {item.title}
                    </span>
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-[11px] font-medium text-zinc-500">
                      {letter}
                    </span>
                  </Label>
                );
              })}
            </RadioGroup>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardContent className="space-y-4 p-5 md:p-6">
            <div>
              <p className="text-xs font-medium text-[#2F9E6B]">Paso 2</p>
              <h2 className="mt-1 font-brand text-lg font-semibold tracking-tight text-zinc-950">
                ¿Cómo quieres practicar {themeTitle}?
              </h2>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              <button
                type="button"
                onClick={() => selectMode('tema')}
                className={cn(
                  'rounded-2xl border p-4 text-left shadow-fx transition-colors',
                  mode === 'tema'
                    ? 'border-[#2F9E6B]/40 bg-[#2F9E6B]/8'
                    : 'border-zinc-200 bg-white hover:border-zinc-300 hover:bg-zinc-50'
                )}
              >
                <PlayCircle className="size-5 text-[#2F9E6B]" />
                <p className="mt-3 text-sm font-semibold text-zinc-950">Tema completo</p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                  Preguntas de todo el tema. Ideal para medir nivel.
                </p>
                <p className="mt-3 text-xs font-medium text-zinc-400">
                  {themeQuestions.length} preguntas disponibles
                </p>
              </button>

              <button
                type="button"
                onClick={() => selectMode('bloques')}
                className={cn(
                  'rounded-2xl border p-4 text-left shadow-fx transition-colors',
                  mode === 'bloques'
                    ? 'border-[#2F9E6B]/40 bg-[#2F9E6B]/8'
                    : 'border-zinc-200 bg-white hover:border-zinc-300 hover:bg-zinc-50'
                )}
              >
                <ListChecks className="size-5 text-zinc-700" />
                <p className="mt-3 text-sm font-semibold text-zinc-950">Solo algunas partes</p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                  Elige los bloques que estás estudiando ahora.
                </p>
                <p className="mt-3 text-xs font-medium text-zinc-400">
                  {themeBlocks.length} bloques disponibles
                </p>
              </button>

              <button
                type="button"
                onClick={() => selectMode('fallos')}
                disabled={failureCount === 0}
                className={cn(
                  'rounded-2xl border p-4 text-left shadow-fx transition-colors',
                  mode === 'fallos'
                    ? 'border-[#2F9E6B]/40 bg-[#2F9E6B]/8'
                    : 'border-zinc-200 bg-white hover:border-zinc-300 hover:bg-zinc-50',
                  failureCount === 0 && 'cursor-not-allowed opacity-50 hover:bg-white'
                )}
              >
                <TriangleAlert className="size-5 text-amber-600" />
                <p className="mt-3 text-sm font-semibold text-zinc-950">Mis fallos</p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                  Repasa solo las preguntas que has fallado en este tema.
                </p>
                <p className="mt-3 text-xs font-medium text-zinc-400">
                  {failureCount === 0
                    ? 'Aún no tienes fallos guardados'
                    : `${failureCount} para repasar`}
                </p>
              </button>
            </div>

            {mode === 'bloques' ? (
              <section className="space-y-3 rounded-2xl border border-zinc-200 bg-zinc-50/60 p-4">
                <div>
                  <p className="text-sm font-medium text-zinc-950">Elige el bloque para el test</p>
                  <p className="mt-0.5 text-xs text-zinc-500">
                    Selecciona una parte del tema. Solo se incluirán preguntas de ese bloque.
                  </p>
                </div>

                <RadioGroup
                  value={selectedBlocks[0] ?? ''}
                  onValueChange={selectBlock}
                  className="max-h-72 grid-cols-1 gap-3 overflow-y-auto sm:grid-cols-2"
                >
                  {themeBlocks.map(([id, title], index) => {
                    const itemId = `block-${id}`;
                    const letter = String.fromCharCode(65 + (index % 26));
                    return (
                      <Label
                        key={id}
                        htmlFor={itemId}
                        className={cn(
                          'flex cursor-pointer items-center gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3 shadow-fx transition-colors',
                          'hover:bg-zinc-50/80',
                          '[&:has([data-state=checked])]:border-[#2F9E6B]/40 [&:has([data-state=checked])]:bg-[#2F9E6B]/8'
                        )}
                      >
                        <RadioGroupItem value={id} id={itemId} />
                        <span className="min-w-0 flex-1 truncate text-sm font-medium text-zinc-950">
                          {title}
                        </span>
                        <span className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-[11px] font-medium text-zinc-500">
                          {letter}
                        </span>
                      </Label>
                    );
                  })}
                </RadioGroup>
              </section>
            ) : null}
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardContent className="space-y-4 p-5 md:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-[#2F9E6B]">Paso 3</p>
                <h2 className="mt-1 font-brand text-lg font-semibold tracking-tight text-zinc-950">
                  ¿Cuántas preguntas quieres?
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowOptions((v) => !v)}
                className="text-xs text-zinc-400 transition-colors hover:text-zinc-700"
              >
                {showOptions ? 'Ocultar opciones' : 'Más opciones'}
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {[10, 20, 30, 50].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setCount(n)}
                  className={cn(
                    'min-w-14 rounded-xl border px-3 py-2.5 text-sm font-medium shadow-fx transition-colors',
                    count === n
                      ? 'border-[#2F9E6B] bg-[#2F9E6B] text-white'
                      : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300'
                  )}
                >
                  {n}
                </button>
              ))}
            </div>

            {showOptions ? (
              <label className="block max-w-xs space-y-1.5 text-sm">
                <span className="text-xs font-medium text-zinc-500">Dificultad</span>
                <select
                  value={difficulty}
                  onChange={(e) =>
                    setDifficulty(e.target.value as 'todas' | QuestionDifficulty)
                  }
                  className="h-10 w-full rounded-xl border border-zinc-200 bg-white px-3 text-sm shadow-fx outline-none focus:border-[#2F9E6B]/50 focus:ring-2 focus:ring-[#2F9E6B]/20"
                >
                  <option value="todas">Todas (recomendado)</option>
                  <option value="facil">Solo fáciles</option>
                  <option value="media">Solo medias</option>
                  <option value="dificil">Solo difíciles</option>
                </select>
              </label>
            ) : null}

            <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3.5">
              <p className="text-sm text-zinc-700">
                Vas a hacer{' '}
                <span className="font-semibold text-zinc-950">
                  {canCreate && available > 0 ? readyCount : 0} preguntas
                </span>{' '}
                de <span className="font-semibold text-zinc-950">{themeTitle}</span>
                {mode !== 'tema' ? (
                  <>
                    {' '}
                    · <span className="font-medium">{modeLabel}</span>
                  </>
                ) : null}
                .
              </p>
              {available === 0 ? (
                <p className="mt-1 text-xs text-amber-700">
                  No hay preguntas con esta selección. Cambia el modo o la dificultad.
                </p>
              ) : null}
              {!canCreate ? (
                <p className="mt-1 flex items-center gap-1.5 text-xs text-amber-700">
                  <TriangleAlert className="size-3.5" />
                  Elige al menos una parte del tema.
                </p>
              ) : null}
            </div>

            <Button
              size="lg"
              className="h-11 w-full rounded-xl sm:w-auto sm:min-w-[220px]"
              onClick={buildTest}
              disabled={!canCreate || available === 0}
            >
              <PlayCircle />
              Empezar test
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }
}

import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Brain,
  ListChecks,
  MessageCircle,
  Plus,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const methodSteps = [
  {
    n: '01',
    title: 'Diagnóstico',
    copy: 'Detectamos fallos, temas débiles y lo que llevas sin repasar.',
  },
  {
    n: '02',
    title: 'Entrenamiento',
    copy: 'Cada sesión prioriza lo que más impacto tiene en tu nota.',
  },
  {
    n: '03',
    title: 'Repaso',
    copy: 'Volvemos sobre lo que puedes olvidar antes de que se pierda.',
  },
] as const;

const platformFeatures = [
  {
    title: 'Tablón',
    copy: 'Todos tus temas a la vista, con progreso y acceso directo al estudio.',
    image: '/board/derechos-humanos.png',
  },
  {
    title: 'Práctica',
    copy: 'Tests, simulacros y psicotécnicos orientados a tu oposición.',
    image: '/board/igualdad.png',
  },
  {
    title: 'Progreso',
    copy: 'Mide rachas, precisión y el siguiente paso sin perder el foco.',
    image: '/board/prevencion-riesgos.png',
  },
] as const;

const previewThemes = [
  {
    title: 'Tema 01 · Derechos Humanos',
    status: 'En curso',
    progress: 37,
    image: '/board/derechos-humanos.png',
  },
  {
    title: 'Tema 02 · Igualdad',
    status: 'Disponible',
    progress: 0,
    image: '/board/igualdad.png',
  },
  {
    title: 'Tema 03 · Prevención de Riesgos',
    status: 'Disponible',
    progress: 0,
    image: '/board/prevencion-riesgos.png',
  },
] as const;

function CampusPreview({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-2xl border border-zinc-300/80 bg-[#eceef2] shadow-[0_24px_60px_rgba(0,0,0,0.12)]',
        className
      )}
    >
      <div className="flex min-h-[360px] md:min-h-[440px]">
        {/* Icon rail */}
        <aside className="hidden w-[56px] shrink-0 flex-col items-center border-r border-zinc-300 bg-[#eceef2] py-3 sm:flex">
          <BrandMark href="" size="sm" />
          <div className="mt-auto flex flex-col items-center gap-2 pb-1">
            <span className="grid size-8 place-items-center rounded-xl bg-[#2F9E6B] text-white shadow-fx">
              <Plus className="size-4" />
            </span>
            <span className="grid size-8 place-items-center rounded-xl bg-amber-400 text-amber-950 shadow-fx">
              <Sparkles className="size-3.5" />
            </span>
            <span className="grid size-8 place-items-center rounded-xl text-zinc-400">
              <MessageCircle className="size-4" />
            </span>
          </div>
        </aside>

        {/* Nav panel */}
        <aside className="hidden w-[200px] shrink-0 flex-col border-r border-zinc-300 bg-[#eceef2] md:flex">
          <div className="flex h-12 items-center px-3">
            <span className="font-brand text-[15px] font-semibold tracking-tight text-zinc-950">
              ForceX
            </span>
          </div>
          <nav className="space-y-1 px-2 pt-1">
            {['Inicio', 'Temario', 'Práctica', 'Aula', 'Progreso'].map((label, i) => (
              <div
                key={label}
                className={cn(
                  'rounded-xl px-3 py-2 text-[13px] font-medium',
                  i === 0
                    ? 'bg-white text-zinc-950 shadow-fx'
                    : 'text-zinc-700'
                )}
              >
                {label}
              </div>
            ))}
          </nav>
        </aside>

        {/* Main */}
        <div className="flex min-w-0 flex-1 flex-col bg-white">
          <header className="flex h-12 shrink-0 items-center border-b border-zinc-100 px-4">
            <span className="font-brand text-sm font-semibold tracking-tight text-zinc-950">
              Tablón
            </span>
          </header>
          <div className="grid flex-1 gap-3 p-4 sm:grid-cols-2 xl:grid-cols-3">
            {previewThemes.map((tema) => (
              <div
                key={tema.title}
                className="overflow-hidden rounded-2xl border border-zinc-200/80 bg-white"
              >
                <div className="relative h-24 overflow-hidden bg-[#e8f5ee] sm:h-28">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={tema.image}
                    alt=""
                    className="absolute inset-0 size-full object-cover"
                  />
                  <span className="absolute left-2 top-2 rounded-lg bg-zinc-950/85 px-2 py-0.5 text-[10px] font-medium text-white">
                    {tema.progress}%
                  </span>
                </div>
                <div className="space-y-1.5 p-3">
                  <p className="line-clamp-2 text-[12px] font-semibold leading-snug text-zinc-950">
                    {tema.title}
                  </p>
                  <span className="inline-block rounded-lg bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-600">
                    {tema.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#eceef2] text-zinc-950 antialiased">
      <style>{`
        @keyframes fx-land-in {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fx-land-preview {
          from { opacity: 0; transform: translateY(28px) scale(.985); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .fx-land-1 { animation: fx-land-in .7s cubic-bezier(.22,1,.36,1) both; }
        .fx-land-2 { animation: fx-land-in .75s cubic-bezier(.22,1,.36,1) .1s both; }
        .fx-land-3 { animation: fx-land-in .8s cubic-bezier(.22,1,.36,1) .18s both; }
        .fx-land-preview { animation: fx-land-preview .9s cubic-bezier(.22,1,.36,1) .22s both; }
        @media (prefers-reduced-motion: reduce) {
          .fx-land-1, .fx-land-2, .fx-land-3, .fx-land-preview { animation: none; }
        }
      `}</style>

      <header className="sticky top-0 z-30 border-b border-zinc-300/70 bg-[#eceef2]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between px-5 md:px-6">
          <BrandMark
            showWordmark
            wordmarkClassName="font-brand text-[15px] font-semibold tracking-tight"
          />
          <nav className="hidden items-center gap-8 text-sm text-zinc-600 md:flex">
            <a href="#metodo" className="transition-colors hover:text-zinc-950">
              Método
            </a>
            <a href="#plataforma" className="transition-colors hover:text-zinc-950">
              Plataforma
            </a>
            <a href="#acceso" className="transition-colors hover:text-zinc-950">
              Acceso
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" className="hidden h-9 rounded-xl sm:inline-flex" asChild>
              <Link href="/login">Entrar</Link>
            </Button>
            <Button className="h-9 rounded-xl px-4" asChild>
              <Link href="/login">Empezar</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero — brand + one line + CTA + full-bleed product */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(47,158,107,0.12),_transparent_55%)]" />
        <div className="relative mx-auto max-w-[1120px] px-5 pt-14 md:px-6 md:pt-20">
          <div className="mx-auto max-w-[720px] text-center">
            <p className="fx-land-1 font-brand text-4xl font-semibold tracking-tight text-zinc-950 md:text-5xl">
              ForceX
            </p>
            <h1 className="fx-land-2 mt-4 text-3xl font-semibold leading-[1.12] tracking-tight text-zinc-950 md:text-5xl">
              La academia para tu oposición a Guardia Civil.
            </h1>
            <p className="fx-land-2 mx-auto mt-4 max-w-xl text-base leading-relaxed text-zinc-600 md:text-lg">
              Temario, tests y psicotécnicos en un sistema que te dice qué estudiar cada día.
            </p>
            <div className="fx-land-3 mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button className="h-11 rounded-xl px-6 text-[15px] transition-transform hover:scale-[1.02]" asChild>
                <Link href="/login">
                  Empezar ahora
                  <ArrowRight />
                </Link>
              </Button>
              <Button
                variant="outline"
                className="h-11 rounded-xl bg-white/80 px-6 text-[15px] transition-transform hover:scale-[1.02]"
                asChild
              >
                <a href="#plataforma">Ver la plataforma</a>
              </Button>
            </div>
          </div>

          <div className="fx-land-preview relative mt-12 md:mt-16">
            <CampusPreview />
          </div>
        </div>
      </section>

      {/* Método */}
      <section id="metodo" className="mx-auto max-w-[1120px] px-5 py-20 md:px-6 md:py-28">
        <div className="max-w-[640px]">
          <p className="text-sm font-medium text-[#2F9E6B]">Método</p>
          <h2 className="mt-3 font-brand text-3xl font-semibold tracking-tight md:text-4xl">
            Menos ruido. Más progreso.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-600 md:text-lg">
            ForceX convierte tu preparación en un plan diario: prioriza fallos, temas débiles y
            lo que toca repasar ahora.
          </p>
        </div>

        <ol className="mt-12 grid gap-8 border-t border-zinc-300/80 pt-10 md:grid-cols-3 md:gap-10">
          {methodSteps.map((step) => (
            <li key={step.n}>
              <p className="font-brand text-sm font-semibold text-[#2F9E6B]">{step.n}</p>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-zinc-950">
                {step.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-zinc-600">{step.copy}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Plataforma */}
      <section id="plataforma" className="border-y border-zinc-300/80 bg-white">
        <div className="mx-auto max-w-[1120px] px-5 py-20 md:px-6 md:py-28">
          <div className="max-w-[640px]">
            <p className="text-sm font-medium text-[#2F9E6B]">Plataforma</p>
            <h2 className="mt-3 font-brand text-3xl font-semibold tracking-tight md:text-4xl">
              Todo lo esencial. En un solo campus.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-600 md:text-lg">
              Estudia, practica y mide tu avance con la misma experiencia limpia del campus ForceX.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {platformFeatures.map((feature) => (
              <div key={feature.title} className="group overflow-hidden rounded-2xl border border-zinc-200 bg-[#f8f9fa]">
                <div className="relative h-40 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={feature.image}
                    alt=""
                    className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold tracking-tight text-zinc-950">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">{feature.copy}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-6 text-sm text-zinc-600">
            <span className="inline-flex items-center gap-2">
              <BookOpen className="size-4 text-[#2F9E6B]" />
              Temario completo
            </span>
            <span className="inline-flex items-center gap-2">
              <ListChecks className="size-4 text-[#2F9E6B]" />
              Tests y simulacros
            </span>
            <span className="inline-flex items-center gap-2">
              <Brain className="size-4 text-[#2F9E6B]" />
              Psicotécnicos
            </span>
            <span className="inline-flex items-center gap-2">
              <Trophy className="size-4 text-[#2F9E6B]" />
              Estadísticas
            </span>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="acceso" className="mx-auto max-w-[1120px] px-5 py-20 text-center md:px-6 md:py-28">
        <div className="flex justify-center">
          <BrandMark href="" size="lg" />
        </div>
        <h2 className="mt-6 font-brand text-3xl font-semibold tracking-tight md:text-4xl">
          Empieza con una sesión clara.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-zinc-600 md:text-lg">
          Entra al campus y organiza tu preparación a Guardia Civil desde el primer día.
        </p>
        <div className="mt-8">
          <Button className="h-11 rounded-xl px-7 text-[15px] transition-transform hover:scale-[1.02]" asChild>
            <Link href="/login">
              Entrar a ForceX
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>

      <footer className="border-t border-zinc-300/80">
        <div className="mx-auto flex max-w-[1120px] flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-zinc-500 md:flex-row md:px-6">
          <BrandMark
            size="sm"
            showWordmark
            wordmarkClassName="font-brand text-sm font-semibold text-zinc-950"
          />
          <p>Preparación inteligente para Guardia Civil.</p>
        </div>
      </footer>
    </main>
  );
}

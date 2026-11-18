'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import {
  ArrowUpDown,
  BookOpen,
  Brain,
  ClipboardList,
  Filter,
  LayoutGrid,
  List,
  ListChecks,
  MoreHorizontal,
  PlayCircle,
  Plus,
  Radio,
  Search,
  Trophy,
  Upload,
  UserPlus,
  X,
} from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { temarioTemas } from '@/lib/temario-index';
import { cn } from '@/lib/utils';

const artKeys = ['emerald', 'amber', 'rose', 'sky', 'violet', 'lime', 'teal', 'indigo', 'orange', 'cyan'] as const;

const boardImages: Record<string, string> = {
  '01': '/board/derechos-humanos.png',
  '02': '/board/igualdad.png',
  '03': '/board/prevencion-riesgos.png',
  '04': '/board/derecho-constitucional.png',
  '05': '/board/derecho-ue.png',
  '06': '/board/instituciones-internacionales.png',
};

const board = temarioTemas.map((tema, index) => ({
  href: tema.href,
  title: `Tema ${tema.n} · ${tema.title}`,
  tags: ['Temario', tema.status],
  meta: tema.meta,
  progress: tema.progress,
  assigned: `${tema.blocks.length} bloques`,
  art: artKeys[index % artKeys.length],
  image: boardImages[tema.n] as string | undefined,
  icon: BookOpen,
}));

const artStyles: Record<string, string> = {
  emerald: 'from-emerald-200 via-teal-100 to-white',
  amber: 'from-amber-200 via-orange-100 to-white',
  rose: 'from-rose-200 via-pink-100 to-white',
  sky: 'from-sky-200 via-cyan-100 to-white',
  violet: 'from-violet-200 via-fuchsia-100 to-white',
  lime: 'from-lime-200 via-green-100 to-white',
  teal: 'from-teal-200 via-emerald-100 to-white',
  indigo: 'from-indigo-200 via-sky-100 to-white',
  orange: 'from-orange-200 via-amber-100 to-white',
  cyan: 'from-cyan-200 via-sky-100 to-white',
};

function ProgressRing({ value }: { value: number }) {
  const r = 14;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <div className="relative size-9 shrink-0">
      <svg className="size-9 -rotate-90" viewBox="0 0 36 36" aria-hidden>
        <circle cx="18" cy="18" r={r} fill="none" stroke="#e4e4e7" strokeWidth="3" />
        <circle
          cx="18"
          cy="18"
          r={r}
          fill="none"
          stroke="#2F9E6B"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
        />
      </svg>
      <span className="absolute inset-0 grid place-items-center text-[9px] font-semibold text-zinc-700">
        {value}%
      </span>
    </div>
  );
}

function CardArt({
  art,
  image,
  Icon,
}: {
  art: string;
  image?: string;
  Icon: typeof BookOpen;
}) {
  if (image) {
    return (
      <div className="relative h-40 overflow-hidden bg-[#e8f5ee]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt=""
          className="absolute inset-0 size-full object-cover object-center"
        />
      </div>
    );
  }

  return (
    <div className={cn('relative h-40 overflow-hidden bg-gradient-to-br', artStyles[art])}>
      <div className="absolute -right-6 -top-8 size-32 rounded-full bg-white/40 blur-2xl" />
      <div className="absolute bottom-0 left-0 size-24 rounded-full bg-white/30 blur-xl" />
      <div className="absolute left-8 top-10 size-16 rotate-12 rounded-2xl bg-white/70 shadow-fx" />
      <div className="absolute right-10 top-8 size-20 -rotate-6 rounded-[1.25rem] bg-white/80 shadow-fx" />
      <div className="absolute bottom-6 right-8 flex size-12 items-center justify-center rounded-2xl bg-white/90 text-zinc-700 shadow-fx">
        <Icon className="size-5" />
      </div>
      <div className="absolute bottom-8 left-10 size-8 rounded-full bg-[#2F9E6B]/20" />
      <div className="absolute left-16 top-16 size-3 rounded-full bg-zinc-900/10" />
    </div>
  );
}

export default function Dashboard() {
  const [filter, setFilter] = useState('');
  const [query, setQuery] = useState('');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [sortOpen, setSortOpen] = useState(false);

  const filtered = useMemo(() => {
    return board.filter((item) => {
      const matchesFilter =
        !filter ||
        item.tags.some((tag) => tag.toLowerCase().includes(filter.toLowerCase())) ||
        item.title.toLowerCase().includes(filter.toLowerCase());
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.tags.some((tag) => tag.toLowerCase().includes(query.toLowerCase())) ||
        item.meta.toLowerCase().includes(query.toLowerCase());
      return matchesFilter && matchesQuery;
    });
  }, [filter, query]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex items-start gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-[26px] font-bold tracking-tight text-zinc-950">
                ForceX Academia
              </h1>
              <div className="flex items-center">
                <div className="flex -space-x-2">
                  {['RR', 'AM', 'LC'].map((initials) => (
                    <Avatar key={initials} className="size-7 border-2 border-white shadow-fx">
                      <AvatarFallback className="bg-zinc-200 text-[10px] font-semibold text-zinc-700">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                  ))}
                </div>
                <button
                  type="button"
                  className="ml-1.5 grid size-7 place-items-center rounded-full border border-dashed border-zinc-300 text-zinc-400 transition-colors hover:border-zinc-400 hover:text-zinc-700"
                  aria-label="Invitar"
                >
                  <UserPlus className="size-3.5" />
                </button>
              </div>
            </div>
            <p className="mt-1 text-sm text-zinc-500">
              Oposiciones Guardia Civil · Tablón del curso
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button variant="outline" className="h-10 rounded-xl px-4">
            <Upload />
            Subir
          </Button>
          <Button className="h-10 rounded-xl px-4" asChild>
            <Link href="/app/tests">
              <Plus />
              Nuevo contenido
            </Link>
          </Button>
        </div>
      </div>

      <Tabs defaultValue="tablon" className="w-full">
        <TabsList className="h-auto w-full justify-start gap-0 rounded-none border-b border-zinc-200 bg-transparent p-0 text-zinc-500">
          {[
            ['tablon', 'Tablón'],
            ['temario', 'Temario'],
            ['practica', 'Práctica'],
            ['aula', 'Aula'],
            ['progreso', 'Progreso'],
          ].map(([value, label]) => (
            <TabsTrigger
              key={value}
              value={value}
              className={cn(
                '-mb-px rounded-none border-x-0 border-t-0 border-b-2 border-transparent !bg-transparent px-3.5 py-3 text-sm !shadow-none ring-0',
                'hover:!bg-transparent hover:text-zinc-900',
                'focus-visible:!bg-transparent focus-visible:ring-0',
                'data-[state=active]:border-b-zinc-950 data-[state=active]:!bg-transparent data-[state=active]:font-semibold data-[state=active]:text-zinc-950 data-[state=active]:!shadow-none'
              )}
            >
              {label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="tablon" className="mt-5 space-y-4">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {filter ? (
                <button
                  type="button"
                  onClick={() => setFilter('')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-700 shadow-fx"
                >
                  Categoría: {filter}
                  <X className="size-3.5 text-zinc-400" />
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => setFilter('')}
                className="px-1 text-xs text-zinc-400 transition-colors hover:text-zinc-700"
              >
                Reset
              </button>
              <Button
                variant="outline"
                size="sm"
                className="h-9 rounded-xl"
                onClick={() => setFilter(filter === 'En curso' ? '' : 'En curso')}
              >
                <Filter className="size-3.5" />
                Añadir filtro
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Button
                  variant="outline"
                  size="sm"
                  className="h-9 rounded-xl"
                  onClick={() => setSortOpen((v) => !v)}
                >
                  <ArrowUpDown className="size-3.5" />
                  Fecha de creación
                </Button>
                {sortOpen ? (
                  <div className="absolute right-0 z-20 mt-1.5 min-w-[180px] rounded-xl border border-zinc-200 bg-white p-1 shadow-fx">
                    {['Fecha de creación', 'Progreso', 'Nombre'].map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setSortOpen(false)}
                        className="flex w-full rounded-lg px-3 py-2 text-left text-xs text-zinc-700 hover:bg-zinc-50"
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="flex rounded-xl border border-zinc-200 bg-white p-0.5 shadow-fx">
                <button
                  type="button"
                  onClick={() => setView('grid')}
                  className={cn(
                    'rounded-[10px] p-2 text-zinc-400 transition-colors',
                    view === 'grid' && 'bg-zinc-900 text-white'
                  )}
                  aria-label="Vista cuadrícula"
                >
                  <LayoutGrid className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setView('list')}
                  className={cn(
                    'rounded-[10px] p-2 text-zinc-400 transition-colors',
                    view === 'list' && 'bg-zinc-900 text-white'
                  )}
                  aria-label="Vista lista"
                >
                  <List className="size-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-[260px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-400" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar..."
                className="h-10 rounded-xl pl-9"
              />
            </div>
            <p className="text-sm text-zinc-400">
              <span className="font-medium text-zinc-700">{filtered.length}</span> temas
            </p>
          </div>

          <div
            className={cn(
              'grid gap-4',
              view === 'grid' ? 'sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'
            )}
          >
            {filtered.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.href + item.title} href={item.href} className="group">
                  <Card className="h-full overflow-hidden rounded-2xl border-zinc-200/80 transition-colors hover:bg-zinc-50/40">
                    <div className="relative">
                      <CardArt art={item.art} image={item.image} Icon={Icon} />
                      <Badge className="absolute left-3 top-3 border-0 bg-zinc-950/85 px-2.5 py-1 text-[11px] text-white">
                        {item.assigned}
                      </Badge>
                    </div>
                    <CardContent className="space-y-3 p-4">
                      <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug text-zinc-950 group-hover:underline">
                        {item.title}
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg bg-zinc-100 px-2 py-1 text-[11px] font-medium text-zinc-600"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-1">
                        <p className="text-xs text-zinc-400">{item.meta}</p>
                        <div className="flex items-center gap-2">
                          <ProgressRing value={item.progress} />
                          <Avatar className="size-7 shadow-fx">
                            <AvatarFallback className="bg-zinc-200 text-[10px] font-semibold text-zinc-700">
                              RR
                            </AvatarFallback>
                          </Avatar>
                          <button
                            type="button"
                            className="rounded-lg p-1.5 text-zinc-300 transition-colors hover:bg-zinc-100 hover:text-zinc-600"
                            aria-label="Más opciones"
                            onClick={(e) => e.preventDefault()}
                          >
                            <MoreHorizontal className="size-4" />
                          </button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="temario" className="mt-6">
          <Card className="rounded-2xl">
            <CardContent className="flex flex-col items-start gap-3 p-6">
              <p className="text-sm font-medium text-zinc-950">Temario Guardia Civil</p>
              <p className="text-sm text-zinc-500">
                Accede a todos los temas, bloques y unidades del temario oficial.
              </p>
              <Button className="rounded-xl" asChild>
                <Link href="/app/temario">
                  <BookOpen />
                  Abrir temario
                </Link>
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="practica" className="mt-6">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {[
              {
                href: '/app/tests',
                title: 'Tests',
                desc: 'Preguntas por tema y repaso de fallos',
                icon: ListChecks,
              },
              {
                href: '/app/simulacros',
                title: 'Simulacros',
                desc: 'Exámenes cronometrados tipo oposición',
                icon: ClipboardList,
              },
              {
                href: '/app/psicotecnicos',
                title: 'Psicotécnicos',
                desc: 'Series, aptitudes y velocidad',
                icon: Brain,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href}>
                  <Card className="h-full rounded-2xl transition-colors hover:bg-zinc-50/60">
                    <CardContent className="flex items-start gap-3 p-5">
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#2F9E6B] text-white shadow-fx">
                        <Icon className="size-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-zinc-950">{item.title}</p>
                        <p className="mt-1 text-xs text-zinc-500">{item.desc}</p>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="aula" className="mt-6">
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              {
                href: '/app/directos',
                title: 'Directos',
                desc: 'Clases en vivo y próximas sesiones',
                icon: Radio,
              },
              {
                href: '/app/videos',
                title: 'Vídeos',
                desc: 'Grabaciones y explicaciones del temario',
                icon: PlayCircle,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href}>
                  <Card className="h-full rounded-2xl transition-colors hover:bg-zinc-50/60">
                    <CardContent className="flex items-start gap-3 p-5">
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-zinc-900 text-white shadow-fx">
                        <Icon className="size-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-zinc-950">{item.title}</p>
                        <p className="mt-1 text-xs text-zinc-500">{item.desc}</p>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="progreso" className="mt-6">
          <Card className="rounded-2xl">
            <CardContent className="flex flex-col items-start gap-3 p-6">
              <p className="text-sm font-medium text-zinc-950">Tu progreso</p>
              <p className="text-sm text-zinc-500">
                Consulta estadísticas, rachas y rendimiento por bloque.
              </p>
              <Button className="rounded-xl" asChild>
                <Link href="/app/estadisticas">
                  <Trophy />
                  Ver estadísticas
                </Link>
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  ArrowRight,
  Clock3,
  ListChecks,
  PlayCircle,
  Target,
  Timer,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const modes = [
  {
    id: 'parcial',
    title: 'Simulacro parcial',
    copy: 'Un bloque o varios temas. Ideal para medir nivel sin agotar la sesión.',
    meta: '50 preguntas · 60 min',
    icon: ListChecks,
  },
  {
    id: 'completo',
    title: 'Simulacro completo',
    copy: 'Condiciones cercanas al examen: ritmo, presión y mezcla de temas.',
    meta: '100 preguntas · 100 min',
    icon: Timer,
  },
  {
    id: 'cronometrado',
    title: 'Solo cronómetro',
    copy: 'Practica velocidad y gestión del tiempo sobre un set ya conocido.',
    meta: 'Tiempo libre · modo intensivo',
    icon: Clock3,
  },
] as const;

const lengths = [25, 50, 75, 100] as const;

export default function Page() {
  const [mode, setMode] = useState<(typeof modes)[number]['id']>('parcial');
  const [count, setCount] = useState<(typeof lengths)[number]>(50);

  const selected = modes.find((m) => m.id === mode)!;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-brand text-[26px] font-semibold tracking-tight text-zinc-950">
          Simulacros
        </h1>
        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-zinc-500">
          Entrena en condiciones de examen: elige formato, número de preguntas y arranca cuando
          estés listo.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.4fr_0.8fr]">
        <Card className="rounded-2xl">
          <CardContent className="space-y-5 p-5 md:p-6">
            <div>
              <p className="text-xs font-medium text-[#2F9E6B]">Paso 1</p>
              <h2 className="mt-1 font-brand text-lg font-semibold tracking-tight text-zinc-950">
                ¿Qué tipo de simulacro quieres?
              </h2>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              {modes.map((item) => {
                const Icon = item.icon;
                const active = mode === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMode(item.id)}
                    className={cn(
                      'rounded-2xl border p-4 text-left shadow-fx transition-colors',
                      active
                        ? 'border-[#2F9E6B]/40 bg-[#2F9E6B]/8'
                        : 'border-zinc-200 bg-white hover:border-zinc-300 hover:bg-zinc-50'
                    )}
                  >
                    <Icon
                      className={cn(
                        'size-5',
                        active ? 'text-[#2F9E6B]' : 'text-zinc-700'
                      )}
                    />
                    <p className="mt-3 text-sm font-semibold text-zinc-950">{item.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-500">{item.copy}</p>
                    <p className="mt-3 text-xs font-medium text-zinc-400">{item.meta}</p>
                  </button>
                );
              })}
            </div>

            <div>
              <p className="text-xs font-medium text-[#2F9E6B]">Paso 2</p>
              <h2 className="mt-1 font-brand text-lg font-semibold tracking-tight text-zinc-950">
                ¿Cuántas preguntas?
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {lengths.map((n) => (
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
            </div>

            <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3.5">
              <p className="text-sm text-zinc-700">
                Vas a hacer un{' '}
                <span className="font-semibold text-zinc-950">{selected.title.toLowerCase()}</span>{' '}
                de <span className="font-semibold text-zinc-950">{count} preguntas</span>.
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                El banco completo de simulacros se irá activando por tema; mientras tanto puedes
                practicar con tests dirigidos.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button className="h-11 rounded-xl" asChild>
                <Link href="/app/tests">
                  <PlayCircle />
                  Ir a práctica
                  <ArrowRight />
                </Link>
              </Button>
              <Button variant="outline" className="h-11 rounded-xl" asChild>
                <Link href="/app/estadisticas">Ver progreso</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card className="rounded-2xl">
            <CardContent className="space-y-4 p-5 md:p-6">
              <div className="flex size-10 items-center justify-center rounded-xl bg-[#2F9E6B] text-white shadow-fx">
                <Target className="size-5" />
              </div>
              <div>
                <h3 className="font-brand text-base font-semibold text-zinc-950">
                  Cómo sacar partido
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                  Haz un parcial tras terminar un tema y un completo cuando quieras medir el conjunto.
                  Revisa fallos justo después.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">Sin ayudas</Badge>
                <Badge variant="secondary">Mezcla de temas</Badge>
                <Badge variant="secondary">Repaso de fallos</Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="space-y-3 p-5 md:p-6">
              <p className="text-xs font-medium text-zinc-400">Última sesión</p>
              <p className="font-brand text-3xl font-semibold tracking-tight text-zinc-950">
                —
              </p>
              <p className="text-sm text-zinc-500">
                Aún no hay simulacros guardados. Cuando completes uno, verás aquí tu marca.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

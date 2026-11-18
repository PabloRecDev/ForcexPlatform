'use client';

import Link from 'next/link';
import { useState } from 'react';
import { BookOpen, Code2, Scale, Shield } from 'lucide-react';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';
import { temarioTemas, type TemarioTema } from '@/lib/temario-index';

const PREVIEW = 4;

const tones = [
  'bg-emerald-600 text-white',
  'bg-sky-600 text-white',
  'bg-violet-600 text-white',
  'bg-amber-500 text-amber-950',
  'bg-rose-500 text-white',
  'bg-cyan-600 text-white',
  'bg-indigo-600 text-white',
  'bg-orange-500 text-white',
  'bg-teal-600 text-white',
  'bg-zinc-700 text-white',
] as const;

const icons = [Scale, BookOpen, Shield, Code2] as const;

function actionLabel(tema: TemarioTema) {
  if (tema.progress > 0 || tema.status === 'En curso') return 'Continuar';
  return 'Empezar';
}

function BlockRow({
  block,
  tone,
  Icon,
  showIcon,
  showAction,
  action,
  withLine,
}: {
  block: TemarioTema['blocks'][number];
  tone: string;
  Icon: React.ComponentType<{ className?: string }>;
  showIcon: boolean;
  showAction?: boolean;
  action?: string;
  withLine: boolean;
}) {
  return (
    <div className="relative flex items-center gap-3 py-2.5">
      {withLine ? (
        <span
          className="absolute bottom-0 left-[15px] top-[calc(50%+16px)] w-px bg-zinc-200"
          aria-hidden
        />
      ) : null}

      <Link href={block.href} className="relative z-[1] shrink-0">
        <span className={cn('flex size-8 items-center justify-center rounded-full', tone)}>
          {showIcon ? (
            <Icon className="size-3.5" />
          ) : (
            <span className="text-[10px] font-semibold leading-none">
              {block.id.split('.').pop()}
            </span>
          )}
        </span>
      </Link>

      <Link
        href={block.href}
        className="min-w-0 flex-1 truncate text-sm text-zinc-900 hover:underline"
      >
        {block.title}
      </Link>

      {showAction && action ? (
        <Link
          href={block.href}
          className="shrink-0 text-xs text-zinc-400 transition-colors hover:text-zinc-700"
        >
          {action}
        </Link>
      ) : null}
    </div>
  );
}

function TemaCard({
  tema,
  index,
  open,
  onOpenChange,
}: {
  tema: TemarioTema;
  index: number;
  open: boolean;
  onOpenChange: (next: boolean) => void;
}) {
  const tone = tones[index % tones.length];
  const Icon = icons[index % icons.length];
  const preview = tema.blocks.slice(0, PREVIEW);
  const rest = tema.blocks.slice(PREVIEW);
  const visibleCount = open ? tema.blocks.length : Math.min(PREVIEW, tema.blocks.length);

  return (
    <Collapsible open={open} onOpenChange={onOpenChange} className="min-w-0">
      <div className="flex items-baseline justify-between gap-3 border-b border-zinc-200 pb-2">
        <h2 className="truncate text-[15px] font-bold text-zinc-800">{tema.title}</h2>
        <CollapsibleTrigger className="shrink-0 cursor-pointer border-0 bg-transparent p-0 text-xs font-normal text-zinc-400 outline-none transition-colors hover:text-zinc-600">
          {open ? 'Ver menos' : `Ver todo (${tema.blocks.length})`}
        </CollapsibleTrigger>
      </div>

      <div className="mt-1">
        {preview.map((block, i) => (
          <BlockRow
            key={block.id}
            block={block}
            tone={tone}
            Icon={Icon}
            showIcon={i === 0}
            showAction={i === 0}
            action={actionLabel(tema)}
            withLine={i < visibleCount - 1}
          />
        ))}

        <CollapsibleContent>
          {rest.map((block, i) => (
            <BlockRow
              key={block.id}
              block={block}
              tone={tone}
              Icon={Icon}
              showIcon={false}
              withLine={PREVIEW + i < visibleCount - 1}
            />
          ))}
        </CollapsibleContent>
      </div>
    </Collapsible>
  );
}

export function TemarioIndex() {
  const [open, setOpen] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900">Temario</h1>
        <p className="mt-1 text-sm text-zinc-500">Tus temas de estudio</p>
      </div>

      <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
        {temarioTemas.map((tema, index) => (
          <TemaCard
            key={tema.n}
            tema={tema}
            index={index}
            open={open[tema.n] ?? false}
            onOpenChange={(next) => setOpen((prev) => ({ ...prev, [tema.n]: next }))}
          />
        ))}
      </div>
    </div>
  );
}

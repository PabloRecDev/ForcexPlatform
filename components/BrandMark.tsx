import Link from 'next/link';
import { cn } from '@/lib/utils';

type BrandMarkProps = {
  href?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showWordmark?: boolean;
  wordmarkClassName?: string;
};

const sizes = {
  sm: 'size-7',
  md: 'size-9',
  lg: 'size-12',
} as const;

export function BrandMark({
  href = '/',
  size = 'md',
  className,
  showWordmark = false,
  wordmarkClassName,
}: BrandMarkProps) {
  const mark = (
    <span className={cn('relative inline-flex items-center gap-2', className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/forcex-icon.png"
        alt="ForceX"
        className={cn('shrink-0 rounded-[10px] object-cover shadow-fx', sizes[size])}
      />
      {showWordmark && (
        <span className={cn('text-sm font-semibold tracking-tight', wordmarkClassName)}>
          ForceX
        </span>
      )}
    </span>
  );

  if (href === '' || href == null) return mark;
  return (
    <Link href={href} className="inline-flex items-center">
      {mark}
    </Link>
  );
}

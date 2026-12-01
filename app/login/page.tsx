'use client';

import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { BookOpen, Flame, ListChecks, Target } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M12 10.2v3.6h5.1c-.2 1.2-.9 2.3-1.9 3l3.1 2.4c1.8-1.7 2.9-4.1 2.9-7 0-.7-.1-1.3-.2-1.9H12z"
      />
      <path
        fill="#34A853"
        d="M5.3 14.3 4.4 15l-2.7 2.1C3.4 20.5 7.4 23 12 23c2.7 0 5-.9 6.7-2.4l-3.1-2.4c-.9.6-2.1 1-3.6 1-2.8 0-5.1-1.9-5.9-4.4z"
      />
      <path
        fill="#4A90E2"
        d="M2 7c-.6 1.2-1 2.6-1 4s.4 2.8 1 4c0 .1 3.3-2.5 3.3-2.5-.2-.6-.3-1.2-.3-1.5s.1-.9.3-1.5L2 7z"
      />
      <path
        fill="#FBBC05"
        d="M12 4.8c1.5 0 2.9.5 4 1.6l3-3C17 1.4 14.7.3 12 .3 7.4.3 3.4 2.8 1.7 6.9L5.3 9.4C6.1 6.9 8.4 4.8 12 4.8z"
      />
    </svg>
  );
}

function CampusPreview({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-[0_20px_50px_rgba(24,24,27,0.12)]',
        className
      )}
    >
      <div className="flex">
        <aside className="hidden w-[72px] shrink-0 border-r border-zinc-100 bg-zinc-50 p-2 sm:block">
          <div className="mb-3 flex justify-center">
            <BrandMark href="" size="sm" className="[&>span:first-child]:rounded-lg" />
          </div>
          <div className="space-y-2">
            {[
              'bg-[#0B3D2E]',
              'bg-[#FFC400]',
              'bg-[#1F5C45]',
              'bg-[#C60B1E]/80',
              'bg-zinc-400',
            ].map((tone) => (
              <div key={tone} className={cn('mx-auto size-7 rounded-lg shadow-fx', tone)} />
            ))}
          </div>
        </aside>
        <div className="min-w-0 flex-1 p-3">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="text-[10px] text-zinc-400">Guardia Civil</p>
              <p className="text-sm font-semibold tracking-tight">Buenas noches, Rafael</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFC400]/15 px-2 py-1 text-[10px] font-medium text-[#0B3D2E]">
              <Flame className="size-3" />
              9 días
            </span>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-3">
            <p className="text-[10px] text-zinc-400">Sesión de hoy</p>
            <p className="mt-1 text-sm font-semibold">18 preguntas prioritarias</p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-zinc-200">
              <div className="h-full w-2/3 rounded-full bg-[#0B3D2E]" />
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[
              { Icon: ListChecks, label: 'Tests' },
              { Icon: BookOpen, label: 'Temario' },
              { Icon: Target, label: 'Repaso' },
            ].map(({ Icon, label }) => (
              <div
                key={label}
                className="rounded-lg border border-zinc-200 bg-white p-2 text-center shadow-fx"
              >
                <Icon className="mx-auto size-3.5 text-zinc-700" />
                <p className="mt-1 text-[10px] font-medium text-zinc-600">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    window.setTimeout(() => {
      router.push('/app');
    }, 500);
  }

  function continueWithGoogle() {
    setLoading(true);
    window.setTimeout(() => {
      router.push('/app');
    }, 500);
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f4f5f7] px-4 py-8 text-zinc-950">
      <style>{`
        @keyframes login-bg {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes login-card {
          from { opacity: 0; transform: translateY(18px) scale(.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes login-rise {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes login-panel {
          from { opacity: 0; transform: translateX(24px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes login-preview {
          from { opacity: 0; transform: translateY(20px) rotate(7deg) scale(.96); }
          to { opacity: 1; transform: translateY(0) rotate(7deg) scale(1); }
        }
        @keyframes login-preview-back {
          from { opacity: 0; transform: translateY(16px) rotate(-6deg) scale(.9); }
          to { opacity: .7; transform: translateY(0) rotate(-6deg) scale(.92); }
        }
        .login-bg { animation: login-bg .5s ease both; }
        .login-card { animation: login-card .7s cubic-bezier(.22,1,.36,1) .05s both; }
        .login-rise-1 { animation: login-rise .55s cubic-bezier(.22,1,.36,1) .18s both; }
        .login-rise-2 { animation: login-rise .55s cubic-bezier(.22,1,.36,1) .28s both; }
        .login-rise-3 { animation: login-rise .55s cubic-bezier(.22,1,.36,1) .38s both; }
        .login-rise-4 { animation: login-rise .55s cubic-bezier(.22,1,.36,1) .48s both; }
        .login-panel { animation: login-panel .75s cubic-bezier(.22,1,.36,1) .2s both; }
        .login-preview { animation: login-preview .8s cubic-bezier(.22,1,.36,1) .35s both; }
        .login-preview-back { animation: login-preview-back .8s cubic-bezier(.22,1,.36,1) .28s both; }
        @media (prefers-reduced-motion: reduce) {
          .login-bg, .login-card, .login-rise-1, .login-rise-2, .login-rise-3, .login-rise-4,
          .login-panel, .login-preview, .login-preview-back {
            animation: none !important;
          }
        }
      `}</style>

      <div className="login-bg pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(47,158,107,0.08),transparent_32%),radial-gradient(circle_at_80%_0%,rgba(47,158,107,0.05),transparent_28%)]" />

      <div className="login-card relative w-full max-w-[980px] overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-fx">
        <div className="grid md:grid-cols-2">
          {/* Form */}
          <section className="flex flex-col justify-center px-6 py-10 sm:px-10 md:px-12 md:py-14">
            <div className="mx-auto w-full max-w-[360px]">
              <div className="login-rise-1 mb-8 flex flex-col items-center text-center">
                <div className="mb-5">
                  <BrandMark size="lg" />
                </div>
                <h1 className="text-2xl font-semibold tracking-tight">Bienvenido de nuevo</h1>
                <p className="mt-1 text-sm text-zinc-500">
                  Entra a tu academia · Guardia Civil
                </p>
              </div>

              <form className="login-rise-2 space-y-4" onSubmit={onSubmit}>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-zinc-900">
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="m@ejemplo.com"
                    className="h-11 rounded-lg border-0 bg-zinc-100"
                    defaultValue="rafael@forcex.es"
                  />
                </div>

                <Button
                  type="submit"
                  className="h-11 w-full rounded-lg bg-[#2F9E6B] shadow-fx hover:bg-[#268A5C]"
                  disabled={loading}
                >
                  {loading ? 'Enviando...' : 'Enviar acceso de un solo uso'}
                </Button>
              </form>

              <div className="login-rise-3 relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-zinc-200" />
                </div>
                <div className="relative flex justify-center text-xs uppercase tracking-wide">
                  <span className="bg-white px-3 text-zinc-400">O continúa con</span>
                </div>
              </div>

              <div className="login-rise-3">
                <Button
                  type="button"
                  variant="secondary"
                  className="h-11 w-full rounded-lg"
                  onClick={continueWithGoogle}
                  disabled={loading}
                >
                  <GoogleIcon className="size-5" />
                  <span className="sr-only">Google</span>
                </Button>
              </div>

              <p className="login-rise-4 mt-8 text-center text-xs leading-relaxed text-zinc-400">
                Al continuar, aceptas nuestros{' '}
                <button type="button" className="underline underline-offset-2 hover:text-zinc-700">
                  Términos de servicio
                </button>{' '}
                y la{' '}
                <button type="button" className="underline underline-offset-2 hover:text-zinc-700">
                  Política de privacidad
                </button>
                .
              </p>
            </div>
          </section>

          {/* Visual panel */}
          <section className="login-panel relative hidden overflow-hidden border-l border-zinc-200 bg-[#f3f4f6] md:block">
            <div
              className="absolute inset-0 opacity-[0.55]"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(24,24,27,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(24,24,27,0.05) 1px, transparent 1px)',
                backgroundSize: '28px 28px',
              }}
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(47,158,107,0.12),transparent_34%),radial-gradient(circle_at_30%_80%,rgba(47,158,107,0.08),transparent_30%)]" />

            <div className="relative flex h-full min-h-[560px] items-center justify-center p-10">
              <div className="relative w-full max-w-[420px]">
                <CampusPreview className="login-preview-back absolute left-2 top-8 w-[88%]" />
                <CampusPreview className="login-preview relative z-10 ml-6 w-[92%]" />
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

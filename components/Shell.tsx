'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Brain,
  ChevronLeft,
  ChevronRight,
  FolderKanban,
  Home,
  Languages,
  ListChecks,
  LogOut,
  MessageCircle,
  Plus,
  Radio,
  Settings,
  Sparkles,
  SpellCheck2,
  Timer,
  Trophy,
  UserRound,
  Video,
} from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { PageTransition } from '@/components/PageTransition';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

type NavItem = {
  href: string;
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
};

type Section = {
  id: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  href?: string;
  items?: NavItem[];
};

const sections: Section[] = [
  {
    id: 'inicio',
    title: 'Inicio',
    icon: Home,
    href: '/app',
  },
  {
    id: 'estudio',
    title: 'Temario',
    icon: BookOpen,
    href: '/app/temario',
  },
  {
    id: 'practica',
    title: 'Práctica',
    icon: ListChecks,
    items: [
      { href: '/app/tests', label: 'Tests', icon: ListChecks },
      { href: '/app/simulacros', label: 'Simulacros', icon: Timer },
      { href: '/app/psicotecnicos', label: 'Psicotécnicos', icon: Brain },
      { href: '/app/ingles', label: 'Inglés', icon: Languages },
      { href: '/app/ortografia', label: 'Ortografía', icon: SpellCheck2 },
    ],
  },
  {
    id: 'aula',
    title: 'Aula',
    icon: Video,
    items: [
      { href: '/app/directos', label: 'Directos', icon: Radio },
      { href: '/app/videos', label: 'Vídeos', icon: Video },
    ],
  },
  {
    id: 'progreso',
    title: 'Progreso',
    icon: Trophy,
    items: [
      { href: '/app/estadisticas', label: 'Estadísticas', icon: Trophy },
      { href: '/app/cuenta', label: 'Mi cuenta', icon: UserRound },
    ],
  },
];

const mobileNav = [
  ['/app', 'Inicio', Home],
  ['/app/temario', 'Estudio', BookOpen],
  ['/app/tests', 'Práctica', ListChecks],
  ['/app/directos', 'Aula', Video],
  ['/app/estadisticas', 'Yo', Trophy],
] as const;

function isActive(pathname: string, href: string) {
  if (href === '/app') return pathname === '/app';
  return pathname === href || pathname.startsWith(href + '/');
}

function sectionHasActive(pathname: string, section: Section) {
  if (section.href) return isActive(pathname, section.href);
  return section.items?.some((item) => isActive(pathname, item.href)) ?? false;
}

function breadcrumbLabel(pathname: string) {
  for (const section of sections) {
    if (section.href && (pathname === section.href || pathname.startsWith(section.href + '/'))) {
      return section.title;
    }
    const match = section.items?.find((i) => i.href === pathname);
    if (match) return match.label;
  }
  if (pathname.startsWith('/app/temario')) return 'Temario';
  if (pathname.startsWith('/app/cuenta')) return 'Mi cuenta';
  return 'Inicio';
}

export default function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const label = breadcrumbLabel(pathname);
  const navRef = useRef<HTMLElement>(null);
  const [panelOpen, setPanelOpen] = useState(true);
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);

  useEffect(() => {
    try {
      setProfilePhoto(localStorage.getItem('forcex-profile-photo'));
    } catch {
      /* ignore */
    }
  }, [pathname]);
  const [navHover, setNavHover] = useState<{
    top: number;
    left: number;
    width: number;
    height: number;
  } | null>(null);
  const [open, setOpen] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      sections
        .filter((s) => s.items?.length)
        .map((s) => [s.id, sectionHasActive(pathname, s)])
    )
  );

  useEffect(() => {
    setOpen((prev) => {
      const next = { ...prev };
      for (const section of sections) {
        if (section.items?.length && sectionHasActive(pathname, section)) {
          next[section.id] = true;
        }
      }
      return next;
    });
  }, [pathname]);

  function moveNavHover(el: HTMLElement) {
    const nav = navRef.current;
    if (!nav) return;
    const navRect = nav.getBoundingClientRect();
    const rect = el.getBoundingClientRect();
    setNavHover({
      top: rect.top - navRect.top + nav.scrollTop,
      left: rect.left - navRect.left + nav.scrollLeft,
      width: rect.width,
      height: rect.height,
    });
  }

  return (
    <div className="flex min-h-screen bg-[#eceef2] text-zinc-950">
      <aside className="sticky top-0 z-40 hidden h-screen w-[68px] shrink-0 flex-col items-center border-r border-zinc-300 bg-[#eceef2] pb-4 md:flex">
        <div className="flex h-14 w-full items-center justify-center">
          <BrandMark href="/app" size="md" />
        </div>

        <div className="mt-auto flex flex-col items-center gap-2">
          <Button size="icon" className="size-10 rounded-xl" asChild aria-label="Empezar práctica">
            <Link href="/app/tests">
              <Plus className="size-5" />
            </Link>
          </Button>
          <Link
            href="/app/tests"
            title="Repaso IA"
            className="grid size-10 place-items-center rounded-xl bg-amber-400 text-amber-950 shadow-fx transition-transform hover:scale-[1.03]"
          >
            <Sparkles className="size-4" />
          </Link>
          <Link
            href="/app/directos"
            title="Directos"
            className="grid size-10 place-items-center rounded-xl text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
          >
            <MessageCircle className="size-[18px]" />
          </Link>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="rounded-full outline-none ring-offset-2 transition-transform hover:scale-[1.03] focus-visible:ring-2 focus-visible:ring-[#2F9E6B]/35"
                aria-label="Menú de cuenta"
              >
                <Avatar className="size-9 shadow-fx">
                  {profilePhoto ? <AvatarImage src={profilePhoto} alt="Perfil" /> : null}
                  <AvatarFallback className="bg-zinc-900 text-[11px] text-white">
                    RR
                  </AvatarFallback>
                </Avatar>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="right" align="end" className="mb-1 ml-1">
              <DropdownMenuLabel>
                <div className="py-0.5">
                  <p className="text-sm font-medium text-zinc-950">Rafael</p>
                  <p className="text-[11px] font-normal text-zinc-400">
                    demo@forcexformacion.com
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/app/cuenta">
                  <UserRound />
                  Mi cuenta
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/app/estadisticas">
                  <Trophy />
                  Progreso
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/app/cuenta">
                  <Settings />
                  Ajustes
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-rose-600 focus:bg-rose-50 focus:text-rose-700"
                onSelect={() => {
                  try {
                    localStorage.removeItem('forcex-auth');
                  } catch {
                    /* ignore */
                  }
                  router.push('/login');
                }}
              >
                <LogOut />
                Cerrar sesión
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </aside>

      <div className="relative hidden shrink-0 md:block">
        <aside
          className={cn(
            'sticky top-0 z-30 flex h-screen flex-col overflow-hidden border-r border-zinc-300 bg-[#eceef2] transition-[width] duration-200',
            panelOpen ? 'w-[248px]' : 'w-0 border-r-0'
          )}
        >
          <div
            className={cn(
              'flex h-full w-[248px] flex-col',
              !panelOpen && 'pointer-events-none opacity-0'
            )}
          >
            <div className="flex h-14 items-center px-4">
              <Link
                href="/app"
                className="font-brand text-[19px] font-semibold tracking-tight text-zinc-950"
              >
                ForceX
              </Link>
            </div>

            <nav
              ref={navRef}
              className="relative mt-1 flex-1 space-y-1 overflow-y-auto px-2.5 pb-3"
              onMouseLeave={() => setNavHover(null)}
            >
              <div
                aria-hidden
                className={cn(
                  'pointer-events-none absolute z-0 rounded-xl bg-zinc-200/80 transition-[top,left,width,height,opacity] duration-200 ease-out',
                  navHover ? 'opacity-100' : 'opacity-0'
                )}
                style={
                  navHover
                    ? {
                        top: navHover.top,
                        left: navHover.left,
                        width: navHover.width,
                        height: navHover.height,
                      }
                    : { top: 0, left: 0, width: 0, height: 0 }
                }
              />

              {sections.map((section) => {
                const SectionIcon = section.icon;
                const activeSection = sectionHasActive(pathname, section);

                if (!section.items?.length && section.href) {
                  return (
                    <Link
                      key={section.id}
                      href={section.href}
                      onMouseEnter={(e) => moveNavHover(e.currentTarget)}
                      className={cn(
                        'relative z-10 flex h-10 w-full items-center gap-2.5 rounded-xl px-3 text-sm font-medium text-zinc-800 transition-colors',
                        activeSection && 'bg-zinc-200/70 font-semibold text-zinc-950'
                      )}
                    >
                      <SectionIcon className="size-[18px] shrink-0 text-zinc-600" />
                      <span className="truncate">{section.title}</span>
                    </Link>
                  );
                }

                return (
                  <Collapsible
                    key={section.id}
                    open={open[section.id]}
                    onOpenChange={(next) =>
                      setOpen((prev) => ({ ...prev, [section.id]: next }))
                    }
                  >
                    <CollapsibleTrigger
                      onMouseEnter={(e) => moveNavHover(e.currentTarget)}
                      className={cn(
                        'relative z-10 flex h-10 w-full cursor-pointer items-center gap-2.5 rounded-xl border-0 bg-transparent px-3 text-sm font-medium outline-none transition-colors',
                        activeSection ? 'text-zinc-950' : 'text-zinc-800'
                      )}
                    >
                      <SectionIcon className="size-[18px] shrink-0 text-zinc-600" />
                      <span className="min-w-0 flex-1 truncate text-left">
                        {section.title}
                      </span>
                      <ChevronRight
                        className={cn(
                          'size-4 shrink-0 text-zinc-500 transition-transform duration-200',
                          open[section.id] && 'rotate-90'
                        )}
                      />
                    </CollapsibleTrigger>

                    <CollapsibleContent>
                      <div className="relative z-10 ml-3.5 space-y-0.5 border-l border-zinc-300 py-1 pl-2.5">
                        {section.items?.map((item) => {
                          const ItemIcon = item.icon;
                          const active = isActive(pathname, item.href);
                          return (
                            <Link
                              key={item.href}
                              href={item.href}
                              onMouseEnter={(e) => moveNavHover(e.currentTarget)}
                              className={cn(
                                'relative z-10 flex h-9 w-full items-center gap-2.5 rounded-xl px-3 text-sm text-zinc-700 transition-colors',
                                active && 'bg-zinc-200/70 font-medium text-zinc-950'
                              )}
                            >
                              {ItemIcon ? (
                                <ItemIcon className="size-4 shrink-0 text-zinc-500" />
                              ) : null}
                              <span className="truncate">{item.label}</span>
                            </Link>
                          );
                        })}
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                );
              })}
            </nav>

            <div className="mt-auto p-3">
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-4 shadow-fx">
                <div className="mb-3 flex size-9 items-center justify-center rounded-xl bg-[#2F9E6B] text-white shadow-fx">
                  <Sparkles className="size-4" />
                </div>
                <p className="text-sm font-semibold text-zinc-950">ForceX Coach</p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                  Planifica tu sesión y repasa fallos con ayuda guiada.
                </p>
                <Button size="sm" className="mt-3 w-full rounded-xl" asChild>
                  <Link href="/app/tests">
                    Probar ahora
                    <ChevronLeft className="size-3.5 rotate-180" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </aside>

        {/* Edge handle: solo línea verde + control al hover */}
        <button
          type="button"
          onClick={() => setPanelOpen((v) => !v)}
          aria-label={panelOpen ? 'Cerrar navegación' : 'Abrir navegación'}
          className={cn(
            'group absolute top-0 z-40 flex h-full w-3 items-center justify-center border-0 bg-transparent outline-none',
            panelOpen ? 'right-0 translate-x-1/2' : 'left-0 -translate-x-1/2'
          )}
        >
          <span className="pointer-events-none absolute inset-y-0 left-1/2 w-0 -translate-x-1/2 rounded-full bg-[#2F9E6B] opacity-0 transition-all duration-150 group-hover:w-[2px] group-hover:opacity-100" />
          <span
            className={cn(
              'pointer-events-none relative grid size-6 place-items-center rounded-full border border-[#2F9E6B]/35 bg-white text-[#2F9E6B] shadow-fx',
              'opacity-0 scale-90 transition-all duration-150 group-hover:scale-100 group-hover:opacity-100'
            )}
          >
            <ChevronRight
              className={cn('size-3.5 transition-transform', panelOpen && 'rotate-180')}
            />
          </span>
        </button>
      </div>

      <div className="flex min-w-0 flex-1 flex-col bg-white">
        <main className="flex min-h-0 flex-1 flex-col">
          <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-zinc-100 px-5 md:px-6">
            <div className="flex min-w-0 items-center gap-2.5">
              <FolderKanban className="size-4 shrink-0 text-zinc-400" />
              <span className="truncate font-brand text-base font-semibold tracking-tight text-zinc-950">
                {label}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="rounded-xl md:hidden" asChild>
                <Link href="/app/cuenta" aria-label="Cuenta">
                  <UserRound />
                </Link>
              </Button>
            </div>
          </header>

          <div className="w-full flex-1 px-4 py-5 pb-24 md:px-6 md:py-6 md:pb-8">
            <PageTransition>{children}</PageTransition>
          </div>
        </main>
      </div>

      <nav className="fixed bottom-3 left-3 right-3 z-50 flex items-center justify-around rounded-2xl bg-white p-2 shadow-fx md:hidden">
        {mobileNav.map(([href, itemLabel, Icon]) => {
          const active =
            isActive(pathname, href) || (href !== '/app' && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex min-w-0 flex-1 flex-col items-center gap-1 rounded-xl px-1 py-1.5 text-[10px] text-zinc-500',
                active && 'bg-zinc-100 font-medium text-zinc-950'
              )}
            >
              <Icon className="size-[18px]" />
              <span className="truncate">{itemLabel}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

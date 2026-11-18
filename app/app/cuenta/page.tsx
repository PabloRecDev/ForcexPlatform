'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Bell,
  Camera,
  Check,
  CreditCard,
  Lock,
  Mail,
  Save,
  Target,
  UserRound,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

const PHOTO_KEY = 'forcex-profile-photo';
const PROFILE_KEY = 'forcex-profile-data';

type ProfileData = {
  name: string;
  email: string;
  goal: string;
  phone: string;
};

const defaultProfile: ProfileData = {
  name: 'Rafael',
  email: 'demo@forcexformacion.com',
  goal: 'Guardia Civil 2027',
  phone: '',
};

export default function Page() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [photo, setPhoto] = useState<string | null>(null);
  const [profile, setProfile] = useState<ProfileData>(defaultProfile);
  const [saved, setSaved] = useState(false);
  const [notifyEmail, setNotifyEmail] = useState(true);
  const [notifyPush, setNotifyPush] = useState(false);

  useEffect(() => {
    try {
      const storedPhoto = localStorage.getItem(PHOTO_KEY);
      if (storedPhoto) setPhoto(storedPhoto);
      const storedProfile = localStorage.getItem(PROFILE_KEY);
      if (storedProfile) setProfile({ ...defaultProfile, ...JSON.parse(storedProfile) });
    } catch {
      /* ignore */
    }
  }, []);

  function onPhotoChange(file: File | null) {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      setPhoto(result);
      try {
        localStorage.setItem(PHOTO_KEY, result);
      } catch {
        /* quota */
      }
    };
    reader.readAsDataURL(file);
  }

  function removePhoto() {
    setPhoto(null);
    localStorage.removeItem(PHOTO_KEY);
    if (fileRef.current) fileRef.current.value = '';
  }

  function saveProfile() {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2000);
  }

  const initials = profile.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-brand text-[26px] font-semibold tracking-tight text-zinc-950">
          Mi cuenta
        </h1>
        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-zinc-500">
          Gestiona tu perfil, foto, preferencias y plan de ForceX.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
        <Card className="h-fit rounded-2xl">
          <CardContent className="flex flex-col items-center p-6 text-center">
            <div className="relative">
              <Avatar className="size-28 shadow-fx">
                {photo ? <AvatarImage src={photo} alt={profile.name} /> : null}
                <AvatarFallback className="bg-zinc-900 text-2xl font-semibold text-white">
                  {initials || 'RR'}
                </AvatarFallback>
              </Avatar>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="absolute bottom-1 right-1 grid size-9 place-items-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-fx transition-colors hover:bg-zinc-50"
                aria-label="Cambiar foto"
              >
                <Camera className="size-4" />
              </button>
            </div>

            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => onPhotoChange(e.target.files?.[0] ?? null)}
            />

            <h2 className="mt-4 font-brand text-lg font-semibold text-zinc-950">
              {profile.name}
            </h2>
            <p className="mt-0.5 text-sm text-zinc-500">{profile.email}</p>
            <Badge className="mt-3 border-0 bg-[#2F9E6B]/12 text-[#2F9E6B]">Plan Pro</Badge>

            <div className="mt-5 flex w-full flex-col gap-2">
              <Button
                variant="outline"
                className="w-full rounded-xl"
                onClick={() => fileRef.current?.click()}
              >
                <Camera />
                Subir foto
              </Button>
              {photo ? (
                <Button
                  variant="ghost"
                  className="w-full rounded-xl text-zinc-500"
                  onClick={removePhoto}
                >
                  Quitar foto
                </Button>
              ) : null}
            </div>

            <p className="mt-3 text-[11px] leading-relaxed text-zinc-400">
              JPG o PNG. Se guarda en este dispositivo para la demo.
            </p>
          </CardContent>
        </Card>

        <Tabs defaultValue="perfil" className="w-full">
          <TabsList className="h-auto w-full justify-start gap-0 rounded-none border-b border-zinc-200 bg-transparent p-0 text-zinc-500">
            {[
              ['perfil', 'Perfil', UserRound],
              ['preferencias', 'Preferencias', Bell],
              ['plan', 'Plan', CreditCard],
              ['seguridad', 'Seguridad', Lock],
            ].map(([value, label, Icon]) => {
              const TabIcon = Icon as typeof UserRound;
              return (
                <TabsTrigger
                  key={value as string}
                  value={value as string}
                  className={cn(
                    '-mb-px rounded-none border-x-0 border-t-0 border-b-2 border-transparent !bg-transparent px-3.5 py-3 text-sm !shadow-none ring-0',
                    'hover:!bg-transparent hover:text-zinc-900',
                    'data-[state=active]:border-b-zinc-950 data-[state=active]:!bg-transparent data-[state=active]:font-semibold data-[state=active]:text-zinc-950 data-[state=active]:!shadow-none'
                  )}
                >
                  <TabIcon className="size-3.5" />
                  {label as string}
                </TabsTrigger>
              );
            })}
          </TabsList>

          <TabsContent value="perfil" className="mt-5 space-y-4">
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle>Datos personales</CardTitle>
                <CardDescription>
                  Información visible en tu perfil de alumno.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nombre</Label>
                    <Input
                      id="name"
                      value={profile.name}
                      onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))}
                      className="rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="goal">Objetivo</Label>
                    <div className="relative">
                      <Target className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-400" />
                      <Input
                        id="goal"
                        value={profile.goal}
                        onChange={(e) => setProfile((p) => ({ ...p, goal: e.target.value }))}
                        className="rounded-xl pl-9"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-400" />
                      <Input
                        id="email"
                        type="email"
                        value={profile.email}
                        onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))}
                        className="rounded-xl pl-9"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Teléfono</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+34 600 000 000"
                      value={profile.phone}
                      onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))}
                      className="rounded-xl"
                    />
                  </div>
                </div>

                <Separator />

                <div className="flex flex-wrap items-center gap-2">
                  <Button className="rounded-xl" onClick={saveProfile}>
                    {saved ? <Check /> : <Save />}
                    {saved ? 'Guardado' : 'Guardar cambios'}
                  </Button>
                  <p className="text-xs text-zinc-400">
                    Los cambios se guardan localmente en esta demo.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="preferencias" className="mt-5 space-y-4">
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle>Notificaciones</CardTitle>
                <CardDescription>
                  Elige cómo quieres que ForceX te avise del estudio.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  {
                    id: 'email',
                    title: 'Recordatorios por email',
                    desc: 'Resumen semanal y avisos de sesión.',
                    checked: notifyEmail,
                    onChange: setNotifyEmail,
                  },
                  {
                    id: 'push',
                    title: 'Avisos en la plataforma',
                    desc: 'Fallos pendientes y directos próximos.',
                    checked: notifyPush,
                    onChange: setNotifyPush,
                  },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => item.onChange(!item.checked)}
                    className={cn(
                      'flex w-full items-start justify-between gap-4 rounded-xl border px-4 py-3.5 text-left shadow-fx transition-colors',
                      item.checked
                        ? 'border-[#2F9E6B]/35 bg-[#2F9E6B]/8'
                        : 'border-zinc-200 bg-white hover:bg-zinc-50'
                    )}
                  >
                    <div>
                      <p className="text-sm font-medium text-zinc-950">{item.title}</p>
                      <p className="mt-0.5 text-xs text-zinc-500">{item.desc}</p>
                    </div>
                    <span
                      className={cn(
                        'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors',
                        item.checked
                          ? 'border-[#2F9E6B] bg-[#2F9E6B] text-white'
                          : 'border-zinc-300 bg-white'
                      )}
                    >
                      {item.checked ? <Check className="size-3" /> : null}
                    </span>
                  </button>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="plan" className="mt-5 space-y-4">
            <Card className="rounded-2xl">
              <CardHeader>
                <div className="flex flex-wrap items-center gap-2">
                  <CardTitle>Plan ForceX Pro</CardTitle>
                  <Badge className="border-0 bg-[#2F9E6B] text-white">Activo</Badge>
                </div>
                <CardDescription>
                  Acceso completo a temario, tests, psicotécnicos y aula.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    ['Temario', 'Incluido'],
                    ['Práctica', 'Ilimitada'],
                    ['Renovación', 'Demo'],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3"
                    >
                      <p className="text-xs text-zinc-400">{label}</p>
                      <p className="mt-1 text-sm font-semibold text-zinc-950">{value}</p>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-zinc-500">
                  La facturación real se conectará más adelante. Esta vista es de demostración.
                </p>
                <Button variant="outline" className="rounded-xl">
                  <CreditCard />
                  Ver facturación
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="seguridad" className="mt-5 space-y-4">
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle>Contraseña</CardTitle>
                <CardDescription>
                  Actualiza tu acceso. En esta demo no se envía al servidor.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="current">Contraseña actual</Label>
                    <Input id="current" type="password" className="rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="next">Nueva contraseña</Label>
                    <Input id="next" type="password" className="rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirm">Confirmar</Label>
                    <Input id="confirm" type="password" className="rounded-xl" />
                  </div>
                </div>
                <Button className="rounded-xl">
                  <Lock />
                  Actualizar contraseña
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

import { tema3Blocks } from './tema3/content';
import { tema4Blocks } from './tema4';
import { tema5Blocks } from './tema5';
import { tema6Blocks } from './tema6';
import { tema7Blocks, tema7Groups } from './tema7';
import { tema8Blocks } from './tema8';
import { tema9Blocks } from './tema9';
import { tema10Blocks } from './tema10';

export type TemarioBlock = {
  id: string;
  title: string;
  meta: string;
  href: string;
};

export type TemarioStatus = 'En curso' | 'Disponible' | 'En revisión' | 'En desarrollo';

export type TemarioTema = {
  n: string;
  title: string;
  meta: string;
  progress: number;
  status: TemarioStatus;
  href: string;
  blocks: TemarioBlock[];
};

const tema1Blocks: TemarioBlock[] = [
  { id: '1.1', title: 'Carta de las Naciones Unidas. Órganos', meta: 'Carta ONU', href: '/app/temario/tema-1' },
  { id: '1.2', title: 'Declaración Universal de Derechos Humanos', meta: '30 artículos', href: '/app/temario/tema-1/1-2' },
  { id: '1.3', title: 'Convenio Europeo de Derechos Humanos · TEDH', meta: 'Arts. 19–51', href: '/app/temario/tema-1/1-3' },
  { id: '1.4', title: 'Carta Social Europea (revisada)', meta: '31 artículos + Anexo', href: '/app/temario/tema-1/1-4' },
  { id: '1.5', title: 'PIDESC', meta: '31 artículos', href: '/app/temario/tema-1/1-5' },
  { id: '1.6', title: 'PIDCP', meta: '53 artículos', href: '/app/temario/tema-1/1-6' },
  { id: '1.7', title: 'Consejo de Derechos Humanos de la ONU', meta: 'Resolución 60/251', href: '/app/temario/tema-1/1-7' },
  { id: '1.8', title: 'Convención contra la Tortura', meta: '33 artículos', href: '/app/temario/tema-1/1-8' },
  { id: '1.9', title: 'Protocolo Facultativo contra la Tortura', meta: '37 artículos', href: '/app/temario/tema-1/1-9' },
  { id: '1.10', title: 'Carta de Derechos Fundamentales de la UE', meta: '54 artículos', href: '/app/temario/tema-1/1-10' },
  { id: '1.11', title: 'Estatuto de Roma de la CPI', meta: 'Arts. 1–128', href: '/app/temario/tema-1/1-11' },
  { id: '1.12', title: 'LO 18/2003 de cooperación con la CPI', meta: '25 artículos + disposiciones', href: '/app/temario/tema-1/1-12' },
  { id: '1.13', title: 'Defensor del Pueblo · Consejo Asesor del MNP', meta: 'Arts. 19–22', href: '/app/temario/tema-1/1-13' },
];

const tema2Blocks: TemarioBlock[] = [
  { id: '2.1', title: 'Principio de igualdad y tutela contra la discriminación', meta: 'Arts. 3–13', href: '/app/temario/tema-2#s01' },
  { id: '2.2', title: 'Políticas públicas · Principios generales', meta: 'Arts. 14–22', href: '/app/temario/tema-2#s02' },
  { id: '2.3', title: 'Igualdad y medios de comunicación', meta: 'Arts. 36–41', href: '/app/temario/tema-2#s03' },
  { id: '2.4', title: 'Derecho al trabajo en igualdad', meta: 'Arts. 42–50', href: '/app/temario/tema-2#s04' },
  { id: '2.5', title: 'Empleo público', meta: 'Arts. 51–68', href: '/app/temario/tema-2#s05' },
  { id: '2.6', title: 'Responsabilidad social de las empresas', meta: 'Arts. 69–72', href: '/app/temario/tema-2#s06' },
  { id: '2.7', title: 'Igualdad en el ámbito mercantil', meta: 'Arts. 73–75', href: '/app/temario/tema-2#s07' },
  { id: '2.8', title: 'Disposiciones organizativas', meta: 'Arts. 76–78', href: '/app/temario/tema-2#s08' },
];

function asBlocks(items: readonly { id: string; title: string; meta: string; href: string }[]): TemarioBlock[] {
  return items.map((b) => ({ id: b.id, title: b.title, meta: b.meta, href: b.href }));
}

export const temarioTemas: TemarioTema[] = [
  {
    n: '01',
    title: 'Derechos Humanos',
    meta: `${tema1Blocks.length} bloques · 4 h 35 min`,
    progress: 37,
    status: 'En curso',
    href: '/app/temario/tema-1',
    blocks: tema1Blocks,
  },
  {
    n: '02',
    title: 'Igualdad efectiva de mujeres y hombres',
    meta: `${tema2Blocks.length} bloques · LO 3/2007`,
    progress: 0,
    status: 'Disponible',
    href: '/app/temario/tema-2',
    blocks: tema2Blocks,
  },
  {
    n: '03',
    title: 'Prevención de Riesgos Laborales',
    meta: `${tema3Blocks.length} bloques · Ley 31/1995 · RD 67/2010 · RD 179/2005`,
    progress: 0,
    status: 'Disponible',
    href: '/app/temario/tema-3',
    blocks: asBlocks(tema3Blocks),
  },
  {
    n: '04',
    title: 'Derecho Constitucional',
    meta: `${tema4Blocks.length} bloques · Constitución · Defensor del Pueblo · LO 1/1982`,
    progress: 0,
    status: 'Disponible',
    href: '/app/temario/tema-4',
    blocks: asBlocks(tema4Blocks),
  },
  {
    n: '05',
    title: 'Derecho de la Unión Europea',
    meta: `${tema5Blocks.length} bloques · TUE + TFUE`,
    progress: 0,
    status: 'Disponible',
    href: '/app/temario/tema-5',
    blocks: asBlocks(tema5Blocks),
  },
  {
    n: '06',
    title: 'Instituciones Internacionales',
    meta: `${tema6Blocks.length} bloques de estudio`,
    progress: 0,
    status: 'Disponible',
    href: '/app/temario/tema-6',
    blocks: asBlocks(tema6Blocks),
  },
  {
    n: '07',
    title: 'Derecho Civil',
    meta: `${tema7Groups.length} áreas · ${tema7Blocks.length} apartados · Arts. 1–332`,
    progress: 0,
    status: 'En revisión',
    href: '/app/temario/tema-7',
    blocks: asBlocks(tema7Blocks),
  },
  {
    n: '08',
    title: 'Derecho Penal',
    meta: `${tema8Blocks.length} bloques · Código Penal`,
    progress: 0,
    status: 'En desarrollo',
    href: '/app/temario/tema-8',
    blocks: asBlocks(tema8Blocks),
  },
  {
    n: '09',
    title: 'Derecho Procesal Penal',
    meta: `${tema9Blocks.length} unidades · Cinco normas`,
    progress: 0,
    status: 'Disponible',
    href: '/app/temario/tema-9',
    blocks: asBlocks(tema9Blocks),
  },
  {
    n: '10',
    title: 'Derecho Administrativo',
    meta: `${tema10Blocks.length} unidades · Leyes 39/2015 y 40/2015`,
    progress: 0,
    status: 'En desarrollo',
    href: '/app/temario/tema-10',
    blocks: asBlocks(tema10Blocks),
  },
];

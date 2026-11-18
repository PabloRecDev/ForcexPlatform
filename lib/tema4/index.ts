import type {FxBlock} from '../../components/ForcexThemeBlockPage';
import {tema4Content as baseContent,tema4Blocks as baseBlocks} from './content';
import {block42} from './block42';
import {block43} from './block43';
import {block44} from './block44';
import {block45} from './block45';
import {block46} from './block46';
import {block47} from './block47';
import {block48} from './block48';
import {block49} from './block49';
import {block410} from './block410';
import {block411} from './block411';
import {block412} from './block412';
import {block413} from './block413';
import {block414} from './block414';

export const tema4Blocks=[
 ...baseBlocks.map(b=>({...b})),
 {id:'4.2',title:'Constitución · Derechos fundamentales I',meta:'Arts. 10–29',href:'/app/temario/tema-4/4-2'},
 {id:'4.3',title:'Constitución · Derechos, garantías y suspensión',meta:'Arts. 30–55',href:'/app/temario/tema-4/4-3'},
 {id:'4.4',title:'Constitución · La Corona',meta:'Arts. 56–65',href:'/app/temario/tema-4/4-4'},
 {id:'4.5',title:'Constitución · Cortes Generales',meta:'Arts. 66–96',href:'/app/temario/tema-4/4-5'},
 {id:'4.6',title:'Constitución · Gobierno y Administración',meta:'Arts. 97–116',href:'/app/temario/tema-4/4-6'},
 {id:'4.7',title:'Constitución · Poder Judicial, Economía y Hacienda',meta:'Arts. 117–136',href:'/app/temario/tema-4/4-7'},
 {id:'4.8',title:'Constitución · Organización Territorial',meta:'Arts. 137–158',href:'/app/temario/tema-4/4-8'},
 {id:'4.9',title:'Constitución · Tribunal Constitucional y reforma',meta:'Arts. 159–169',href:'/app/temario/tema-4/4-9'},
 {id:'4.10',title:'Constitución · Disposiciones y matriz global',meta:'4 DA · 9 DT · DD · DF',href:'/app/temario/tema-4/4-10'},
 {id:'4.11',title:'LO 3/1981 · Nombramiento, cese y condiciones',meta:'Arts. 1–8',href:'/app/temario/tema-4/4-11'},
 {id:'4.12',title:'LO 3/1981 · Procedimiento',meta:'Arts. 9–27',href:'/app/temario/tema-4/4-12'},
 {id:'4.13',title:'LO 3/1981 · Resoluciones, informes y MNP',meta:'Arts. 28–33 + DF Única',href:'/app/temario/tema-4/4-13'},
 {id:'4.14',title:'LO 1/1982 · Honor, intimidad y propia imagen',meta:'Arts. 1–9 + disposiciones',href:'/app/temario/tema-4/4-14'},
] as const;

export const tema4Content:Record<string,FxBlock>={
 ...baseContent,
 '4.2':block42,
 '4.3':block43,
 '4.4':block44,
 '4.5':block45,
 '4.6':block46,
 '4.7':block47,
 '4.8':block48,
 '4.9':block49,
 '4.10':block410,
 '4.11':block411,
 '4.12':block412,
 '4.13':block413,
 '4.14':block414,
};

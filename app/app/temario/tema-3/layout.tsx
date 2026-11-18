import ForcexThemeFrame from '../../../../components/ForcexThemeFrame';

const blocks=[
 {id:'3.1',title:'Ley 31/1995 · Conceptos y ámbito',meta:'Arts. 1–4',href:'/app/temario/tema-3'},
 {id:'3.2',title:'Ley 31/1995 · Política preventiva',meta:'Arts. 5–13',href:'/app/temario/tema-3/3-2'},
 {id:'3.3',title:'Ley 31/1995 · Derechos y obligaciones',meta:'Arts. 14–29',href:'/app/temario/tema-3/3-3'},
 {id:'3.4',title:'Ley 31/1995 · Responsabilidades y sanciones',meta:'Art. 41 + arts. 42–54',href:'/app/temario/tema-3/3-4'},
 {id:'3.5',title:'RD 67/2010 · Administración General del Estado',meta:'Arts. 1–11',href:'/app/temario/tema-3/3-5'},
 {id:'3.6',title:'RD 67/2010 · Disposiciones y anexos',meta:'DA, DT, DD, DF y anexos',href:'/app/temario/tema-3/3-6'},
 {id:'3.7',title:'RD 179/2005 · Prevención en Guardia Civil',meta:'Arts. 1–12 + 3 bis',href:'/app/temario/tema-3/3-7'},
 {id:'3.8',title:'RD 179/2005 · Órganos y disposiciones',meta:'Arts. 13–16 + disposiciones',href:'/app/temario/tema-3/3-8'},
];

export default function Layout({children}:{children:React.ReactNode}){
 return <ForcexThemeFrame themeNo={3} title="Prevención de Riesgos Laborales" subtitle="Ley 31/1995, RD 67/2010 y RD 179/2005 bajo un único estándar ForceX de estudio, con reforma 2026 integrada." blocks={blocks}>{children}</ForcexThemeFrame>;
}

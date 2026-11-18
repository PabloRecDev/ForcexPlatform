import ForcexThemeFrame from '../../../../components/ForcexThemeFrame';

const blocks=[
 {id:'2.1',title:'Principio de igualdad y tutela contra la discriminación',meta:'Arts. 3–13',href:'/app/temario/tema-2#s01'},
 {id:'2.2',title:'Políticas públicas · Principios generales',meta:'Arts. 14–22',href:'/app/temario/tema-2#s02'},
 {id:'2.3',title:'Igualdad y medios de comunicación',meta:'Arts. 36–41',href:'/app/temario/tema-2#s03'},
 {id:'2.4',title:'Derecho al trabajo en igualdad',meta:'Arts. 42–50',href:'/app/temario/tema-2#s04'},
 {id:'2.5',title:'Empleo público',meta:'Arts. 51–68',href:'/app/temario/tema-2#s05'},
 {id:'2.6',title:'Responsabilidad social de las empresas',meta:'Arts. 69–72',href:'/app/temario/tema-2#s06'},
 {id:'2.7',title:'Igualdad en el ámbito mercantil',meta:'Arts. 73–75',href:'/app/temario/tema-2#s07'},
 {id:'2.8',title:'Disposiciones organizativas',meta:'Arts. 76–78',href:'/app/temario/tema-2#s08'},
];

export default function Layout({children}:{children:React.ReactNode}){
 return <ForcexThemeFrame themeNo={2} title="Igualdad efectiva de mujeres y hombres" subtitle="LO 3/2007 estudiada con el mismo lenguaje visual ForceX: literalidad, sujetos, cifras, excepciones, comparativas y recuperación rápida para test." blocks={blocks}>{children}</ForcexThemeFrame>;
}

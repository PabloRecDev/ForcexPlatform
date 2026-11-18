import ForcexThemeFrame from '../../../../components/ForcexThemeFrame';

const blocks=[
 {id:'1.1',title:'Carta de las Naciones Unidas. Órganos',meta:'Carta ONU',href:'/app/temario/tema-1'},
 {id:'1.2',title:'Declaración Universal de Derechos Humanos',meta:'30 artículos',href:'/app/temario/tema-1/1-2'},
 {id:'1.3',title:'Convenio Europeo de Derechos Humanos · TEDH',meta:'Arts. 19–51',href:'/app/temario/tema-1/1-3'},
 {id:'1.4',title:'Carta Social Europea (revisada)',meta:'31 artículos + Anexo',href:'/app/temario/tema-1/1-4'},
 {id:'1.5',title:'PIDESC',meta:'31 artículos',href:'/app/temario/tema-1/1-5'},
 {id:'1.6',title:'PIDCP',meta:'53 artículos',href:'/app/temario/tema-1/1-6'},
 {id:'1.7',title:'Consejo de Derechos Humanos de la ONU',meta:'Resolución 60/251',href:'/app/temario/tema-1/1-7'},
 {id:'1.8',title:'Convención contra la Tortura',meta:'33 artículos',href:'/app/temario/tema-1/1-8'},
 {id:'1.9',title:'Protocolo Facultativo contra la Tortura',meta:'37 artículos',href:'/app/temario/tema-1/1-9'},
 {id:'1.10',title:'Carta de Derechos Fundamentales de la UE',meta:'54 artículos',href:'/app/temario/tema-1/1-10'},
 {id:'1.11',title:'Estatuto de Roma de la CPI',meta:'Arts. 1–128',href:'/app/temario/tema-1/1-11'},
 {id:'1.12',title:'LO 18/2003 de cooperación con la CPI',meta:'25 artículos + disposiciones',href:'/app/temario/tema-1/1-12'},
 {id:'1.13',title:'Defensor del Pueblo · Consejo Asesor del MNP',meta:'Arts. 19–22',href:'/app/temario/tema-1/1-13'},
];

export default function Layout({children}:{children:React.ReactNode}){
 return <ForcexThemeFrame themeNo={1} title="Derechos Humanos" subtitle="Teoría completa orientada a test: literalidad, órganos, cifras, excepciones y trampas con una única experiencia visual ForceX." blocks={blocks}>{children}</ForcexThemeFrame>;
}

import type {ReactNode} from 'react';

export type FxStudyKind='actor'|'number'|'trap'|'term';
export type FxStudyRange={start:number;end:number;kind:FxStudyKind;priority:number};

export const FORCEX_STUDY_PHRASES:Record<FxStudyKind,string[]>={
 actor:['Administración General del Estado','Administraciones públicas','Poderes Públicos','Consejo de Ministros','Inspección de Trabajo y Seguridad Social','Instituto Nacional de Seguridad y Salud en el Trabajo','Instituto Nacional de Seguridad e Higiene en el Trabajo','Comisión Nacional de Seguridad y Salud en el Trabajo','Dirección General de la Función Pública','Dirección General de la Guardia Civil','Consejo de la Guardia Civil','Delegados de Prevención','Comité de Seguridad y Salud','Comités de Seguridad y Salud','Servicio de Prevención','Servicios de Prevención','órganos de prevención','órgano de prevención','autoridad laboral','autoridad sanitaria','Asamblea General','Consejo de Seguridad','Secretario General','Corte Internacional de Justicia','Gobierno','Cortes Generales','corporaciones locales','empresa','empresario','trabajadores','INSST','ITSS','DGFP','DGGC'],
 number:['ocho definiciones','8 definiciones','nueve principios','9 principios','diez principios','10 principios','seis deberes','6 deberes','cuatro deberes','4 deberes','doce criterios','12 criterios','seis obligaciones','6 obligaciones','24 horas','3 días hábiles','30 días hábiles','3 meses','6 meses','1 año','8 años','40 %','50 o más','50+','250 y 500','250–500','más de 500','2 especialidades','3 especialidades','4 disciplinas','dos votos','un voto'],
 trap:['no será de aplicación','no serán de aplicación','no se aplica','no podrá','no podrán','no puede','no pueden','no hará','sin perjuicio','sin distinción','salvo','excepto','únicamente','exclusivamente','solo excepcionalmente','sólo excepcionalmente','previa consulta','previo informe','siempre que sea posible','en lo posible','con carácter general','en todo caso','derogado','derogada','derogados','suprimido','suprimida','nulos y sin efecto','única legitimada','nadie','arbitrariamente'],
 term:['Derecho necesario mínimo indisponible','riesgo laboral grave e inminente','riesgo grave e inminente','daños derivados del trabajo','equipo de protección individual','equipo de trabajo','condición de trabajo','riesgo laboral','acción preventiva','principios de la acción preventiva','protección colectiva','protección individual','Plan de Prevención','plan de prevención','evaluación de riesgos laborales','evaluación de riesgos','planificación de la actividad preventiva','vigilancia de la salud','participación equilibrada','primeros auxilios','lucha contra incendios','conducto regular','leal cooperación','servicio de prevención propio','servicio mancomunado','misiones militares','actividades militares de la Guardia Civil','aptitud para el puesto','normativa general sobre prevención de riesgos laborales','discriminación directa','discriminación indirecta','principio informador del ordenamiento jurídico','carácter transversal','presencia equilibrada','acciones positivas','acción positiva','indemnidad frente a represalias','publicidad ilícita','propósito o efecto','situación comparable','objetivo legítimo','razonables y proporcionadas','reales, efectivas y proporcionadas','libres e iguales en dignidad y derechos','recurso efectivo','presunción de inocencia','edad núbil','injerencias arbitrarias']
};

function phraseRanges(text:string,phrase:string,kind:FxStudyKind,priority:number){
 const ranges:FxStudyRange[]=[];const hay=text.toLocaleLowerCase('es');const needle=phrase.toLocaleLowerCase('es');let from=0;
 while(from<hay.length){const start=hay.indexOf(needle,from);if(start<0)break;const end=start+phrase.length;const word=/[\p{L}\p{N}_]/u;const left=start===0||!word.test(needle[0])||!word.test(hay[start-1]);const right=end===hay.length||!word.test(needle[needle.length-1])||!word.test(hay[end]);if(left&&right)ranges.push({start,end,kind,priority});from=end;}
 return ranges;
}

export function forcexStudyRanges(text:string,extraPhrases?:Partial<Record<FxStudyKind,string[]>>){
 const candidates:FxStudyRange[]=[];const priorities:Record<FxStudyKind,number>={trap:40,actor:30,number:20,term:10};
 (Object.keys(FORCEX_STUDY_PHRASES) as FxStudyKind[]).forEach(kind=>FORCEX_STUDY_PHRASES[kind].forEach(p=>candidates.push(...phraseRanges(text,p,kind,priorities[kind]))));
 if(extraPhrases)(Object.keys(extraPhrases) as FxStudyKind[]).forEach(kind=>extraPhrases[kind]?.forEach(p=>candidates.push(...phraseRanges(text,p,kind,priorities[kind]+1))));
 const numeric=/\b\d+(?:[.,]\d+)?(?:\s*(?:%|horas?|días?(?:\s+hábiles)?|meses?|años?|trabajadores?|empleados?|especialidades?|disciplinas?|principios?|deberes?|votos?|representantes?|criterios?|obligaciones?|artículos?))?\b/gi;
 let m:RegExpExecArray|null;while((m=numeric.exec(text))!==null)candidates.push({start:m.index,end:m.index+m[0].length,kind:'number',priority:15});
 candidates.sort((a,b)=>a.start-b.start||b.priority-a.priority||(b.end-b.start)-(a.end-a.start));const chosen:FxStudyRange[]=[];let cursor=-1;
 for(const c of candidates){if(c.start<cursor)continue;chosen.push(c);cursor=c.end;}return chosen;
}

export function StudyText({text,extraPhrases}:{text:string;extraPhrases?:Partial<Record<FxStudyKind,string[]>>}){
 const ranges=forcexStudyRanges(text,extraPhrases);if(!ranges.length)return <>{text}</>;const out:ReactNode[]=[];let cursor=0;
 ranges.forEach((r,i)=>{if(r.start>cursor)out.push(<span key={'t'+i}>{text.slice(cursor,r.start)}</span>);out.push(<mark key={'m'+i} className={'fxStudyHighlight '+r.kind}>{text.slice(r.start,r.end)}</mark>);cursor=r.end;});
 if(cursor<text.length)out.push(<span key="tail">{text.slice(cursor)}</span>);return <>{out}</>;
}

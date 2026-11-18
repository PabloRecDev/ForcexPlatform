import {tema8Ordered} from '../tema8';
import type {TestQuestion,QuestionOption} from './types';
const ids:QuestionOption['id'][]=['A','B','C','D'];
export const theme8Blocks=tema8Ordered.filter(b=>b.questions.length>0).map(b=>[b.id,b.short] as [string,string]);
export const theme8Questions:TestQuestion[]=tema8Ordered.flatMap(block=>block.questions.map((q,index)=>{
 const shift=(index+Number(block.id.split('.')[1]))%4;
 const options=q.options!.map((_,i)=>q.options![(i+shift)%4]);
 const match=q.ref?.match(/(\d+)(?:\s+(bis|ter|quater|quinquies))?/i);
 const article=match?match[1]+(match[2]?'-'+match[2].toLowerCase():''):'comprobacion';
 return {
  id:`fx8-${block.id}-${index+1}`,origin:'FORCEX',difficulty:index<4?'facil':index>=12?'dificil':'media',statement:q.q,
  options:options.map((text,i)=>({id:ids[i],text})),correctOption:ids[(q.correctIndex!-shift+4)%4],
  explanation:q.explanation!,source:{tema:8,bloque:block.id,norma:'Código Penal',articulo:(q.ref||'').replace(/^Arts?\.\s*/,''),apartado:`cp-art-${article}`,sourceKind:'official_norm',sourceLabel:q.ref!},
  trapType:index%4===3?'comparacion':index%4===2?'organo':index%4===1?'cifra':'literalidad',
  quality:{normative:0,wording:0,distractors:0,uniqueness:0,explanation:0,total:0,flags:[]},reviewStatus:'revision_manual'
 };
}));
export function getTheme8BlockTitle(block:string){return theme8Blocks.find(([id])=>id===block)?.[1]||block;}

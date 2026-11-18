import {tema6Ordered,tema6QuestionBlocks} from '../tema6/expanded';
import type {TestQuestion,QuestionOption} from './types';

export const theme6Blocks=tema6QuestionBlocks;
const ids:QuestionOption['id'][]=['A','B','C','D'];

export const theme6Questions:TestQuestion[]=tema6Ordered.flatMap(block=>block.questions.flatMap((question,index)=>{
 if(!question.options||question.correctIndex===undefined) return [];
 return [{
  id:`fx6-${block.id}-${index+1}`,
  origin:'FORCEX' as const,
  difficulty:index===0?'facil' as const:index>=6?'dificil' as const:'media' as const,
  statement:question.q,
  options:question.options.map((text,i)=>({id:ids[i],text})),
  correctOption:ids[question.correctIndex],
  explanation:question.explanation||question.a,
  source:{tema:6,bloque:block.id,norma:block.short,articulo:question.ref||'Comprobación',sourceKind:'official_norm' as const,sourceLabel:question.ref||block.short},
  trapType:index%4===3?'comparacion' as const:index%4===2?'organo' as const:index%4===1?'cifra' as const:'literalidad' as const,
  quality:{normative:0,wording:0,distractors:0,uniqueness:0,explanation:0,total:0,flags:[]},
  reviewStatus:'revision_manual' as const
 }];
}));

export function getTheme6BlockTitle(block:string){return theme6Blocks.find(([id])=>id===block)?.[1]||block;}

import {tema5Checkpoints,tema5QuestionBlocks} from '../tema5/questions';
import type {TestQuestion,QuestionOption} from './types';

export const theme5Blocks=tema5QuestionBlocks;
export const theme5Questions:TestQuestion[]=Object.entries(tema5Checkpoints).flatMap(([block,questions])=>questions.flatMap((q,index)=>{
 if(!q.options||q.correctIndex===undefined)return [];
 const article=q.ref?.match(/Arts?\.\s*(\d+(?:\.\d+)?)/i)?.[1]||'';
 const norm=Number(block.split('.')[1])<=5?'TUE':'TFUE';
 const ids:QuestionOption['id'][]=['A','B','C','D'];
 return [{id:`fx5-${block}-${index+1}`,origin:'FORCEX' as const,difficulty:'media' as const,statement:q.q,
 options:q.options.map((text,i)=>({id:ids[i],text})),correctOption:ids[q.correctIndex],explanation:q.explanation||q.a,
 source:{tema:5,bloque:block,norma:norm,articulo:article,sourceKind:'official_norm' as const,sourceLabel:q.ref||norm},
 trapType:'literalidad' as const,
 // Pendiente de puntuar mediante la rúbrica del banco; no se inventan métricas de calidad.
 quality:{normative:0,wording:0,distractors:0,uniqueness:0,explanation:0,total:0,flags:[]},reviewStatus:'revision_manual' as const}];
}));
export function getTheme5BlockTitle(block:string){return theme5Blocks.find(([id])=>id===block)?.[1]||block;}

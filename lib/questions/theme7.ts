// Import original checkpoints without sending the official reading text to the
// test generator's client bundle. Both readers use the same checkpoint objects.
import {tema7Ordered} from '../tema7/part25';
import type {FxArticle} from '../../components/ForcexThemeBlockPage';
import type {TestQuestion,QuestionOption} from './types';

export const theme7Blocks=tema7Ordered.map(b=>[b.id,b.short] as [string,string]);
const ids:QuestionOption['id'][]=['A','B','C','D'];

function articleAnchor(articles:FxArticle[],ref:string){
 for(const match of ref.matchAll(/(\d+)(?:\s+(bis|ter))?/gi)){
 const number=Number(match[1]);
 const exact='cc-art-'+number+(match[2]?'-'+match[2].toLowerCase():'');
 if(articles.some(a=>a.id===exact))return exact;
 // The reading layer gives every position in a grouped card its own anchor.
 const group=articles.find(a=>{
  const range=a.label.match(/(\d+)\s*[-–]\s*(\d+)/);
  if(range)return number>=Number(range[1])&&number<=Number(range[2]);
  return [...a.label.matchAll(/\d+/g)].some(n=>Number(n[0])===number);
 })?.id;
 if(group)return exact;
 }
 return 'comprobacion';
}

export const theme7Questions:TestQuestion[]=tema7Ordered.flatMap(block=>block.questions.flatMap((q,index)=>{
 if(!q.options||q.options.length!==4||q.correctIndex===undefined)return [];
 // Rotate alternatives without changing their meaning or the answer. This avoids
 // carrying the strong B bias of older checkpoints into random practice tests.
 const shift=(index+Number(block.id.split('.')[1]))%4;
 const options=q.options.map((_,i)=>q.options![(i+shift)%4]);
 const correctIndex=(q.correctIndex-shift+4)%4;
 return [{
  id:`fx7-${block.id}-${index+1}`,origin:'FORCEX',difficulty:index<4?'facil':index>=13?'dificil':'media',statement:q.q,
  options:options.map((text,i)=>({id:ids[i],text})),correctOption:ids[correctIndex],
  explanation:q.explanation||q.a,
  source:{tema:7,bloque:block.id,norma:'Código Civil',articulo:(q.ref||'').replace(/^Arts?\.\s*/i,''),
   apartado:articleAnchor(block.articles,q.ref||''),sourceKind:'official_norm',sourceLabel:q.ref||'Código Civil'},
  trapType:index%4===3?'comparacion':index%4===2?'organo':index%4===1?'cifra':'literalidad',
  // No calculated scores or automatic legal approval are claimed.
  quality:{normative:0,wording:0,distractors:0,uniqueness:0,explanation:0,total:0,flags:[]},reviewStatus:'revision_manual'
 }];
}));

export function getTheme7BlockTitle(block:string){return theme7Blocks.find(([id])=>id===block)?.[1]||block;}

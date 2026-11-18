import {tema7Ordered as blocks} from './part25';
import {withCivilLegalText} from './legal-text';

export const tema7Ordered=withCivilLegalText(blocks);
export const tema7Content=Object.fromEntries(tema7Ordered.map(b=>[b.id,b]));
export const tema7Blocks=tema7Ordered.map(b=>({id:b.id,title:b.title,meta:b.range,href:b.id==='7.1'?'/app/temario/tema-7':`/app/temario/tema-7/${b.id.replace('.','-')}`}));
export const tema7QuestionBlocks=tema7Ordered.map(b=>[b.id,b.short] as [string,string]);
export const tema7Groups=[
 {title:'Normas jurídicas y vecindad civil',blockIds:['7.1','7.2']},
 {title:'Nacionalidad, personalidad y domicilio',blockIds:['7.3','7.4']},
 {title:'Matrimonio y sus efectos',blockIds:['7.5','7.6','7.7']},
 {title:'Filiación',blockIds:['7.8']},
 {title:'Alimentos entre parientes',blockIds:['7.9']},
 {title:'Relaciones paterno-filiales y protección de menores',blockIds:['7.10','7.11']},
 {title:'Ausencia, tutela de menores y emancipación',blockIds:['7.12','7.13','7.14']},
 {title:'Apoyos a personas con discapacidad y disposiciones comunes',blockIds:tema7Ordered.slice(14).map(b=>b.id)}
];

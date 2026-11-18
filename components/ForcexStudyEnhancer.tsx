'use client';

import {useEffect} from 'react';
import {forcexStudyRanges,type FxStudyKind,type FxStudyRange} from './ForcexStudyText';

const selector='.fxArticle p,.fxArticle li,.sectionLead,.examDrill li span,.readerHeader>p';
const priorities:Record<FxStudyKind,number>={trap:80,actor:70,number:60,term:50};

function chipKind(el:Element):FxStudyKind|null{
 for(const k of ['actor','number','trap','term'] as FxStudyKind[])if(el.classList.contains(k))return k;
 return null;
}
function chipPhrases(el:Element){
 return (el.textContent||'').split(/\s*(?:·|→|\+|\/|;|,)\s*/).map(x=>x.trim()).filter(x=>x.length>=4&&!['VERDE','DORADO','ROJO','AZUL'].includes(x.toUpperCase()));
}
function articleRanges(text:string,el:Element){
 const ranges:FxStudyRange[]=[...forcexStudyRanges(text)];
 const article=el.closest('.fxArticle');if(!article)return ranges;
 const hay=text.toLocaleLowerCase('es');
 article.querySelectorAll('.microRule .miniColor').forEach(chip=>{
  const kind=chipKind(chip);if(!kind)return;
  chipPhrases(chip).forEach(phrase=>{
   const needle=phrase.toLocaleLowerCase('es');let from=0;
   while(from<hay.length){const start=hay.indexOf(needle,from);if(start<0)break;ranges.push({start,end:start+phrase.length,kind,priority:priorities[kind]});from=start+phrase.length;}
  });
 });
 ranges.sort((a,b)=>a.start-b.start||b.priority-a.priority||(b.end-b.start)-(a.end-a.start));
 const chosen:FxStudyRange[]=[];let cursor=-1;for(const r of ranges){if(r.start<cursor)continue;chosen.push(r);cursor=r.end;}return chosen;
}

function enhance(root:ParentNode){
 root.querySelectorAll(selector).forEach(el=>{
  const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);const nodes:Text[]=[];let n:Node|null;
  while((n=walker.nextNode())){const t=n as Text;const parent=t.parentElement;if(!parent||!t.data.trim())continue;if(parent.closest('mark,.miniColor,.fxArticleLabel,a,button,code,pre'))continue;nodes.push(t);}
  for(const textNode of nodes){
   const text=textNode.data;const ranges=articleRanges(text,el);if(!ranges.length)continue;const frag=document.createDocumentFragment();let cursor=0;
   ranges.forEach(r=>{if(r.start>cursor)frag.append(document.createTextNode(text.slice(cursor,r.start)));const mark=document.createElement('mark');mark.className='fxStudyHighlight '+r.kind;mark.dataset.forcexAuto='1';mark.textContent=text.slice(r.start,r.end);frag.append(mark);cursor=r.end;});
   if(cursor<text.length)frag.append(document.createTextNode(text.slice(cursor)));textNode.replaceWith(frag);
  }
 });
}

export default function ForcexStudyEnhancer(){
 useEffect(()=>{
  const root=document.querySelector('[data-forcex-theory-body="1"]');if(!root)return;let scheduled=false;const run=()=>{scheduled=false;enhance(root)};run();
  const observer=new MutationObserver(()=>{if(scheduled)return;scheduled=true;requestAnimationFrame(run)});observer.observe(root,{childList:true,subtree:true});return()=>observer.disconnect();
 },[]);
 return null;
}

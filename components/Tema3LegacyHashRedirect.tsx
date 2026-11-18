'use client';

import {useEffect} from 'react';

function routeForHash(hash:string){
 const h=hash.replace(/^#/,'');
 if(h.startsWith('lprl-art-')){
   const n=Number(h.match(/^lprl-art-(\d+)/)?.[1]||0);
   if(n>=5&&n<=13) return '/app/temario/tema-3/3-2';
   if(n>=14&&n<=29) return '/app/temario/tema-3/3-3';
   if(n>=41&&n<=54) return '/app/temario/tema-3/3-4';
   return null;
 }
 if(h.startsWith('rd67-art-')) return '/app/temario/tema-3/3-5';
 if(h.startsWith('rd67-da-')||h.startsWith('rd67-dt-')||h.startsWith('rd67-dd-')||h.startsWith('rd67-df-')||h.startsWith('rd67-anexo-')) return '/app/temario/tema-3/3-6';
 if(h.startsWith('rd179-art-')){
   const n=Number(h.match(/^rd179-art-(\d+)/)?.[1]||0);
   return n>=13?'/app/temario/tema-3/3-8':'/app/temario/tema-3/3-7';
 }
 if(h.startsWith('rd179-da-')||h.startsWith('rd179-dd-')||h.startsWith('rd179-df-')) return '/app/temario/tema-3/3-8';
 return null;
}

export default function Tema3LegacyHashRedirect(){
 useEffect(()=>{
   if(!window.location.hash) return;
   const target=routeForHash(window.location.hash);
   if(target) window.location.replace(target+window.location.hash);
 },[]);
 return null;
}

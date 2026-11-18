'use client';

import Link from 'next/link';
import {useEffect,useState} from 'react';
import {usePathname} from 'next/navigation';
import {ArrowLeft,ChevronRight,FileText,ShieldCheck} from 'lucide-react';
import ForcexStudyEnhancer from './ForcexStudyEnhancer';
import styles from './ForcexThemeFrame.module.css';
import polish from './ForcexThemePolish.module.css';

export type ForcexFrameBlock={id:string;title:string;meta:string;href:string};
export type ForcexFrameGroup={title:string;blockIds:string[]};
type Props={themeNo:number;title:string;subtitle:string;blocks:ForcexFrameBlock[];groups?:ForcexFrameGroup[];children:React.ReactNode};

export default function ForcexThemeFrame({themeNo,title,subtitle,blocks,groups,children}:Props){
 const pathname=usePathname();
 const [hash,setHash]=useState('');
 useEffect(()=>{const sync=()=>setHash(window.location.hash);sync();window.addEventListener('hashchange',sync);return()=>window.removeEventListener('hashchange',sync)},[pathname]);
 const base=`/app/temario/tema-${themeNo}`;
 const blockLink=(b:ForcexFrameBlock)=><Link key={b.id} href={b.href} className={b.id===current?.id?styles.active:''}><span className={styles.blockNo}>{b.id}</span><span className={styles.blockCopy}><strong>{b.title}</strong><small>{b.meta}</small></span><ChevronRight size={16}/></Link>;
 const isReview=pathname===base+'/repaso';
 const current=(isReview?{id:`${themeNo}.R`}:undefined)||blocks.find(b=>b.href===pathname+hash)
  || blocks.find(b=>b.href.split('#')[0]===pathname && b.href.includes(hash) && hash)
  || blocks.find(b=>b.href.split('#')[0]===pathname && b.href.split('#')[0]!==base)
  || blocks.find(b=>b.href.split('#')[0]!==base && pathname.startsWith(b.href.split('#')[0]))
  || blocks[0];
 return <div className={styles.unified} data-forcex-study-system="v1" data-theme-number={themeNo}>
  <div className={styles.top}><Link href="/app/temario"><ArrowLeft size={14}/> Volver al temario</Link></div>
  <section className={styles.hero}>
   <div className={styles.heroCopy}><div className="eyebrow">TEMA {themeNo} · FORCEX FORMACIÓN</div><h1>{title}</h1><p>{subtitle}</p><div className={styles.meta}><span><FileText size={14}/>{`${blocks.length} bloques`}</span><span><ShieldCheck size={14}/>Estándar ForceX unificado</span></div></div>
   <div className={styles.current}><span>BLOQUE ACTUAL</span><strong>{current?.id}</strong><small>{isReview?`Repaso final del Tema ${themeNo}`:`de ${blocks.length} bloques del Tema ${themeNo}`}</small></div>
  </section>
  <section className={styles.index}>
   <div className={styles.indexHead}><div><span className="eyebrow">ESTRUCTURA</span><h2>{`${blocks.length} bloques. Un único sistema de estudio.`}</h2></div><p>El contenido cambia; la navegación, el subrayado, las cajas y la jerarquía visual se mantienen en todo ForceX.</p></div>
   {groups?<nav aria-label={'Áreas de estudio de '+title} className={styles.areaList}>
    {groups.map(group=><details key={group.title} open={group.blockIds.includes(current?.id||'')}>
     <summary>{group.title}<small>{group.blockIds.length} apartados</small></summary>
     <div className={styles.blockGrid}>{blocks.filter(b=>group.blockIds.includes(b.id)).map(blockLink)}</div>
    </details>)}
   </nav>:<div className={styles.blockGrid}>{blocks.map(blockLink)}</div>}
  </section>
  <section className={polish.legend} aria-label="Código visual ForceX">
   <div><span className={`${polish.legendMark} ${polish.actor}`}>VERDE</span><p><strong>Órgano / sujeto</strong><small>Quién actúa, decide, controla, informa o recibe.</small></p></div>
   <div><span className={`${polish.legendMark} ${polish.number}`}>DORADO</span><p><strong>Cifra / plazo</strong><small>Números, porcentajes, composición y periodicidad.</small></p></div>
   <div><span className={`${polish.legendMark} ${polish.trap}`}>ROJO</span><p><strong>Excepción / negación</strong><small>Salvo, no, únicamente, condiciones y derogaciones.</small></p></div>
   <div><span className={`${polish.legendMark} ${polish.term}`}>AZUL</span><p><strong>Literalidad jurídica</strong><small>Expresiones y conceptos que conviene reconocer en test.</small></p></div>
  </section>
  <div className={`${styles.body} ${polish.polish}`} data-forcex-theory-body="1"><ForcexStudyEnhancer/>{children}</div>
 </div>;
}

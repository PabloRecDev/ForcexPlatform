import Link from 'next/link';
import {AlertTriangle,ArrowLeft,ArrowRight,Brain,ListChecks,Scale,Target} from 'lucide-react';
import {StudyText,type FxStudyKind} from './ForcexStudyText';
import {EU_STUDY_PHRASES} from './ForcexEuStudyPhrases';
import {INTERNATIONAL_STUDY_PHRASES} from './ForcexInternationalStudyPhrases';
import {PENAL_STUDY_PHRASES} from './ForcexPenalStudyPhrases';
import {ADMINISTRATIVE_STUDY_PHRASES} from './ForcexAdministrativeStudyPhrases';
import {PROCEDURAL_STUDY_PHRASES} from './ForcexProceduralStudyPhrases';
import {CIVIL_STUDY_PHRASES} from './ForcexCivilStudyPhrases';
import ForcexThemeCheckpoint from './ForcexThemeCheckpoint';
import {applyTema3MobileAudit} from '../lib/tema3/mobileAudit';
import {finalizeTema3Audit} from '../lib/tema3/finalAudit';

export type FxKeyKind=FxStudyKind;
export type FxKey={kind:FxKeyKind;text:string};
export type FxNormativeUnit={id:string;label:string;paragraphs:string[]};
export type FxArticle={id:string;label:string;title:string;paragraphs?:string[];points?:string[];keys?:FxKey[];trap?:string;exam?:string;note?:string;source?:string;sourceHref?:string;legalText?:FxNormativeUnit[]};
export type FxComparison={headers:string[];rows:string[][]};
export type FxQuestion={q:string;a:string;ref?:string;options?:string[];correctIndex?:number;explanation?:string};
export type FxBlock={
 id:string;short:string;title:string;norm:string;range:string;intro:string;
 nav:Array<{id:string;label:string}>;articles:FxArticle[];
 vocabulary:Array<{term:string;meaning:string;ref?:string}>;
 comparison?:FxComparison;numbers:Array<{value:string;meaning:string}>;review:string[];questions:FxQuestion[];
 previous?:string;next?:string;
};
type BlockLink={id:string;title:string;meta:string;href:string};
type Props={block:FxBlock;blocks:BlockLink[];testsHref?:string|null};

function phrasesFor(themeNo:string):Partial<Record<FxStudyKind,string[]>>|undefined{
 if(themeNo==='5') return EU_STUDY_PHRASES;
 if(themeNo==='6') return INTERNATIONAL_STUDY_PHRASES;
 if(themeNo==='7') return CIVIL_STUDY_PHRASES;
 if(themeNo==='10') return ADMINISTRATIVE_STUDY_PHRASES;
 if(themeNo==='9') return PROCEDURAL_STUDY_PHRASES;
 if(themeNo==='8') return PENAL_STUDY_PHRASES;
 return undefined;
}

function Article({a,themeNo}:{a:FxArticle;themeNo:string}){
 const extraPhrases=phrasesFor(themeNo);
 const hasExplanation=Boolean(a.paragraphs?.length||a.points?.length);
 const explanation=<>{a.paragraphs?.map((p,i)=><p className="articlePoint" key={i}><StudyText text={p} extraPhrases={extraPhrases}/></p>)}
  {a.points&&<ul className="forcexArticleList">{a.points.map((p,i)=><li key={i}><StudyText text={p} extraPhrases={extraPhrases}/></li>)}</ul>}</>;
 return <section id={a.id} className="fxArticle examArticle fullArticle">
  <div className="fxArticleLabel">{a.label} · {a.title}</div>
  {a.source&&<small className="fxNormSource"><a href={a.sourceHref} target="_blank" rel="noreferrer">{a.source}</a></small>}
  {a.legalText?.map(unit=><div key={unit.id} id={unit.id===a.id?undefined:unit.id} data-forcex-legal-article={unit.id}>
   <h3 className="fxArticleLabel">{unit.label} · Texto normativo</h3>
   {unit.paragraphs.map((p,i)=><p className="articlePoint" key={i}><StudyText text={p} extraPhrases={extraPhrases}/></p>)}
  </div>)}
  {a.legalText?hasExplanation&&<details className="fxStudyExplanation"><summary>Explicación y claves de estudio</summary>{explanation}</details>:explanation}
  {a.keys&&<div className="microRule">{a.keys.map((k,i)=><span key={i} className={'miniColor '+k.kind}>{k.text}</span>)}</div>}
  {a.note&&<div className="fxCallout warn"><div><Scale size={16}/><strong>NO CONFUNDAS</strong></div><p><StudyText text={a.note} extraPhrases={extraPhrases}/></p></div>}
  {a.exam&&<div className="fxCallout exam"><div><Target size={16}/><strong>DATO DE EXAMEN</strong></div><p><StudyText text={a.exam} extraPhrases={extraPhrases}/></p></div>}
  {a.trap&&<div className="fxCallout trapBox"><div><AlertTriangle size={16}/><strong>TRAMPA DE TEST</strong></div><p><StudyText text={a.trap} extraPhrases={extraPhrases}/></p></div>}
 </section>;
}

export default function ForcexThemeBlockPage({block,blocks:_blocks,testsHref='/app/tests?tema=3'}:Props){
 const themeNo=block.id.split('.')[0];
 const viewBlock=themeNo==='3'?finalizeTema3Audit(applyTema3MobileAudit(block)):block;
 const resolvedTestsHref=themeNo==='7'?'/app/tests?tema=7':themeNo==='6'?'/app/tests?tema=6':themeNo==='5'?'/app/tests?tema=5':themeNo==='4'?'/app/tests?tema=4':testsHref;
 const extraPhrases=phrasesFor(themeNo);
 return <div className="temaMaster">
  <div className="temaReaderLayout">
   <aside className="readerNav">
    <div className="readerNavTitle"><span>Bloque actual</span><strong>{viewBlock.id} · {viewBlock.short}</strong></div>
    <nav>{viewBlock.nav.map((n,i)=><a key={n.id} href={'#'+n.id} className={i===0?'active':''}>{n.label}</a>)}<a href="#vocabulario">Vocabulario</a><a href="#matriz">Matriz de números</a><a href="#repaso">Repaso de examen</a>{viewBlock.questions.length>0&&<a href="#comprobacion">Comprobación</a>}</nav>
    <div className="readerNavFoot"><span>{viewBlock.range}</span><b>Estudio integral</b></div>
   </aside>
   <article className="readerPaper">
    <header className="readerHeader">
     <div className="eyebrow">BLOQUE {viewBlock.id} · {viewBlock.norm}</div><h1>{viewBlock.title}</h1><p><StudyText text={viewBlock.intro} extraPhrases={extraPhrases}/></p>
     {resolvedTestsHref&&<div className="readerActions"><Link href={resolvedTestsHref}><ListChecks size={14}/> Ir a tests</Link></div>}
     <section className="colorCode">
      <div className="colorCodeHead"><div><span className="eyebrow">CÓDIGO DE COLORES FORCEX</span><h3>Lee cada precepto como si ya estuvieras haciendo el test</h3></div><small>Mismo significado en todo ForceX</small></div>
      <div className="colorCodeGrid">
       <div className="colorItem actor"><span className="swatch"/><div><strong>VERDE · ÓRGANO / SUJETO</strong><p>Quién actúa, decide, controla, informa o recibe.</p></div></div>
       <div className="colorItem number"><span className="swatch"/><div><strong>DORADO · CIFRA / PLAZO</strong><p>Números, porcentajes, composición, periodicidad y términos.</p></div></div>
       <div className="colorItem trap"><span className="swatch"/><div><strong>ROJO · EXCEPCIÓN / NEGACIÓN</strong><p>Salvo, no, únicamente, condiciones y contenido derogado.</p></div></div>
       <div className="colorItem term"><span className="swatch"/><div><strong>AZUL · LITERALIDAD JURÍDICA</strong><p>Expresiones que conviene reconocer casi literalmente.</p></div></div>
      </div>
     </section>
    </header>
    {viewBlock.articles.map(a=><Article key={a.id} a={a} themeNo={themeNo}/>)}
    <section className="readerSection" id="vocabulario"><div className="readerSectionTitle"><span>V</span><div><small>VOCABULARIO QUE PUEDE CAER</small><h2>Literalidades y términos de examen</h2></div></div><div className="summaryGrid">{viewBlock.vocabulary.map((v,i)=><div key={i}><span>{v.ref||'CLAVE'}</span><strong><StudyText text={v.term} extraPhrases={extraPhrases}/></strong><small><StudyText text={v.meaning} extraPhrases={extraPhrases}/></small></div>)}</div></section>
    {viewBlock.comparison&&<section className="readerSection"><div className="readerSectionTitle"><span>≠</span><div><small>NO CONFUNDAS</small><h2>Comparativa de conceptos</h2></div></div><div className="tableWrap"><table><thead><tr>{viewBlock.comparison.headers.map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{viewBlock.comparison.rows.map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j}><StudyText text={c} extraPhrases={extraPhrases}/></td>)}</tr>)}</tbody></table></div></section>}
    <section className="examMatrix" id="matriz"><div className="eyebrow">MATRIZ DE NÚMEROS</div><h2>Cifras y plazos que debes reconocer sin dudar</h2><div className="examMatrixGrid">{viewBlock.numbers.map((n,i)=><div key={i}><span><StudyText text={n.meaning} extraPhrases={extraPhrases}/></span><b>{n.value}</b></div>)}</div></section>
    <section className="readerSection" id="repaso"><div className="readerSectionTitle"><span>R</span><div><small>REPASO DE EXAMEN</small><h2>Cierre del bloque</h2></div></div><ol className="forcexArticleList">{viewBlock.review.map((x,i)=><li key={i}><StudyText text={x} extraPhrases={extraPhrases}/></li>)}</ol></section>
    {viewBlock.questions.length>0&&<section className="examDrill" id="comprobacion"><div className="examDrillHead"><Brain size={18}/><div><span className="eyebrow">PREGUNTAS DE COMPROBACIÓN</span><h2>Comprueba que distingues la regla de la trampa</h2></div></div><ol>{viewBlock.questions.map((question,i)=><ForcexThemeCheckpoint key={viewBlock.id+'-'+i} question={question} index={i}/>)}</ol></section>}
    <div className="readerActions" style={{justifyContent:'space-between',marginTop:24}}>{viewBlock.previous?<Link href={viewBlock.previous}><ArrowLeft size={14}/> Bloque anterior</Link>:<Link href="/app/temario"><ArrowLeft size={14}/> Temario</Link>}{viewBlock.next?<Link href={viewBlock.next}>Bloque siguiente <ArrowRight size={14}/></Link>:resolvedTestsHref?<Link href={resolvedTestsHref}>Ir a tests <ListChecks size={14}/></Link>:<Link href="/app/temario">Volver al temario <ArrowRight size={14}/></Link>}</div>
   </article>
  </div>
 </div>;
}

import {CheckCircle2, CircleAlert, Database, FileCheck2, Filter, Gauge, ShieldCheck, Sparkles, Target, Trash2} from 'lucide-react';
import {theme1Questions} from '../../../lib/questions/theme1';
import {difficultyClass,difficultyLabel,reviewReason} from '../../../lib/questions/quality';

export default function Page(){
 const counts={
   total:theme1Questions.length,
   easy:theme1Questions.filter(q=>q.difficulty==='facil').length,
   medium:theme1Questions.filter(q=>q.difficulty==='media').length,
   hard:theme1Questions.filter(q=>q.difficulty==='dificil').length,
   auto:theme1Questions.filter(q=>q.reviewStatus==='auto_aprobada').length,
   review:theme1Questions.filter(q=>q.reviewStatus==='revision_manual').length,
   rejected:theme1Questions.filter(q=>q.reviewStatus==='rechazada').length,
   target:1500,
 };
 const coverage=Math.round(counts.total/counts.target*100);

 return <div className="questionAdmin">
   <div className="qaHero">
     <div>
       <div className="eyebrow">ForceX Test Factory</div>
       <h1>Banco de preguntas</h1>
       <p>Generación masiva con trazabilidad normativa, dificultad calibrada y revisión automática antes de publicar.</p>
     </div>
     <div className="qaHeroBadge"><ShieldCheck size={18}/><span>Sentinel QA</span><strong>ACTIVO</strong></div>
   </div>

   <div className="qaStats">
     <div className="qaStat"><Database size={18}/><span>Banco actual Tema 1</span><strong>{counts.total}</strong></div>
     <div className="qaStat"><Target size={18}/><span>Objetivo editorial</span><strong>{counts.target.toLocaleString('es-ES')}</strong></div>
     <div className="qaStat"><CheckCircle2 size={18}/><span>Autoaprobadas actuales</span><strong>{counts.auto}</strong></div>
     <div className="qaStat"><Gauge size={18}/><span>Cobertura del objetivo</span><strong>{coverage}%</strong></div>
   </div>

   <section className="qaPanel">
     <div className="qaPanelHead">
       <div><div className="eyebrow">BANCO ACTUAL</div><h2>Distribución por dificultad</h2></div>
       <div className="qaLegend"><span className="difficultyDot easy"/>Fácil <span className="difficultyDot medium"/>Media <span className="difficultyDot hard"/>Difícil</div>
     </div>
     <div className="difficultyPlan">
       <div className="difficultyPlanItem easy"><strong>{counts.easy}</strong><span>Fáciles</span><small>Reconocimiento directo</small></div>
       <div className="difficultyPlanItem medium"><strong>{counts.medium}</strong><span>Medias</span><small>Comparación y discriminación</small></div>
       <div className="difficultyPlanItem hard"><strong>{counts.hard}</strong><span>Difíciles</span><small>Excepciones, cruces y literalidad fina</small></div>
     </div>
   </section>

   <section className="qaPanel">
     <div className="qaPanelHead">
       <div><div className="eyebrow">SENTINEL QA</div><h2>La máquina que reducirá la revisión manual</h2></div>
       <span className="qaPill"><Gauge size={14}/> umbral automático 90+</span>
     </div>
     <div className="pipeline">
       {[
         ['01','Matriz normativa','Extrae hechos testables por artículo, apartado y letra.'],
         ['02','Generación','Crea preguntas por lotes con cuatro distractores plausibles.'],
         ['03','Verificación','Comprueba respuesta contra la fuente normativa asociada.'],
         ['04','Control adversarial','Busca ambigüedad, pistas, dobles respuestas y distractores débiles.'],
         ['05','Deduplicación','Bloquea preguntas semánticamente demasiado parecidas.'],
         ['06','Triage','Autoaprueba, manda a revisión o rechaza.'],
       ].map(([n,t,d])=><div className="pipelineStep" key={n}><span>{n}</span><div><strong>{t}</strong><p>{d}</p></div></div>)}
     </div>
     <div className="qaOutcome">
       <div><CheckCircle2 size={17}/><strong>{counts.auto}</strong><span>autoaprobadas actuales</span></div>
       <div><CircleAlert size={17}/><strong>{counts.review}</strong><span>pendientes de revisión</span></div>
       <div><Trash2 size={17}/><strong>{counts.rejected}</strong><span>rechazadas</span></div>
     </div>
   </section>

   <section className="qaPanel">
     <div className="qaPanelHead">
       <div><div className="eyebrow">MUESTRA</div><h2>Preguntas publicables</h2></div>
       <button className="qaFilter"><Filter size={14}/> Tema 1 · todas</button>
     </div>
     <div className="questionReviewList">
       {theme1Questions.slice(0,3).map(q=><article className="questionReviewCard" key={q.id}>
         <div className="questionReviewMeta">
           <span className={"difficultyTag "+difficultyClass(q.difficulty)}>{difficultyLabel(q.difficulty)}</span>
           <span>{q.source.bloque}</span><span>{q.source.sourceLabel}</span>
           <span className="qualityScore">{q.quality.total}/100</span>
         </div>
         <h3>{q.statement}</h3>
         <div className="reviewOptions">{q.options.map(o=><div className={o.id===q.correctOption?'correct':''} key={o.id}><b>{o.id}</b><span>{o.text}</span></div>)}</div>
         <div className="reviewExplanation"><FileCheck2 size={16}/><div><strong>{q.explanation}</strong><small>{reviewReason(q)}</small></div></div>
       </article>)}
     </div>
   </section>

   <section className="qaPanel officialPanel">
     <div>
       <div className="eyebrow">PREGUNTAS OFICIALES</div>
       <h2>Se guardarán aparte y nunca se reescribirán</h2>
       <p>Cuando carguemos los exámenes y sus plantillas, cada pregunta conservará año, modelo, número, respuesta oficial y documento fuente. El sello visible será del tipo <b>OFICIAL · 2023 · 1A · P. 37</b>.</p>
     </div>
     <div className="officialStamp">OFICIAL<br/><strong>AÑO · MODELO</strong></div>
   </section>

   <section className="qaPanel">
     <div className="qaPanelHead"><div><div className="eyebrow">ESCALADO</div><h2>Camino hasta 1.500 preguntas</h2></div><Sparkles size={22}/></div>
     <div className="nextBuildGrid">
       <div><strong>Matriz exhaustiva</strong><p>Más hechos examinables por artículo y apartado para aumentar cobertura sin repetir conceptos.</p></div>
       <div><strong>Generador por lotes</strong><p>Producción controlada y no masiva de una sola vez.</p></div>
       <div><strong>Revisor independiente</strong><p>Segundo pase que puntúa ambigüedad, distractores, vigencia y duplicidad.</p></div>
       <div><strong>Importador oficial</strong><p>Exámenes históricos y plantillas, preservados literalmente y enlazados al temario.</p></div>
     </div>
   </section>
 </div>
}
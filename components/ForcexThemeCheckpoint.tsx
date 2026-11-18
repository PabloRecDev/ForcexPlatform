'use client';

import {useState} from 'react';
import type {FxQuestion} from './ForcexThemeBlockPage';
import {StudyText} from './ForcexStudyText';
import styles from './ForcexThemeCheckpoint.module.css';

export default function ForcexThemeCheckpoint({question,index}:{question:FxQuestion;index:number}){
 const [selected,setSelected]=useState<number|null>(null);
 const [checked,setChecked]=useState(false);
 const options=question.options;
 if(!options)return <li><b><StudyText text={question.q}/></b><span><StudyText text={question.a}/>{question.ref?' · '+question.ref:''}</span></li>;
 const correct=selected===question.correctIndex;
 return <li className={styles.question}>
  <fieldset><legend>{index+1}. {question.q}</legend><div className={styles.options}>{options.map((option,i)=><label key={i} className={checked&&i===question.correctIndex?styles.correct:checked&&selected===i?styles.incorrect:''}><input type="radio" name={'checkpoint-'+index} value={i} checked={selected===i} disabled={checked} onChange={()=>setSelected(i)}/><span>{String.fromCharCode(65+i)}. {option}</span></label>)}</div></fieldset>
  {question.ref&&<small className={styles.reference}>{question.ref}</small>}
  <div className={styles.actions}><button type="button" disabled={selected===null||checked} onClick={()=>setChecked(true)}>Comprobar respuesta</button>{checked&&<button type="button" onClick={()=>{setSelected(null);setChecked(false)}}>Reintentar</button>}</div>
  {checked&&<div className={styles.feedback} role="status"><strong>{correct?'Correcto':'Repasa esta regla'}</strong><p>Respuesta: {options[question.correctIndex??0]}</p><p>{question.explanation}</p><small>{question.ref}</small></div>}
 </li>;
}

import snapshot from './civil-code.snapshot.json';
import type {FxArticle,FxBlock,FxNormativeUnit} from '../../components/ForcexThemeBlockPage';

export const civilSourceMetadata={
 source:snapshot.source,sourcePdf:snapshot.sourcePdf,sourceSha256:snapshot.sourceSha256,
 compilationEdition:snapshot.compilationEdition,
 civilCodeLastAmendmentInSource:snapshot.civilCodeLastAmendmentInSource,
 currentConsolidationVerified:snapshot.currentConsolidationVerified
};

const units:FxNormativeUnit[]=Object.entries(snapshot.articles)
 .sort(([a],[b])=>{
  const number=Number.parseInt(a)-Number.parseInt(b);
  if(number)return number;
  const order=(s:string)=>s.endsWith('-ter')?2:s.endsWith('-bis')?1:0;
  return order(a)-order(b);
 })
 .map(([number,paragraphs])=>({id:'cc-art-'+number,label:'ARTÍCULO '+number.replaceAll('-',' ').toUpperCase(),paragraphs}));

function belongsTo(unit:FxNormativeUnit,article:FxArticle){
 if(unit.id===article.id)return true;
 if(!article.label.startsWith('ARTÍCULOS'))return false;
 const range=article.label.match(/(\d+)\s*[-–]\s*(\d+)/);
 if(range){
  const number=Number.parseInt(unit.id.replace('cc-art-',''));
  return number>=Number(range[1])&&number<=Number(range[2]);
 }
 return [...article.label.matchAll(/(\d+)(?:\s+(BIS|TER))?/g)]
  .some(m=>unit.id==='cc-art-'+m[1]+(m[2]?'-'+m[2].toLowerCase():''));
}

// Attach the official legislative text without deleting the existing original
// explanations, vocabulary, comparisons or checkpoints. Dates stay internal.
export function withCivilLegalText(blocks:FxBlock[]):FxBlock[]{
 return blocks.map(block=>({...block,articles:block.articles.map(article=>{
  const legalText=units.filter(unit=>belongsTo(unit,article));
  return legalText.length?{...article,legalText}:article;
 })}));
}

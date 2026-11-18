import type {FxArticle,FxBlock} from '../../components/ForcexThemeBlockPage';
import sources from './sources.snapshot.json';
type SourceName=keyof typeof sources;
type Annotation=Partial<Omit<FxArticle,'id'|'label'|'legalText'|'source'|'sourceHref'>>;
export function legalArticles(norm:SourceName,notes:Record<string,Annotation>={}):FxArticle[]{
 const source=sources[norm];
 return source.articles.map(a=>({id:`${norm}-${a.id}`,label:a.label.toUpperCase(),title:notes[a.id]?.title||a.label.replace(/^Art(?:ículo|\.)\s*[^.]+\.\s*/,'')||'Texto legal',source:source.name+' · BOE consolidado',sourceHref:source.sourceUrl+'#'+a.id,legalText:[{id:`${norm}-${a.id}`,label:a.label,paragraphs:a.paragraphs}],...notes[a.id]}));
}
export function select(articles:FxArticle[],from:number,to:number):FxArticle[]{return articles.filter(a=>{const m=a.label.match(/^ART(?:ÍCULO|\.)\s*(\d+)/);return m&&Number(m[1])>=from&&Number(m[1])<=to;});}
export function navigation(articles:FxArticle[],ids?:string[]){return articles.filter(a=>!ids||ids.includes(a.id.split('-').slice(1).join('-'))).map(a=>({id:a.id,label:a.label.replace('ARTÍCULO','Artículo')}));}
export function studyBlock(block:Omit<FxBlock,'questions'>):FxBlock{return {...block,questions:[]};}

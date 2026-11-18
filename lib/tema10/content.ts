import type {FxArticle,FxBlock} from '../../components/ForcexThemeBlockPage';
import source from './source.snapshot.json';
type Annotation=Partial<Omit<FxArticle,'id'|'label'|'legalText'|'source'|'sourceHref'>>;
export function articles(notes:Record<string,Annotation>={},from=1,to=12):FxArticle[]{return source.articles.filter(a=>{const n=Number(a.label.match(/^Artículo\s*(\d+)/)?.[1]);return n>=from&&n<=to;}).map(a=>({id:`lpac-${a.id}`,label:a.label.toUpperCase(),title:a.label.replace(/^Artículo\s*[^.]+\.\s*/,''),source:source.name+' · BOE consolidado',sourceHref:source.sourceUrl+'#'+a.id,legalText:[{id:`lpac-${a.id}`,label:a.label,paragraphs:a.paragraphs}],...notes[a.id]}));}
export function navigation(items:FxArticle[]){return items.map(a=>({id:a.id,label:a.label.match(/^ARTÍCULO\s*[^.]+/)?.[0].replace('ARTÍCULO','Artículo')||a.label}));}
export function studyBlock(block:Omit<FxBlock,'questions'>):FxBlock{return {...block,questions:[]};}

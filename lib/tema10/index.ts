import {foundations} from './foundations';
import {activity} from './activity';
export const tema10Ordered=[foundations,activity];
export const tema10Content=Object.fromEntries(tema10Ordered.map(b=>[b.id,b]));
export const tema10Blocks=tema10Ordered.map(b=>({id:b.id,title:b.short,meta:b.range,href:b.id==='10.1'?'/app/temario/tema-10':`/app/temario/tema-10/${b.id.replace('.','-')}`}));

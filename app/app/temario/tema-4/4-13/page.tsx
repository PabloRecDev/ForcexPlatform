import ForcexThemeBlockPage from '../../../../../components/ForcexThemeBlockPage';
import {tema4Blocks,tema4Content} from '../../../../../lib/tema4';

export default function Page(){
 return <ForcexThemeBlockPage block={tema4Content['4.13']} blocks={tema4Blocks.map(b=>({...b}))} testsHref={null}/>;
}

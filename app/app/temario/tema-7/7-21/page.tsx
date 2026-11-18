import ForcexThemeBlockPage from '../../../../../components/ForcexThemeBlockPage';
import {tema7Blocks,tema7Content} from '../../../../../lib/tema7';

export default function Page(){
 return <ForcexThemeBlockPage block={tema7Content['7.21']} blocks={tema7Blocks.map(b=>({...b}))} testsHref={null}/>;
}

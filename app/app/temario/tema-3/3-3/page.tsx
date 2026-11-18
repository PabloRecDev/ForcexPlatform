import ForcexThemeBlockPage from '../../../../../components/ForcexThemeBlockPage';
import {tema3Blocks,tema3Content} from '../../../../../lib/tema3/content';

export default function Page(){
 return <ForcexThemeBlockPage block={tema3Content['3.3']} blocks={tema3Blocks.map(b=>({...b}))}/>;
}

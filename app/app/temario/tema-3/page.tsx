import ForcexThemeBlockPage from '../../../../components/ForcexThemeBlockPage';
import Tema3LegacyHashRedirect from '../../../../components/Tema3LegacyHashRedirect';
import {tema3Blocks,tema3Content} from '../../../../lib/tema3/content';

export default function Page(){
 return <><Tema3LegacyHashRedirect/><ForcexThemeBlockPage block={tema3Content['3.1']} blocks={tema3Blocks.map(b=>({...b}))}/></>;
}

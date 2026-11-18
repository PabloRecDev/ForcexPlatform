import ForcexThemeBlockPage from '../../../../components/ForcexThemeBlockPage';
import {tema7Blocks,tema7Content} from '../../../../lib/tema7';

export default function Page(){
 return <ForcexThemeBlockPage block={tema7Content['7.1']} blocks={tema7Blocks.map(b=>({...b}))} testsHref="/app/tests?tema=7"/>;
}

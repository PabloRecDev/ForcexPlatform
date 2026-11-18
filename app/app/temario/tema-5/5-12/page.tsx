import ForcexThemeBlockPage from '../../../../../components/ForcexThemeBlockPage';
import {tema5Blocks,tema5Content} from '../../../../../lib/tema5';

export default function Page(){return <ForcexThemeBlockPage block={tema5Content['5.12']} blocks={tema5Blocks.map(b=>({...b}))} testsHref={null}/>;}

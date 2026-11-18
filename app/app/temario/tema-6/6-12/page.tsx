import ForcexThemeBlockPage from '../../../../../components/ForcexThemeBlockPage';
import {tema6Blocks,tema6Content} from '../../../../../lib/tema6';
export default function Page(){return <ForcexThemeBlockPage block={tema6Content['6.12']} blocks={tema6Blocks.map(b=>({...b}))}/>;}

import ForcexThemeFrame from '../../../../components/ForcexThemeFrame';
import {tema6Blocks} from '../../../../lib/tema6';

export default function Layout({children}:{children:React.ReactNode}){
 return <ForcexThemeFrame themeNo={6} title="Instituciones Internacionales" subtitle="Evolución histórica, ámbito geográfico, estructura y funciones de las 12 instituciones del programa oficial de Guardia Civil." blocks={tema6Blocks.map(b=>({...b}))}>{children}</ForcexThemeFrame>;
}

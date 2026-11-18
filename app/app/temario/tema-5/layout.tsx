import ForcexThemeFrame from '../../../../components/ForcexThemeFrame';
import {tema5Blocks} from '../../../../lib/tema5';

export default function Layout({children}:{children:React.ReactNode}){
 return <ForcexThemeFrame themeNo={5} title="Derecho de la Unión Europea" subtitle="Tratado de la Unión Europea y Tratado de Funcionamiento de la Unión Europea bajo el estándar ForceX unificado." blocks={tema5Blocks.map(b=>({...b}))}>{children}</ForcexThemeFrame>;
}

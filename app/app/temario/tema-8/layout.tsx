import ForcexThemeFrame from '../../../../components/ForcexThemeFrame';
import {tema8Blocks} from '../../../../lib/tema8';
export default function Layout({children}:{children:React.ReactNode}){
 return <ForcexThemeFrame themeNo={8} title="Derecho Penal" subtitle="Código Penal · Desarrollo progresivo. Estudia los bloques disponibles; el resto del tema sigue en preparación." blocks={tema8Blocks}>{children}</ForcexThemeFrame>;
}

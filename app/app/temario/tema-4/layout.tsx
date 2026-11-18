import ForcexThemeFrame from '../../../../components/ForcexThemeFrame';
import {tema4Blocks} from '../../../../lib/tema4';

export default function Layout({children}:{children:React.ReactNode}){
 return <ForcexThemeFrame themeNo={4} title="Derecho Constitucional" subtitle="Constitución Española, Defensor del Pueblo y protección civil del honor, intimidad y propia imagen bajo el estándar ForceX unificado." blocks={tema4Blocks.map(b=>({...b}))}>{children}</ForcexThemeFrame>;
}

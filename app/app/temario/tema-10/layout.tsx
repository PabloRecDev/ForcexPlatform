import ForcexThemeFrame from '../../../../components/ForcexThemeFrame';
import {tema10Blocks} from '../../../../lib/tema10';
export default function Layout({children}:{children:React.ReactNode}){return <ForcexThemeFrame themeNo={10} title="Derecho Administrativo" subtitle="Unidades amplias de estudio · Leyes 39/2015 y 40/2015. Desarrollo progresivo del tema; se muestran las unidades disponibles." blocks={tema10Blocks}>{children}</ForcexThemeFrame>;}

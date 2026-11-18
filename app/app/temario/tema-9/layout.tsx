import ForcexThemeFrame from '../../../../components/ForcexThemeFrame';
import {tema9Blocks} from '../../../../lib/tema9';
export default function Layout({children}:{children:React.ReactNode}){return <ForcexThemeFrame themeNo={9} title="Derecho Procesal Penal" subtitle="Doce unidades de estudio · LECrim, habeas corpus, organización judicial, policía judicial y Estatuto de la Víctima. Repaso transversal al final del recorrido." blocks={tema9Blocks}>{children}</ForcexThemeFrame>;}

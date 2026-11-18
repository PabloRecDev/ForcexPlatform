import ForcexThemeFrame from '../../../../components/ForcexThemeFrame';
import {tema7Blocks,tema7Groups} from '../../../../lib/tema7';

export default function Layout({children}:{children:React.ReactNode}){
 return <ForcexThemeFrame themeNo={7} title="Derecho Civil" subtitle="Código Civil · Título Preliminar y Libro I, Títulos I a XII. Tema en revisión académica." blocks={tema7Blocks} groups={tema7Groups}>{children}</ForcexThemeFrame>;
}

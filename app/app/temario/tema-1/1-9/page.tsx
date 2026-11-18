import Link from 'next/link';
import {ArrowLeft,ArrowRight,ListChecks,ShieldCheck,AlertTriangle,Target,Scale,BookOpenCheck} from 'lucide-react';

function Article({n,title,children}:{n:string,title:string,children:React.ReactNode}) {
 return <section id={"art-"+n.toLowerCase().replace(/[^a-z0-9]+/g,"-")} className="fxArticle examArticle fullArticle"><div className="fxArticleLabel">ARTÍCULO {n} · {title}</div><div>{children}</div></section>
}
function P({children}:{children:React.ReactNode}) { return <p className="articlePoint">{children}</p> }
function Trap({children}:{children:React.ReactNode}) { return <div className="fxCallout trapBox"><div><AlertTriangle size={16}/><strong>TRAMPA DE TEST</strong></div><p>{children}</p></div> }
function Exam({children}:{children:React.ReactNode}) { return <div className="fxCallout exam"><div><Target size={16}/><strong>DATO DE EXAMEN</strong></div><p>{children}</p></div> }
function NoConfundas({children}:{children:React.ReactNode}) { return <div className="fxCallout warn"><div><Scale size={16}/><strong>NO CONFUNDAS</strong></div><p>{children}</p></div> }

export default function Page(){
 return <div className="temaMaster">
  <div className="temaMasterTop"><Link href="/app/temario/tema-1/1-8" className="backToLibrary"><ArrowLeft size={14}/> 1.8 · Convención contra la Tortura</Link></div>

  <section className="temaHero compact">
   <div>
    <div className="eyebrow">TEMA 1 · BLOQUE 1.9</div>
    <h1>Protocolo Facultativo de la Convención contra la Tortura</h1>
    <p>Sistema preventivo de visitas a lugares de privación de libertad: Subcomité para la Prevención y mecanismos nacionales de prevención.</p>
    <div className="temaMeta"><span><BookOpenCheck size={14}/> 7 Partes · 37 artículos</span><span><ShieldCheck size={14}/> Fuente normativa oficial</span></div>
   </div>
   <div className="temaProgressCard"><span>BLOQUE ACTUAL</span><strong>1.9</strong><small>de 13 bloques del Tema 1</small></div>
  </section>

  <div className="temaReaderLayout">
   <aside className="readerNav">
    <div className="readerNavTitle"><span>Bloque actual</span><strong>1.9 · OPCAT</strong></div>
    <nav>
      <a href="#mapa" className="active">Mapa</a>
      <a href="#parte1">Parte I · arts. 1–4</a>
      <a href="#parte2">Parte II · arts. 5–10</a>
      <a href="#parte3">Parte III · arts. 11–16</a>
      <a href="#parte4">Parte IV · arts. 17–23</a>
      <a href="#parte5">Partes V–VII · arts. 24–37</a>
      <a href="#repaso">Repaso ForceX</a>
    </nav>
    <div className="readerNavFoot"><span>Bloque 1.9</span><b>Estudio integral</b></div>
   </aside>

   <article className="readerPaper">
    <header className="readerHeader">
      <div className="eyebrow">BLOQUE 1.9</div>
      <h1>Protocolo Facultativo contra la Tortura</h1>
      <p>Su lógica es preventiva, no reactiva: <b>visitas periódicas + cooperación + mecanismos nacionales independientes</b>.</p>
      <div className="readerActions"><Link href="/app/tests"><ListChecks size={14}/> Ir a tests</Link></div>
    </header>

    <section className="readerSection" id="mapa">
      <div className="readerSectionTitle"><span>00</span><div><small>MAPA</small><h2>37 artículos en 7 Partes</h2></div></div>
      <div className="studyBand">
        <div><span>PARTES I–II</span><strong>Arts. 1–10</strong><p>Principios y composición del Subcomité.</p></div>
        <div><span>PARTE III</span><strong>Arts. 11–16</strong><p>Mandato, visitas, acceso y confidencialidad.</p></div>
        <div><span>PARTE IV</span><strong>Arts. 17–23</strong><p>Mecanismos nacionales de prevención.</p></div>
        <div><span>PARTES V–VII</span><strong>Arts. 24–37</strong><p>Aplazamiento, financiación y cláusulas finales.</p></div>
      </div>
      <Exam>El Subcomité empezó con 10 miembros y, tras la <b>50.ª ratificación o adhesión</b>, pasó a <b>25 miembros</b>.</Exam>
    </section>

    <section className="readerSection" id="parte1">
      <div className="readerSectionTitle"><span>01</span><div><small>PARTE I · ARTS. 1–4</small><h2>Principios generales</h2></div></div>

      <Article n="1" title="Objetivo">
        <P>Establecer un sistema de <mark className="term">visitas periódicas</mark> a lugares donde se encuentren personas privadas de libertad, realizadas por órganos internacionales y nacionales independientes, con finalidad preventiva.</P>
      </Article>

      <Article n="2" title="Subcomité para la Prevención">
        <P><b>1.</b> Se crea el Subcomité para la Prevención de la Tortura y otros Tratos o Penas Crueles, Inhumanos o Degradantes del Comité contra la Tortura.</P>
        <P><b>2.</b> Trabaja dentro del marco de la Carta de la ONU y se guía también por las normas de Naciones Unidas sobre trato de personas privadas de libertad.</P>
        <P><b>3.</b> Principios: <mark className="term">confidencialidad, imparcialidad, no selectividad, universalidad y objetividad</mark>.</P>
        <P><b>4.</b> El Subcomité y los Estados Partes deben cooperar en la aplicación del Protocolo.</P>
      </Article>

      <Article n="3" title="Mecanismo nacional de prevención">
        <P>Cada Estado debe establecer, designar o mantener uno o varios órganos nacionales de visitas para prevención, denominados mecanismos nacionales de prevención.</P>
      </Article>

      <Article n="4" title="Lugares de detención y privación de libertad">
        <P><b>1.</b> El Estado debe permitir visitas del Subcomité y de los mecanismos nacionales a cualquier lugar bajo su jurisdicción y control donde haya o pueda haber personas privadas de libertad por orden de autoridad pública o por instigación, consentimiento expreso o tácito.</P>
        <P><b>2.</b> A estos efectos, privación de libertad incluye cualquier forma de detención, encarcelamiento o custodia, en institución pública o privada, de la que la persona no pueda salir libremente por orden de autoridad judicial, administrativa u otra autoridad pública.</P>
      </Article>
      <Trap>No limites mentalmente “lugar de detención” a una prisión. La definición del art. 4 es deliberadamente amplia.</Trap>
    </section>

    <section className="readerSection" id="parte2">
      <div className="readerSectionTitle"><span>02</span><div><small>PARTE II · ARTS. 5–10</small><h2>Composición y funcionamiento del Subcomité</h2></div></div>

      <Article n="5" title="Composición y requisitos">
        <P><b>1.</b> Composición inicial: <mark className="number">10 miembros</mark>. Tras la <mark className="number">50.ª ratificación o adhesión</mark>, aumenta a <mark className="number">25</mark>.</P>
        <P><b>2.</b> Deben ser personas de gran integridad moral y reconocida competencia en administración de justicia, especialmente Derecho penal, administración penitenciaria o policial, o materias relacionadas con trato de personas privadas de libertad.</P>
        <P><b>3.</b> Se atiende a distribución geográfica equitativa y representación de formas de civilización y sistemas jurídicos.</P>
        <P><b>4.</b> También a representación equilibrada de géneros sobre principios de igualdad y no discriminación.</P>
        <P><b>5.</b> No puede haber dos miembros de la misma nacionalidad.</P>
        <P><b>6.</b> Actúan a título personal, con independencia e imparcialidad y disponibilidad para prestar servicio eficaz.</P>
      </Article>

      <Article n="6" title="Candidaturas">
        <P><b>1.</b> Cada Estado puede designar hasta <mark className="number">2 candidatos</mark>, aportando información detallada sobre sus cualificaciones.</P>
        <P><b>2.a.</b> Los candidatos deben ser nacionales de un Estado Parte.</P>
        <P><b>2.b.</b> Al menos uno de los dos debe ser nacional del Estado que los proponga.</P>
        <P><b>2.c.</b> No puede proponerse a más de dos nacionales de un mismo Estado Parte.</P>
        <P><b>2.d.</b> Para proponer al nacional de otro Estado Parte se necesita consentimiento previo de éste.</P>
        <P><b>3.</b> Al menos <mark className="number">5 meses</mark> antes de la reunión electoral, el Secretario General invita candidaturas; plazo de presentación: <mark className="number">3 meses</mark>.</P>
      </Article>

      <Article n="7" title="Elección">
        <P><b>1.a.</b> La consideración primordial es el cumplimiento de requisitos y criterios del art. 5.</P>
        <P><b>1.b.</b> La elección inicial se celebró como máximo seis meses después de entrada en vigor.</P>
        <P><b>1.c.</b> Votación secreta.</P>
        <P><b>1.d.</b> Elecciones en reuniones <mark className="number">bienales</mark> de Estados Partes. Quórum: <mark className="number">2/3 de los Estados Partes</mark>. Se eligen quienes obtienen mayor número de votos y mayoría absoluta de presentes y votantes.</P>
        <P><b>2.</b> Si resultan elegibles dos nacionales del mismo Estado, prevalece quien obtenga más votos; en caso de empate, el artículo establece reglas distintas según quién los propuso, mediante votaciones secretas separadas cuando proceda.</P>
      </Article>

      <Article n="8" title="Vacantes">
        <P>El Estado que había presentado al miembro puede proponer otra persona que cumpla requisitos, hasta la siguiente reunión de Estados Partes.</P>
        <P>La propuesta queda sujeta a aprobación; se entiende aprobada salvo que la mitad o más de Estados respondan negativamente en <mark className="number">6 semanas</mark> desde comunicación del Secretario General.</P>
      </Article>

      <Article n="9" title="Mandato">
        <P>Mandato de <mark className="number">4 años</mark>. Puede haber <mark className="number">una reelección</mark> si se presenta de nuevo candidatura.</P>
        <P>En la primera elección, la mitad de los miembros tuvo mandato de 2 años determinado por sorteo.</P>
      </Article>

      <Article n="10" title="Mesa, quórum y sesiones">
        <P><b>1.</b> Mesa por <mark className="number">2 años</mark>; reelegible.</P>
        <P><b>2.a.</b> Quórum: <mark className="number">mitad más uno</mark> de los miembros.</P>
        <P><b>2.b.</b> Decisiones por mayoría de miembros presentes.</P>
        <P><b>2.c.</b> Las sesiones son <mark className="trap">privadas</mark>.</P>
        <P><b>3.</b> El Secretario General convoca la primera reunión. Después se reúne conforme al reglamento. El Subcomité y el Comité contra la Tortura celebran sesiones simultáneamente al menos <mark className="number">1 vez al año</mark>.</P>
      </Article>
    </section>

    <section className="readerSection" id="parte3">
      <div className="readerSectionTitle"><span>03</span><div><small>PARTE III · ARTS. 11–16</small><h2>Mandato, visitas, acceso y confidencialidad</h2></div></div>

      <Article n="11" title="Mandato">
        <P><b>a.</b> Visitar los lugares del art. 4 y formular recomendaciones a los Estados para proteger a personas privadas de libertad.</P>
        <P><b>b.i.</b> Asesorar y ayudar a los Estados a establecer mecanismos nacionales cuando sea necesario.</P>
        <P><b>b.ii.</b> Mantener contacto directo, incluso confidencial, con mecanismos nacionales y ofrecer formación y asistencia técnica.</P>
        <P><b>b.iii.</b> Ayudarles a evaluar necesidades y medidas de protección.</P>
        <P><b>b.iv.</b> Formular recomendaciones y observaciones para reforzar capacidad y mandato de los mecanismos nacionales.</P>
        <P><b>c.</b> Cooperar con órganos ONU y organizaciones internacionales, regionales y nacionales pertinentes.</P>
      </Article>

      <Article n="12" title="Obligaciones de cooperación del Estado">
        <P><b>a.</b> Recibir al Subcomité y permitirle acceso a lugares de detención.</P>
        <P><b>b.</b> Compartir la información pertinente que solicite.</P>
        <P><b>c.</b> Alentar y facilitar contactos con mecanismos nacionales.</P>
        <P><b>d.</b> Examinar recomendaciones y entablar diálogo sobre posibles medidas de aplicación.</P>
      </Article>

      <Article n="13" title="Programa y realización de visitas">
        <P><b>1.</b> El primer programa de visitas periódicas se establece por <mark className="term">sorteo</mark>.</P>
        <P><b>2.</b> Tras consultas, se notifica el programa para permitir preparativos prácticos.</P>
        <P><b>3.</b> Cada visita se realiza por al menos <mark className="number">2 miembros</mark>. Pueden acompañarlos expertos de una lista; cada Estado interesado puede proponer hasta <mark className="number">5 expertos nacionales</mark>. El Estado visitado puede oponerse a un experto concreto.</P>
        <P><b>4.</b> Puede proponerse una breve visita de seguimiento.</P>
      </Article>

      <Article n="14" title="Facultades de acceso">
        <P><b>1.a.</b> Acceso sin restricciones a información sobre número de personas privadas de libertad, número de lugares y ubicación.</P>
        <P><b>1.b.</b> Acceso sin restricciones a información sobre trato y condiciones de detención.</P>
        <P><b>1.c.</b> Acceso sin restricciones a todos los lugares, instalaciones y servicios, sujeto al apartado 2.</P>
        <P><b>1.d.</b> Entrevistas privadas, sin testigos, personalmente o con intérprete, y con otras personas que puedan aportar información.</P>
        <P><b>1.e.</b> Libertad para seleccionar lugares y personas a entrevistar.</P>
        <P><b>2.</b> Solo puede objetarse temporalmente a una visita concreta por razones <mark className="term">urgentes y apremiantes</mark> de defensa nacional, seguridad pública, catástrofe natural o disturbios graves en el lugar. <mark className="trap">El estado de excepción por sí solo no basta</mark>.</P>
      </Article>

      <Article n="15" title="Prohibición de represalias">
        <P>Ninguna autoridad o funcionario puede ordenar, aplicar, permitir o tolerar sanción contra persona u organización por comunicar información al Subcomité, sea verdadera o falsa. Tampoco puede sufrir perjuicio por ello.</P>
      </Article>

      <Article n="16" title="Confidencialidad y publicación">
        <P><b>1.</b> Recomendaciones y observaciones al Estado y, cuando proceda, al mecanismo nacional son confidenciales.</P>
        <P><b>2.</b> El Subcomité publica el informe si el Estado lo solicita. Si el Estado publica una parte, el Subcomité puede publicar total o parcialmente. No se publican datos personales sin consentimiento expreso.</P>
        <P><b>3.</b> Presenta un informe público anual al Comité contra la Tortura.</P>
        <P><b>4.</b> Si un Estado se niega a cooperar o a mejorar la situación conforme a recomendaciones, el Comité contra la Tortura puede, a instancia del Subcomité y por mayoría de sus miembros, tras oír al Estado, hacer declaración pública o publicar el informe.</P>
      </Article>
    </section>

    <section className="readerSection" id="parte4">
      <div className="readerSectionTitle"><span>04</span><div><small>PARTE IV · ARTS. 17–23</small><h2>Mecanismos nacionales de prevención</h2></div></div>

      <Article n="17" title="Creación o designación">
        <P>Cada Estado debe mantener, designar o crear uno o varios mecanismos nacionales independientes como máximo <mark className="number">1 año</mark> después de entrada en vigor del Protocolo para ese Estado o de su ratificación/adhesión.</P>
        <P>Los mecanismos creados por entidades descentralizadas pueden ser designados si cumplen el Protocolo.</P>
      </Article>

      <Article n="18" title="Independencia, capacidad y recursos">
        <P><b>1.</b> Independencia funcional del mecanismo y de su personal.</P>
        <P><b>2.</b> Expertos con aptitudes y conocimientos profesionales; atención a equilibrio de género y representación adecuada de grupos étnicos y minoritarios.</P>
        <P><b>3.</b> El Estado debe proporcionar recursos necesarios.</P>
        <P><b>4.</b> Al establecerlos debe tener debidamente en cuenta los <mark className="term">Principios de París</mark>.</P>
      </Article>

      <Article n="19" title="Facultades mínimas">
        <P><b>a.</b> Examinar periódicamente trato de personas privadas de libertad.</P>
        <P><b>b.</b> Recomendar mejoras de trato y condiciones y prevenir tortura y otros malos tratos, considerando normas ONU.</P>
        <P><b>c.</b> Formular propuestas y observaciones sobre legislación vigente y proyectos.</P>
      </Article>

      <Article n="20" title="Garantías de acceso">
        <P><b>a–c.</b> Acceso a información sobre personas y lugares, sobre trato/condiciones y a todos los lugares, instalaciones y servicios.</P>
        <P><b>d.</b> Entrevistas privadas sin testigos, con intérprete si es necesario, y con otras personas pertinentes.</P>
        <P><b>e.</b> Libertad para seleccionar lugares y personas.</P>
        <P><b>f.</b> Derecho a mantener contactos con el Subcomité, enviarle información y reunirse con él.</P>
      </Article>

      <Article n="21" title="Protección y confidencialidad">
        <P><b>1.</b> Prohibición de represalias por facilitar información al mecanismo nacional, sea verdadera o falsa.</P>
        <P><b>2.</b> Información confidencial reservada; no se publican datos personales sin consentimiento expreso.</P>
      </Article>

      <Article n="22" title="Examen de recomendaciones">
        <P>Las autoridades competentes deben examinar las recomendaciones del mecanismo nacional y entablar diálogo sobre posibles medidas de aplicación.</P>
      </Article>

      <Article n="23" title="Informe anual">
        <P>Los Estados se comprometen a publicar y difundir los informes anuales de los mecanismos nacionales de prevención.</P>
      </Article>
    </section>

    <section className="readerSection" id="parte5">
      <div className="readerSectionTitle"><span>05</span><div><small>PARTES V–VII · ARTS. 24–37</small><h2>Aplazamiento, financiación y disposiciones finales</h2></div></div>

      <Article n="24" title="Aplazamiento temporal">
        <P><b>1.</b> Tras ratificar, el Estado puede declarar que aplaza obligaciones de la Parte III o de la Parte IV.</P>
        <P><b>2.</b> El aplazamiento puede durar como máximo <mark className="number">3 años</mark>. Tras las alegaciones del Estado y consulta al Subcomité, el Comité contra la Tortura puede prorrogarlo otros <mark className="number">2 años</mark>.</P>
      </Article>
      <Trap>El art. 24 permite aplazar <b>Parte III o Parte IV</b>, no ambas indiscriminadamente.</Trap>

      <Article n="25" title="Gastos del Subcomité">
        <P><b>1.</b> Los gastos del Subcomité derivados del Protocolo son sufragados por las Naciones Unidas.</P>
        <P><b>2.</b> El Secretario General proporciona el personal y los servicios necesarios.</P>
      </Article>

      <Article n="26" title="Fondo Especial">
        <P><b>1.</b> Se crea un Fondo Especial para ayudar a financiar la aplicación de recomendaciones tras visitas y programas educativos de mecanismos nacionales.</P>
        <P><b>2.</b> Puede financiarse mediante contribuciones voluntarias de gobiernos, organizaciones intergubernamentales, ONG y otras entidades públicas o privadas.</P>
      </Article>

      <Article n="27" title="Firma, ratificación y adhesión">
        <P>Abierto a firma de Estados que hayan firmado la Convención. La ratificación o adhesión requiere que el Estado haya ratificado la Convención o se haya adherido a ella. Instrumentos ante Secretario General.</P>
      </Article>

      <Article n="28" title="Entrada en vigor">
        <P><b>1.</b> Entrada general: <mark className="number">30.º día</mark> después del depósito del <mark className="number">20.º instrumento</mark>.</P>
        <P><b>2.</b> Para Estado posterior: 30.º día desde su depósito.</P>
      </Article>

      <Article n="29" title="Estados federales">
        <P>Aplicación a todas las partes componentes sin limitación ni excepción alguna.</P>
      </Article>

      <Article n="30" title="Reservas">
        <P><mark className="trap">No se admiten reservas</mark> al Protocolo.</P>
      </Article>

      <Article n="31" title="Compatibilidad con sistemas regionales de visitas">
        <P>No afecta a obligaciones derivadas de convenciones regionales con sistemas de visitas. Se alienta cooperación para evitar duplicaciones y promover los objetivos del Protocolo.</P>
      </Article>

      <Article n="32" title="Convenios de Ginebra y CICR">
        <P>No afecta a las obligaciones de los cuatro Convenios de Ginebra de 1949 y Protocolos adicionales de 1977 ni a la posibilidad de autorizar visitas del Comité Internacional de la Cruz Roja.</P>
      </Article>

      <Article n="33" title="Denuncia">
        <P><b>1.</b> Denuncia por escrito al Secretario General; efecto <mark className="number">1 año</mark> después.</P>
        <P><b>2.</b> No libera de obligaciones por hechos anteriores ni paraliza medidas o asuntos ya iniciados por el Subcomité.</P>
        <P><b>3.</b> Desde que surte efecto, el Subcomité no inicia cuestiones nuevas relativas al Estado.</P>
      </Article>

      <Article n="34" title="Enmiendas">
        <P><b>1.</b> Un Estado puede proponer enmienda. Si dentro de <mark className="number">4 meses</mark> al menos <mark className="number">1/3</mark> pide conferencia, el Secretario General la convoca. La enmienda se adopta por <mark className="number">2/3 de los presentes y votantes</mark>.</P>
        <P><b>2.</b> Entra en vigor cuando la acepta <mark className="number">2/3 de los Estados Partes</mark> conforme a sus procedimientos constitucionales.</P>
        <P><b>3.</b> Solo obliga a Estados que la hayan aceptado.</P>
      </Article>

      <Article n="35" title="Prerrogativas e inmunidades">
        <P>Se reconocen a miembros del Subcomité y mecanismos nacionales las prerrogativas e inmunidades necesarias para ejercer independientemente sus funciones. Para miembros del Subcomité se remite además a las secciones pertinentes de la Convención sobre Prerrogativas e Inmunidades de la ONU.</P>
      </Article>

      <Article n="36" title="Conducta durante visitas">
        <P><b>a.</b> Los miembros del Subcomité deben observar leyes y reglamentos del Estado visitado.</P>
        <P><b>b.</b> Deben abstenerse de actividades incompatibles con el carácter imparcial e internacional de sus funciones.</P>
      </Article>

      <Article n="37" title="Textos auténticos">
        <P>Textos en <mark className="term">árabe, chino, español, francés, inglés y ruso</mark> igualmente auténticos; depósito ante Secretario General y remisión de copias certificadas.</P>
      </Article>
    </section>

    <section className="examVocabulary" id="repaso">
      <div className="eyebrow">VOCABULARIO QUE PUEDE CAER</div>
      <h2>Literalidad sensible</h2>
      <div className="vocabGrid">
        <div><strong>no selectividad</strong><span>Art. 2.</span></div>
        <div><strong>consentimiento expreso o tácito</strong><span>Art. 4.</span></div>
        <div><strong>urgentes y apremiantes</strong><span>Art. 14.</span></div>
        <div><strong>Principios de París</strong><span>Art. 18.</span></div>
        <div><strong>sesiones privadas</strong><span>Art. 10.</span></div>
        <div><strong>no se admitirán reservas</strong><span>Art. 30.</span></div>
      </div>
    </section>

    <section className="examMatrix">
      <div className="eyebrow">MATRIZ DE NÚMEROS</div>
      <h2>Cifras esenciales</h2>
      <div className="examMatrixGrid">
        <div><span>Subcomité</span><b>25</b><small>tras 50.ª ratificación</small></div>
        <div><span>Candidatos por Estado</span><b>hasta 2</b></div>
        <div><span>Mandato</span><b>4 años</b></div>
        <div><span>Reelección</span><b>1 vez</b></div>
        <div><span>Mesa</span><b>2 años</b></div>
        <div><span>MNP</span><b>1 año</b></div>
        <div><span>Visita</span><b>mín. 2 miembros</b></div>
        <div><span>Expertos nacionales</span><b>máx. 5</b></div>
        <div><span>Aplazamiento</span><b>3 + 2 años</b></div>
        <div><span>Entrada vigor</span><b>20.º + 30 días</b></div>
        <div><span>Enmiendas</span><b>4 meses · 1/3 · 2/3</b></div>
        <div><span>Denuncia</span><b>1 año</b></div>
      </div>
    </section>

    <section className="readerSummary">
      <div className="eyebrow">CIERRE DEL BLOQUE 1.9</div>
      <h2>Qué debe quedar fijado</h2>
      <div className="summaryGrid">
        <div><span>Finalidad</span><strong>prevención mediante visitas</strong></div>
        <div><span>Subcomité</span><strong>25 miembros</strong></div>
        <div><span>Mandato</span><strong>4 años · una reelección</strong></div>
        <div><span>MNP</span><strong>1 año</strong></div>
        <div><span>Aplazamiento</span><strong>3 + 2 años</strong></div>
        <div><span>Reservas</span><strong>no admitidas</strong></div>
      </div>
    </section>

    <div className="readerNext split">
      <Link href="/app/temario/tema-1/1-8"><ArrowLeft size={16}/> 1.8 · Convención contra la Tortura</Link>
      <div><span className="eyebrow">SIGUIENTE BLOQUE</span><h3>1.10 · Carta de Derechos Fundamentales de la UE</h3></div>
      <Link href="/app/temario/tema-1/1-10">Continuar <ArrowRight size={16}/></Link>
    </div>
   </article>
  </div>
 </div>
}
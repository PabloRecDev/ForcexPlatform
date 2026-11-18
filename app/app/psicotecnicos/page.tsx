const cats=[
  ['Series numéricas','Cálculo y patrones',72,'8,2'],
  ['Razonamiento espacial','Giros, cubos y figuras',61,'7,4'],
  ['Atención','Velocidad y precisión',84,'8,8'],
  ['Analogías','Relaciones lógicas',77,'8,1'],
  ['Memoria','Retención visual y verbal',58,'6,9'],
  ['Cálculo','Operaciones rápidas',69,'7,6']
];

export default function Page(){
  return <>
    <div className="eyebrow">Psicotécnicos</div>
    <h1 className="title">Entrenamiento psicotécnico</h1>
    <p className="subtitle">Practica por aptitud, mide tu velocidad y detecta dónde pierdes puntos.</p>

    <div className="grid stats">
      <div className="card"><div className="muted">Sesiones este mes</div><div className="statValue">24</div></div>
      <div className="card"><div className="muted">Precisión media</div><div className="statValue">72%</div></div>
      <div className="card"><div className="muted">Tiempo medio</div><div className="statValue">41s</div></div>
      <div className="card"><div className="muted">Mejor puntuación</div><div className="statValue">8,8</div></div>
    </div>

    <h2 className="sectionTitle" style={{marginTop:24}}>Entrenar por categoría</h2>
    <div className="grid three">
      {cats.map(([name,desc,progress,score])=><div className="card psychoCard" key={name}>
        <div className="testMeta"><span className="pill">{score}/10</span><span className="muted">{progress}%</span></div>
        <h3>{name}</h3>
        <p className="muted">{desc}</p>
        <div className="progress"><span style={{width:`${progress}%`}}/></div>
        <button className="btn" style={{marginTop:14}}>Practicar</button>
      </div>)}
    </div>

    <div className="grid two">
      <div className="card">
        <div className="eyebrow">Recomendación</div>
        <h2 className="sectionTitle">Memoria visual</h2>
        <p className="muted">Es tu categoría más débil. Prioriza 15 minutos diarios esta semana.</p>
        <button className="btn">Entrenar punto débil</button>
      </div>
      <div className="card">
        <div className="eyebrow">Modo examen</div>
        <h2 className="sectionTitle">Simulacro psicotécnico</h2>
        <p className="muted">Bloque mixto cronometrado con dificultad progresiva.</p>
        <button className="btn alt">Iniciar simulacro</button>
      </div>
    </div>
  </>
}
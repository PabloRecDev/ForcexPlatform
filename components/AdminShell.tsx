'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {LayoutDashboard,Users,Database,BookOpen,Brain,Video,Radio,Upload,CreditCard,BarChart3,ArrowLeft} from 'lucide-react';

const nav=[
  ['/admin','Resumen',LayoutDashboard],
  ['/admin/alumnos','Alumnos',Users],
  ['/admin/preguntas','Preguntas',Database],
  ['/admin/temas','Temas',BookOpen],
  ['/admin/psicotecnicos','Psicotécnicos',Brain],
  ['/admin/videos','Vídeos',Video],
  ['/admin/directos','Directos',Radio],
  ['/admin/importaciones','Importaciones',Upload],
  ['/admin/pagos','Pagos',CreditCard],
  ['/admin/estadisticas','Estadísticas',BarChart3]
] as const;

export default function AdminShell({children}:{children:React.ReactNode}){
  const p=usePathname();
  return <div className="shell">
    <aside className="sidebar adminSide">
      <div className="brand"><div className="brandMark">FX</div>Admin</div>
      <nav className="nav">
        {nav.map(([href,label,Icon])=><Link className={p===href?'active':''} href={href} key={href}><Icon size={17} style={{marginRight:9,verticalAlign:'-3px'}}/>{label}</Link>)}
      </nav>
      <Link href="/app" className="adminBack"><ArrowLeft size={15}/> Volver a la app</Link>
    </aside>
    <main className="main">
      <header className="topbar">
        <div><strong>ForceX Control Center</strong><div className="muted" style={{fontSize:12}}>Gestión interna</div></div>
        <span className="pill">Modo demo</span>
      </header>
      <div className="content">{children}</div>
    </main>
  </div>
}
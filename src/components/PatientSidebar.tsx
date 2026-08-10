import { CalendarDays, CreditCard, FileText, LayoutDashboard, Settings, LogOut, UserRound } from 'lucide-react'

export type PatientView = 'dashboard' | 'agenda' | 'financeiro' | 'documentos' | 'configuracoes'

interface PatientSidebarProps {
  activeView: PatientView
  onNavigate: (view: PatientView) => void
  onLogout: () => void
}

const navItems = [
  { id: 'dashboard' as PatientView, label: 'Dashboard', icon: LayoutDashboard },
  { id: 'agenda' as PatientView, label: 'Minha agenda', icon: CalendarDays },
  { id: 'financeiro' as PatientView, label: 'Financeiro', icon: CreditCard },
  { id: 'documentos' as PatientView, label: 'Documentos', icon: FileText },
  { id: 'configuracoes' as PatientView, label: 'Configurações', icon: Settings },
]

export default function PatientSidebar({ activeView, onNavigate, onLogout }: PatientSidebarProps) {
  return (
    <aside className="w-56 flex h-full flex-shrink-0 flex-col bg-sidebar text-white">
      <div className="border-b border-white/10 px-5 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/90">
            <UserRound size={16} />
          </div>
          <div>
            <div className="text-[13px] font-semibold">Área do paciente</div>
            <div className="text-[10px] uppercase tracking-[0.25em] text-white/45">PsicoGest</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-5">
        {navItems.map(item => {
          const Icon = item.icon
          const active = activeView === item.id
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] transition ${active ? 'bg-white/12 text-white' : 'text-white/65 hover:bg-white/8 hover:text-white'}`}
            >
              <Icon size={15} />
              {item.label}
            </button>
          )
        })}
      </nav>

      <div className="border-t border-white/10 px-3 pb-4 pt-4">
        <button onClick={onLogout} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-[13px] text-white/70 transition hover:bg-white/8 hover:text-white">
          <LogOut size={14} />
          Sair
        </button>
      </div>
    </aside>
  )
}

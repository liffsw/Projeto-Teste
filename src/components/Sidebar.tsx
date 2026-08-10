import { LayoutDashboard, Users, Calendar, DollarSign, FileText, Sparkles, Settings, LogOut, Brain, NotebookText } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { UserRole, View } from '../App'

const navItems = [
  { id: 'dashboard' as View, label: 'Dashboard', icon: LayoutDashboard },
  { id: 'pacientes' as View, label: 'Pacientes', icon: Users },
  { id: 'agenda' as View, label: 'Agenda', icon: Calendar },
  { id: 'financeiro' as View, label: 'Financeiro', icon: DollarSign },
  { id: 'documentos' as View, label: 'Documentos', icon: FileText },
  { id: 'ia' as View, label: 'IA Assistente', icon: Sparkles },
  { id: 'notas' as View, label: 'Notas', icon: NotebookText },
]

interface SidebarProps {
  activeView: View
  onNavigate: (view: View) => void
  onLogout: () => void
  role: UserRole | null
}

export default function Sidebar({ activeView, onNavigate, onLogout, role }: SidebarProps) {
  const [profileName, setProfileName] = useState('Profissional')
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const syncProfile = () => {
      const savedProfile = window.localStorage.getItem('psicogest-profile')
      if (savedProfile) {
        const parsed = JSON.parse(savedProfile)
        if (parsed.name) setProfileName(parsed.name)
      }
      const savedPhoto = window.localStorage.getItem('psicogest-photo')
      if (savedPhoto) setProfilePhoto(savedPhoto)
    }

    syncProfile()
    window.addEventListener('psicogest-profile-updated', syncProfile)
    return () => window.removeEventListener('psicogest-profile-updated', syncProfile)
  }, [])

  const profileLabel = role === 'professional' ? profileName : 'Paciente'

  return (
    <aside className="w-56 flex flex-col h-full bg-sidebar flex-shrink-0">
      <div className="px-5 py-5 border-b border-white/8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-accent/90 flex items-center justify-center flex-shrink-0">
            <Brain size={15} className="text-white" />
          </div>
          <div>
            <div className="text-[13px] font-semibold text-white leading-tight">PsicoGest</div>
            <div className="text-[9px] text-white/40 uppercase tracking-widest mt-0.5">Plataforma Clínica</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-5 space-y-0.5">
        <div className="text-[9px] uppercase tracking-widest text-white/30 px-3 mb-3">Menu Principal</div>
        {navItems.map(item => {
          const Icon = item.icon
          const active = activeView === item.id
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-all duration-150 cursor-pointer text-left ${
                active ? 'bg-white/12 text-white' : 'text-white/50 hover:text-white/80 hover:bg-white/6'
              }`}
            >
              <Icon size={16} className={active ? 'text-accent' : 'opacity-70'} />
              {item.label}
              {item.id === 'ia' && (
                <span className="ml-auto text-[9px] bg-accent text-white px-1.5 py-0.5 rounded-full uppercase tracking-wider font-semibold">
                  IA
                </span>
              )}
            </button>
          )
        })}
      </nav>

      <div className="px-3 pb-4 border-t border-white/8 pt-4">
        <button
          onClick={() => onNavigate('configuracoes')}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] transition-all cursor-pointer ${activeView === 'configuracoes' ? 'bg-white/12 text-white' : 'text-white/40 hover:text-white/70 hover:bg-white/6'}`}
        >
          <Settings size={15} />
          Configurações
        </button>
        <div className="flex items-center gap-3 px-3 pt-3 mt-1">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-[11px] font-bold text-white flex-shrink-0 overflow-hidden">
            {profilePhoto ? <img src={profilePhoto} alt="Foto do profissional" className="h-full w-full object-cover" /> : (role === 'professional' ? 'PR' : 'PA')}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[12px] font-semibold text-white truncate">{profileLabel}</div>
            <div className="text-[10px] text-white/40 truncate">Acesso ativo</div>
          </div>
          <button onClick={onLogout} className="text-white/30 hover:text-white/70 transition-colors cursor-pointer flex-shrink-0" aria-label="Sair">
            <LogOut size={14} />
          </button>
        </div>
      </div>
    </aside>
  )
}

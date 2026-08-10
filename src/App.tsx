import { useEffect, useState } from 'react'
import Sidebar from './components/Sidebar'
import PatientSidebar from './components/PatientSidebar'
import Dashboard from './views/Dashboard'
import Pacientes from './views/Pacientes'
import Agenda from './views/Agenda'
import Financeiro from './views/Financeiro'
import IAAssistente from './views/IAAssistente'
import Documentos from './views/Documentos'
import Configuracoes from './views/Configuracoes'
import Login from './views/Login'
import Notas from './views/Notas'
import PatientDashboard from './views/patient/PatientDashboard'
import PatientAgenda from './views/patient/PatientAgenda'
import PatientFinanceiro from './views/patient/PatientFinanceiro'
import PatientDocumentos from './views/patient/PatientDocumentos'
import PatientConfiguracoes from './views/patient/PatientConfiguracoes'

export type View = 'dashboard' | 'pacientes' | 'agenda' | 'financeiro' | 'documentos' | 'ia' | 'notas' | 'configuracoes'
export type PatientView = 'dashboard' | 'agenda' | 'financeiro' | 'documentos' | 'configuracoes'
export type UserRole = 'patient' | 'professional'

function readStoredAuth() {
  if (typeof window === 'undefined') return { isAuthenticated: false, role: null as UserRole | null }
  try {
    const saved = window.localStorage.getItem('psicogest-auth')
    if (!saved) return { isAuthenticated: false, role: null as UserRole | null }
    const parsed = JSON.parse(saved)
    return { isAuthenticated: Boolean(parsed.isAuthenticated), role: parsed.role as UserRole | null }
  } catch {
    return { isAuthenticated: false, role: null as UserRole | null }
  }
}

function readStoredTheme() {
  if (typeof window === 'undefined') return 'light' as const
  return window.localStorage.getItem('psicogest-theme') === 'dark' ? 'dark' : 'light'
}

function readStoredView() {
  if (typeof window === 'undefined') return 'dashboard' as View
  const saved = window.localStorage.getItem('psicogest-view') as View | null
  return saved ?? 'dashboard'
}

function readStoredPatientView() {
  if (typeof window === 'undefined') return 'dashboard' as PatientView
  const saved = window.localStorage.getItem('psicogest-patient-view') as PatientView | null
  return saved ?? 'dashboard'
}

export default function App() {
  const [view, setView] = useState<View>(() => readStoredView())
  const [patientView, setPatientView] = useState<PatientView>(() => readStoredPatientView())
  const [isAuthenticated, setIsAuthenticated] = useState(() => readStoredAuth().isAuthenticated)
  const [role, setRole] = useState<UserRole | null>(() => readStoredAuth().role)
  const [theme, setTheme] = useState<'light' | 'dark'>(() => readStoredTheme())

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    window.localStorage.setItem('psicogest-theme', theme)
  }, [theme])

  useEffect(() => {
    window.localStorage.setItem('psicogest-view', view)
  }, [view])

  useEffect(() => {
    window.localStorage.setItem('psicogest-patient-view', patientView)
  }, [patientView])

  const handleLogin = (selectedRole: UserRole) => {
    setRole(selectedRole)
    setIsAuthenticated(true)
    setView('dashboard')
    setPatientView('dashboard')
    window.localStorage.setItem('psicogest-auth', JSON.stringify({ isAuthenticated: true, role: selectedRole }))
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setRole(null)
    setView('dashboard')
    setPatientView('dashboard')
    window.localStorage.removeItem('psicogest-auth')
  }

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'))
  }

  if (!isAuthenticated) {
    return <Login onSelectRole={handleLogin} />
  }

  return (
    <div className="flex h-screen bg-background text-foreground font-sans overflow-hidden">
      {role === 'professional' ? (
        <>
          <Sidebar activeView={view} onNavigate={setView} onLogout={handleLogout} role={role} />
          <main className="flex-1 overflow-y-auto bg-background">
            {view === 'dashboard' && <Dashboard onNavigate={setView} />}
            {view === 'pacientes' && <Pacientes />}
            {view === 'agenda' && <Agenda />}
            {view === 'financeiro' && <Financeiro />}
            {view === 'documentos' && <Documentos />}
            {view === 'ia' && <IAAssistente />}
            {view === 'notas' && <Notas />}
            {view === 'configuracoes' && <Configuracoes theme={theme} onToggleTheme={toggleTheme} />}
          </main>
        </>
      ) : (
        <>
          <PatientSidebar activeView={patientView} onNavigate={setPatientView} onLogout={handleLogout} />
          <main className="flex-1 overflow-y-auto bg-background">
            {patientView === 'dashboard' && <PatientDashboard />}
            {patientView === 'agenda' && <PatientAgenda />}
            {patientView === 'financeiro' && <PatientFinanceiro />}
            {patientView === 'documentos' && <PatientDocumentos />}
            {patientView === 'configuracoes' && <PatientConfiguracoes />}
          </main>
        </>
      )}
    </div>
  )
}

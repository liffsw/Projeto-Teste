import { useEffect, useState, type FormEvent } from 'react'
import { Search, Plus, X, Phone, Mail, MapPin, Calendar, DollarSign, FileText, Clock, ChevronRight } from 'lucide-react'
import { patients as mockPatients, type Patient } from '../data/mock'

const statusConfig = {
  ativo: { label: 'Ativo', cls: 'bg-accent/15 text-accent' },
  inativo: { label: 'Inativo', cls: 'bg-muted text-muted-foreground' },
  aguardando: { label: 'Aguardando', cls: 'bg-amber-100 text-amber-700' },
}

const tabs = ['Histórico', 'Evoluções', 'Financeiro', 'Documentos']

const sessionHistory = [
  { date: '14/07/2026', notes: 'Paciente relatou melhora significativa nos episódios de ansiedade. Foram revisadas técnicas de respiração e introduzida a técnica de aterramento 5-4-3-2-1.', duration: '50 min' },
  { date: '07/07/2026', notes: 'Sessão focada em identificação de pensamentos automáticos negativos. Tarefa: diário de pensamentos para próxima semana.', duration: '50 min' },
  { date: '30/06/2026', notes: 'Discussão sobre situações de gatilho no ambiente de trabalho. Planejamento de estratégias de enfrentamento para situações de pressão.', duration: '50 min' },
  { date: '23/06/2026', notes: 'Revisão do diário de ansiedade. Paciente apresentou bom insight sobre padrões comportamentais. Progresso notável.', duration: '50 min' },
]

function readStoredPatients() {
  if (typeof window === 'undefined') return mockPatients
  const saved = window.localStorage.getItem('psicogest-patients')
  if (!saved) return mockPatients
  try {
    return JSON.parse(saved) as Patient[]
  } catch {
    return mockPatients
  }
}

function readStoredSelectedPatient() {
  if (typeof window === 'undefined') return null
  const saved = window.localStorage.getItem('psicogest-selected-patient')
  if (!saved) return null
  const list = readStoredPatients()
  return list.find(patient => patient.id === saved) ?? null
}

function readStoredActiveTab() {
  if (typeof window === 'undefined') return 'Histórico'
  return window.localStorage.getItem('psicogest-patients-active-tab') ?? 'Histórico'
}

function readStoredFilter() {
  if (typeof window === 'undefined') return 'todos' as const
  return (window.localStorage.getItem('psicogest-patients-filter') as 'todos' | 'ativo' | 'inativo' | 'aguardando') ?? 'todos'
}

export default function Pacientes() {
  const [patientList, setPatientList] = useState<Patient[]>(() => readStoredPatients())
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<Patient | null>(() => readStoredSelectedPatient())
  const [activeTab, setActiveTab] = useState(() => readStoredActiveTab())
  const [filter, setFilter] = useState<'todos' | 'ativo' | 'inativo' | 'aguardando'>(() => readStoredFilter())
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState({
    name: '',
    condition: '',
    age: '',
    cpf: '',
    phone: '',
    email: '',
    address: '',
    status: 'ativo' as Patient['status'],
    notes: '',
  })

  useEffect(() => {
    window.localStorage.setItem('psicogest-patients', JSON.stringify(patientList))
  }, [patientList])

  useEffect(() => {
    window.localStorage.setItem('psicogest-selected-patient', selected?.id ?? '')
  }, [selected])

  useEffect(() => {
    window.localStorage.setItem('psicogest-patients-active-tab', activeTab)
  }, [activeTab])

  useEffect(() => {
    window.localStorage.setItem('psicogest-patients-filter', filter)
  }, [filter])

  const filtered = patientList.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.condition.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'todos' || p.status === filter
    return matchSearch && matchFilter
  })

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!form.name.trim()) return

    const initials = form.name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map(word => word[0]?.toUpperCase() ?? '')
      .join('') || 'NP'

    const newPatient: Patient = {
      id: `p${Date.now()}`,
      name: form.name.trim(),
      initials,
      age: Number(form.age) || 0,
      cpf: form.cpf,
      phone: form.phone,
      email: form.email,
      address: form.address,
      condition: form.condition || 'Novo acompanhamento',
      status: form.status,
      sessions: 0,
      nextSession: null,
      balance: 0,
      color: '#1B506A',
      since: 'Hoje',
      notes: form.notes || 'Paciente cadastrado recentemente. Aguardando primeira avaliação.',
    }

    setPatientList(prev => [newPatient, ...prev])
    setSelected(newPatient)
    setActiveTab('Histórico')
    setModalOpen(false)
    setForm({ name: '', condition: '', age: '', cpf: '', phone: '', email: '', address: '', status: 'ativo', notes: '' })
  }

  return (
    <div className="flex h-full">
      <div className="w-80 flex-shrink-0 border-r border-border bg-card flex flex-col">
        <div className="px-5 py-5 border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-[15px] font-semibold text-foreground">Pacientes</h1>
            <button
              onClick={() => setModalOpen(true)}
              className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center hover:bg-primary/90 transition-colors cursor-pointer"
            >
              <Plus size={14} className="text-white" />
            </button>
          </div>
          <div className="relative">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buscar paciente..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-2 bg-background border border-border rounded-lg text-[12px] focus:outline-none focus:ring-2 focus:ring-ring/30 placeholder:text-muted-foreground"
            />
          </div>
        </div>

        <div className="px-5 py-3 border-b border-border flex gap-2 flex-wrap">
          {(['todos', 'ativo', 'inativo', 'aguardando'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`text-[11px] font-medium px-2.5 py-1 rounded-full transition-colors cursor-pointer capitalize ${
                filter === f
                  ? 'bg-primary text-white'
                  : 'bg-muted text-muted-foreground hover:text-foreground'
              }`}
            >
              {f === 'todos' ? 'Todos' : statusConfig[f].label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-border">
          {filtered.length === 0 && (
            <div className="px-5 py-10 text-center text-[12px] text-muted-foreground">
              Nenhum paciente encontrado
            </div>
          )}
          {filtered.map(p => (
            <button
              key={p.id}
              onClick={() => { setSelected(p); setActiveTab('Histórico') }}
              className={`w-full px-5 py-4 flex items-start gap-3 hover:bg-muted/20 transition-colors cursor-pointer text-left ${selected?.id === p.id ? 'bg-secondary/60' : ''}`}
            >
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-bold text-white flex-shrink-0 mt-0.5"
                style={{ backgroundColor: p.color }}
              >
                {p.initials}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-1">
                  <span className="text-[13px] font-medium text-foreground truncate">{p.name}</span>
                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full flex-shrink-0 ${statusConfig[p.status].cls}`}>
                    {statusConfig[p.status].label}
                  </span>
                </div>
                <div className="text-[11px] text-muted-foreground mt-0.5 truncate">{p.condition}</div>
                <div className="text-[11px] text-muted-foreground mt-1 flex items-center gap-2">
                  <span>{p.sessions} sessões</span>
                  {p.balance > 0 && (
                    <span className="text-amber-600 font-medium">· R$ {p.balance} pendente</span>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="px-5 py-3 border-t border-border">
          <p className="text-[11px] text-muted-foreground">{filtered.length} de {patientList.length} pacientes</p>
        </div>
      </div>

      {selected ? (
        <div className="flex-1 overflow-y-auto bg-background">
          <div className="bg-card border-b border-border px-8 py-6">
            <div className="flex items-start gap-5">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center text-[16px] font-bold text-white flex-shrink-0"
                style={{ backgroundColor: selected.color }}
              >
                {selected.initials}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <h2 className="text-xl font-semibold text-foreground">{selected.name}</h2>
                  <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${statusConfig[selected.status].cls}`}>
                    {statusConfig[selected.status].label}
                  </span>
                </div>
                <p className="text-muted-foreground text-sm mt-1">{selected.condition} · {selected.age} anos · Paciente desde {selected.since}</p>
                <div className="flex flex-wrap items-center gap-4 mt-3 text-[12px] text-muted-foreground">
                  <span className="flex items-center gap-1.5"><Phone size={11} /> {selected.phone}</span>
                  <span className="flex items-center gap-1.5"><Mail size={11} /> {selected.email}</span>
                  <span className="flex items-center gap-1.5"><MapPin size={11} /> {selected.address}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1.5 px-3 py-2 bg-primary text-white rounded-lg text-[12px] font-medium hover:bg-primary/90 transition-colors cursor-pointer">
                  <Calendar size={13} /> Agendar
                </button>
                <button
                  onClick={() => setSelected(null)}
                  className="p-2 rounded-lg hover:bg-muted transition-colors cursor-pointer text-muted-foreground hover:text-foreground"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4 mt-5 pt-5 border-t border-border">
              {[
                { label: 'Sessões', value: String(selected.sessions), icon: Clock },
                { label: 'Próxima consulta', value: selected.nextSession ?? 'Não agendada', icon: Calendar },
                { label: 'Pendente', value: selected.balance > 0 ? `R$ ${selected.balance}` : 'Em dia', icon: DollarSign },
                { label: 'Documentos', value: '4 arquivos', icon: FileText },
              ].map(stat => {
                const Icon = stat.icon
                return (
                  <div key={stat.label} className="flex items-center gap-2.5">
                    <div className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon size={14} className="text-muted-foreground" />
                    </div>
                    <div>
                      <div className="text-[11px] text-muted-foreground">{stat.label}</div>
                      <div className="text-[13px] font-medium text-foreground">{stat.value}</div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="px-8 border-b border-border bg-card">
            <div className="flex gap-6">
              {tabs.map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-3.5 text-[13px] font-medium border-b-2 transition-colors cursor-pointer ${
                    activeTab === tab
                      ? 'border-primary text-primary'
                      : 'border-transparent text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="px-8 py-6">
            {activeTab === 'Histórico' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-[14px] font-semibold text-foreground">Histórico de Sessões</h3>
                  <button className="text-[12px] text-primary hover:underline cursor-pointer flex items-center gap-1">
                    Nova evolução <ChevronRight size={13} />
                  </button>
                </div>
                {sessionHistory.map((s, i) => (
                  <div key={i} className="bg-card border border-border rounded-xl p-5 hover:shadow-sm transition-shadow">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-[12px] font-semibold text-primary">{s.date}</span>
                          <span className="text-[11px] text-muted-foreground">· {s.duration}</span>
                        </div>
                        <p className="text-[13px] text-foreground leading-relaxed">{s.notes}</p>
                      </div>
                      <button className="text-[11px] text-muted-foreground hover:text-primary transition-colors cursor-pointer flex-shrink-0">
                        Editar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'Evoluções' && (
              <div className="space-y-4">
                <div className="bg-card border border-border rounded-xl p-5">
                  <h3 className="text-[14px] font-semibold text-foreground mb-2">Resumo Clínico</h3>
                  <p className="text-[13px] text-muted-foreground leading-relaxed">{selected.notes}</p>
                </div>
                <div className="bg-accent/10 border border-accent/20 rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[11px] font-semibold text-accent uppercase tracking-wider">IA Assistente</span>
                  </div>
                  <p className="text-[13px] text-foreground leading-relaxed">
                    Com base nas últimas 4 sessões, o paciente demonstra progressão positiva consistente. Recomenda-se manter a frequência semanal por mais 4 semanas antes de reavaliar espaçamento.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'Financeiro' && (
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {[
                    { label: 'Total pago', value: `R$ ${(selected.sessions * 240).toLocaleString('pt-BR')}` },
                    { label: 'Pendente', value: selected.balance > 0 ? `R$ ${selected.balance}` : 'R$ 0' },
                    { label: 'Valor por sessão', value: 'R$ 240' },
                  ].map(item => (
                    <div key={item.label} className="bg-card border border-border rounded-xl p-4">
                      <div className="text-[11px] text-muted-foreground mb-1">{item.label}</div>
                      <div className="text-[18px] font-semibold text-foreground">{item.value}</div>
                    </div>
                  ))}
                </div>
                <h3 className="text-[14px] font-semibold text-foreground">Histórico de Pagamentos</h3>
                {[
                  { date: '14/07/2026', method: 'PIX', value: 240, status: 'pago' },
                  { date: '07/07/2026', method: 'PIX', value: 240, status: 'pago' },
                  { date: '30/06/2026', method: 'Cartão', value: 240, status: 'pago' },
                  { date: '23/06/2026', method: 'PIX', value: 240, status: 'pendente' },
                ].map((t, i) => (
                  <div key={i} className="bg-card border border-border rounded-xl px-5 py-3.5 flex items-center justify-between">
                    <div>
                      <div className="text-[13px] font-medium text-foreground">{t.date}</div>
                      <div className="text-[11px] text-muted-foreground">{t.method}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${t.status === 'pago' ? 'bg-accent/15 text-accent' : 'bg-amber-100 text-amber-700'}`}>
                        {t.status === 'pago' ? 'Pago' : 'Pendente'}
                      </span>
                      <span className="text-[13px] font-semibold text-foreground">R$ {t.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'Documentos' && (
              <div className="space-y-3">
                {[
                  { name: 'Declaração de Comparecimento — Jul/2026', type: 'Declaração', date: '15/07/2026' },
                  { name: 'Recibo de Consultas — Jun/2026', type: 'Recibo', date: '30/06/2026' },
                  { name: 'Relatório de Progresso', type: 'Relatório', date: '01/06/2026' },
                  { name: 'Termo de Consentimento', type: 'Formulário', date: '10/03/2025' },
                ].map((doc, i) => (
                  <div key={i} className="bg-card border border-border rounded-xl px-5 py-4 flex items-center justify-between hover:shadow-sm transition-shadow">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center">
                        <FileText size={15} className="text-primary" />
                      </div>
                      <div>
                        <div className="text-[13px] font-medium text-foreground">{doc.name}</div>
                        <div className="text-[11px] text-muted-foreground">{doc.type} · {doc.date}</div>
                      </div>
                    </div>
                    <button className="text-[12px] text-primary hover:underline cursor-pointer">Download</button>
                  </div>
                ))}
                <button className="w-full border-2 border-dashed border-border rounded-xl py-4 text-[13px] text-muted-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer flex items-center justify-center gap-2">
                  <Plus size={15} /> Novo documento
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center bg-background">
          <div className="text-center">
            <div className="w-14 h-14 bg-muted rounded-full flex items-center justify-center mx-auto mb-3">
              <Search size={22} className="text-muted-foreground" />
            </div>
            <p className="text-[14px] font-medium text-foreground">Selecione um paciente</p>
            <p className="text-[13px] text-muted-foreground mt-1">Clique em um paciente para ver os detalhes</p>
          </div>
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-xl rounded-[24px] border border-border bg-card p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-[15px] font-semibold text-foreground">Adicionar paciente</h3>
                <p className="text-[12px] text-muted-foreground">Cadastre um novo paciente para a clínica.</p>
              </div>
              <button onClick={() => setModalOpen(false)} className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground">
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid md:grid-cols-2 gap-3">
                <label className="text-[12px] text-muted-foreground">
                  Nome
                  <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground" required />
                </label>
                <label className="text-[12px] text-muted-foreground">
                  Condição
                  <input value={form.condition} onChange={e => setForm({ ...form, condition: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground" />
                </label>
                <label className="text-[12px] text-muted-foreground">
                  Idade
                  <input type="number" value={form.age} onChange={e => setForm({ ...form, age: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground" />
                </label>
                <label className="text-[12px] text-muted-foreground">
                  CPF
                  <input value={form.cpf} onChange={e => setForm({ ...form, cpf: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground" />
                </label>
                <label className="text-[12px] text-muted-foreground">
                  Telefone
                  <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground" />
                </label>
                <label className="text-[12px] text-muted-foreground">
                  E-mail
                  <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground" />
                </label>
                <label className="text-[12px] text-muted-foreground md:col-span-2">
                  Endereço
                  <input value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground" />
                </label>
                <label className="text-[12px] text-muted-foreground">
                  Status
                  <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value as Patient['status'] })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground">
                    <option value="ativo">Ativo</option>
                    <option value="inativo">Inativo</option>
                    <option value="aguardando">Aguardando</option>
                  </select>
                </label>
                <label className="text-[12px] text-muted-foreground md:col-span-2">
                  Observações
                  <textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} rows={3} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground" />
                </label>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg border border-border px-3 py-2 text-[12px] text-muted-foreground">Cancelar</button>
                <button type="submit" className="rounded-lg bg-primary px-3 py-2 text-[12px] font-semibold text-white">Salvar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { ChevronLeft, ChevronRight, Plus, PencilLine, Trash2, CircleDot } from 'lucide-react'
import { weekAppointments } from '../data/mock'
import { patients } from '../data/mock'

const HOURS = Array.from({ length: 11 }, (_, i) => i + 8)
const DAYS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex']

type Attendance = 'presente' | 'atrasado' | 'faltou'
type AppointmentStatus = 'confirmada' | 'pendente' | 'cancelada' | 'em-andamento'

type AgendaAppointment = {
  id: string
  patient: string
  initials: string
  color: string
  date: string
  time: string
  status: AppointmentStatus
  attendance: Attendance
}

const statusColors = {
  confirmada: { bg: 'bg-primary/90', text: 'text-white', dot: 'bg-accent' },
  pendente: { bg: 'bg-amber-400/90', text: 'text-white', dot: 'bg-amber-200' },
  cancelada: { bg: 'bg-red-400/80', text: 'text-white', dot: 'bg-red-200' },
  'em-andamento': { bg: 'bg-slate-600/90', text: 'text-white', dot: 'bg-slate-300' },
}

const attendanceColors = {
  presente: 'bg-green-500',
  atrasado: 'bg-amber-400',
  faltou: 'bg-red-500',
}

function formatDateKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

function formatMonthLabel(date: Date) {
  return date.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })
}

function getInitialAppointments() {
  return Object.entries(weekAppointments).reduce<Record<string, AgendaAppointment>>((acc, [key, appointment]) => {
    const [day, hour] = key.split('-')
    const date = `2026-07-${String(day).padStart(2, '0')}`
    acc[`${date}-${hour}`] = {
      id: `appt-${date}-${hour}`,
      patient: appointment.patient,
      initials: appointment.initials,
      color: appointment.color,
      date,
      time: `${hour}:00`,
      status: appointment.status,
      attendance: 'presente',
    }
    return acc
  }, {})
}

function readStoredAppointments() {
  if (typeof window === 'undefined') return getInitialAppointments()
  const saved = window.localStorage.getItem('psicogest-agenda')
  if (!saved) return getInitialAppointments()
  try {
    return JSON.parse(saved) as Record<string, AgendaAppointment>
  } catch {
    return getInitialAppointments()
  }
}

export default function Agenda() {
  const [viewMode, setViewMode] = useState<'week' | 'day'>('week')
  const [selectedDate, setSelectedDate] = useState(new Date(2026, 6, 21))
  const [appointments, setAppointments] = useState<Record<string, AgendaAppointment>>(() => readStoredAppointments())
  const [modalOpen, setModalOpen] = useState(false)
  const [editingKey, setEditingKey] = useState<string | null>(null)
  const [slot, setSlot] = useState<{ date: Date; hour: number } | null>(null)
  const [draft, setDraft] = useState({
    date: formatDateKey(new Date(2026, 6, 21)),
    time: '09:00',
    patientId: patients[0]?.id ?? '',
    status: 'confirmada' as AppointmentStatus,
    attendance: 'presente' as Attendance,
  })

  useEffect(() => {
    window.localStorage.setItem('psicogest-agenda', JSON.stringify(appointments))
  }, [appointments])

  const displayDays = viewMode === 'week' ? Array.from({ length: 5 }, (_, i) => {
    const date = new Date(selectedDate)
    date.setDate(selectedDate.getDate() + i)
    return date
  }) : [selectedDate]

  const appointmentCount = useMemo(() => Object.keys(appointments).length, [appointments])

  const displayDayLabels = viewMode === 'week' ? DAYS : [DAYS[selectedDate.getDay() === 0 ? 4 : Math.min(selectedDate.getDay() - 1, 4)]]

  const openSlot = (date: Date, hour: number) => {
    setEditingKey(null)
    setSlot({ date, hour })
    setDraft({
      date: formatDateKey(date),
      time: `${String(hour).padStart(2, '0')}:00`,
      patientId: patients[0]?.id ?? '',
      status: 'confirmada',
      attendance: 'presente',
    })
    setModalOpen(true)
  }

  const openEdit = (appointment: AgendaAppointment, appointmentKey: string) => {
    setEditingKey(appointmentKey)
    setDraft({
      date: appointment.date,
      time: appointment.time,
      patientId: patients.find(item => item.patient === appointment.patient)?.id ?? '',
      status: appointment.status,
      attendance: appointment.attendance,
    })
    setModalOpen(true)
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!draft.patientId) return

    const patient = patients.find(item => item.id === draft.patientId)
    const date = draft.date
    const hour = Number(draft.time.split(':')[0])
    const key = `${date}-${hour}`

    setAppointments(prev => {
      const next = { ...prev }
      if (editingKey && next[editingKey]) {
        delete next[editingKey]
      }
      next[key] = {
        id: key,
        patient: patient?.name ?? 'Paciente',
        initials: patient?.initials ?? 'PC',
        color: patient?.color ?? '#1B506A',
        date,
        time: draft.time,
        status: draft.status,
        attendance: draft.attendance,
      }
      return next
    })

    setModalOpen(false)
    setSlot(null)
    setEditingKey(null)
  }

  const handleDelete = (key: string) => {
    setAppointments(prev => {
      const next = { ...prev }
      delete next[key]
      return next
    })
  }

  return (
    <div className="flex flex-col h-full">
      <div className="bg-card border-b border-border px-6 py-4 flex items-center gap-4 flex-shrink-0">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              const date = new Date(selectedDate)
              date.setMonth(date.getMonth() - 1)
              setSelectedDate(date)
            }}
            className="w-7 h-7 rounded-lg border border-border hover:bg-muted transition-colors cursor-pointer flex items-center justify-center"
          >
            <ChevronLeft size={14} className="text-muted-foreground" />
          </button>
          <div className="flex items-center gap-2 min-w-[170px] justify-center">
            <select
              value={selectedDate.getMonth()}
              onChange={e => {
                const date = new Date(selectedDate)
                date.setMonth(Number(e.target.value))
                setSelectedDate(date)
              }}
              className="rounded-lg border border-border bg-background px-2 py-1 text-[12px] text-foreground"
            >
              {Array.from({ length: 12 }, (_, i) => (
                <option key={i} value={i}>{new Date(2026, i, 1).toLocaleDateString('pt-BR', { month: 'long' })}</option>
              ))}
            </select>
            <select
              value={selectedDate.getFullYear()}
              onChange={e => {
                const date = new Date(selectedDate)
                date.setFullYear(Number(e.target.value))
                setSelectedDate(date)
              }}
              className="rounded-lg border border-border bg-background px-2 py-1 text-[12px] text-foreground"
            >
              {Array.from({ length: 5 }, (_, i) => 2024 + i).map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
          <button
            onClick={() => {
              const date = new Date(selectedDate)
              date.setMonth(date.getMonth() + 1)
              setSelectedDate(date)
            }}
            className="w-7 h-7 rounded-lg border border-border hover:bg-muted transition-colors cursor-pointer flex items-center justify-center"
          >
            <ChevronRight size={14} className="text-muted-foreground" />
          </button>
        </div>

        <div className="flex items-center bg-muted rounded-lg p-1 gap-0.5">
          {(['week', 'day'] as const).map(m => (
            <button
              key={m}
              onClick={() => setViewMode(m)}
              className={`text-[12px] font-medium px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                viewMode === m ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {m === 'week' ? 'Semana' : 'Dia'}
            </button>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-3">
          <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-primary inline-block" /> Confirmada</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" /> Pendente</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-green-500 inline-block" /> Presente</span>
          </div>
          <button
            onClick={() => {
              setSlot({ date: selectedDate, hour: 9 })
              setDraft({
                date: formatDateKey(selectedDate),
                time: '09:00',
                patientId: patients[0]?.id ?? '',
                status: 'confirmada',
                attendance: 'presente',
              })
              setModalOpen(true)
            }}
            className="flex items-center gap-2 bg-primary text-white px-3.5 py-2 rounded-lg text-[12px] font-medium hover:bg-primary/90 transition-colors cursor-pointer"
          >
            <Plus size={13} /> Nova consulta
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto bg-background">
        <div className="min-w-[700px]">
          <div className="sticky top-0 z-10 bg-background border-b border-border">
            <div className="grid" style={{ gridTemplateColumns: `64px repeat(${displayDays.length}, 1fr)` }}>
              <div className="h-14 border-r border-border" />
              {displayDays.map((date, i) => {
                const isToday = date.toDateString() === selectedDate.toDateString()
                return (
                  <div
                    key={date.toISOString()}
                    className={`h-14 border-r border-border flex flex-col items-center justify-center cursor-pointer transition-colors ${viewMode === 'day' ? '' : 'hover:bg-muted/30'}`}
                    onClick={() => { if (viewMode !== 'day') { setSelectedDate(date); setViewMode('day') } }}
                  >
                    <span className="text-[11px] text-muted-foreground uppercase tracking-wider">{displayDayLabels[i] ?? DAYS[i]}</span>
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center mt-1 ${isToday ? 'bg-primary text-white' : 'text-foreground'}`}>
                      <span className="text-[13px] font-semibold">{date.getDate()}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div>
            {HOURS.map(hour => (
              <div key={hour} className="grid border-b border-border" style={{ gridTemplateColumns: `64px repeat(${displayDays.length}, 1fr)` }}>
                <div className="h-16 border-r border-border flex items-start justify-end pr-3 pt-2">
                  <span className="text-[11px] text-muted-foreground tabular-nums">{hour}:00</span>
                </div>
                {displayDays.map(date => {
                  const dateKey = formatDateKey(date)
                  const appointmentKey = `${dateKey}-${hour}`
                  const apt = appointments[appointmentKey]
                  const isToday = date.toDateString() === selectedDate.toDateString()
                  return (
                    <div key={`${dateKey}-${hour}`} className={`h-16 border-r border-border relative group ${isToday ? 'bg-primary/3' : 'hover:bg-muted/15'} transition-colors`}>
                      {apt ? (
                        <div className={`absolute inset-x-1 inset-y-1 rounded-md px-2 py-1.5 transition-all hover:scale-[1.02] ${statusColors[apt.status].bg} ${statusColors[apt.status].text}`}>
                          <div className="flex items-center justify-between gap-1">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <div className="w-5 h-5 rounded-full flex items-center justify-center text-[8px] font-bold text-white flex-shrink-0" style={{ backgroundColor: apt.color }}>
                                {apt.initials}
                              </div>
                              <div className="min-w-0">
                                <div className="text-[11px] font-semibold truncate leading-tight">{apt.patient}</div>
                                <div className="text-[9px] opacity-75">{apt.time} · 50min</div>
                              </div>
                            </div>
                            <div className="flex gap-1">
                              <button onClick={() => openEdit(apt, appointmentKey)} className="rounded bg-white/10 p-1 hover:bg-white/20" aria-label="Editar consulta">
                                <PencilLine size={10} />
                              </button>
                              <button onClick={() => handleDelete(appointmentKey)} className="rounded bg-white/10 p-1 hover:bg-white/20" aria-label="Excluir consulta">
                                <Trash2 size={10} />
                              </button>
                            </div>
                          </div>
                          <div className="mt-2 flex items-center gap-1">
                            {(['presente', 'atrasado', 'faltou'] as Attendance[]).map(item => (
                              <span key={item} className={`w-2.5 h-2.5 rounded-full ${apt.attendance === item ? attendanceColors[item] : 'bg-white/50'}`} />
                            ))}
                          </div>
                          <div className="mt-2 flex items-center gap-1 text-[9px] opacity-80">
                            <CircleDot size={9} /> {apt.status === 'em-andamento' ? 'Em andamento' : apt.status}
                          </div>
                        </div>
                      ) : (
                        <button onClick={() => openSlot(date, hour)} className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                          <Plus size={14} className="text-muted-foreground" />
                        </button>
                      )}
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-card border-t border-border px-6 py-3 flex items-center gap-6 flex-shrink-0">
        <span className="text-[12px] text-muted-foreground">
          <span className="font-semibold text-foreground">{formatMonthLabel(selectedDate)}</span> · {Object.keys(appointments).length} consultas cadastradas
        </span>
        <span className="text-[12px] text-muted-foreground ml-auto">
          Receita prevista: <span className="font-semibold text-foreground">R$ 4.080</span>
        </span>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-card border border-border p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[15px] font-semibold text-foreground">{editingKey ? 'Editar consulta' : 'Nova consulta'}</h3>
              <button onClick={() => setModalOpen(false)} className="text-muted-foreground hover:text-foreground">✕</button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3">
              <label className="block text-[12px] text-muted-foreground">
                Paciente
                <select value={draft.patientId} onChange={e => setDraft({ ...draft, patientId: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground">
                  {patients.map(patient => (
                    <option key={patient.id} value={patient.id}>{patient.name}</option>
                  ))}
                </select>
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block text-[12px] text-muted-foreground">
                  Data
                  <input type="date" value={draft.date} onChange={e => setDraft({ ...draft, date: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground" />
                </label>
                <label className="block text-[12px] text-muted-foreground">
                  Horário
                  <input type="time" value={draft.time} onChange={e => setDraft({ ...draft, time: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground" />
                </label>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <label className="block text-[12px] text-muted-foreground">
                  Status
                  <select value={draft.status} onChange={e => setDraft({ ...draft, status: e.target.value as AppointmentStatus })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground">
                    <option value="confirmada">Confirmada</option>
                    <option value="pendente">Pendente</option>
                    <option value="em-andamento">Em andamento</option>
                    <option value="cancelada">Cancelada</option>
                  </select>
                </label>
                <label className="block text-[12px] text-muted-foreground">
                  Presença
                  <select value={draft.attendance} onChange={e => setDraft({ ...draft, attendance: e.target.value as Attendance })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground">
                    <option value="presente">Presente</option>
                    <option value="atrasado">Atrasado</option>
                    <option value="faltou">Faltou</option>
                  </select>
                </label>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg border border-border px-3 py-2 text-[12px] text-muted-foreground">Cancelar</button>
                <button type="submit" className="rounded-lg bg-primary px-3 py-2 text-[12px] font-medium text-white">Salvar consulta</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

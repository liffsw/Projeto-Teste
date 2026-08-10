import { useMemo, useState } from 'react'
import { CheckCircle2, XCircle, MessageSquareText, FileUp, Clock3 } from 'lucide-react'

type SessionStatus = 'confirmado' | 'pendente' | 'faltou'

type SessionItem = {
  id: number
  day: string
  time: string
  status: SessionStatus
  date: string
}

const initialSessions: SessionItem[] = [
  { id: 1, day: 'Segunda', time: '14:00', status: 'confirmado', date: '2026-07-20T14:00:00' },
  { id: 2, day: 'Quarta', time: '10:30', status: 'pendente', date: '2026-07-22T10:30:00' },
  { id: 3, day: 'Sexta', time: '16:00', status: 'pendente', date: '2026-07-24T16:00:00' },
]

function isLocked(sessionDate: string) {
  const sessionTime = new Date(sessionDate).getTime()
  const now = Date.now()
  const diffMinutes = (sessionTime - now) / (1000 * 60)
  return diffMinutes <= 30
}

export default function PatientAgenda() {
  const [sessions, setSessions] = useState(initialSessions)
  const [selectedId, setSelectedId] = useState<number | null>(1)
  const [response, setResponse] = useState<'sim' | 'nao' | null>(null)
  const [note, setNote] = useState('')

  const selectedSession = useMemo(() => sessions.find(session => session.id === selectedId) ?? null, [selectedId, sessions])
  const locked = selectedSession ? isLocked(selectedSession.date) : false

  const handleResponse = (value: 'sim' | 'nao') => {
    if (!selectedSession) return
    if (locked) {
      setResponse(value)
      return
    }
    setResponse(value)
    setSessions(prev => prev.map(item => item.id === selectedSession.id ? { ...item, status: value === 'sim' ? 'confirmado' : 'faltou' } : item))
  }

  return (
    <div className="p-8 max-w-[1100px] mx-auto">
      <div className="mb-8">
        <h1 className="text-[22px] font-semibold text-foreground">Minha agenda</h1>
        <p className="mt-1 text-sm text-muted-foreground">Selecione a sessão, responda se comparecerá e envie um atestado se necessário.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h2 className="text-[15px] font-semibold text-foreground">Sessões previstas</h2>
          <div className="mt-4 space-y-3">
            {sessions.map(session => (
              <button
                key={session.id}
                onClick={() => {
                  setSelectedId(session.id)
                  setResponse(null)
                }}
                className={`flex w-full items-center justify-between rounded-xl border px-3 py-3 text-left transition ${selectedId === session.id ? 'border-primary bg-primary/5' : 'border-border bg-background/60'}`}
              >
                <div>
                  <div className="text-[13px] font-semibold text-foreground">{session.day} · {session.time}</div>
                  <div className="text-[12px] text-muted-foreground">{session.status === 'confirmado' ? 'Confirmada' : session.status === 'faltou' ? 'Faltou' : 'Pendente'}</div>
                </div>
                <span className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${session.status === 'confirmado' ? 'bg-accent/10 text-accent' : session.status === 'faltou' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}`}>
                  {session.status === 'confirmado' ? 'Ok' : session.status === 'faltou' ? 'Ausente' : 'Aguardando'}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <MessageSquareText size={16} className="text-primary" />
            <h2 className="text-[15px] font-semibold text-foreground">Responder sobre a sessão</h2>
          </div>

          {selectedSession && (
            <div className="mt-4 space-y-3">
              <div className="rounded-xl border border-border bg-background/60 p-3">
                <div className="mb-2 text-[12px] font-semibold text-foreground">Sessão selecionada</div>
                <div className="text-[13px] text-foreground">{selectedSession.day} · {selectedSession.time}</div>
                {locked && (
                  <div className="mt-2 flex items-center gap-2 rounded-lg bg-amber-50 px-2.5 py-2 text-[12px] text-amber-700">
                    <Clock3 size={14} />
                    Alterações bloqueadas: faltam menos de 30 minutos para o início.
                  </div>
                )}
              </div>

              <div className="rounded-xl border border-border bg-background/60 p-3">
                <div className="mb-2 text-[12px] font-semibold text-foreground">Poderei comparecer?</div>
                <div className="flex gap-2">
                  <button onClick={() => handleResponse('sim')} className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[12px] transition ${response === 'sim' ? 'border-primary bg-primary/5 text-primary' : 'border-border text-foreground'}`}>
                    <CheckCircle2 size={14} className="text-accent" /> Sim
                  </button>
                  <button onClick={() => handleResponse('nao')} className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[12px] transition ${response === 'nao' ? 'border-primary bg-primary/5 text-primary' : 'border-border text-foreground'}`}>
                    <XCircle size={14} className="text-rose-500" /> Não
                  </button>
                </div>
              </div>

              <label className="block text-[12px] text-muted-foreground">
                Observação
                <textarea value={note} onChange={e => setNote(e.target.value)} rows={4} className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2 text-[13px] text-foreground" placeholder="Explique a razão ou detalhe sua situação." />
              </label>

              <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-border bg-background/70 px-3 py-3 text-[12px] text-muted-foreground">
                <FileUp size={14} className="text-primary" />
                Enviar atestado
                <input type="file" className="hidden" />
              </label>

              <button className="w-full rounded-xl bg-primary px-3 py-2.5 text-[13px] font-semibold text-white">Enviar resposta</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

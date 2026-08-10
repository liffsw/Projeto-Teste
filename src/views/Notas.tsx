import { useEffect, useMemo, useState } from 'react'
import { Plus, Search, Trash2, PencilLine, UserRound, CalendarDays, Sparkles } from 'lucide-react'
import { patients } from '../data/mock'

type NoteMood = 'Em andamento' | 'Alta prioridade' | 'Em revisão' | 'Concluída'

type Note = {
  id: string
  patientId: string
  title: string
  date: string
  content: string
  mood: NoteMood
  tags: string[]
}

const initialNotes: Note[] = [
  {
    id: 'n1',
    patientId: 'p1',
    title: 'Evolução de ansiedade',
    date: '2026-07-14',
    content: 'Paciente relatou redução de 40% no número de episódios de ansiedade, com maior capacidade de respirando e nomear gatilhos.',
    mood: 'Em revisão',
    tags: ['ansiedade', 'respiração'],
  },
  {
    id: 'n2',
    patientId: 'p2',
    title: 'Plano para depressão',
    date: '2026-07-12',
    content: 'Sessão voltada à organização do dia, reforço de rotina e acompanhamento com psiquiatra parceiro.',
    mood: 'Alta prioridade',
    tags: ['depressão', 'rotina'],
  },
  {
    id: 'n3',
    patientId: 'p3',
    title: 'Burnout e limites',
    date: '2026-07-10',
    content: 'Paciente demonstrou maior clareza sobre limites profissionais e reforçou a necessidade de pausas durante o trabalho.',
    mood: 'Concluída',
    tags: ['burnout', 'limites'],
  },
]

const moodStyles: Record<NoteMood, string> = {
  'Em andamento': 'bg-sky-100 text-sky-700',
  'Alta prioridade': 'bg-amber-100 text-amber-700',
  'Em revisão': 'bg-violet-100 text-violet-700',
  Concluída: 'bg-emerald-100 text-emerald-700',
}

export default function Notas() {
  const [notes, setNotes] = useState<Note[]>(() => {
    if (typeof window === 'undefined') return initialNotes
    const saved = window.localStorage.getItem('psicogest-notes')
    return saved ? JSON.parse(saved) : initialNotes
  })
  const [search, setSearch] = useState('')
  const [selectedId, setSelectedId] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null
    const saved = window.localStorage.getItem('psicogest-selected-note')
    return saved ?? null
  })
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState({
    patientId: patients[0]?.id ?? '',
    title: '',
    date: new Date().toISOString().slice(0, 10),
    content: '',
    mood: 'Em andamento' as NoteMood,
    tags: '',
  })

  useEffect(() => {
    window.localStorage.setItem('psicogest-notes', JSON.stringify(notes))
  }, [notes])

  useEffect(() => {
    window.localStorage.setItem('psicogest-selected-note', selectedId ?? '')
  }, [selectedId])

  const filteredNotes = useMemo(() => {
    const term = search.toLowerCase()
    return notes.filter(note => {
      const patient = patients.find(item => item.id === note.patientId)?.name.toLowerCase() ?? ''
      return !term || note.title.toLowerCase().includes(term) || note.content.toLowerCase().includes(term) || patient.includes(term)
    })
  }, [notes, search])

  const selectedNote = filteredNotes.find(note => note.id === selectedId) ?? notes.find(note => note.id === selectedId) ?? null

  const openNewNote = () => {
    setEditingId(null)
    setSelectedId(null)
    setForm({
      patientId: patients[0]?.id ?? '',
      title: '',
      date: new Date().toISOString().slice(0, 10),
      content: '',
      mood: 'Em andamento',
      tags: '',
    })
  }

  const openEditNote = (note: Note) => {
    setEditingId(note.id)
    setSelectedId(note.id)
    setForm({
      patientId: note.patientId,
      title: note.title,
      date: note.date,
      content: note.content,
      mood: note.mood,
      tags: note.tags.join(', '),
    })
  }

  const saveNote = () => {
    if (!form.title.trim() || !form.content.trim()) return

    const payload: Note = {
      id: editingId ?? `note-${Date.now()}`,
      patientId: form.patientId,
      title: form.title.trim(),
      date: form.date,
      content: form.content.trim(),
      mood: form.mood,
      tags: form.tags.split(',').map(tag => tag.trim()).filter(Boolean),
    }

    const nextNotes = editingId
      ? notes.map(note => (note.id === editingId ? payload : note))
      : [payload, ...notes]

    setNotes(nextNotes)
    window.localStorage.setItem('psicogest-notes', JSON.stringify(nextNotes))
    setSelectedId(payload.id)
    setEditingId(null)
  }

  const deleteNote = (id: string) => {
    const nextNotes = notes.filter(note => note.id !== id)
    setNotes(nextNotes)
    window.localStorage.setItem('psicogest-notes', JSON.stringify(nextNotes))
    if (selectedId === id) {
      const next = nextNotes[0]
      setSelectedId(next?.id ?? null)
    }
  }

  return (
    <div className="flex h-full bg-background">
      <div className="w-[360px] flex-shrink-0 border-r border-border bg-card p-5 flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-[16px] font-semibold text-foreground">Notas clínicas</h1>
            <p className="text-[12px] text-muted-foreground">Organize observações e evoluções por paciente.</p>
          </div>
          <button onClick={openNewNote} className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors cursor-pointer">
            <Plus size={15} />
          </button>
        </div>

        <div className="relative mb-4">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar notas" className="w-full rounded-lg border border-border bg-background py-2 pl-8 pr-3 text-[12px] text-foreground" />
        </div>

        <div className="flex-1 overflow-y-auto space-y-3">
          {filteredNotes.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border p-4 text-[12px] text-muted-foreground">Nenhuma anotação encontrada.</div>
          ) : (
            filteredNotes.map(note => {
              const patient = patients.find(item => item.id === note.patientId)
              const active = selectedId === note.id
              return (
                <button key={note.id} onClick={() => setSelectedId(note.id)} className={`w-full rounded-xl border p-3 text-left transition ${active ? 'border-primary bg-primary/5' : 'border-border bg-background hover:border-primary/30'}`}>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <UserRound size={14} />
                      </div>
                      <div>
                        <div className="text-[13px] font-semibold text-foreground">{note.title}</div>
                        <div className="text-[11px] text-muted-foreground">{patient?.name ?? 'Paciente'}</div>
                      </div>
                    </div>
                    <span className={`rounded-full px-2 py-1 text-[10px] font-medium ${moodStyles[note.mood]}`}>{note.mood}</span>
                  </div>
                  <div className="mt-3 flex items-center gap-2 text-[11px] text-muted-foreground">
                    <CalendarDays size={12} /> {new Date(note.date).toLocaleDateString('pt-BR')}
                  </div>
                </button>
              )
            })
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        {selectedNote ? (
          <div className="mx-auto max-w-3xl space-y-5 rounded-[24px] border border-border bg-card p-6 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-primary">
                  <Sparkles size={13} /> Registro clínico
                </div>
                <h2 className="mt-2 text-[20px] font-semibold text-foreground">{selectedNote.title}</h2>
                <p className="text-[13px] text-muted-foreground">{patients.find(item => item.id === selectedNote.patientId)?.name ?? 'Paciente'}</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => openEditNote(selectedNote)} className="rounded-lg border border-border p-2 text-muted-foreground hover:text-foreground">
                  <PencilLine size={14} />
                </button>
                <button onClick={() => deleteNote(selectedNote.id)} className="rounded-lg border border-border p-2 text-muted-foreground hover:text-foreground">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-3">
              <div className="rounded-xl border border-border bg-background p-3">
                <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Paciente</div>
                <div className="mt-1 text-[13px] font-semibold text-foreground">{patients.find(item => item.id === selectedNote.patientId)?.name ?? 'Paciente'}</div>
              </div>
              <div className="rounded-xl border border-border bg-background p-3">
                <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Data</div>
                <div className="mt-1 text-[13px] font-semibold text-foreground">{new Date(selectedNote.date).toLocaleDateString('pt-BR')}</div>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-background p-4">
              <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Resumo</div>
              <p className="mt-2 text-[13px] leading-6 text-foreground">{selectedNote.content}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {selectedNote.tags.map(tag => (
                <span key={tag} className="rounded-full bg-muted px-2.5 py-1 text-[11px] text-muted-foreground">#{tag}</span>
              ))}
            </div>
          </div>
        ) : (
          <div className="mx-auto max-w-2xl rounded-[24px] border border-dashed border-border bg-card p-8 text-center text-[13px] text-muted-foreground">
            Selecione uma anotação ou crie uma nova para começar.
          </div>
        )}

        <div className="mx-auto mt-6 max-w-3xl rounded-[24px] border border-border bg-card p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-[15px] font-semibold text-foreground">{editingId ? 'Editar anotação' : 'Nova anotação'}</h3>
              <p className="text-[12px] text-muted-foreground">Descreva a evolução da sessão de forma organizada.</p>
            </div>
            <button onClick={saveNote} className="rounded-lg bg-primary px-3 py-2 text-[12px] font-semibold text-white">Salvar</button>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <label className="text-[12px] text-muted-foreground">
              Paciente
              <select value={form.patientId} onChange={e => setForm({ ...form, patientId: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground">
                {patients.map(patient => (
                  <option key={patient.id} value={patient.id}>{patient.name}</option>
                ))}
              </select>
            </label>
            <label className="text-[12px] text-muted-foreground">
              Título
              <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground" placeholder="Ex.: Reação ao exercício" />
            </label>
            <label className="text-[12px] text-muted-foreground">
              Data
              <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground" />
            </label>
            <label className="text-[12px] text-muted-foreground">
              Status
              <select value={form.mood} onChange={e => setForm({ ...form, mood: e.target.value as NoteMood })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground">
                {Object.keys(moodStyles).map(mood => (
                  <option key={mood} value={mood}>{mood}</option>
                ))}
              </select>
            </label>
            <label className="text-[12px] text-muted-foreground md:col-span-2">
              Tags
              <input value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground" placeholder="ansiedade, respiração" />
            </label>
            <label className="text-[12px] text-muted-foreground md:col-span-2">
              Descrição
              <textarea value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} rows={5} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground" placeholder="Escreva a descrição clínica da sessão" />
            </label>
          </div>
        </div>
      </div>
    </div>
  )
}

import { useMemo, useState, type FormEvent } from 'react'
import { FileText, Plus, Download, Search, FileCheck, Receipt, ClipboardList, Stethoscope, Sparkles, X } from 'lucide-react'

const docTypes = [
  { id: 'recibo', label: 'Recibo', icon: Receipt, color: 'bg-green-100 text-green-700' },
  { id: 'declaracao', label: 'Declaração', icon: FileCheck, color: 'bg-blue-100 text-blue-700' },
  { id: 'laudo', label: 'Laudo', icon: ClipboardList, color: 'bg-purple-100 text-purple-700' },
  { id: 'atestado', label: 'Atestado', icon: Stethoscope, color: 'bg-amber-100 text-amber-700' },
]

const initialDocuments = [
  { id: 'd1', type: 'Recibo', patient: 'Ana Clara Ferreira', date: '15/07/2026', size: '45 KB', status: 'emitido' },
  { id: 'd2', type: 'Declaração', patient: 'Marcos Silva', date: '10/07/2026', size: '38 KB', status: 'emitido' },
  { id: 'd3', type: 'Laudo', patient: 'Juliana Costa', date: '01/07/2026', size: '124 KB', status: 'emitido' },
  { id: 'd4', type: 'Recibo', patient: 'Fernanda Lima', date: '30/06/2026', size: '43 KB', status: 'emitido' },
  { id: 'd5', type: 'Atestado', patient: 'Pedro Almeida', date: '25/06/2026', size: '36 KB', status: 'rascunho' },
  { id: 'd6', type: 'Declaração', patient: 'Roberto Santos', date: '20/06/2026', size: '41 KB', status: 'emitido' },
]

const patients = ['Ana Clara Ferreira', 'Marcos Silva', 'Juliana Costa', 'Fernanda Lima', 'Pedro Almeida', 'Roberto Santos']

export default function Documentos() {
  const [search, setSearch] = useState('')
  const [filterType, setFilterType] = useState('todos')
  const [documents, setDocuments] = useState(initialDocuments)
  const [modalOpen, setModalOpen] = useState(false)
  const [draft, setDraft] = useState({ patient: patients[0], type: 'Recibo', status: 'emitido' })

  const filtered = useMemo(() => documents.filter(d => {
    const matchSearch = d.patient.toLowerCase().includes(search.toLowerCase()) || d.type.toLowerCase().includes(search.toLowerCase())
    const matchType = filterType === 'todos' || d.type.toLowerCase() === filterType
    return matchSearch && matchType
  }), [documents, filterType, search])

  const createDocument = (type = draft.type, patient = draft.patient, status = draft.status) => {
    const newDoc = {
      id: `d${Date.now()}`,
      type: type === 'declaracao' ? 'Declaração' : type === 'laudo' ? 'Laudo' : type === 'atestado' ? 'Atestado' : 'Recibo',
      patient,
      date: new Date().toLocaleDateString('pt-BR'),
      size: '24 KB',
      status,
    }
    setDocuments(prev => [newDoc, ...prev])
    setModalOpen(false)
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    createDocument(draft.type, draft.patient, draft.status)
  }

  return (
    <div className="p-8 max-w-[1440px] mx-auto">
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-[22px] font-semibold text-foreground tracking-tight">Documentos</h1>
          <p className="text-sm text-muted-foreground mt-1">Geração e gestão de documentos clínicos</p>
        </div>
        <button onClick={() => setModalOpen(true)} className="flex items-center gap-2 bg-primary text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors cursor-pointer shadow-sm">
          <Plus size={15} /> Novo documento
        </button>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-8">
        {docTypes.map(dt => {
          const Icon = dt.icon
          return (
            <button
              key={dt.id}
              onClick={() => createDocument(dt.id, patients[0], 'emitido')}
              className="bg-card border border-border rounded-xl p-5 flex flex-col items-start gap-3 hover:shadow-md hover:border-primary/20 transition-all cursor-pointer group text-left"
            >
              <div className={`w-10 h-10 rounded-lg ${dt.color} flex items-center justify-center`}>
                <Icon size={18} />
              </div>
              <div>
                <div className="text-[14px] font-semibold text-foreground">{dt.label}</div>
                <div className="text-[11px] text-muted-foreground mt-0.5">Criar novo</div>
              </div>
            </button>
          )
        })}
      </div>

      <div className="bg-primary/5 border border-primary/15 rounded-xl p-5 flex items-center gap-4 mb-6">
        <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
          <Sparkles size={18} className="text-primary" />
        </div>
        <div className="flex-1">
          <div className="text-[13px] font-semibold text-foreground">IA pode ajudar na geração</div>
          <div className="text-[12px] text-muted-foreground">Informe o paciente e tipo de documento e a IA preencherá automaticamente com base nos registros da clínica.</div>
        </div>
        <button onClick={() => createDocument('recibo', patients[0], 'emitido')} className="flex-shrink-0 px-4 py-2 bg-primary text-white rounded-lg text-[12px] font-medium hover:bg-primary/90 transition-colors cursor-pointer">
          Usar IA
        </button>
      </div>

      <div className="bg-card rounded-xl border border-border shadow-sm">
        <div className="px-6 py-4 border-b border-border flex items-center justify-between">
          <h2 className="text-[14px] font-semibold text-foreground">Documentos Emitidos</h2>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar..." className="pl-7 pr-3 py-1.5 bg-background border border-border rounded-lg text-[12px] focus:outline-none focus:ring-2 focus:ring-ring/30 placeholder:text-muted-foreground w-36" />
            </div>
            {['todos', 'recibo', 'declaração', 'laudo', 'atestado'].map(f => (
              <button key={f} onClick={() => setFilterType(f)} className={`text-[11px] font-medium px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer capitalize ${filterType === f ? 'bg-primary text-white' : 'text-muted-foreground hover:text-foreground hover:bg-muted/40'}`}>
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-border">
          {filtered.map(doc => (
            <div key={doc.id} className="px-6 py-4 flex items-center gap-4 hover:bg-muted/15 transition-colors">
              <div className="w-9 h-9 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                <FileText size={16} className="text-muted-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[13px] font-medium text-foreground">{doc.type} — {doc.patient}</div>
                <div className="text-[11px] text-muted-foreground mt-0.5">{doc.date} · {doc.size}</div>
              </div>
              <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${doc.status === 'emitido' ? 'bg-accent/15 text-accent' : 'bg-amber-100 text-amber-700'}`}>
                {doc.status === 'emitido' ? 'Emitido' : 'Rascunho'}
              </span>
              <button className="flex items-center gap-1.5 text-[12px] text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                <Download size={13} /> Baixar
              </button>
            </div>
          ))}
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[15px] font-semibold text-foreground">Criar documento</h3>
              <button onClick={() => setModalOpen(false)} className="text-muted-foreground hover:text-foreground"><X size={16} /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3">
              <label className="block text-[12px] text-muted-foreground">
                Paciente
                <select value={draft.patient} onChange={e => setDraft({ ...draft, patient: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground">
                  {patients.map(patient => <option key={patient} value={patient}>{patient}</option>)}
                </select>
              </label>
              <label className="block text-[12px] text-muted-foreground">
                Tipo
                <select value={draft.type} onChange={e => setDraft({ ...draft, type: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground">
                  <option value="Recibo">Recibo</option>
                  <option value="Declaração">Declaração</option>
                  <option value="Laudo">Laudo</option>
                  <option value="Atestado">Atestado</option>
                </select>
              </label>
              <label className="block text-[12px] text-muted-foreground">
                Status
                <select value={draft.status} onChange={e => setDraft({ ...draft, status: e.target.value as 'emitido' | 'rascunho' })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground">
                  <option value="emitido">Emitido</option>
                  <option value="rascunho">Rascunho</option>
                </select>
              </label>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg border border-border px-3 py-2 text-[12px] text-muted-foreground">Cancelar</button>
                <button type="submit" className="rounded-lg bg-primary px-3 py-2 text-[12px] font-medium text-white">Salvar documento</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

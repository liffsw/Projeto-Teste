import { Download, FileText, ClipboardList, ShieldCheck } from 'lucide-react'

const docs = [
  { title: 'Laudo', date: '18/07/2026', status: 'Disponível' },
  { title: 'Declaração', date: '10/07/2026', status: 'Disponível' },
  { title: 'Atestado', date: '04/07/2026', status: 'Pendente' },
]

export default function PatientDocumentos() {
  return (
    <div className="p-8 max-w-[1100px] mx-auto">
      <div className="mb-8">
        <h1 className="text-[22px] font-semibold text-foreground">Documentos</h1>
        <p className="mt-1 text-sm text-muted-foreground">Veja os documentos enviados pelo profissional e baixe quando precisar.</p>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <FileText size={16} className="text-primary" />
          <h2 className="text-[15px] font-semibold text-foreground">Seus documentos</h2>
        </div>
        <div className="space-y-3">
          {docs.map(doc => (
            <div key={doc.title} className="flex items-center justify-between rounded-xl border border-border bg-background/60 px-3 py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary"><ClipboardList size={15} /></div>
                <div>
                  <div className="text-[13px] font-semibold text-foreground">{doc.title}</div>
                  <div className="text-[12px] text-muted-foreground">{doc.date}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${doc.status === 'Disponível' ? 'bg-accent/10 text-accent' : 'bg-amber-100 text-amber-700'}`}>{doc.status}</span>
                {doc.status === 'Disponível' && <button className="flex items-center gap-1 rounded-lg border border-border px-2.5 py-1 text-[12px] text-foreground"><Download size={13} /> Baixar</button>}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="flex items-center gap-2 text-[13px] text-muted-foreground">
          <ShieldCheck size={15} className="text-accent" />
          Arquivos protegidos e enviados pelo profissional.
        </div>
      </div>
    </div>
  )
}

import { CalendarCheck2, Clock3, Sparkles, FileText, CreditCard } from 'lucide-react'

export default function PatientDashboard() {
  return (
    <div className="p-8 max-w-[1200px] mx-auto">
      <div className="mb-8">
        <h1 className="text-[22px] font-semibold text-foreground">Olá, Mariana</h1>
        <p className="mt-1 text-sm text-muted-foreground">Você possui 2 sessões futuras e sua próxima consulta está marcada para esta semana.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary"><CalendarCheck2 size={18} /></div>
            <div>
              <div className="text-[14px] font-semibold text-foreground">Próxima sessão</div>
              <div className="text-[12px] text-muted-foreground">Segunda, 14:00</div>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent"><Clock3 size={18} /></div>
            <div>
              <div className="text-[14px] font-semibold text-foreground">Status de presença</div>
              <div className="text-[12px] text-muted-foreground">Confirmado</div>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700"><CreditCard size={18} /></div>
            <div>
              <div className="text-[14px] font-semibold text-foreground">Cobrança mensal</div>
              <div className="text-[12px] text-muted-foreground">R$ 180,00 · em dia</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Sparkles size={16} className="text-primary" />
            <h2 className="text-[15px] font-semibold text-foreground">Próximas sessões</h2>
          </div>
          <div className="space-y-3">
            {['Segunda · 14:00', 'Quarta · 10:30'].map(item => (
              <div key={item} className="flex items-center justify-between rounded-xl border border-border bg-background/60 px-3 py-3">
                <span className="text-[13px] text-foreground">{item}</span>
                <span className="rounded-full bg-accent/10 px-2.5 py-1 text-[11px] font-medium text-accent">Confirmada</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <FileText size={16} className="text-primary" />
            <h2 className="text-[15px] font-semibold text-foreground">Últimos documentos</h2>
          </div>
          <div className="space-y-3">
            <div className="rounded-xl border border-border bg-background/60 p-3 text-[13px] text-foreground">Atestado · Enviado em 18/07</div>
            <div className="rounded-xl border border-border bg-background/60 p-3 text-[13px] text-foreground">Laudo · Disponível para download</div>
          </div>
        </div>
      </div>
    </div>
  )
}

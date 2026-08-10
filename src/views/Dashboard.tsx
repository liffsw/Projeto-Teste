import { Clock, CheckCircle2, AlertCircle, TrendingUp, Video, MapPin, ChevronRight, Plus, Sparkles, ArrowUpRight } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { todayAppointments, revenueData, patients } from '../data/mock'
import type { View } from '../App'

const statusConfig = {
  confirmada: { label: 'Confirmada', cls: 'bg-accent/15 text-accent' },
  pendente: { label: 'Pendente', cls: 'bg-amber-100 text-amber-700' },
  cancelada: { label: 'Cancelada', cls: 'bg-red-100 text-red-500' },
  realizada: { label: 'Realizada', cls: 'bg-blue-100 text-blue-600' },
}

interface Props {
  onNavigate: (view: View) => void
}

export default function Dashboard({ onNavigate }: Props) {
  const confirmed = todayAppointments.filter(a => a.status === 'confirmada').length
  const pending = todayAppointments.filter(a => a.status === 'pendente').length
  const canceled = todayAppointments.filter(a => a.status === 'cancelada').length
  const expectedRevenue = (todayAppointments.length - canceled) * 240
  const received = confirmed * 240

  const kpis = [
    {
      label: 'Consultas Hoje', value: String(todayAppointments.length), sub: `${confirmed} confirmadas · ${canceled} cancelada`,
      icon: Clock, iconColor: 'text-primary', iconBg: 'bg-primary/10',
    },
    {
      label: 'Confirmadas', value: String(confirmed), sub: `de ${todayAppointments.length} agendadas`,
      icon: CheckCircle2, iconColor: 'text-accent', iconBg: 'bg-accent/10',
    },
    {
      label: 'Valor Previsto', value: `R$ ${expectedRevenue.toLocaleString('pt-BR')}`, sub: 'para hoje',
      icon: TrendingUp, iconColor: 'text-blue-600', iconBg: 'bg-blue-50',
    },
    {
      label: 'Pendente Receber', value: `R$ ${(pending * 240).toLocaleString('pt-BR')}`, sub: `${pending} pagamentos pendentes`,
      icon: AlertCircle, iconColor: 'text-amber-500', iconBg: 'bg-amber-50',
    },
  ]

  return (
    <div className="p-8 max-w-[1440px] mx-auto">
      {/* Header */}
      <div className="mb-8 flex items-start justify-between">
        <div>
          <p className="text-muted-foreground text-sm mb-1">Segunda-feira, 21 de Julho de 2026</p>
          <h1 className="text-[22px] font-semibold text-foreground tracking-tight">
            Bom dia, Dra. Renata
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Você tem <span className="text-primary font-semibold">{todayAppointments.length} consultas</span> agendadas hoje · R$ {received.toLocaleString('pt-BR')} já recebido
          </p>
        </div>
        <button
          onClick={() => onNavigate('agenda')}
          className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors cursor-pointer shadow-sm"
        >
          <Plus size={15} />
          Nova Consulta
        </button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {kpis.map(kpi => {
          const Icon = kpi.icon
          return (
            <div key={kpi.label} className="bg-card rounded-xl p-5 border border-border shadow-sm hover:shadow-md transition-shadow">
              <div className={`w-9 h-9 rounded-lg ${kpi.iconBg} flex items-center justify-center mb-4`}>
                <Icon size={17} className={kpi.iconColor} />
              </div>
              <div className="text-[22px] font-semibold text-foreground leading-none mb-1">{kpi.value}</div>
              <div className="text-[13px] font-medium text-foreground mt-1">{kpi.label}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{kpi.sub}</div>
            </div>
          )
        })}
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-3 gap-5">
        {/* Today's appointments */}
        <div className="col-span-2 bg-card rounded-xl border border-border shadow-sm">
          <div className="px-6 py-4 border-b border-border flex items-center justify-between">
            <h2 className="font-semibold text-foreground text-[14px]">Agenda de Hoje</h2>
            <button
              onClick={() => onNavigate('agenda')}
              className="text-[12px] text-primary hover:text-primary/80 transition-colors cursor-pointer flex items-center gap-1"
            >
              Ver tudo <ChevronRight size={13} />
            </button>
          </div>
          <div className="divide-y divide-border">
            {todayAppointments.map(apt => {
              const cfg = statusConfig[apt.status]
              return (
                <div key={apt.id} className="px-6 py-3.5 flex items-center gap-4 hover:bg-muted/20 transition-colors group">
                  <span className="text-[12px] font-medium text-muted-foreground w-12 tabular-nums">{apt.time}</span>
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold text-white flex-shrink-0"
                    style={{ backgroundColor: apt.color }}
                  >
                    {apt.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[13px] font-medium text-foreground">{apt.patientName}</div>
                    <div className="flex items-center gap-1 mt-0.5">
                      {apt.type === 'teleconsulta' ? (
                        <span className="flex items-center gap-1 text-[11px] text-blue-500">
                          <Video size={10} /> Teleconsulta
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                          <MapPin size={10} /> Presencial
                        </span>
                      )}
                    </div>
                  </div>
                  <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${cfg.cls}`}>{cfg.label}</span>
                  <span className="text-[13px] font-semibold text-foreground tabular-nums">R$ {apt.value}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-5">
          {/* AI highlight */}
          <div className="bg-primary rounded-xl p-5 text-white">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles size={14} className="text-accent" />
              <span className="text-[11px] font-semibold uppercase tracking-wider text-white/60">IA Assistente</span>
            </div>
            <p className="text-[13px] text-white/80 leading-relaxed mb-4">
              <span className="text-white font-medium">3 pacientes</span> com pagamentos pendentes esta semana. Deseja enviar lembretes via WhatsApp?
            </p>
            <div className="flex gap-2">
              <button className="flex-1 bg-white/15 hover:bg-white/25 text-white text-[12px] font-medium py-2 rounded-lg transition-colors cursor-pointer">
                Enviar agora
              </button>
              <button
                onClick={() => onNavigate('ia')}
                className="flex-1 border border-white/20 hover:bg-white/10 text-white text-[12px] font-medium py-2 rounded-lg transition-colors cursor-pointer"
              >
                Abrir IA
              </button>
            </div>
          </div>

          {/* Month stats */}
          <div className="bg-card rounded-xl border border-border shadow-sm p-5">
            <h3 className="text-[14px] font-semibold text-foreground mb-4">Resumo do Mês</h3>
            <div className="space-y-4">
              {[
                { label: 'Sessões realizadas', value: '16', pct: 64 },
                { label: 'Taxa de presença', value: '89%', pct: 89 },
                { label: 'Novos pacientes', value: '3', pct: 30 },
              ].map(s => (
                <div key={s.label}>
                  <div className="flex justify-between text-[12px] mb-1.5">
                    <span className="text-muted-foreground">{s.label}</span>
                    <span className="font-semibold text-foreground">{s.value}</span>
                  </div>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all"
                      style={{ width: `${s.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="bg-card rounded-xl border border-border shadow-sm p-5">
            <h3 className="text-[14px] font-semibold text-foreground mb-3">Ações Rápidas</h3>
            <div className="space-y-1">
              {[
                { label: 'Ver pacientes ativos', view: 'pacientes' as View },
                { label: 'Módulo financeiro', view: 'financeiro' as View },
                { label: 'Gerar documentos', view: 'documentos' as View },
              ].map(link => (
                <button
                  key={link.label}
                  onClick={() => onNavigate(link.view)}
                  className="w-full flex items-center justify-between text-[12px] text-muted-foreground hover:text-foreground py-2 px-3 rounded-lg hover:bg-muted/40 transition-all cursor-pointer group"
                >
                  {link.label}
                  <ArrowUpRight size={13} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Revenue chart + patients */}
      <div className="grid grid-cols-3 gap-5 mt-5">
        <div className="col-span-2 bg-card rounded-xl border border-border shadow-sm p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-[14px] font-semibold text-foreground">Receita Mensal</h2>
              <p className="text-[12px] text-muted-foreground mt-0.5">Janeiro – Julho 2026</p>
            </div>
            <div className="flex items-center gap-4 text-[11px] text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-primary inline-block" /> Recebido
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-amber-400 inline-block" /> Pendente
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={190}>
            <BarChart data={revenueData} barGap={3} barCategoryGap="35%">
              <CartesianGrid strokeDasharray="3 3" stroke="#E8E5DF" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#78736E' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#78736E' }} tickFormatter={v => `R$${v / 1000}k`} width={48} />
              <Tooltip
                formatter={(value) => [`R$ ${Number(value).toLocaleString('pt-BR')}`, '']}
                contentStyle={{ borderRadius: 8, border: '1px solid #DDD9D3', fontSize: 12 }}
              />
              <Bar dataKey="receita" fill="#1B506A" radius={[4, 4, 0, 0]} name="Recebido" />
              <Bar dataKey="pendente" fill="#FBBF24" radius={[4, 4, 0, 0]} name="Pendente" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Active patients */}
        <div className="bg-card rounded-xl border border-border shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[14px] font-semibold text-foreground">Pacientes Ativos</h3>
            <button
              onClick={() => onNavigate('pacientes')}
              className="text-[11px] text-primary hover:underline cursor-pointer"
            >
              Ver todos
            </button>
          </div>
          <div className="space-y-3">
            {patients.filter(p => p.status === 'ativo').slice(0, 6).map(p => (
              <div key={p.id} className="flex items-center gap-3">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0"
                  style={{ backgroundColor: p.color }}
                >
                  {p.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[12px] font-medium text-foreground truncate">{p.name}</div>
                  <div className="text-[10px] text-muted-foreground truncate">{p.condition}</div>
                </div>
                <div className="text-[10px] text-muted-foreground tabular-nums">{p.sessions}x</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

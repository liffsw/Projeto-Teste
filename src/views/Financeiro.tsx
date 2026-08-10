import { useState } from 'react'
import { TrendingUp, TrendingDown, DollarSign, Clock, Download, Filter, Search } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { revenueData, transactions as mockTransactions } from '../data/mock'

const methodBadge: Record<string, string> = {
  PIX: 'bg-green-100 text-green-700',
  Cartão: 'bg-blue-100 text-blue-700',
  Dinheiro: 'bg-muted text-muted-foreground',
  Boleto: 'bg-orange-100 text-orange-700',
}

export default function Financeiro() {
  const [period, setPeriod] = useState<'mes' | 'ano'>('mes')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<'todos' | 'pago' | 'pendente' | 'cancelado'>('todos')

  const totalReceived = revenueData.reduce((s, r) => s + r.receita, 0)
  const totalPending = revenueData.reduce((s, r) => s + r.pendente, 0)
  const totalSessions = revenueData.reduce((s, r) => s + r.sessoes, 0)
  const avgPerSession = Math.round(totalReceived / totalSessions)

  const annualReceived = mockTransactions.filter(t => t.status === 'pago').reduce((s, t) => s + t.value, 0)
  const annualPending = mockTransactions.filter(t => t.status === 'pendente').reduce((s, t) => s + t.value, 0)
  const annualSessions = revenueData.reduce((s, r) => s + r.sessoes, 0)
  const annualAvg = Math.round(annualReceived / annualSessions)

  const filtered = mockTransactions.filter(t => {
    const matchSearch = t.patient.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'todos' || t.status === statusFilter
    return matchSearch && matchStatus
  })

  const summary = period === 'mes'
    ? [
        { label: 'Total Recebido', value: `R$ ${totalReceived.toLocaleString('pt-BR')}`, sub: 'Janeiro – Julho', icon: TrendingUp, iconColor: 'text-accent', bg: 'bg-accent/10', trend: '+12% vs período anterior' },
        { label: 'Pendente Receber', value: `R$ ${totalPending.toLocaleString('pt-BR')}`, sub: '14 consultas pendentes', icon: Clock, iconColor: 'text-amber-500', bg: 'bg-amber-50', trend: '3 pacientes em atraso' },
        { label: 'Sessões Realizadas', value: String(totalSessions), sub: 'no período', icon: DollarSign, iconColor: 'text-blue-600', bg: 'bg-blue-50', trend: 'Média: 23/mês' },
        { label: 'Ticket Médio', value: `R$ ${avgPerSession}`, sub: 'por sessão', icon: TrendingDown, iconColor: 'text-primary', bg: 'bg-primary/10', trend: 'Estável vs mês anterior' },
      ]
    : [
        { label: 'Receita Anual', value: `R$ ${annualReceived.toLocaleString('pt-BR')}`, sub: 'todos os pagamentos recebidos', icon: TrendingUp, iconColor: 'text-accent', bg: 'bg-accent/10', trend: 'Somatório de receitas do ano' },
        { label: 'A Receber', value: `R$ ${annualPending.toLocaleString('pt-BR')}`, sub: 'pagamentos em aberto', icon: Clock, iconColor: 'text-amber-500', bg: 'bg-amber-50', trend: 'Pendências do ano' },
        { label: 'Sessões Realizadas', value: String(annualSessions), sub: 'no ano', icon: DollarSign, iconColor: 'text-blue-600', bg: 'bg-blue-50', trend: 'Total anual concluído' },
        { label: 'Ticket Médio', value: `R$ ${annualAvg}`, sub: 'por sessão', icon: TrendingDown, iconColor: 'text-primary', bg: 'bg-primary/10', trend: 'Valor médio anual' },
      ]

  return (
    <div className="p-8 max-w-[1440px] mx-auto">
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-[22px] font-semibold text-foreground tracking-tight">Financeiro</h1>
          <p className="text-sm text-muted-foreground mt-1">{period === 'mes' ? 'Janeiro – Julho 2026' : 'Resumo anual consolidado'}</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-muted rounded-lg p-1 gap-0.5">
            {(['mes', 'ano'] as const).map(p => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`text-[12px] font-medium px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                  period === p ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {p === 'mes' ? 'Mensal' : 'Anual'}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-1.5 px-3.5 py-2 border border-border rounded-lg text-[12px] font-medium text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-colors cursor-pointer">
            <Download size={13} /> Exportar
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        {summary.map(card => {
          const Icon = card.icon
          return (
            <div key={card.label} className="bg-card rounded-xl border border-border shadow-sm p-5 hover:shadow-md transition-shadow">
              <div className={`w-9 h-9 rounded-lg ${card.bg} flex items-center justify-center mb-4`}>
                <Icon size={17} className={card.iconColor} />
              </div>
              <div className="text-[20px] font-semibold text-foreground leading-none mb-1">{card.value}</div>
              <div className="text-[13px] font-medium text-foreground mt-1">{card.label}</div>
              <div className="text-[11px] text-muted-foreground mt-0.5">{card.sub}</div>
              <div className="mt-2 pt-2 border-t border-border text-[11px] text-muted-foreground">{card.trend}</div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-3 gap-5 mb-6">
        <div className="col-span-2 bg-card rounded-xl border border-border shadow-sm p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-[14px] font-semibold text-foreground">Evolução da Receita</h2>
              <p className="text-[11px] text-muted-foreground mt-0.5">Recebido vs. Pendente</p>
            </div>
            <div className="flex items-center gap-4 text-[11px] text-muted-foreground">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-primary inline-block" /> Recebido</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" /> Pendente</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={210}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="gradReceita" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1B506A" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#1B506A" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradPendente" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FBBF24" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#FBBF24" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8E5DF" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#78736E' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#78736E' }} tickFormatter={v => `R$${v / 1000}k`} width={48} />
              <Tooltip formatter={(value) => [`R$ ${Number(value).toLocaleString('pt-BR')}`, '']} contentStyle={{ borderRadius: 8, border: '1px solid #DDD9D3', fontSize: 12, background: '#fff' }} />
              <Area type="monotone" dataKey="receita" stroke="#1B506A" strokeWidth={2} fill="url(#gradReceita)" name="Recebido" />
              <Area type="monotone" dataKey="pendente" stroke="#FBBF24" strokeWidth={2} fill="url(#gradPendente)" name="Pendente" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card rounded-xl border border-border shadow-sm p-6">
          <h2 className="text-[14px] font-semibold text-foreground mb-1">Formas de Pagamento</h2>
          <p className="text-[11px] text-muted-foreground mb-5">Distribuição no período</p>
          <div className="space-y-4">
            {[
              { method: 'PIX', pct: 62, value: 'R$ 20.640', color: 'bg-green-500' },
              { method: 'Cartão', pct: 24, value: 'R$ 7.920', color: 'bg-blue-500' },
              { method: 'Dinheiro', pct: 9, value: 'R$ 2.880', color: 'bg-muted-foreground' },
              { method: 'Boleto', pct: 5, value: 'R$ 1.680', color: 'bg-amber-400' },
            ].map(item => (
              <div key={item.method}>
                <div className="flex justify-between text-[12px] mb-1.5">
                  <span className="text-foreground font-medium">{item.method}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">{item.value}</span>
                    <span className="text-muted-foreground w-8 text-right">{item.pct}%</span>
                  </div>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.pct}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-border">
            <h3 className="text-[13px] font-semibold text-foreground mb-3">{period === 'mes' ? 'Mês Atual (Jul)' : 'Resumo Anual'}</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-[12px]">
                <span className="text-muted-foreground">Recebido</span>
                <span className="font-semibold text-accent">R$ {period === 'mes' ? '3.840' : annualReceived.toLocaleString('pt-BR')}</span>
              </div>
              <div className="flex justify-between text-[12px]">
                <span className="text-muted-foreground">Pendente</span>
                <span className="font-semibold text-amber-600">R$ {period === 'mes' ? '960' : annualPending.toLocaleString('pt-BR')}</span>
              </div>
              <div className="flex justify-between text-[12px] pt-2 border-t border-border">
                <span className="text-muted-foreground font-medium">Total previsto</span>
                <span className="font-bold text-foreground">R$ {period === 'mes' ? '4.800' : (annualReceived + annualPending).toLocaleString('pt-BR')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border shadow-sm">
        <div className="px-6 py-4 border-b border-border flex items-center justify-between">
          <h2 className="text-[14px] font-semibold text-foreground">Lançamentos Recentes</h2>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input type="text" placeholder="Buscar..." value={search} onChange={e => setSearch(e.target.value)} className="pl-7 pr-3 py-1.5 bg-background border border-border rounded-lg text-[12px] focus:outline-none focus:ring-2 focus:ring-ring/30 placeholder:text-muted-foreground w-40" />
            </div>
            <div className="flex items-center gap-1.5 rounded-lg border border-border p-1">
              {(['todos','pago','pendente','cancelado'] as const).map(option => (
                <button key={option} onClick={() => setStatusFilter(option)} className={`rounded-md px-2 py-1 text-[11px] ${statusFilter === option ? 'bg-primary text-white' : 'text-muted-foreground'}`}>
                  {option === 'todos' ? 'Todos' : option === 'pendente' ? 'Em aberto' : option === 'pago' ? 'Pagos' : 'Cancelados'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="text-left px-6 py-3 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">Data</th>
              <th className="text-left px-4 py-3 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">Paciente</th>
              <th className="text-left px-4 py-3 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">Método</th>
              <th className="text-left px-4 py-3 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
              <th className="text-right px-6 py-3 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">Valor</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map(t => (
              <tr key={t.id} className="hover:bg-muted/15 transition-colors">
                <td className="px-6 py-3.5 text-[12px] text-muted-foreground tabular-nums">{t.date}</td>
                <td className="px-4 py-3.5 text-[13px] font-medium text-foreground">{t.patient}</td>
                <td className="px-4 py-3.5">
                  <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${methodBadge[t.method]}`}>{t.method}</span>
                </td>
                <td className="px-4 py-3.5">
                  <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${
                    t.status === 'pago' ? 'bg-accent/15 text-accent' :
                    t.status === 'pendente' ? 'bg-amber-100 text-amber-700' :
                    'bg-red-100 text-red-500'
                  }`}>
                    {t.status === 'pago' ? 'Pago' : t.status === 'pendente' ? 'Em aberto' : 'Cancelado'}
                  </span>
                </td>
                <td className="px-6 py-3.5 text-right text-[13px] font-semibold text-foreground tabular-nums">R$ {t.value.toLocaleString('pt-BR')}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t border-border bg-muted/20">
              <td colSpan={4} className="px-6 py-3.5 text-[12px] font-semibold text-foreground">Total</td>
              <td className="px-6 py-3.5 text-right text-[13px] font-bold text-foreground tabular-nums">R$ {filtered.reduce((s, t) => s + t.value, 0).toLocaleString('pt-BR')}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  )
}

import { useState, useRef, useEffect } from 'react'
import { Send, Sparkles, User, Brain, RefreshCw, Copy } from 'lucide-react'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}

const SUGGESTED = [
  'Quanto faturei este mês?',
  'Quem tem pagamentos pendentes?',
  'Quantas consultas fiz em julho?',
  'Qual meu paciente mais antigo?',
  'Resumir anotações do Marcos Silva',
  'Gerar recibo para Ana Clara',
]

const INITIAL_MESSAGES: Message[] = [
  {
    id: '0',
    role: 'assistant',
    content: 'Olá, Dra. Renata! Sou sua assistente inteligente da PsicoGest. Posso ajudá-la com informações sobre sua agenda, pacientes, financeiro e geração de documentos.\n\nO que você precisa hoje?',
    timestamp: '08:30',
  },
]

const RESPONSES: Record<string, string> = {
  'Quanto faturei este mês?':
    'Em **julho de 2026**, você realizou **16 sessões** até agora.\n\n💰 **Recebido:** R$ 3.840\n⏳ **Pendente:** R$ 960\n📊 **Total previsto:** R$ 4.800\n\nComparado ao mês anterior (junho), você está 4,5% acima no volume de sessões. O mês ainda tem 10 dias úteis restantes.',
  'Quem tem pagamentos pendentes?':
    'Encontrei **3 pacientes** com pagamentos pendentes:\n\n1. **Marcos Silva** — R$ 240 (sessão de 21/07)\n2. **Pedro Almeida** — R$ 480 (2 sessões em aberto)\n3. **Camila Oliveira** — R$ 240 (sessão de 17/07)\n\n**Total pendente:** R$ 960\n\nDeseja que eu envie lembretes de cobrança para eles via WhatsApp?',
  'Quantas consultas fiz em julho?':
    'Em **julho de 2026**, você realizou:\n\n✅ **16 consultas concluídas**\n📅 **7 consultas agendadas** para os próximos dias\n❌ **2 cancelamentos** (Camila Oliveira e Pedro Almeida)\n\nSua **taxa de comparecimento** este mês é de **88,9%**, acima da sua média histórica de 85%.',
  'Qual meu paciente mais antigo?':
    '**Juliana Costa** é sua paciente mais antiga na plataforma, desde **janeiro de 2025**.\n\nEla completou **31 sessões** com você — a maior quantidade entre seus pacientes ativos. Próxima consulta: **22/07 às 14:00**.',
  'Resumir anotações do Marcos Silva':
    'Aqui está um resumo clínico do **Marcos Silva** baseado nas últimas sessões:\n\n**Diagnóstico:** Episódio depressivo moderado relacionado ao trabalho\n**Progresso:** Paciente demonstra engajamento nas sessões, mas relata dificuldades de adesão às tarefas entre consultas.\n**Em andamento:** Adaptação medicamentosa com psiquiatra parceiro. Sessões focadas em ativação comportamental.\n**Observação:** Pagamento da última sessão ainda pendente (R$ 240).\n\nDeseja que eu gere um relatório de progresso formal?',
  'Gerar recibo para Ana Clara':
    'Vou gerar o **Recibo de Consulta** para Ana Clara Ferreira.\n\n📄 **Dados do documento:**\n- Paciente: Ana Clara Ferreira\n- CPF: 123.456.789-01\n- Data: 21/07/2026\n- Serviço: Sessão de Psicoterapia Individual\n- Valor: R$ 240,00\n- Profissional: Dra. Renata Souza — CRP 06/123456\n\nO recibo está pronto para revisão. Deseja que eu envie diretamente para o e-mail da paciente ou gere o PDF?',
}

function getResponse(input: string): string {
  const match = Object.keys(RESPONSES).find(k =>
    input.toLowerCase().includes(k.toLowerCase().slice(0, 10))
  )
  if (match) return RESPONSES[match]
  return `Entendi sua pergunta sobre: _"${input}"_\n\nEstou processando os dados da sua clínica para fornecer a resposta mais precisa. Em uma versão conectada, eu consultaria seus registros em tempo real.\n\nPosso ajudá-la com: agenda, pacientes, financeiro, documentos e evoluções clínicas.`
}

export default function IAAssistente() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const send = async (text: string) => {
    if (!text.trim() || loading) return
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text.trim(),
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)

    await new Promise(r => setTimeout(r, 1200 + Math.random() * 600))

    const aiMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: getResponse(text),
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    }
    setMessages(prev => [...prev, aiMsg])
    setLoading(false)
  }

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send(input)
    }
  }

  const renderContent = (text: string) => {
    return text.split('\n').map((line, i) => {
      const bold = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      const italic = bold.replace(/_(.*?)_/g, '<em>$1</em>')
      return <p key={i} className={line === '' ? 'h-2' : 'leading-relaxed'} dangerouslySetInnerHTML={{ __html: italic }} />
    })
  }

  return (
    <div className="flex h-full bg-background">
      {/* Main chat */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-card border-b border-border px-6 py-4 flex items-center gap-3 flex-shrink-0">
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
            <Brain size={18} className="text-white" />
          </div>
          <div>
            <h1 className="text-[14px] font-semibold text-foreground">IA Assistente</h1>
            <p className="text-[11px] text-accent flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" /> Online · Conectada à sua clínica
            </p>
          </div>
          <button className="ml-auto p-2 rounded-lg hover:bg-muted transition-colors cursor-pointer text-muted-foreground hover:text-foreground">
            <RefreshCw size={15} />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
          {messages.map(msg => (
            <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                msg.role === 'assistant' ? 'bg-primary' : 'bg-muted'
              }`}>
                {msg.role === 'assistant'
                  ? <Sparkles size={14} className="text-white" />
                  : <User size={14} className="text-muted-foreground" />
                }
              </div>
              <div className={`max-w-[75%] ${msg.role === 'user' ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                <div className={`rounded-2xl px-4 py-3 text-[13px] leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-primary text-white rounded-tr-sm'
                    : 'bg-card border border-border text-foreground rounded-tl-sm shadow-sm'
                }`}>
                  <div className="space-y-0.5">
                    {renderContent(msg.content)}
                  </div>
                </div>
                <div className={`flex items-center gap-2 text-[10px] text-muted-foreground ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <span>{msg.timestamp}</span>
                  {msg.role === 'assistant' && (
                    <button className="hover:text-foreground transition-colors cursor-pointer">
                      <Copy size={10} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                <Sparkles size={14} className="text-white" />
              </div>
              <div className="bg-card border border-border rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
                <div className="flex items-center gap-1.5 py-0.5">
                  {[0, 1, 2].map(i => (
                    <div
                      key={i}
                      className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Suggestions */}
        {messages.length <= 1 && (
          <div className="px-6 pb-3 flex flex-wrap gap-2">
            {SUGGESTED.map(s => (
              <button
                key={s}
                onClick={() => send(s)}
                className="text-[12px] font-medium px-3 py-1.5 rounded-full border border-border bg-card hover:bg-muted/40 hover:border-primary/30 text-muted-foreground hover:text-foreground transition-all cursor-pointer"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="bg-card border-t border-border px-6 py-4 flex-shrink-0">
          <div className="flex items-end gap-3 bg-background border border-border rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-ring/25 transition-all">
            <textarea
              rows={1}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Pergunte sobre pacientes, agenda, financeiro..."
              className="flex-1 resize-none bg-transparent text-[13px] text-foreground placeholder:text-muted-foreground focus:outline-none leading-relaxed max-h-32"
              style={{ height: 'auto', minHeight: '22px' }}
            />
            <button
              onClick={() => send(input)}
              disabled={!input.trim() || loading}
              className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-primary/90 transition-all cursor-pointer flex-shrink-0"
            >
              <Send size={14} />
            </button>
          </div>
          <p className="text-[10px] text-muted-foreground mt-2 text-center">
            IA com acesso aos dados da sua clínica · Sempre sob sua supervisão
          </p>
        </div>
      </div>

      {/* Right panel: capabilities */}
      <div className="w-72 border-l border-border bg-card flex flex-col overflow-y-auto">
        <div className="px-5 py-5 border-b border-border">
          <h2 className="text-[13px] font-semibold text-foreground">Capacidades da IA</h2>
          <p className="text-[11px] text-muted-foreground mt-1">O que posso fazer por você</p>
        </div>
        <div className="px-5 py-5 space-y-5">
          {[
            {
              title: 'Gestão de Agenda',
              desc: 'Remarcar, cancelar e encontrar horários disponíveis por comando de voz ou texto.',
              examples: ['Remarcar consulta do João', 'Quando tenho horário livre?'],
            },
            {
              title: 'Financeiro',
              desc: 'Consulte receita, pendências e gere relatórios instantâneos.',
              examples: ['Quanto faturei este mês?', 'Lista de inadimplentes'],
            },
            {
              title: 'Evoluções',
              desc: 'Organiza suas anotações rápidas em evoluções estruturadas para revisão.',
              examples: ['Organizar notas de ontem', 'Resumo clínico do paciente'],
            },
            {
              title: 'Documentos',
              desc: 'Gera recibos, declarações e laudos com base nos dados do paciente.',
              examples: ['Gerar recibo para Ana Clara', 'Criar declaração de comparecimento'],
            },
          ].map(cap => (
            <div key={cap.title} className="border border-border rounded-xl p-4">
              <h3 className="text-[12px] font-semibold text-foreground mb-1">{cap.title}</h3>
              <p className="text-[11px] text-muted-foreground leading-relaxed mb-3">{cap.desc}</p>
              <div className="space-y-1.5">
                {cap.examples.map(ex => (
                  <button
                    key={ex}
                    onClick={() => send(ex)}
                    className="w-full text-left text-[11px] text-primary hover:text-primary/80 flex items-center gap-1.5 group cursor-pointer"
                  >
                    <span className="opacity-40 group-hover:opacity-70">→</span> {ex}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

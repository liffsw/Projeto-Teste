import { useState } from 'react'
import { CreditCard, Landmark, BadgeCheck, CheckCircle2 } from 'lucide-react'

const paymentOptions = ['Cartão de crédito', 'Cartão de débito', 'Boleto', 'Pix']

export default function PatientFinanceiro() {
  const [selected, setSelected] = useState('Pix')
  const [form, setForm] = useState({
    name: 'Mariana Silva',
    cpf: '123.456.789-00',
    email: 'mariana@email.com',
    cardNumber: '',
    expiry: '',
    cvv: '',
    address: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    setSubmitted(true)
  }

  return (
    <div className="p-8 max-w-[1200px] mx-auto">
      <div className="mb-8">
        <h1 className="text-[22px] font-semibold text-foreground">Financeiro</h1>
        <p className="mt-1 text-sm text-muted-foreground">Gerencie a assinatura recorrente e finalize o pagamento com o método desejado.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <CreditCard size={16} className="text-primary" />
            <h2 className="text-[15px] font-semibold text-foreground">Assinatura mensal</h2>
          </div>
          <div className="mt-4 rounded-xl border border-border bg-background/60 p-4">
            <div className="text-[13px] text-muted-foreground">Cobrança recorrente</div>
            <div className="mt-2 text-[22px] font-semibold text-foreground">R$ 180,00/mês</div>
            <div className="mt-2 flex items-center gap-2 text-[12px] text-accent"><BadgeCheck size={14} /> Em dia</div>
          </div>
          <div className="mt-4 rounded-xl border border-border bg-background/60 p-4">
            <div className="text-[13px] font-semibold text-foreground">Pagamento manual</div>
            <button className="mt-3 rounded-xl bg-primary px-3 py-2 text-[13px] font-semibold text-white">Pagar via Pix mensal</button>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <Landmark size={16} className="text-primary" />
            <h2 className="text-[15px] font-semibold text-foreground">Formas de pagamento</h2>
          </div>
          <div className="mt-4 space-y-3">
            {paymentOptions.map(option => (
              <button
                key={option}
                onClick={() => setSelected(option)}
                className={`flex w-full items-center justify-between rounded-xl border px-3 py-3 text-left transition ${selected === option ? 'border-primary bg-primary/5' : 'border-border bg-background/60'}`}
              >
                <span className="text-[13px] font-medium text-foreground">{option}</span>
                <span className="text-[12px] text-muted-foreground">{option === 'Pix' ? 'Cópia imediata' : 'Cadastro necessário'}</span>
              </button>
            ))}
          </div>

          <div className="mt-4 rounded-xl border border-border bg-background/60 p-4 text-[13px] text-muted-foreground">
            {selected === 'Pix' && 'Informe o CPF e o e-mail para receber o comprovante.'}
            {selected === 'Cartão de crédito' && 'Informe número do cartão, validade e CVV.'}
            {selected === 'Cartão de débito' && 'Informe número do cartão e senha do débito.'}
            {selected === 'Boleto' && 'Informe CPF e endereço para emissão do boleto.'}
          </div>

          <div className="mt-4 space-y-3 rounded-xl border border-border bg-background/60 p-4">
            <label className="block text-[12px] text-muted-foreground">
              Nome completo
              <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground" />
            </label>
            <label className="block text-[12px] text-muted-foreground">
              CPF
              <input value={form.cpf} onChange={e => setForm({ ...form, cpf: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground" />
            </label>
            <label className="block text-[12px] text-muted-foreground">
              E-mail
              <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground" />
            </label>

            {(selected === 'Cartão de crédito' || selected === 'Cartão de débito') && (
              <>
                <label className="block text-[12px] text-muted-foreground">
                  Número do cartão
                  <input value={form.cardNumber} onChange={e => setForm({ ...form, cardNumber: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground" />
                </label>
                <div className="grid gap-3 md:grid-cols-2">
                  <label className="block text-[12px] text-muted-foreground">
                    Validade
                    <input value={form.expiry} onChange={e => setForm({ ...form, expiry: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground" />
                  </label>
                  <label className="block text-[12px] text-muted-foreground">
                    CVV
                    <input value={form.cvv} onChange={e => setForm({ ...form, cvv: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground" />
                  </label>
                </div>
              </>
            )}

            {(selected === 'Boleto' || selected === 'Pix') && (
              <label className="block text-[12px] text-muted-foreground">
                Endereço
                <input value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground" />
              </label>
            )}

            <button onClick={handleSubmit} className="w-full rounded-xl bg-primary px-3 py-2.5 text-[13px] font-semibold text-white">
              Confirmar pagamento
            </button>

            {submitted && (
              <div className="flex items-center gap-2 rounded-lg border border-accent/20 bg-accent/10 px-3 py-2 text-[12px] text-accent">
                <CheckCircle2 size={14} />
                Pagamento simulado enviado com sucesso.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { Brain, Stethoscope, UserRound, ArrowLeft } from 'lucide-react'

interface LoginProps {
  onSelectRole: (role: 'patient' | 'professional') => void
}

export default function Login({ onSelectRole }: LoginProps) {
  const [selectedRole, setSelectedRole] = useState<'patient' | 'professional' | null>(null)
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')

  const handleContinue = () => {
    if (selectedRole) {
      onSelectRole(selectedRole)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-6">
      <div className="w-full max-w-5xl overflow-hidden rounded-[28px] border border-border bg-card shadow-xl">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
          <div className="bg-gradient-to-br from-primary to-accent p-8 lg:p-12 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
                <Brain size={20} />
              </div>
              <div>
                <div className="text-[18px] font-semibold">PsicoGest</div>
                <div className="text-[11px] uppercase tracking-[0.24em] text-white/75">Plataforma clínica</div>
              </div>
            </div>

            <div className="mt-10 max-w-md">
              <h1 className="text-[28px] font-semibold leading-tight">Bem-vindo de volta</h1>
              <p className="mt-3 text-[14px] leading-6 text-white/80">
                Acesse o seu ambiente com segurança e organize atendimento, documentos e rotina clínica em um único lugar.
              </p>
            </div>

            <div className="mt-8 rounded-2xl border border-white/20 bg-white/10 p-4 text-[13px] leading-6 text-white/80">
              <div className="font-semibold text-white">Acesso rápido</div>
              Escolha o perfil e informe e-mail/celular e senha ou código para entrar.
            </div>
          </div>

          <div className="p-8 lg:p-10">
            <div className="mb-8">
              <h2 className="text-[22px] font-semibold text-foreground">Entrar na plataforma</h2>
              <p className="mt-2 text-[13px] text-muted-foreground">Selecione seu tipo de acesso para continuar.</p>
            </div>

            {!selectedRole ? (
              <div className="space-y-3">
                <button
                  onClick={() => setSelectedRole('patient')}
                  className="flex w-full items-center justify-between rounded-2xl border border-border bg-background p-4 text-left transition hover:border-primary/30 hover:shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <UserRound size={18} />
                    </div>
                    <div>
                      <div className="text-[14px] font-semibold text-foreground">Entrar como paciente</div>
                      <div className="text-[12px] text-muted-foreground">Acompanhe consultas, documentos e agenda.</div>
                    </div>
                  </div>
                  <span className="text-[12px] font-medium text-primary">Continuar</span>
                </button>

                <button
                  onClick={() => setSelectedRole('professional')}
                  className="flex w-full items-center justify-between rounded-2xl border border-border bg-background p-4 text-left transition hover:border-primary/30 hover:shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Stethoscope size={18} />
                    </div>
                    <div>
                      <div className="text-[14px] font-semibold text-foreground">Entrar como profissional</div>
                      <div className="text-[12px] text-muted-foreground">Gerencie pacientes, agenda e configurações da clínica.</div>
                    </div>
                  </div>
                  <span className="text-[12px] font-medium text-primary">Continuar</span>
                </button>
              </div>
            ) : (
              <div className="space-y-4 rounded-2xl border border-border bg-background/70 p-4">
                <button onClick={() => setSelectedRole(null)} className="flex items-center gap-2 text-[12px] font-semibold text-primary">
                  <ArrowLeft size={14} /> Voltar
                </button>
                <div className="text-[14px] font-semibold text-foreground">
                  {selectedRole === 'patient' ? 'Login do paciente' : 'Login do profissional'}
                </div>
                <label className="block text-[12px] text-muted-foreground">
                  E-mail ou celular
                  <input value={identifier} onChange={e => setIdentifier(e.target.value)} className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2 text-[13px] text-foreground" placeholder="seu@email.com ou (11) 99999-0000" />
                </label>
                <label className="block text-[12px] text-muted-foreground">
                  Senha ou código
                  <input value={password} onChange={e => setPassword(e.target.value)} className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2 text-[13px] text-foreground" placeholder="Digite sua senha ou código" />
                </label>
                <button onClick={handleContinue} className="w-full rounded-xl bg-primary px-3 py-2.5 text-[13px] font-semibold text-white">
                  Entrar
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

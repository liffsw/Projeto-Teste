import { useState } from 'react'
import { Camera, BellRing, Mail, Phone, MapPin, Save, UserRound } from 'lucide-react'

export default function PatientConfiguracoes() {
  const [profile, setProfile] = useState({
    name: 'Mariana Silva',
    email: 'mariana@email.com',
    phone: '(11) 98888-7777',
    address: 'São Paulo, SP',
  })
  const [notifications, setNotifications] = useState(true)

  return (
    <div className="p-8 max-w-[1100px] mx-auto">
      <div className="mb-8">
        <h1 className="text-[22px] font-semibold text-foreground">Configurações</h1>
        <p className="mt-1 text-sm text-muted-foreground">Atualize seus dados e preferências de comunicação.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <UserRound size={18} />
            </div>
            <div>
              <h2 className="text-[15px] font-semibold text-foreground">Perfil do paciente</h2>
              <p className="text-[12px] text-muted-foreground">Foto, nome e contato</p>
            </div>
          </div>

          <label className="mb-5 flex cursor-pointer items-center gap-4 rounded-2xl border border-dashed border-border bg-background/70 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary"><Camera size={18} /></div>
            <div>
              <div className="text-[13px] font-semibold text-foreground">Adicionar foto</div>
              <div className="text-[12px] text-muted-foreground">Envie uma imagem para o seu perfil.</div>
            </div>
            <input type="file" className="hidden" />
          </label>

          <div className="space-y-3">
            <label className="block text-[12px] text-muted-foreground">
              Nome
              <input value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })} className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2 text-[13px] text-foreground" />
            </label>
            <label className="block text-[12px] text-muted-foreground">
              E-mail
              <input value={profile.email} onChange={e => setProfile({ ...profile, email: e.target.value })} className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2 text-[13px] text-foreground" />
            </label>
            <label className="block text-[12px] text-muted-foreground">
              Telefone
              <input value={profile.phone} onChange={e => setProfile({ ...profile, phone: e.target.value })} className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2 text-[13px] text-foreground" />
            </label>
            <label className="block text-[12px] text-muted-foreground">
              Endereço
              <input value={profile.address} onChange={e => setProfile({ ...profile, address: e.target.value })} className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2 text-[13px] text-foreground" />
            </label>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <div className="flex items-center gap-2">
              <BellRing size={16} className="text-primary" />
              <h2 className="text-[15px] font-semibold text-foreground">Notificações</h2>
            </div>
            <div className="mt-4 flex items-center justify-between rounded-xl border border-border bg-background/60 p-3 text-[13px] text-foreground">
              <span>Receber lembretes de sessões</span>
              <button onClick={() => setNotifications(!notifications)} className={`h-6 w-11 rounded-full ${notifications ? 'bg-primary' : 'bg-muted'}`}>
                <span className={`block h-5 w-5 rounded-full bg-white transition ${notifications ? 'translate-x-5' : 'translate-x-1'}`} />
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <h2 className="text-[15px] font-semibold text-foreground">Resumo de cobrança</h2>
            <div className="mt-4 space-y-3 text-[13px] text-muted-foreground">
              <div className="flex items-center gap-2"><Mail size={14} className="text-primary" /> {profile.email}</div>
              <div className="flex items-center gap-2"><Phone size={14} className="text-primary" /> {profile.phone}</div>
              <div className="flex items-center gap-2"><MapPin size={14} className="text-primary" /> {profile.address}</div>
            </div>
            <div className="mt-4 rounded-xl border border-border bg-background/60 p-3 text-[12px] text-foreground">
              Método atual: Pix · Cobrança mensal em dia.
            </div>
            <button className="mt-4 flex items-center gap-2 rounded-xl bg-primary px-3 py-2 text-[13px] font-semibold text-white"><Save size={14} /> Salvar alterações</button>
          </div>
        </div>
      </div>
    </div>
  )
}

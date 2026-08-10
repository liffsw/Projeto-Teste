import { useEffect, useState, type ChangeEvent } from 'react'
import { ShieldCheck, BellRing, Lock, CreditCard, Mail, BadgeCheck, Phone, MapPin, Save, MoonStar, SunMedium, Camera } from 'lucide-react'

interface ConfiguracoesProps {
  theme: 'light' | 'dark'
  onToggleTheme: () => void
}

const paymentOptions = ['Pix', 'Cartão', 'Boleto', 'Dinheiro']

const initialProfile = {
  name: 'Dra. Renata Souza',
  email: 'renata@psicogest.com.br',
  crp: '06/123456',
  phone: '(11) 98765-4321',
  address: 'Rua das Flores, 123 - São Paulo, SP',
  paymentMethod: 'Pix',
}

const initialPrivacy = {
  shareWithAI: true,
  reminders: true,
  encryptedDocs: true,
}

export default function Configuracoes({ theme, onToggleTheme }: ConfiguracoesProps) {
  const [profile, setProfile] = useState(initialProfile)
  const [privacy, setPrivacy] = useState(initialPrivacy)
  const [photo, setPhoto] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const savedProfile = window.localStorage.getItem('psicogest-profile')
    const savedPrivacy = window.localStorage.getItem('psicogest-privacy')
    const savedPhoto = window.localStorage.getItem('psicogest-photo')

    if (savedProfile) setProfile(JSON.parse(savedProfile))
    if (savedPrivacy) setPrivacy(JSON.parse(savedPrivacy))
    if (savedPhoto) setPhoto(savedPhoto)
  }, [])

  useEffect(() => {
    window.localStorage.setItem('psicogest-profile', JSON.stringify(profile))
  }, [profile])

  useEffect(() => {
    window.localStorage.setItem('psicogest-privacy', JSON.stringify(privacy))
  }, [privacy])

  const handlePhotoUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
      const result = reader.result as string
      setPhoto(result)
      window.localStorage.setItem('psicogest-photo', result)
    }
    reader.readAsDataURL(file)
  }

  const handleSave = () => {
    window.localStorage.setItem('psicogest-profile', JSON.stringify(profile))
    window.localStorage.setItem('psicogest-privacy', JSON.stringify(privacy))
    window.dispatchEvent(new Event('psicogest-profile-updated'))
    setSaved(true)
    window.setTimeout(() => setSaved(false), 2200)
  }

  return (
    <div className="p-8 max-w-[1200px] mx-auto">
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-[22px] font-semibold text-foreground tracking-tight">Configurações</h1>
          <p className="text-sm text-muted-foreground mt-1">Ajustes do perfil, segurança e privacidade da clínica.</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleTheme}
            className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-[12px] font-medium text-foreground"
          >
            {theme === 'dark' ? <SunMedium size={14} /> : <MoonStar size={14} />}
            {theme === 'dark' ? 'Modo claro' : 'Modo escuro'}
          </button>
          <button onClick={handleSave} className="flex items-center gap-2 bg-primary text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors cursor-pointer shadow-sm">
            <Save size={15} /> Salvar alterações
          </button>
        </div>
      </div>

      {saved && <div className="mb-4 rounded-lg border border-accent/30 bg-accent/10 px-4 py-2 text-[12px] text-accent">Alterações salvas com sucesso.</div>}

      <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-6">
        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
              <ShieldCheck size={18} className="text-primary" />
            </div>
            <div>
              <h2 className="text-[15px] font-semibold text-foreground">Perfil profissional</h2>
              <p className="text-[12px] text-muted-foreground">Dados principais para uso da plataforma</p>
            </div>
          </div>

          <label className="mb-5 flex cursor-pointer items-center gap-4 rounded-2xl border border-dashed border-border bg-background/70 p-4">
            <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
              {photo ? <img src={photo} alt="Foto do profissional" className="h-14 w-14 rounded-full object-cover" /> : <Camera size={18} />}
            </div>
            <div>
              <div className="text-[13px] font-semibold text-foreground">Adicionar foto</div>
              <div className="text-[12px] text-muted-foreground">Envie uma imagem para personalizar o perfil.</div>
            </div>
          </label>

          <div className="grid md:grid-cols-2 gap-4">
            <label className="text-[12px] text-muted-foreground">
              Nome
              <input value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground focus:outline-none focus:ring-2 focus:ring-ring/25" />
            </label>
            <label className="text-[12px] text-muted-foreground">
              E-mail
              <input value={profile.email} onChange={e => setProfile({ ...profile, email: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground focus:outline-none focus:ring-2 focus:ring-ring/25" />
            </label>
            <label className="text-[12px] text-muted-foreground">
              CRP
              <input value={profile.crp} onChange={e => setProfile({ ...profile, crp: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground focus:outline-none focus:ring-2 focus:ring-ring/25" />
            </label>
            <label className="text-[12px] text-muted-foreground">
              Telefone
              <input value={profile.phone} onChange={e => setProfile({ ...profile, phone: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground focus:outline-none focus:ring-2 focus:ring-ring/25" />
            </label>
            <label className="text-[12px] text-muted-foreground md:col-span-2">
              Endereço
              <input value={profile.address} onChange={e => setProfile({ ...profile, address: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] text-foreground focus:outline-none focus:ring-2 focus:ring-ring/25" />
            </label>
            <div className="text-[12px] text-muted-foreground md:col-span-2">
              <div className="mb-2">Forma de pagamento</div>
              <div className="flex flex-wrap gap-2">
                {paymentOptions.map(option => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setProfile({ ...profile, paymentMethod: option })}
                    className={`rounded-full border px-3 py-1.5 text-[12px] transition ${profile.paymentMethod === option ? 'border-primary bg-primary text-white' : 'border-border bg-background text-foreground hover:border-primary/30'}`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center">
                <Lock size={18} className="text-amber-600" />
              </div>
              <div>
                <h2 className="text-[15px] font-semibold text-foreground">Privacidade</h2>
                <p className="text-[12px] text-muted-foreground">Controle de dados e segurança</p>
              </div>
            </div>

            <div className="space-y-3 text-[13px] text-foreground">
              <div className="flex items-center justify-between rounded-lg border border-border p-3">
                <span>Compartilhar dados com a IA</span>
                <button onClick={() => setPrivacy({ ...privacy, shareWithAI: !privacy.shareWithAI })} className={`h-6 w-11 rounded-full transition-colors ${privacy.shareWithAI ? 'bg-primary' : 'bg-muted'}`}>
                  <span className={`block h-5 w-5 rounded-full bg-white transition-transform ${privacy.shareWithAI ? 'translate-x-5' : 'translate-x-1'}`} />
                </button>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-border p-3">
                <span>Lembretes automáticos</span>
                <button onClick={() => setPrivacy({ ...privacy, reminders: !privacy.reminders })} className={`h-6 w-11 rounded-full transition-colors ${privacy.reminders ? 'bg-primary' : 'bg-muted'}`}>
                  <span className={`block h-5 w-5 rounded-full bg-white transition-transform ${privacy.reminders ? 'translate-x-5' : 'translate-x-1'}`} />
                </button>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-border p-3">
                <span>Documentos criptografados</span>
                <button onClick={() => setPrivacy({ ...privacy, encryptedDocs: !privacy.encryptedDocs })} className={`h-6 w-11 rounded-full transition-colors ${privacy.encryptedDocs ? 'bg-primary' : 'bg-muted'}`}>
                  <span className={`block h-5 w-5 rounded-full bg-white transition-transform ${privacy.encryptedDocs ? 'translate-x-5' : 'translate-x-1'}`} />
                </button>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
            <h2 className="text-[15px] font-semibold text-foreground mb-4">Resumo de privacidade</h2>
            <div className="space-y-3 text-[13px] text-muted-foreground">
              <div className="flex items-center gap-2"><Mail size={14} className="text-primary" /> {profile.email}</div>
              <div className="flex items-center gap-2"><BadgeCheck size={14} className="text-primary" /> {profile.crp}</div>
              <div className="flex items-center gap-2"><Phone size={14} className="text-primary" /> {profile.phone}</div>
              <div className="flex items-center gap-2"><MapPin size={14} className="text-primary" /> {profile.address}</div>
              <div className="flex items-center gap-2"><CreditCard size={14} className="text-primary" /> {profile.paymentMethod}</div>
            </div>
            <div className="mt-4 rounded-xl bg-primary/5 p-3 text-[12px] text-foreground border border-primary/10">
              <div className="flex items-center gap-2 font-medium"><BellRing size={14} className="text-primary" /> Seus dados estão protegidos e disponíveis apenas para sua equipe.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

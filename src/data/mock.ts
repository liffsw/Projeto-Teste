export interface Patient {
  id: string
  name: string
  initials: string
  age: number
  cpf: string
  phone: string
  email: string
  address: string
  condition: string
  status: 'ativo' | 'inativo' | 'aguardando'
  sessions: number
  nextSession: string | null
  balance: number
  color: string
  since: string
  notes: string
}

export interface Appointment {
  id: string
  patientId: string
  patientName: string
  initials: string
  color: string
  time: string
  date: string
  status: 'confirmada' | 'pendente' | 'cancelada' | 'realizada'
  type: 'presencial' | 'teleconsulta'
  value: number
}

export interface Transaction {
  id: string
  date: string
  patient: string
  method: 'PIX' | 'Cartão' | 'Dinheiro' | 'Boleto'
  value: number
  status: 'pago' | 'pendente' | 'cancelado'
}

export const patients: Patient[] = [
  { id: 'p1', name: 'Ana Clara Ferreira', initials: 'AC', age: 28, cpf: '123.456.789-01', phone: '(11) 99001-2345', email: 'anaclara@email.com', address: 'Rua das Flores, 123 – São Paulo', condition: 'Ansiedade Generalizada', status: 'ativo', sessions: 24, nextSession: '21/07 às 08:00', balance: 0, color: '#6A9E86', since: 'Mar/2025', notes: 'Paciente apresenta bom engajamento nas sessões. Relata melhora progressiva nos episódios de ansiedade após introdução de técnicas de respiração.' },
  { id: 'p2', name: 'Marcos Silva', initials: 'MS', age: 35, cpf: '234.567.890-12', phone: '(11) 98765-4321', email: 'marcos@email.com', address: 'Av. Paulista, 456 – São Paulo', condition: 'Depressão', status: 'ativo', sessions: 18, nextSession: '21/07 às 09:00', balance: 240, color: '#E07B54', since: 'Jun/2025', notes: 'Apresenta episódios depressivos relacionados ao ambiente de trabalho. Em processo de adaptação medicamentosa com psiquiatra parceiro.' },
  { id: 'p3', name: 'Juliana Costa', initials: 'JC', age: 42, cpf: '345.678.901-23', phone: '(11) 97654-3210', email: 'juliana@email.com', address: 'Rua Augusta, 789 – São Paulo', condition: 'Burnout', status: 'ativo', sessions: 31, nextSession: '22/07 às 14:00', balance: 0, color: '#5B8DB8', since: 'Jan/2025', notes: 'Executiva em processo de recuperação de burnout severo. Redução da jornada de trabalho e estabelecimento de limites saudáveis em progresso.' },
  { id: 'p4', name: 'Pedro Almeida', initials: 'PA', age: 19, cpf: '456.789.012-34', phone: '(11) 96543-2109', email: 'pedro@email.com', address: 'Rua dos Estudantes, 321 – São Paulo', condition: 'TDAH', status: 'aguardando', sessions: 8, nextSession: '23/07 às 15:00', balance: 480, color: '#9B6BB5', since: 'Mai/2026', notes: 'Universitário com dificuldades de concentração e organização. Aguardando avaliação neuropsicológica para confirmar diagnóstico. Sessões focadas em estratégias compensatórias.' },
  { id: 'p5', name: 'Fernanda Lima', initials: 'FL', age: 31, cpf: '567.890.123-45', phone: '(11) 95432-1098', email: 'fernanda@email.com', address: 'Rua Oscar Freire, 654 – São Paulo', condition: 'Transtorno de Pânico', status: 'ativo', sessions: 15, nextSession: '21/07 às 14:00', balance: 0, color: '#D4A843', since: 'Abr/2026', notes: 'Paciente com histórico de síncopes em locais públicos. Trabalho de exposição gradual em andamento com boa resposta.' },
  { id: 'p6', name: 'Roberto Santos', initials: 'RS', age: 55, cpf: '678.901.234-56', phone: '(11) 94321-0987', email: 'roberto@email.com', address: 'Alameda Santos, 987 – São Paulo', condition: 'Luto', status: 'ativo', sessions: 12, nextSession: '22/07 às 10:00', balance: 0, color: '#4A9B8E', since: 'Fev/2026', notes: 'Perdeu a esposa há 8 meses. Processo de luto seguindo evolução esperada. Relata aumento gradual da capacidade de retomar atividades sociais.' },
  { id: 'p7', name: 'Camila Oliveira', initials: 'CO', age: 24, cpf: '789.012.345-67', phone: '(11) 93210-9876', email: 'camila@email.com', address: 'Rua Consolação, 147 – São Paulo', condition: 'Fobia Social', status: 'inativo', sessions: 6, nextSession: null, balance: 240, color: '#C25B7A', since: 'Mar/2026', notes: 'Interrompeu o tratamento após 6 sessões. Último contato em 15/06. Deixar em lista de espera para retorno.' },
  { id: 'p8', name: 'Diego Martins', initials: 'DM', age: 38, cpf: '890.123.456-78', phone: '(11) 92109-8765', email: 'diego@email.com', address: 'Rua Bela Cintra, 258 – São Paulo', condition: 'TOC', status: 'ativo', sessions: 20, nextSession: '24/07 às 11:00', balance: 0, color: '#7A8FC9', since: 'Dez/2024', notes: 'Paciente com rituais compulsivos de verificação. Protocolo TCC-E/PR em andamento com redução de 40% na frequência dos rituais.' },
]

export const todayAppointments: Appointment[] = [
  { id: 'a1', patientId: 'p1', patientName: 'Ana Clara Ferreira', initials: 'AC', color: '#6A9E86', time: '08:00', date: '21/07/2026', status: 'confirmada', type: 'presencial', value: 240 },
  { id: 'a2', patientId: 'p2', patientName: 'Marcos Silva', initials: 'MS', color: '#E07B54', time: '09:00', date: '21/07/2026', status: 'confirmada', type: 'teleconsulta', value: 240 },
  { id: 'a3', patientId: 'p3', patientName: 'Juliana Costa', initials: 'JC', color: '#5B8DB8', time: '11:00', date: '21/07/2026', status: 'pendente', type: 'presencial', value: 240 },
  { id: 'a4', patientId: 'p5', patientName: 'Fernanda Lima', initials: 'FL', color: '#D4A843', time: '14:00', date: '21/07/2026', status: 'confirmada', type: 'presencial', value: 240 },
  { id: 'a5', patientId: 'p8', patientName: 'Diego Martins', initials: 'DM', color: '#7A8FC9', time: '15:00', date: '21/07/2026', status: 'confirmada', type: 'presencial', value: 240 },
  { id: 'a6', patientId: 'p6', patientName: 'Roberto Santos', initials: 'RS', color: '#4A9B8E', time: '16:00', date: '21/07/2026', status: 'pendente', type: 'teleconsulta', value: 240 },
  { id: 'a7', patientId: 'p7', patientName: 'Camila Oliveira', initials: 'CO', color: '#C25B7A', time: '17:00', date: '21/07/2026', status: 'cancelada', type: 'presencial', value: 240 },
]

export const revenueData = [
  { month: 'Jan', receita: 4320, pendente: 480, sessoes: 18 },
  { month: 'Fev', receita: 5040, pendente: 240, sessoes: 21 },
  { month: 'Mar', receita: 4800, pendente: 720, sessoes: 20 },
  { month: 'Abr', receita: 5280, pendente: 240, sessoes: 22 },
  { month: 'Mai', receita: 5760, pendente: 480, sessoes: 24 },
  { month: 'Jun', receita: 5520, pendente: 240, sessoes: 23 },
  { month: 'Jul', receita: 3840, pendente: 960, sessoes: 16 },
]

export const transactions: Transaction[] = [
  { id: 't1', date: '21/07/2026', patient: 'Ana Clara Ferreira', method: 'PIX', value: 240, status: 'pago' },
  { id: 't2', date: '21/07/2026', patient: 'Marcos Silva', method: 'PIX', value: 240, status: 'pendente' },
  { id: 't3', date: '21/07/2026', patient: 'Fernanda Lima', method: 'Cartão', value: 240, status: 'pago' },
  { id: 't4', date: '20/07/2026', patient: 'Diego Martins', method: 'PIX', value: 240, status: 'pago' },
  { id: 't5', date: '20/07/2026', patient: 'Roberto Santos', method: 'Dinheiro', value: 240, status: 'pago' },
  { id: 't6', date: '19/07/2026', patient: 'Juliana Costa', method: 'PIX', value: 240, status: 'pago' },
  { id: 't7', date: '18/07/2026', patient: 'Pedro Almeida', method: 'Boleto', value: 240, status: 'pendente' },
  { id: 't8', date: '17/07/2026', patient: 'Camila Oliveira', method: 'PIX', value: 240, status: 'pendente' },
  { id: 't9', date: '16/07/2026', patient: 'Ana Clara Ferreira', method: 'PIX', value: 240, status: 'pago' },
  { id: 't10', date: '15/07/2026', patient: 'Diego Martins', method: 'PIX', value: 240, status: 'pago' },
]

export const weekAppointments: Record<string, { patient: string; initials: string; color: string; status: 'confirmada' | 'pendente' | 'cancelada' }> = {
  '21-8': { patient: 'Ana Clara', initials: 'AC', color: '#6A9E86', status: 'confirmada' },
  '21-9': { patient: 'Marcos Silva', initials: 'MS', color: '#E07B54', status: 'confirmada' },
  '21-11': { patient: 'Juliana Costa', initials: 'JC', color: '#5B8DB8', status: 'pendente' },
  '21-14': { patient: 'Fernanda Lima', initials: 'FL', color: '#D4A843', status: 'confirmada' },
  '21-15': { patient: 'Diego Martins', initials: 'DM', color: '#7A8FC9', status: 'confirmada' },
  '21-16': { patient: 'Roberto Santos', initials: 'RS', color: '#4A9B8E', status: 'pendente' },
  '22-10': { patient: 'Roberto Santos', initials: 'RS', color: '#4A9B8E', status: 'confirmada' },
  '22-14': { patient: 'Juliana Costa', initials: 'JC', color: '#5B8DB8', status: 'confirmada' },
  '22-15': { patient: 'Pedro Almeida', initials: 'PA', color: '#9B6BB5', status: 'pendente' },
  '23-9': { patient: 'Ana Clara', initials: 'AC', color: '#6A9E86', status: 'confirmada' },
  '23-14': { patient: 'Pedro Almeida', initials: 'PA', color: '#9B6BB5', status: 'confirmada' },
  '23-16': { patient: 'Diego Martins', initials: 'DM', color: '#7A8FC9', status: 'confirmada' },
  '24-10': { patient: 'Marcos Silva', initials: 'MS', color: '#E07B54', status: 'confirmada' },
  '24-11': { patient: 'Diego Martins', initials: 'DM', color: '#7A8FC9', status: 'pendente' },
  '24-14': { patient: 'Fernanda Lima', initials: 'FL', color: '#D4A843', status: 'confirmada' },
  '25-9': { patient: 'Ana Clara', initials: 'AC', color: '#6A9E86', status: 'confirmada' },
  '25-10': { patient: 'Roberto Santos', initials: 'RS', color: '#4A9B8E', status: 'confirmada' },
}

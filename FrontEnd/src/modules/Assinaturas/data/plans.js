export const PLANS = [
  {
    id: 'essencial',
    name: 'Essencial',
    price: 49.9,
    patients: 30,
    storageGB: 5,
    features: ['Até 30 pacientes ativos', '5 GB para vídeos e imagens', '4 modelos de anamnese', 'Exportação em PDF'],
  },
  {
    id: 'profissional',
    name: 'Profissional',
    price: 89.9,
    patients: 100,
    storageGB: 25,
    highlight: true,
    features: ['Até 100 pacientes ativos', '25 GB para vídeos e imagens', '4 modelos de anamnese', 'Exportação em PDF', 'Suporte prioritário'],
  },
  {
    id: 'clinica',
    name: 'Clínica',
    price: 149.9,
    patients: null,
    storageGB: 100,
    features: ['Pacientes ilimitados', '100 GB para vídeos e imagens', 'Tudo do plano Profissional', 'Atendimento dedicado'],
  },
]

export const getPlan = (id) => PLANS.find((p) => p.id === id) ?? PLANS[1]

export const formatPrice = (value) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

// Espaço já ocupado por arquivos do exemplo (simulação, sem backend)
const BASE_USAGE_GB = 1.8

export function storageUsedGB(patients) {
  const bytes = patients.reduce((sum, p) => sum + (p.midias ?? []).reduce((s, m) => s + (m.size ?? 0), 0), 0)
  return BASE_USAGE_GB + bytes / 1e9
}

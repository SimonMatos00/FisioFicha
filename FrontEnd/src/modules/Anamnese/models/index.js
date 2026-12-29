import { calcAge, isFilled } from '../../../shared/utils/format.js'
import cardiologia from './cardiologia.js'
import neurofuncional from './neurofuncional.js'
import pediatrica from './pediatrica.js'
import uroginecologia from './uroginecologia.js'

export const ANAMNESE_TYPES = [
  {
    id: 'pediatrica',
    label: 'Avaliação Geral Pediátrica',
    short: 'Pediátrica',
    icon: 'baby',
    color: '#d97706',
    description: 'Contexto da criança, CIF, exame físico e GMFM.',
    sections: pediatrica,
  },
  {
    id: 'cardiologia',
    label: 'Avaliação em Cardiologia',
    short: 'Cardiologia',
    icon: 'heart',
    color: '#e11d48',
    description: 'Hábitos de vida, história familiar, exames e sinais vitais.',
    sections: cardiologia,
  },
  {
    id: 'neurofuncional',
    label: 'Avaliação Neurofuncional',
    short: 'Neurofuncional',
    icon: 'brain',
    color: '#7c3aed',
    description: 'Cognição, tônus, sensibilidade, reflexos, força, marcha e equilíbrio.',
    sections: neurofuncional,
  },
  {
    id: 'uroginecologia',
    label: 'Uroginecologia / Obstetrícia',
    short: 'Uroginecologia',
    icon: 'female',
    color: '#0284c7',
    description: 'História obstétrica e ginecológica, perda urinária e assoalho pélvico.',
    sections: uroginecologia,
  },
]

export const getAnamneseType = (id) => ANAMNESE_TYPES.find((t) => t.id === id)

const NON_INPUT = new Set(['heading', 'info', 'computed'])

export function sectionProgress(section, values) {
  const fields = section.fields.filter((f) => !NON_INPUT.has(f.type) && (!f.showIf || f.showIf(values)))
  const filled = fields.filter((f) => isFilled(values[f.id])).length
  return { total: fields.length, filled }
}

// Dados do cadastro que se repetem nas anamneses
const SHARED = ['nome', 'nascimento', 'sexo', 'telefone', 'profissao', 'escolaridade', 'estadoCivil', 'endereco', 'cidade', 'estado']

export function prefillFrom(patient) {
  const values = {}
  SHARED.forEach((key) => {
    if (patient[key]) values[key] = patient[key]
  })
  const age = calcAge(patient.nascimento)
  if (age !== null) values.idade = String(age)
  return values
}

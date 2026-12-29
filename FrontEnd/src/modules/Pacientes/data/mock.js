import { todayISO } from '../../../shared/utils/format.js'

function dayOffset(days) {
  const d = new Date(`${todayISO()}T00:00:00`)
  d.setDate(d.getDate() + days)
  return d
}

const isoDay = (days) => {
  const d = dayOffset(days)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

const isoDateTime = (days, time) => `${isoDay(days)}T${time}`

export function seedPatients() {
  const now = new Date().toISOString()
  return [
    {
      id: 'p1',
      nome: 'Mariana Alves Costa',
      nascimento: '1991-04-12',
      sexo: 'Feminino',
      cpf: '123.456.789-09',
      endereco: 'Rua das Acácias, 210',
      cidade: 'Belo Horizonte',
      estado: 'MG',
      telefone: '(31) 98877-1122',
      profissao: 'Professora',
      escolaridade: 'Superior completo',
      estadoCivil: 'Casado(a)',
      anamneseTipo: 'uroginecologia',
      observacoes: 'Gestante de 28 semanas, encaminhada pela obstetra.',
      anamneses: {
        uroginecologia: { nome: 'Mariana Alves Costa', nascimento: '1991-04-12', idade: '35', igSemanas: '28', queixa: 'Perda urinária ao tossir e espirrar desde o 5º mês de gestação.' },
      },
      agendamentos: [{ id: 'ag1', dataHora: isoDateTime(1, '09:00') }],
      evolucoes: [
        { id: 'e1', data: isoDay(-7), eva: '3', texto: 'Boa adesão aos exercícios domiciliares. Relata redução dos episódios de perda ao tossir.' },
        { id: 'e2', data: isoDay(-14), eva: '5', texto: 'Iniciado treino de consciência do assoalho pélvico. Dificuldade em isolar a contração.' },
      ],
      sessoes: [
        { id: 's1', data: isoDay(-7), descricao: 'Treino do assoalho pélvico (Oxford 3) e exercícios respiratórios.', observacoes: 'Orientada a manter diário miccional.' },
        { id: 's2', data: isoDay(-14), descricao: 'Avaliação inicial e educação em saúde.', observacoes: '' },
      ],
      midias: [],
      comentarios: [{ id: 'c1', data: now, texto: 'Confirmar com a obstetra liberação para exercícios aeróbicos.' }],
      createdAt: isoDateTime(-20, '10:00'),
      updatedAt: isoDateTime(-7, '10:00'),
    },
    {
      id: 'p2',
      nome: 'João Pedro Martins',
      nascimento: '2021-08-03',
      sexo: 'Masculino',
      cpf: '',
      endereco: 'Av. Brasil, 1500, ap. 302',
      cidade: 'Contagem',
      estado: 'MG',
      telefone: '(31) 99654-3321',
      profissao: '',
      escolaridade: '',
      estadoCivil: '',
      anamneseTipo: 'pediatrica',
      observacoes: 'Responsável: Carla Martins (mãe).',
      anamneses: {
        pediatrica: { nome: 'João Pedro Martins', nascimento: '2021-08-03', filiacao: 'Carla Martins / Rodrigo Martins', escola: 'Sim' },
      },
      agendamentos: [{ id: 'ag2', dataHora: isoDateTime(0, '15:30') }],
      evolucoes: [{ id: 'e3', data: isoDay(-3), eva: '', texto: 'Manteve sedestação sem apoio por 12 segundos. Melhora no controle de tronco.' }],
      sessoes: [{ id: 's3', data: isoDay(-3), descricao: 'Estimulação de controle de tronco e transferências.', observacoes: 'Mãe presente na sessão.' }],
      midias: [],
      comentarios: [],
      createdAt: isoDateTime(-40, '14:00'),
      updatedAt: isoDateTime(-3, '15:30'),
    },
    {
      id: 'p3',
      nome: 'Antônio Carlos Ribeiro',
      nascimento: '1958-01-25',
      sexo: 'Masculino',
      cpf: '987.654.321-00',
      endereco: 'Rua Sete de Setembro, 45',
      cidade: 'Betim',
      estado: 'MG',
      telefone: '(31) 98123-4455',
      profissao: 'Aposentado',
      escolaridade: 'Médio completo',
      estadoCivil: 'Casado(a)',
      anamneseTipo: 'cardiologia',
      observacoes: 'Pós-IAM (6 meses). Reabilitação cardíaca fase II.',
      anamneses: { cardiologia: { nome: 'Antônio Carlos Ribeiro', doencas: ['HAS', 'IAM', 'Dislipidemia'] } },
      agendamentos: [{ id: 'ag3', dataHora: isoDateTime(2, '07:30') }],
      evolucoes: [],
      sessoes: [{ id: 's4', data: isoDay(-2), descricao: 'Esteira 20 min (Borg 12), fortalecimento de MMII.', observacoes: 'PA pós: 132/84 mmHg.' }],
      midias: [],
      comentarios: [],
      createdAt: isoDateTime(-60, '08:00'),
      updatedAt: isoDateTime(-2, '08:00'),
    },
    {
      id: 'p4',
      nome: 'Luíza Fernandes Rocha',
      nascimento: '1974-11-30',
      sexo: 'Feminino',
      cpf: '456.789.123-44',
      endereco: 'Rua Ouro Preto, 980',
      cidade: 'Belo Horizonte',
      estado: 'MG',
      telefone: '(31) 97766-8899',
      profissao: 'Contadora',
      escolaridade: 'Pós-graduação',
      estadoCivil: 'Divorciado(a)',
      anamneseTipo: 'neurofuncional',
      observacoes: 'AVE isquêmico há 4 meses, hemiparesia à direita.',
      anamneses: { neurofuncional: { nome: 'Luíza Fernandes Rocha', diagClinico: 'AVE isquêmico — hemiparesia D' } },
      agendamentos: [{ id: 'ag4', dataHora: isoDateTime(4, '10:00') }],
      evolucoes: [],
      sessoes: [],
      midias: [],
      comentarios: [],
      createdAt: isoDateTime(-10, '11:00'),
      updatedAt: isoDateTime(-10, '11:00'),
    },
  ]
}

import { ESCOLARIDADE, ESTADO_CIVIL } from '../../../shared/data/options.js'
import { area, checks, date, heading, info, matrix, num, radio, select, tel, text, when } from './dsl.js'

const MEMBROS = ['MSD', 'MSE', 'MID', 'MIE']
const DE = ['D', 'E']
const GRAUS = ['0', '1', '2', '3', '4', '5']

const DERMATOMOS = [
  ...['C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8'],
  ...Array.from({ length: 12 }, (_, i) => `T${i + 1}`),
  ...['L1', 'L2', 'L3', 'L4', 'L5'],
  ...['S1', 'S2', 'S3', 'S4–S5'],
]

const group = (articulacao, movimentos) => movimentos.map((m) => `${articulacao} · ${m}`)

const MEMBROS_SUPERIORES = [
  ...group('Ombro', ['Flexores', 'Extensores', 'Abdutores', 'Adutores', 'Rotadores internos', 'Rotadores externos']),
  ...group('Cotovelo', ['Flexores (C5)', 'Extensores (C7)']),
  ...group('Punho', ['Flexores', 'Extensores (C6)', 'Adutores', 'Abdutores']),
  ...group('Dedos', ['Flexores (C8)', 'Extensores', 'Abdutores']),
]

const MEMBROS_INFERIORES = [
  ...group('Quadril', ['Flexores (L2)', 'Extensores', 'Adutores', 'Abdutores']),
  ...group('Joelho', ['Flexores', 'Extensores']),
  ...group('Pé', ['Rotadores mediais', 'Rotadores laterais', 'Flexores dorsais (L4)', 'Flexores plantares', 'Inversores', 'Eversores']),
  ...group('Artelhos', ['Extensores', 'Flexores', 'Abdutores', 'Adutores']),
]

const TRANSFERENCIAS = [
  'DD → DV',
  'DD → DLD',
  'DD → DLE',
  'DD → Sentado',
  'Sentado → De pé',
  'De pé → Semi-ajoelhado',
  'Semi-ajoelhado → Ajoelhado',
  'Ajoelhado → Semi-ajoelhado',
  'Semi-ajoelhado → De pé',
  'Ortostatismo → Sentado',
]

export default [
  {
    id: 'identificacao',
    title: 'Identificação',
    fields: [
      date('dataAvaliacao', 'Data da avaliação'),
      text('nome', 'Nome', { w: 'full' }),
      date('nascimento', 'Data de nascimento'),
      num('idade', 'Idade', { suffix: 'anos' }),
      radio('sexo', 'Sexo', ['Feminino', 'Masculino'], { w: 'half' }),
      text('profissao', 'Profissão'),
      select('estadoCivil', 'Estado civil', ESTADO_CIVIL),
      text('endereco', 'Endereço', { w: 'full' }),
      text('cidade', 'Cidade', { w: 'third' }),
      text('naturalidade', 'Naturalidade', { w: 'third' }),
      text('nacionalidade', 'Nacionalidade', { w: 'third' }),
      select('escolaridade', 'Escolaridade', ESCOLARIDADE),
      tel('telefone', 'Telefone'),
      text('cor', 'Cor / etnia', { w: 'third' }),
      text('estagiario', 'Estagiário(a)', { w: 'third' }),
      text('cid', 'CID', { w: 'third' }),
      text('diagClinico', 'Diagnóstico clínico', { w: 'full' }),
    ],
  },
  {
    id: 'historia',
    title: 'Queixa, história e antecedentes',
    fields: [
      area('queixa', 'Queixa principal — em quais atividades ainda tem dificuldade?', { rows: 3 }),
      area('hda', 'Resumo da HDA — desde a instalação da doença até o momento', { rows: 6 }),
      area('fatores', 'Fatores pessoais e ambientais que ajudam / dificultam (CIF)', { rows: 3 }),
      heading('Antecedentes'),
      text('antPessoais', 'Pessoais'),
      text('antCardio', 'Cardiovascular'),
      text('antMetabolico', 'Metabólico'),
      text('antCirurgicos', 'Cirúrgicos'),
      text('antUro', 'Uroginecoproctológico'),
      text('antSociais', 'Sociais'),
      text('antOutros', 'Outros', { w: 'full' }),
      heading('Acompanhamento multiprofissional'),
      checks('multiprofissional', '', ['Neurologista', 'Pneumologista', 'Cardiologista', 'Ortopedista', 'Psiquiatra', 'Psicólogo', 'Nutricionista', 'Outros']),
      text('multiOutros', 'Outros profissionais', { showIf: when('multiprofissional', 'Outros') }),
      text('familiares', 'Familiares', { w: 'full' }),
      area('medicamentos', 'Medicamentos em uso e finalidade', { rows: 3 }),
    ],
  },
  {
    id: 'funcional',
    title: 'Escalas funcionais e apresentação geral',
    fields: [
      radio('barthel', 'Índice de Barthel', ['Não se aplica', 'Aplica'], { w: 'half' }),
      num('barthelEscore', 'Escore total Barthel', { showIf: when('barthel', 'Aplica') }),
      radio('mif', 'MIF', ['Não se aplica', 'Aplica'], { w: 'half' }),
      num('mifEscore', 'Escore total MIF', { showIf: when('mif', 'Aplica') }),
      radio('classificacao', 'Classificação da incapacidade', ['Severa', 'Grave', 'Moderada', 'Leve']),
      heading('Apresentação geral'),
      text('pa', 'PA', { w: 'third', suffix: 'mmHg' }),
      num('fc', 'FC', { suffix: 'bpm' }),
      num('fr', 'FR', { suffix: 'ipm' }),
      num('spo2', 'SpO₂', { suffix: '%' }),
    ],
  },
  {
    id: 'cognicao',
    title: 'Linguagem e cognição',
    fields: [
      checks('linguagem', 'Linguagem', ['Afasia expressiva', 'Afasia compreensiva', 'Alexia', 'Disartria', 'Disfonia', 'Dislalia', 'Outro']),
      text('linguagemOutro', 'Outro distúrbio de linguagem', { showIf: when('linguagem', 'Outro') }),
      checks('apraxiaPerceptiva', 'Apraxia — perceptiva', ['Motora', 'Ideatória', 'Construtiva', 'Ideomotora', 'Vestir']),
      checks('agnosia', 'Agnosia', ['Acalculia', 'Visual', 'Auditiva', 'Tátil', 'Sensorial', 'Digital']),
      checks('aprendizagem', 'Aprendizagem', ['Dislexia', 'Disgrafia']),
      num('moca', 'MoCA — total de pontos', { suffix: '/ 30', w: 'half' }),
      num('meem', 'MEEM — total de pontos', { suffix: '/ 30', w: 'half' }),
    ],
  },
  {
    id: 'tonus',
    title: 'Tônus e espasticidade',
    fields: [
      matrix('tonus', 'Tônus por membro', MEMBROS, ['Normotonia', 'Hipertonia', 'Hipotonia'], {
        sides: ['Repouso', 'Teste'],
        hint: 'Teste = movimentação passiva',
      }),
      info('Escala de Ashworth modificada', [
        '0 = sem aumento de tônus',
        '1 = leve aumento, mínima resistência no final do arco',
        '1+ = leve aumento, resistência em menos da metade do arco',
        '2 = aumento moderado na maior parte do arco',
        '3 = aumento considerável, movimento passivo difícil',
        '4 = rigidez em flexão ou extensão',
      ]),
      matrix('ashworth', 'Grau de Ashworth por membro', MEMBROS, ['0', '1', '1+', '2', '3', '4']),
      radio('padraoEspasticidade', 'Padrão de espasticidade', ['Flexor', 'Adutor', 'Extensor', 'Misto']),
      text('orteseProtese', 'Órtese / prótese', { w: 'full' }),
    ],
  },
  {
    id: 'sensibilidade',
    title: 'Exame sensitivo',
    fields: [
      matrix('dermatomos', 'Dermátomos (C2–S5)', DERMATOMOS, ['Normal', 'Alterado', 'Ausente'], { sides: DE, compact: true }),
      matrix('sensTatil', 'Sensibilidade tátil (superficial)', ['Toque', 'Pressão', 'Dor', 'Temperatura', 'Estereognosia'], ['Normal', 'Deficiente', 'Ausente'], { sides: DE }),
      matrix('sensProfunda', 'Sensibilidade profunda', ['Cinestesia', 'Artrestesia (posição)', 'Palestesia (vibração)', 'Barestesia (pressão)'], ['Normal', 'Deficiente', 'Ausente'], { sides: DE }),
    ],
  },
  {
    id: 'reflexos',
    title: 'Reflexos',
    fields: [
      matrix(
        'reflexos',
        '',
        ['Bicipital', 'Tricipital', 'Estilorradial', 'Patelar', 'Aquileu', 'Babinski'],
        ['Ausente', 'Normal', 'Hiporreflexia', 'Normorreflexia', 'Hiperreflexia', 'Hipomobilidade', 'Hipermobilidade'],
        { sides: DE },
      ),
    ],
  },
  {
    id: 'forca',
    title: 'Força por grupos musculares',
    description: 'Grau de força de 0 a 5 para cada lado.',
    fields: [
      matrix('forcaMS', 'Membros superiores', MEMBROS_SUPERIORES, GRAUS, { sides: DE, compact: true }),
      matrix('forcaTronco', 'Tronco', ['Abdominais', 'Eretores da coluna'], GRAUS, { sides: DE, compact: true }),
      matrix('forcaMI', 'Membros inferiores', MEMBROS_INFERIORES, GRAUS, { sides: DE, compact: true }),
    ],
  },
  {
    id: 'transferencias',
    title: 'Transferências e dispositivos',
    fields: [
      info('Legenda', ['I = independente', 'D = dependente (com auxílio)', 'NR = não realiza']),
      matrix('transferencias', '', TRANSFERENCIAS, ['I', 'D', 'NR'], { compact: true }),
      text('dispositivoTipo', 'Dispositivo auxiliar de locomoção / órtese', { w: 'full' }),
      radio('dispositivoRevisao', 'O dispositivo necessita de adaptação/revisão?', ['Sim', 'Não'], { w: 'half' }),
    ],
  },
  {
    id: 'marcha',
    title: 'Avaliação de marcha',
    fields: [
      area('marchaComponentes', 'Componentes da marcha — fase de apoio e fase de balanço', { rows: 3 }),
      area('marchaArticulacoes', 'Quadril, joelho e tornozelo', { rows: 3, hint: 'Grave um vídeo na aba Vídeos e imagens para análise.' }),
      num('vhm', 'VHM', { suffix: 'm/s' }),
      text('tc10', 'Teste de caminhada de 10 m', { w: 'third', suffix: 's' }),
      text('dgiMarcha', 'DGI', { w: 'third', hint: 'Capacidade de modificar a marcha conforme a tarefa' }),
      area('marchaObs', 'Observações da marcha', { rows: 2 }),
    ],
  },
  {
    id: 'equilibrio',
    title: 'Equilíbrio, autoeficácia e coordenação',
    fields: [
      heading('Equilíbrio'),
      text('tug', 'TUG', { w: 'third', suffix: 's', hint: 'Mobilidade e equilíbrio dinâmico' }),
      text('dgi', 'DGI', { w: 'third', suffix: '/ 24' }),
      text('alcance', 'Teste de alcance funcional', { w: 'third', suffix: 'cm' }),
      text('berg', 'Escala de Berg', { w: 'third', suffix: '/ 56' }),
      text('miniBest', 'Mini-BESTest', { w: 'third', suffix: '/ 28' }),
      text('romberg', 'Romberg simples e modificado', { w: 'third', hint: 'Equilíbrio estático' }),
      heading('Autoeficácia'),
      text('abc', 'ABC — Activities-specific Balance Confidence', { suffix: '%', hint: 'Confiança no equilíbrio nas atividades' }),
      text('fesi', 'FES-I — Falls Efficacy Scale', { suffix: '/ 64', hint: 'Medo de cair ao realizar atividades' }),
      heading('Coordenação'),
      matrix('coordenacao', '', ['Index–index', 'Index–nariz', 'Diadococinesia', 'Calcanhar–joelho'], ['Realiza', 'Com dificuldade', 'Não realiza'], { sides: DE }),
      area('observacao', 'Observação', { rows: 4 }),
    ],
  },
]

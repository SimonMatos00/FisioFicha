import { ESCOLARIDADE, SEXO } from '../../../shared/data/options.js'
import { parseNum } from '../../../shared/utils/format.js'
import { area, checks, col, computed, date, heading, num, radio, select, table, tel, text, when, yesno } from './dsl.js'

function imc(v) {
  const peso = parseNum(v.peso)
  let altura = parseNum(v.altura)
  if (!peso || !altura) return null
  if (altura > 3) altura /= 100 // digitado em cm
  return (peso / (altura * altura)).toFixed(1).replace('.', ',')
}

function pam(v) {
  const pas = parseNum(v.pas)
  const pad = parseNum(v.pad)
  if (!pas || !pad) return null
  return Math.round((pas + 2 * pad) / 3)
}

const SINTOMAS = ['Dispneia', 'Tosse', 'Fadiga', 'Síncope', 'Vertigem', 'Palpitação', 'Edema localizado', 'Formigamento', 'Alteração de cor', 'Chiado no peito', 'Hemoptise']

const ALIMENTOS = ['Carne', 'Peixe', 'Aves', 'Bovino', 'Suíno', 'Sal', 'Gordura', 'Café', 'Chá', 'Água', 'Estimulantes', 'Açucarantes', 'Verduras', 'Frutas']

export default [
  {
    id: 'identificacao',
    part: 'I',
    title: 'Identificação',
    fields: [
      text('nome', 'Nome', { w: 'full' }),
      num('idade', 'Idade', { suffix: 'anos' }),
      date('nascimento', 'Data de nascimento'),
      text('raca', 'Raça', { w: 'third' }),
      radio('sexo', 'Sexo', SEXO),
      tel('telefone', 'Telefone'),
      text('cidade', 'Cidade'),
      select('escolaridade', 'Escolaridade', ESCOLARIDADE),
      text('profissao', 'Profissão'),
    ],
  },
  {
    id: 'queixa',
    part: 'II–III',
    title: 'Queixa principal e HMA',
    fields: [
      area('queixa', 'Queixa principal', { rows: 3 }),
      area('hma', 'HMA — História da moléstia atual', { rows: 7 }),
    ],
  },
  {
    id: 'habitos',
    part: 'IV–V',
    title: 'Fármacos e hábitos de vida',
    fields: [
      radio('farmacos', 'Fármacos', ['Não utiliza', 'Utiliza']),
      area('posologia', 'Quais e a posologia', { rows: 3, showIf: when('farmacos', 'Utiliza') }),
      heading('Tabagismo'),
      yesno('tabagista', 'Tabagista?'),
      text('tabTempo', 'Há quanto tempo?', { showIf: when('tabagista', 'Sim') }),
      num('tabCigarros', 'Cigarros por dia', { showIf: when('tabagista', 'Sim') }),
      yesno('exTabagista', 'Ex-tabagista?', { showIf: when('tabagista', 'Não') }),
      text('tabPeriodo', 'Período de tabagismo', { showIf: when('exTabagista', 'Sim') }),
      text('tabParou', 'Há quanto tempo parou?', { showIf: when('exTabagista', 'Sim') }),
      yesno('fumantePassivo', 'Fumante passivo?'),
      heading('Etilismo'),
      yesno('etilista', 'Etilista?'),
      text('etTempo', 'Há quanto tempo?', { w: 'third', showIf: when('etilista', 'Sim') }),
      text('etFrequencia', 'Frequência', { w: 'third', showIf: when('etilista', 'Sim') }),
      text('etTipo', 'Tipo e quantidade', { w: 'third', showIf: when('etilista', 'Sim') }),
    ],
  },
  {
    id: 'saude',
    part: 'VI',
    title: 'Estado de saúde',
    fields: [
      yesno('dieta', 'Faz algum tipo de dieta alimentar?'),
      text('dietaTipo', 'Qual o tipo?', { w: 'third', showIf: when('dieta', 'Sim') }),
      text('dietaTempo', 'Há quanto tempo?', { w: 'third', showIf: when('dieta', 'Sim') }),
      text('dietaOrientacao', 'Foi orientado por quem?', { w: 'third', showIf: when('dieta', 'Sim') }),
      heading('Hábito alimentar'),
      table('habitoAlimentar', '', [col('quantidade', 'Quantidade'), col('frequencia', 'Frequência')], { rows: ALIMENTOS, rowHeader: 'Alimento' }),
      heading('Atividade física'),
      yesno('atividade', 'Pratica atividade física?'),
      text('afTempo', 'Há quanto tempo?', { showIf: when('atividade', 'Sim') }),
      radio('afFrequencia', 'Frequência', ['1x/semana', '2x/semana', '3x/semana', '3–6x/semana', 'Todos os dias'], { showIf: when('atividade', 'Sim') }),
      text('afDuracao', 'Duração', { showIf: when('atividade', 'Sim') }),
      text('afModalidade', 'Modalidade', { showIf: when('atividade', 'Sim') }),
      radio('afIntensidade', 'Intensidade', ['Leve', 'Moderada', 'Intensa'], { showIf: when('atividade', 'Sim') }),
      text('afControle', 'Como controla a intensidade?', { showIf: when('atividade', 'Sim') }),
      text('afOrientacao', 'Recebeu orientação? De quem?', { showIf: when('atividade', 'Sim') }),
      text('afSintoma', 'Apresentou algum sintoma durante a prática?', { w: 'full', showIf: when('atividade', 'Sim') }),
      text('afJaPraticou', 'Já praticou? Qual e quando?', { w: 'full', showIf: when('atividade', 'Não') }),
    ],
  },
  {
    id: 'hormonal',
    part: 'VI',
    title: 'Estado hormonal e condições',
    fields: [
      checks('hormonal', 'Estado hormonal', ['Menarca', 'Pré-menopausa', 'Menopausa', 'Gestante']),
      num('menarcaIdade', 'Idade na menarca', { suffix: 'anos', showIf: when('hormonal', 'Menarca') }),
      num('premenopausaIdade', 'Idade na pré-menopausa', { suffix: 'anos', showIf: when('hormonal', 'Pré-menopausa') }),
      num('menopausaIdade', 'Idade na menopausa', { suffix: 'anos', showIf: when('hormonal', 'Menopausa') }),
      num('mesGestacional', 'Mês gestacional', { showIf: when('hormonal', 'Gestante') }),
      yesno('reposicaoHormonal', 'Reposição hormonal'),
      yesno('anticoncepcional', 'Anticoncepcionais'),
      text('acTipo', 'Tipo', { w: 'third', showIf: when('anticoncepcional', 'Sim') }),
      text('acTempo', 'Tempo de uso', { w: 'third', showIf: when('anticoncepcional', 'Sim') }),
      text('acReacoes', 'Reações', { w: 'third', showIf: when('anticoncepcional', 'Sim') }),
      radio('estresse', 'Nível de estresse', ['Baixo', 'Moderado', 'Alto']),
      radio('sudorese', 'Sudorese', ['Normal', 'Baixa', 'Excessiva']),
      radio('estadoFisico', 'Estado físico', ['Hígido', 'Cansado', 'Doente']),
      checks('doencas', 'Doenças ou complicações diagnosticadas', ['HAS', 'Angina', 'Arritmia', 'DM', 'IAM', 'ICC', 'Dislipidemia', 'Fadiga excessiva', 'Valvopatias', 'Outras']),
      text('doencasEspecificar', 'Especificar item selecionado', { w: 'full' }),
      yesno('cirurgiaCardiaca', 'Cirurgia cardíaca?'),
      text('cirurgiaQual', 'Qual(is)?', { showIf: when('cirurgiaCardiaca', 'Sim') }),
      text('cirurgiaData', 'Data(s)', { showIf: when('cirurgiaCardiaca', 'Sim') }),
    ],
  },
  {
    id: 'familiar',
    part: 'VII',
    title: 'História familiar',
    description: 'Apresenta antecedentes familiares para as alterações abaixo?',
    fields: [
      table('historiaFamiliar', '', [col('parentesco', 'Parentesco'), col('tempo', 'Há quanto tempo')], {
        rows: ['HAS', 'DM', 'AVE', 'Dislipidemia', 'Obesidade'],
        rowHeader: 'Categoria',
      }),
    ],
  },
  {
    id: 'clinicos',
    part: 'VIII',
    title: 'Dados clínicos',
    description: 'Costuma sentir algum dos sintomas abaixo? Em quais situações? Qual a duração?',
    fields: [
      table('sintomas', '', [col('situacoes', 'Situações'), col('duracao', 'Duração'), col('frequencia', 'Frequência')], { rows: SINTOMAS, rowHeader: 'Sintoma' }),
      heading('Dor no peito (precordial)'),
      yesno('dorPeito', 'Apresenta dor no peito?'),
      text('dorSituacoes', 'Quais situações?', { showIf: when('dorPeito', 'Sim') }),
      text('dorTipo', 'Tipo da dor', { showIf: when('dorPeito', 'Sim') }),
      text('dorLocal', 'Localização / irradiação', { showIf: when('dorPeito', 'Sim') }),
      text('dorFrequencia', 'Frequência / duração / intensidade', { showIf: when('dorPeito', 'Sim') }),
      text('dorAlivio', 'Situação de alívio / de piora', { w: 'full', showIf: when('dorPeito', 'Sim') }),
    ],
  },
  {
    id: 'exames',
    part: 'IX–XI',
    title: 'Exames',
    fields: [
      checks('complementares', 'Exames complementares', ['Tomografia', 'Cintilografia', 'Ecocardiograma', 'ECG', 'Ressonância magnética', 'Cateterismo', 'RX tórax', 'Outros']),
      text('complementaresOutros', 'Outros exames complementares', { w: 'full', showIf: when('complementares', 'Outros') }),
      checks('laboratoriais', 'Exames laboratoriais', ['Triglicerídeos', 'Hemograma', 'Colesterol total', 'Colesterol fracionado', 'Glicemia', 'Outros']),
      text('laboratoriaisOutros', 'Outros exames laboratoriais', { w: 'full', showIf: when('laboratoriais', 'Outros') }),
      area('laboratoriaisResultados', 'Resultados', { rows: 3, hint: 'Anexe os laudos na aba Vídeos e imagens.' }),
      radio('ergometrico', 'Teste ergométrico', ['Não', 'Sim'], { w: 'half' }),
      text('ergometricoDiag', 'Diagnóstico do teste', { showIf: when('ergometrico', 'Sim') }),
    ],
  },
  {
    id: 'exameFisico',
    title: 'Exame físico',
    fields: [
      area('ictusInspecao', 'Inspeção do ictus', { rows: 2 }),
      area('ictusPalpacao', 'Palpação do ictus (presença, desvios e relação com o pulso carotídeo)', { rows: 2 }),
      area('auscultaCardiaca', 'Ausculta cardíaca (bulhas, sons patológicos)', { rows: 2 }),
      area('pulsos', 'Pulsos (amplitude, simetria, regiões)', { rows: 2 }),
      num('pvc', 'Pressão venosa central (indireta)', { suffix: 'cmH₂O', w: 'half' }),
      area('auscultaPulmonar', 'Ausculta pulmonar (murmúrio vesicular, sons patológicos)', { rows: 2 }),
      radio('tosse', 'Tosse', ['Ausente', 'Úmida', 'Seca']),
    ],
  },
  {
    id: 'sinais',
    title: 'Sinais vitais',
    fields: [
      num('fc', 'FC', { suffix: 'bpm' }),
      num('fr', 'FR', { suffix: 'ipm' }),
      num('cc', 'Circunferência da cintura', { suffix: 'cm' }),
      num('altura', 'Altura', { suffix: 'm' }),
      num('peso', 'Peso', { suffix: 'kg' }),
      computed('imc', 'IMC (calculado)', imc, { suffix: 'kg/m²' }),
      num('pas', 'PAS', { suffix: 'mmHg' }),
      num('pad', 'PAD', { suffix: 'mmHg' }),
      computed('pam', 'PAM (calculada)', pam, { suffix: 'mmHg', hint: 'PAM = (PAS + 2 × PAD) / 3' }),
      num('rcq', 'RCQ'),
      num('glicemia', 'Glicemia', { suffix: 'mg/dL' }),
      num('spo2', 'Saturação de O₂', { suffix: '%' }),
      area('sinaisObs', 'Observações', { rows: 2 }),
      area('inspecaoCutanea', 'Inspeção cutânea (edema, coloração)', { rows: 2 }),
      area('avaliacaoOrtopedica', 'Avaliação ortopédica', { rows: 3 }),
      area('obsFinal', 'Observações gerais', { rows: 3 }),
    ],
  },
]

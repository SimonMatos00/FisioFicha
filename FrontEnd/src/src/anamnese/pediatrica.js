import { area, col, computed, date, grid, heading, info, items, num, radio, table, tel, text, yesno } from './dsl.js'

const GMFM_LEGEND = info('Pontuação GMFM', [
  '0 = não inicia',
  '1 = inicia',
  '2 = completa parcialmente',
  '3 = completa',
  'NT = não testado',
])

const DIM_A = items([
  [1, 'SUP: cabeça na linha média, vira a cabeça com membros simétricos'],
  [2, 'SUP: traz as mãos para a linha média, dedos uns com os outros'],
  [3, 'SUP: alcança com o braço direito, mão cruza a linha média'],
  [4, 'SUP: alcança com o braço esquerdo, mão cruza a linha média em direção ao brinquedo'],
  [5, 'SUP: rola para a posição prona sobre o lado direito'],
  [6, 'SUP: rola para a posição prona sobre o lado esquerdo'],
  [7, 'PR: rola para a posição supina sobre o lado direito'],
  [8, 'PR: rola para a posição supina sobre o lado esquerdo'],
  [9, 'PR: pivoteia 90° para a direita usando os membros'],
  [10, 'PR: pivoteia 90° para a esquerda usando os membros'],
  [11, 'SUP: mãos seguras pelo avaliador, puxa-se para sentar com controle de cabeça'],
  // TODO: completar a descrição dos itens 12–17 conforme a ficha impressa
  [12, 'Item 12 — deitar e rolar (descrição a completar)'],
  [13, 'Item 13 — deitar e rolar (descrição a completar)'],
  [14, 'Item 14 — deitar e rolar (descrição a completar)'],
  [15, 'Item 15 — deitar e rolar (descrição a completar)'],
  [16, 'Item 16 — deitar e rolar (descrição a completar)'],
  [17, 'Item 17 — deitar e rolar (descrição a completar)'],
])

const DIM_B = items([
  [18, 'Sentado sobre o tatame com os pés para a frente, atinge 4 apoios sobre o lado direito'],
  [19, 'Sentado sobre o tatame, pivoteia 90° sem auxílio dos braços'],
  [20, 'Sentado no banco, mantém braços e pés livres por 10 seg'],
  [21, 'Em pé: atinge a posição sentada em um banco pequeno'],
])

const DIM_C = items([
  [22, '4 apoios: mantém o peso sobre as mãos e joelhos por 10 seg'],
  [23, '4 apoios: atinge a posição sentada com os braços livres'],
  [24, 'PR: atinge 4 apoios, peso sobre as mãos e joelhos'],
  [25, '4 apoios: avança o braço direito para a frente, mão acima do nível do ombro'],
  [26, '4 apoios: avança o braço esquerdo para a frente, mão acima do nível do ombro'],
  [27, '4 apoios: sobe 4 degraus engatinhando sobre mãos e joelhos/pés'],
  [28, '4 apoios: desce 4 degraus engatinhando para trás sobre mãos e joelhos/pés'],
  [29, 'Sentado no tatame, atinge a posição ajoelhada usando os braços, mantém braços livres por 10 seg'],
])

const DIM_D = items([
  [30, 'No chão: puxa-se para a posição em pé apoiado em um banco grande'],
  [31, 'Em pé: mantém os braços livres por 3 seg'],
  [32, 'Em pé: mantém os braços livres por 20 seg'],
  [33, 'Em pé: abaixa-se com controle para sentar no chão, braços livres'],
  [34, 'Em pé: agacha-se e mantém braços livres'],
  [35, 'Em pé: pega um objeto no chão, braços livres, e retorna à posição em pé'],
])

const DIM_E = items([
  [36, 'Em pé, segurando com as duas mãos em um banco grande, anda de lado 5 passos para a direita'],
  [37, 'Em pé, segurando com as duas mãos, anda de lado 5 passos para a esquerda'],
  [38, 'Em pé, com as duas mãos seguras, anda 10 passos para a frente'],
  [39, 'Em pé, com uma mão segura, anda 10 passos para a frente'],
  [40, 'Em pé: chuta a bola com o pé direito'],
  [41, 'Em pé: chuta a bola com o pé esquerdo'],
  [42, 'Em pé: sobe a bola com o pé esquerdo'],
  [43, 'Em pé: desce 4 degraus, alternando os pés'],
])

const DIMENSIONS = { gmfmA: DIM_A, gmfmB: DIM_B, gmfmC: DIM_C, gmfmD: DIM_D, gmfmE: DIM_E }

// Escore total = média dos percentuais das dimensões avaliadas
function gmfmTotal(v) {
  const pcts = Object.entries(DIMENSIONS)
    .filter(([id]) => v[id] && Object.keys(v[id]).length)
    .map(([id, list]) => {
      const sum = list.reduce((s, it) => {
        const x = v[id][it.n]
        return s + (x && x !== 'NT' ? Number(x) : 0)
      }, 0)
      return (sum / (list.length * 3)) * 100
    })
  if (!pcts.length) return null
  return `${(pcts.reduce((a, b) => a + b, 0) / pcts.length).toFixed(1).replace('.', ',')}%`
}

const BF = [col('descricao', 'Descrição'), col('codigo', 'Código'), col('barreira', 'Barreira', 'check'), col('facilitador', 'Facilitador', 'check')]

const QUESTIONS = [
  'O que trouxe vocês aqui? O que levou a buscar a fisioterapia? Qual a principal queixa?',
  'Já fez fisioterapia antes? Há quanto tempo possui este sintoma?',
  'O sintoma ocorre todos os dias? Em quais situações ele se apresenta?',
  'Qual a frequência desses episódios? Há algum período de maior intensidade?',
  'Existe alguma situação que não consegue realizar? Quais as maiores dificuldades no dia a dia?',
  'Onde a criança fica na maior parte do tempo? Qual a maior dificuldade no cuidado diário?',
  'Possui uso de drogas?',
  'Como é a alimentação dela?',
  'Tem crises ou convulsões?',
  'Faz ou já fez uso de medicamentos? Quais? Com que frequência?',
  'Como é o sono? Consegue se cuidar? Quais são as suas necessidades pessoais?',
  'Vai à escola ou tem algum acompanhamento? Como se locomove em casa (andador, carrinho etc.)?',
  'Tem contato frequente com outras crianças? Possui um grupo de amigos?',
  'O que você percebe que ela mais gosta de fazer? (brincar, ver TV, brinquedos, banho)',
  'O que poderia melhorar a vida dela? Você acha que ela poderia brincar com objetos, escrever, se vestir?',
  'Como foi o parto? Teve alguma complicação?',
  'Já ficou internada alguma vez? Sabe qual foi o índice de Apgar ao nascer?',
  'Já fez alguma cirurgia ou tem indicação cirúrgica?',
  'Já teve outras doenças?',
  'Quais vacinas já tomou?',
  'Como você percebeu o atraso/dificuldade para andar ou engatinhar?',
  'Lembra quando começou o desenvolvimento? (percebeu atraso em relação a outras crianças para rolar, andar...)',
  'Houve alguma dificuldade na amamentação?',
  'Precisou de algum exame pré-natal (cardíaco)? Teve alguma intercorrência?',
]

export default [
  {
    id: 'contexto',
    part: 'Parte I',
    title: 'Contexto da criança',
    fields: [
      text('nome', 'Nome do(a) usuário(a)', { w: 'full' }),
      date('dataAvaliacao', 'Data da avaliação'),
      date('nascimento', 'Data de nascimento'),
      num('idade', 'Idade', { suffix: 'anos' }),
      text('filiacao', 'Pai / Mãe / Filiação', { w: 'full' }),
      tel('telefone', 'Telefone'),
      text('profissao', 'Profissão dos responsáveis'),
      area('qp', 'QP / HDA — Queixa principal e história da doença atual', { rows: 4 }),
      text('condicao', 'Condição de saúde (CID, se houver)', { w: 'full' }),
      yesno('escola', 'Frequenta escola?'),
      area('resultados', 'Resultados esperados em outros locais / quais', { rows: 2 }),
    ],
  },
  {
    id: 'perguntas',
    part: 'Parte I',
    title: 'Perguntas de contexto',
    description: 'Registre as respostas da família com as palavras dela sempre que possível.',
    fields: QUESTIONS.map((q, i) => area(`q${i + 1}`, `${i + 1}. ${q}`, { rows: 2 })),
  },
  {
    id: 'cif',
    part: 'Parte II',
    title: 'Domínios da funcionalidade (CIF)',
    fields: [
      heading('Necessidades e dificuldades mais relevantes', 'Trazidas pela pessoa ou pela família'),
      area('necessidade1', 'Necessidade 1', { rows: 2 }),
      area('necessidade2', 'Necessidade 2', { rows: 2 }),
      area('necessidade3', 'Necessidade 3', { rows: 2 }),
      heading('Estrutura do corpo', 'Partes anatômicas: órgãos, membros e seus componentes'),
      table('estruturaCorpo', '', [col('descricao', 'Descrição'), col('codigo', 'Código Q')]),
      heading('Funções do corpo', 'Funções fisiológicas dos sistemas orgânicos, incluindo funções psicológicas'),
      table('funcoesCorpo', '', [col('descricao', 'Descrição'), col('codigo', 'Código/Q')]),
      heading('Atividade e participação', 'Limitações em atividades ou restrições na participação no contexto social'),
      table('atividadeParticipacao', '', [col('descricao', 'Descrição'), col('codigo', 'Código'), col('capacidade', 'Capacidade'), col('desempenho', 'Desempenho')]),
      heading('Fatores pessoais', 'Aspectos da pessoa'),
      table('fatoresPessoais', '', BF),
      heading('Fatores ambientais', 'Aspectos externos: barreiras (−) ou facilitadores (+)'),
      table('fatoresAmbientais', '', BF),
      heading('Fatores contextuais'),
      table('fatoresContextuais', '', BF),
    ],
  },
  {
    id: 'exame',
    part: 'Parte II',
    title: 'Exame físico',
    fields: [
      heading('Inspeção'),
      area('estatica', 'Estática', { rows: 2 }),
      area('formatoTorax', 'Formato do tórax', { rows: 2 }),
      area('deformidades', 'Deformidades no corpo / encurtamentos', { rows: 2 }),
      heading('Palpação'),
      area('tonus', 'Tônus muscular (palpação / movimentação passiva)', { rows: 2 }),
      area('ausculta', 'Ausculta anterior e posterior (tipos de ruídos)', { rows: 2 }),
      area('regioes', 'Crânio / face / olhos / orelhas / nariz / boca e garganta / pescoço / tórax', { rows: 2 }),
      heading('Dinâmico'),
      area('din1', '1. Expansibilidade de tórax / ritmo / simetria', { rows: 2 }),
      area('din2', '2. Apresenta dificuldades respiratórias?', { rows: 2 }),
      area('din3', '3. Movimentos, postura e alinhamento da coluna', { rows: 2 }),
      area('din4', '4. Eixos de flexão, extensão, adução, abdução, rotação e inclinação (ativo/passivo)', { rows: 2 }),
      area('din5', '5. Tentar colocar para sentar / rolar', { rows: 2 }),
      area('din6', '6. Linha média (em prono)', { rows: 2 }),
      area('din7', '7. Marcha (dificuldades / equilíbrio)', { rows: 2 }),
    ],
  },
  {
    id: 'orteses',
    title: 'Órteses e dispositivos',
    fields: [
      text('ortesesTipo', 'Tipo e período de uso', { w: 'full' }),
      radio('dispositivoLocomocao', 'Dispositivo de locomoção', ['Andador / Muletas', 'Cadeira de rodas', 'Nenhum']),
      yesno('esfincter', 'Controle de esfíncter'),
      yesno('cadeiraBanho', 'Cadeira de banho'),
      yesno('equipComunicacao', 'Equipamento de comunicação'),
      yesno('dispositivoSentar', 'Dispositivo para sentar'),
      area('ortesesComentarios', 'Comentários', { rows: 3 }),
    ],
  },
  {
    id: 'gmfmA',
    part: 'GMFM',
    title: 'A · Deitar e rolar',
    description: 'Medida da Função Motora Grossa — itens 1 a 17.',
    fields: [GMFM_LEGEND, grid('gmfmA', '', DIM_A, { totalLabel: 'dimensão A' })],
  },
  {
    id: 'gmfmB',
    part: 'GMFM',
    title: 'B · Sentar',
    description: 'Itens 18 a 21.',
    fields: [GMFM_LEGEND, grid('gmfmB', '', DIM_B, { totalLabel: 'dimensão B' })],
  },
  {
    id: 'gmfmC',
    part: 'GMFM',
    title: 'C · Engatinhar e ajoelhar',
    description: 'Itens 22 a 29.',
    fields: [GMFM_LEGEND, grid('gmfmC', '', DIM_C, { totalLabel: 'dimensão C' })],
  },
  {
    id: 'gmfmD',
    part: 'GMFM',
    title: 'D · Em pé',
    description: 'Itens 30 a 35.',
    fields: [GMFM_LEGEND, grid('gmfmD', '', DIM_D, { totalLabel: 'dimensão D' })],
  },
  {
    id: 'gmfmE',
    part: 'GMFM',
    title: 'E · Andar, correr e pular',
    description: 'Itens 36 a 43.',
    fields: [
      GMFM_LEGEND,
      grid('gmfmE', '', DIM_E, { totalLabel: 'dimensão E' }),
      computed('gmfmTotal', 'Escore total GMFM (média das dimensões)', gmfmTotal, { w: 'half' }),
    ],
  },
  {
    id: 'diagnostico',
    title: 'Diagnóstico e objetivos',
    fields: [
      area('diagnostico', 'Diagnóstico fisioterapêutico', { rows: 4 }),
      heading(
        'Pactuação dos objetivos para intervenção',
        'Inclua objetivos de estrutura e função do corpo, atividades e participação, fatores ambientais e pessoais.',
      ),
      table('objetivos', '', [col('objetivo', 'Objetivo'), col('responsaveis', 'Responsáveis'), col('prazo', 'Prazo')]),
    ],
  },
]

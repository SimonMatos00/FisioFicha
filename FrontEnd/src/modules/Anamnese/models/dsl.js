// Pequena "linguagem" para descrever os formulários de anamnese.
// Cada campo vira um objeto { type, id, label, ... } renderizado por FormField.
// Larguras (w): 'full' | 'half' | 'third'.

export const text = (id, label, o = {}) => ({ type: 'text', id, label, w: 'half', ...o })
export const area = (id, label, o = {}) => ({ type: 'textarea', id, label, w: 'full', ...o })
export const date = (id, label, o = {}) => ({ type: 'date', id, label, w: 'third', ...o })
export const num = (id, label, o = {}) => ({ type: 'number', id, label, w: 'third', ...o })
export const tel = (id, label, o = {}) => ({ type: 'tel', id, label, w: 'half', ...o })
export const select = (id, label, options, o = {}) => ({ type: 'select', id, label, options, w: 'half', ...o })
export const radio = (id, label, options, o = {}) => ({ type: 'radio', id, label, options, w: 'full', ...o })
export const checks = (id, label, options, o = {}) => ({ type: 'checks', id, label, options, w: 'full', ...o })
export const yesno = (id, label, o = {}) => radio(id, label, ['Sim', 'Não'], { w: 'half', ...o })
export const heading = (label, hint) => ({ type: 'heading', label, hint })
export const info = (label, items) => ({ type: 'info', label, items })

// Tabela: com o.rows (rótulos fixos) ou dinâmica (o fisioterapeuta adiciona linhas).
// Colunas: { key, label, type?: 'text' | 'check' }
export const table = (id, label, columns, o = {}) => ({ type: 'table', id, label, columns, ...o })
export const col = (key, label, type = 'text') => ({ key, label, type })

// Grade de pontuação item a item (ex.: GMFM)
export const GMFM_SCALE = ['0', '1', '2', '3', 'NT']
export const grid = (id, label, items, o = {}) => ({ type: 'scoregrid', id, label, items, scale: GMFM_SCALE, ...o })
export const items = (list) => list.map(([n, label]) => ({ n, label }))

// Matriz: para cada linha, escolhe uma opção (opcionalmente por lado: D/E, repouso/teste...)
export const matrix = (id, label, rows, options, o = {}) => ({ type: 'matrix', id, label, rows, options, ...o })

// Escala com descrição por opção (Oxford, Borg)
export const scale = (id, label, options, o = {}) => ({ type: 'scale', id, label, options, ...o })

export const computed = (id, label, compute, o = {}) => ({ type: 'computed', id, label, compute, w: 'third', ...o })

// Condição de exibição: mostra o campo quando outro campo tem (ou inclui) o valor
export const when = (id, value) => (v) => (Array.isArray(v[id]) ? v[id].includes(value) : v[id] === value)

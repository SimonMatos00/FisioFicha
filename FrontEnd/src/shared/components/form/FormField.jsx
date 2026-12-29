import Icon from '../ui/Icon.jsx'
import ChoiceGroup from './ChoiceGroup.jsx'

function Wrap({ field, htmlFor, children }) {
  const Label = htmlFor ? 'label' : 'span'
  return (
    <div className={`field field--${field.w ?? 'full'}`}>
      {field.label && (
        <Label className="field__label" htmlFor={htmlFor}>
          {field.label}
        </Label>
      )}
      {children}
      {field.hint && <p className="field__hint">{field.hint}</p>}
    </div>
  )
}

function TextInput({ id, field, value, onChange }) {
  const numeric = field.type === 'number'
  return (
    <div className="input-wrap">
      <input
        id={id}
        className="input"
        type={field.type === 'date' ? 'date' : field.type === 'tel' ? 'tel' : 'text'}
        inputMode={numeric ? 'decimal' : undefined}
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        style={field.suffix ? { paddingRight: `${field.suffix.length * 8 + 24}px` } : undefined}
      />
      {field.suffix && <span className="input-suffix">{field.suffix}</span>}
    </div>
  )
}

function TableField({ field, value, onChange }) {
  const { columns, rows } = field
  const fixed = Array.isArray(rows)
  const data = fixed ? (value ?? {}) : value?.length ? value : [{}]
  const list = fixed ? rows.map((label, i) => ({ label, cells: data[i] ?? {} })) : data.map((cells) => ({ label: null, cells }))

  const setCell = (i, key, v) => {
    if (fixed) onChange({ ...data, [i]: { ...(data[i] ?? {}), [key]: v } })
    else onChange(data.map((r, j) => (j === i ? { ...r, [key]: v } : r)))
  }

  const template = [
    fixed ? 'minmax(130px, 1fr)' : null,
    ...columns.map((c) => (c.type === 'check' ? '104px' : 'minmax(120px, 1.4fr)')),
    fixed ? null : '44px',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className="dtable" style={{ '--cols': template }}>
      <div className="dtable__head" aria-hidden="true">
        {fixed && <span>{field.rowHeader ?? ''}</span>}
        {columns.map((c) => (
          <span key={c.key}>{c.label}</span>
        ))}
        {!fixed && <span />}
      </div>
      {list.map((row, i) => (
        <div className="dtable__row" key={i}>
          {fixed ? <div className="dtable__rowlabel">{row.label}</div> : <div className="dtable__rownum">Linha {i + 1}</div>}
          {columns.map((c) => {
            const aria = `${row.label ?? `Linha ${i + 1}`} — ${c.label}`
            return (
              <div className={`dtable__cell ${c.type === 'check' ? 'dtable__cell--check' : ''}`} key={c.key}>
                <span className="dtable__celllabel">{c.label}</span>
                {c.type === 'check' ? (
                  <button
                    type="button"
                    className={`toggle ${row.cells[c.key] ? 'is-on' : ''}`}
                    aria-pressed={!!row.cells[c.key]}
                    aria-label={aria}
                    onClick={() => setCell(i, c.key, !row.cells[c.key])}
                  >
                    {row.cells[c.key] ? <Icon name="check" size={18} stroke={3} /> : 'Não'}
                  </button>
                ) : (
                  <input className="input input--sm" value={row.cells[c.key] ?? ''} onChange={(e) => setCell(i, c.key, e.target.value)} aria-label={aria} />
                )}
              </div>
            )
          })}
          {!fixed && (
            <button
              type="button"
              className="icon-btn icon-btn--danger dtable__remove"
              onClick={() => onChange(data.filter((_, j) => j !== i))}
              aria-label={`Remover linha ${i + 1}`}
              disabled={data.length === 1}
            >
              <Icon name="trash" size={18} />
            </button>
          )}
        </div>
      ))}
      {!fixed && (
        <div className="dtable__foot">
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => onChange([...data, {}])}>
            <Icon name="plus" size={16} /> Adicionar linha
          </button>
        </div>
      )}
    </div>
  )
}

function ScoreGrid({ field, value = {}, onChange }) {
  const max = Math.max(...field.scale.map(Number).filter((n) => !Number.isNaN(n)))
  const total = field.items.reduce((s, it) => {
    const v = value[it.n]
    return s + (v && v !== 'NT' ? Number(v) : 0)
  }, 0)
  const answered = field.items.filter((it) => value[it.n]).length

  return (
    <div className="scoregrid">
      {field.items.map((it) => (
        <div className={`scoregrid__row ${value[it.n] ? 'is-answered' : ''}`} key={it.n}>
          <span className="scoregrid__n">{it.n}</span>
          <p className="scoregrid__label">{it.label}</p>
          <ChoiceGroup options={field.scale} value={value[it.n]} onChange={(v) => onChange({ ...value, [it.n]: v })} variant="seg" label={`Item ${it.n}`} />
        </div>
      ))}
      <div className="scoregrid__total">
        <span>
          Total da {field.totalLabel}
          <small>
            {answered} de {field.items.length} itens pontuados
          </small>
        </span>
        <strong>
          {total}
          <small> / {field.items.length * max}</small>
        </strong>
      </div>
    </div>
  )
}

function MatrixField({ field, value = {}, onChange }) {
  const { rows, options, sides } = field
  const set = (row, side, v) => onChange({ ...value, [row]: sides ? { ...(value[row] ?? {}), [side]: v } : v })

  return (
    <div className={`matrix ${field.compact ? 'matrix--compact' : ''}`}>
      {rows.map((row) => (
        <div className="matrix__row" key={row}>
          <div className="matrix__label">{row}</div>
          <div className="matrix__sides">
            {sides ? (
              sides.map((side) => (
                <div className="matrix__side" key={side}>
                  <span className="matrix__sidelabel">{side}</span>
                  <ChoiceGroup options={options} value={value[row]?.[side]} onChange={(v) => set(row, side, v)} variant="seg" label={`${row} — ${side}`} />
                </div>
              ))
            ) : (
              <ChoiceGroup options={options} value={value[row]} onChange={(v) => set(row, null, v)} variant="seg" label={row} />
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

function ScaleField({ field, value, onChange }) {
  return (
    <div className={`scale scale--${field.layout ?? 'list'}`} role="radiogroup" aria-label={field.label}>
      {field.options.map((o) => {
        const on = value === o.value
        return (
          <button type="button" key={o.value} role="radio" aria-checked={on} className={`scale__opt ${on ? 'is-on' : ''}`} onClick={() => onChange(on ? '' : o.value)}>
            <span className="scale__value">{o.value}</span>
            {(o.label || o.desc) && (
              <span className="scale__text">
                {o.label && <strong>{o.label}</strong>}
                {o.desc && <span>{o.desc}</span>}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}

export default function FormField({ field, values, onChange }) {
  if (field.showIf && !field.showIf(values)) return null
  const value = field.id ? values[field.id] : undefined
  const set = (v) => onChange(field.id, v)
  const inputId = `f-${field.id}`

  switch (field.type) {
    case 'heading':
      return (
        <div className="field field--full form-heading">
          <h4>{field.label}</h4>
          {field.hint && <p className="muted">{field.hint}</p>}
        </div>
      )
    case 'info':
      return (
        <div className="field field--full info-box">
          <strong>{field.label}</strong>
          <ul>
            {field.items.map((it) => (
              <li key={it}>{it}</li>
            ))}
          </ul>
        </div>
      )
    case 'text':
    case 'number':
    case 'date':
    case 'tel':
      return (
        <Wrap field={field} htmlFor={inputId}>
          <TextInput id={inputId} field={field} value={value} onChange={set} />
        </Wrap>
      )
    case 'textarea':
      return (
        <Wrap field={field} htmlFor={inputId}>
          <textarea id={inputId} className="textarea" rows={field.rows ?? 3} value={value ?? ''} onChange={(e) => set(e.target.value)} />
        </Wrap>
      )
    case 'select':
      return (
        <Wrap field={field} htmlFor={inputId}>
          <select id={inputId} className="select" value={value ?? ''} onChange={(e) => set(e.target.value)}>
            <option value="">Selecione…</option>
            {field.options.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Wrap>
      )
    case 'radio':
    case 'checks':
      return (
        <Wrap field={field}>
          <ChoiceGroup options={field.options} value={value} onChange={set} multiple={field.type === 'checks'} label={field.label} />
        </Wrap>
      )
    case 'table':
      return (
        <Wrap field={field}>
          <TableField field={field} value={value} onChange={set} />
        </Wrap>
      )
    case 'scoregrid':
      return (
        <Wrap field={field}>
          <ScoreGrid field={field} value={value} onChange={set} />
        </Wrap>
      )
    case 'matrix':
      return (
        <Wrap field={field}>
          <MatrixField field={field} value={value} onChange={set} />
        </Wrap>
      )
    case 'scale':
      return (
        <Wrap field={field}>
          <ScaleField field={field} value={value} onChange={set} />
        </Wrap>
      )
    case 'computed': {
      const result = field.compute(values)
      return (
        <Wrap field={field}>
          <output className="computed">
            {result ?? '—'}
            {result !== null && result !== undefined && field.suffix && <small>{field.suffix}</small>}
          </output>
        </Wrap>
      )
    }
    default:
      return null
  }
}

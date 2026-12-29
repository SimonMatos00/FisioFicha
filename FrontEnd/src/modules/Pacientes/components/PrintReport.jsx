import { getAnamneseType } from '../../Anamnese/models/index.js'
import { APP_NAME } from '../../../config.js'
import { useAuth } from '../../Auth/context/AuthContext.jsx'
import { calcAge, formatDate, formatDateTime, isFilled } from '../../../shared/utils/format.js'

// Converte o valor de um campo da anamnese em algo legível no PDF.
function renderValue(field, value, values) {
  switch (field.type) {
    case 'date':
      return formatDate(value)
    case 'checks':
      return value.join(', ')
    case 'computed': {
      const r = field.compute(values)
      return r === null || r === undefined ? null : `${r}${field.suffix ? ` ${field.suffix}` : ''}`
    }
    case 'table': {
      const fixed = Array.isArray(field.rows)
      const rows = fixed ? field.rows.map((label, i) => ({ label, cells: value[i] ?? {} })) : value.map((cells, i) => ({ label: `${i + 1}`, cells }))
      const filled = rows.filter((r) => isFilled(r.cells))
      if (!filled.length) return null
      return (
        <table>
          <thead>
            <tr>
              <th>{field.rowHeader ?? '#'}</th>
              {field.columns.map((c) => (
                <th key={c.key}>{c.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filled.map((r) => (
              <tr key={r.label}>
                <td>{r.label}</td>
                {field.columns.map((c) => (
                  <td key={c.key}>{c.type === 'check' ? (r.cells[c.key] ? 'Sim' : '') : r.cells[c.key]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )
    }
    case 'scoregrid': {
      const total = field.items.reduce((s, it) => s + (value[it.n] && value[it.n] !== 'NT' ? Number(value[it.n]) : 0), 0)
      return (
        <table>
          <tbody>
            {field.items
              .filter((it) => value[it.n])
              .map((it) => (
                <tr key={it.n}>
                  <td>{it.n}</td>
                  <td>{it.label}</td>
                  <td>{value[it.n]}</td>
                </tr>
              ))}
            <tr>
              <td colSpan={2}>
                <strong>Total da {field.totalLabel}</strong>
              </td>
              <td>
                <strong>{total}</strong>
              </td>
            </tr>
          </tbody>
        </table>
      )
    }
    case 'matrix':
      return (
        <table>
          <tbody>
            {field.rows
              .filter((r) => isFilled(value[r]))
              .map((r) => (
                <tr key={r}>
                  <td>{r}</td>
                  <td>
                    {field.sides
                      ? field.sides
                          .filter((s) => value[r]?.[s])
                          .map((s) => `${s}: ${value[r][s]}`)
                          .join(' · ')
                      : value[r]}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      )
    case 'scale': {
      const opt = field.options.find((o) => o.value === value)
      return opt?.label ? `${value} — ${opt.label}` : value
    }
    default:
      return String(value)
  }
}

function AnamneseReport({ type, values }) {
  return type.sections.map((section) => {
    const rows = section.fields
      .filter((f) => f.id && (f.type === 'computed' || isFilled(values[f.id])))
      .map((f) => [f, renderValue(f, values[f.id], values)])
      .filter(([, v]) => v !== null && v !== undefined && v !== '')
    if (!rows.length) return null
    return (
      <section key={section.id} className="report__block">
        <h3>{section.title}</h3>
        <dl>
          {rows.map(([f, v]) => (
            <div key={f.id} className={typeof v === 'string' ? 'report__pair' : 'report__wide'}>
              {f.label && <dt>{f.label}</dt>}
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>
    )
  })
}

export default function PrintReport({ patient }) {
  const { user } = useAuth()
  const type = getAnamneseType(patient.anamneseTipo)
  const values = patient.anamneses?.[patient.anamneseTipo] ?? {}
  const age = calcAge(patient.nascimento)
  const byDate = (list) => [...(list ?? [])].sort((a, b) => b.data.localeCompare(a.data))

  const dados = [
    ['Nascimento', patient.nascimento && `${formatDate(patient.nascimento)}${age !== null ? ` (${age} anos)` : ''}`],
    ['Sexo', patient.sexo],
    ['CPF', patient.cpf],
    ['Telefone', patient.telefone],
    ['Endereço', [patient.endereco, patient.cidade, patient.estado].filter(Boolean).join(', ')],
    ['Profissão', patient.profissao],
    ['Escolaridade', patient.escolaridade],
    ['Estado civil', patient.estadoCivil],
    ['Observações', patient.observacoes],
  ].filter(([, v]) => v)

  return (
    <div className="print-only report">
      <header className="report__head">
        <div>
          <strong>{APP_NAME}</strong>
          <span>
            {user.nome} · CREFITO {user.crefito}
          </span>
        </div>
        <span>Gerado em {formatDateTime(new Date().toISOString())}</span>
      </header>

      <h1>{patient.nome}</h1>
      <section className="report__block">
        <h2>Dados do paciente</h2>
        <dl>
          {dados.map(([k, v]) => (
            <div key={k} className="report__pair">
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {type && (
        <>
          <h2>Anamnese — {type.label}</h2>
          <AnamneseReport type={type} values={values} />
        </>
      )}

      {patient.evolucoes?.length > 0 && (
        <section className="report__block">
          <h2>Ficha de evolução</h2>
          {byDate(patient.evolucoes).map((e) => (
            <div key={e.id} className="report__entry">
              <strong>
                {formatDate(e.data)}
                {e.eva ? ` · EVA ${e.eva}` : ''}
              </strong>
              <p>{e.texto}</p>
            </div>
          ))}
        </section>
      )}

      {patient.sessoes?.length > 0 && (
        <section className="report__block">
          <h2>Registro de sessões</h2>
          {byDate(patient.sessoes).map((s) => (
            <div key={s.id} className="report__entry">
              <strong>{formatDate(s.data)}</strong>
              <p>{s.descricao}</p>
              {s.observacoes && <p>Obs.: {s.observacoes}</p>}
            </div>
          ))}
        </section>
      )}

      {patient.midias?.length > 0 && (
        <section className="report__block">
          <h2>Vídeos e imagens</h2>
          <ul>
            {patient.midias.map((m) => (
              <li key={m.id}>
                {m.tipo === 'video' ? 'Vídeo' : 'Foto'}: {m.nome} ({formatDate(m.data)})
              </li>
            ))}
          </ul>
        </section>
      )}

      {patient.comentarios?.length > 0 && (
        <section className="report__block">
          <h2>Comentários</h2>
          {byDate(patient.comentarios).map((c) => (
            <div key={c.id} className="report__entry">
              <strong>{formatDateTime(c.data)}</strong>
              <p>{c.texto}</p>
            </div>
          ))}
        </section>
      )}

      <footer className="report__foot">
        Documento confidencial — contém dados pessoais sensíveis de saúde protegidos pela LGPD (Lei 13.709/2018).
      </footer>
    </div>
  )
}

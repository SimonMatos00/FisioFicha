import { useState } from 'react'
import ChoiceGroup from '../../../shared/components/form/ChoiceGroup.jsx'
import Icon from '../../../shared/components/ui/Icon.jsx'
import { usePatients } from '../context/PatientsContext.jsx'
import { useToast } from '../../../shared/context/ToastContext.jsx'
import { formatDate, todayISO } from '../../../shared/utils/format.js'

const EVA = Array.from({ length: 11 }, (_, i) => String(i))

export default function EvolucaoTab({ patient }) {
  const { addItem, removeItem } = usePatients()
  const toast = useToast()
  const [data, setData] = useState(todayISO())
  const [eva, setEva] = useState('')
  const [texto, setTexto] = useState('')

  const entries = [...(patient.evolucoes ?? [])].sort((a, b) => b.data.localeCompare(a.data))

  const submit = (e) => {
    e.preventDefault()
    if (!texto.trim()) return
    addItem(patient.id, 'evolucoes', { data, eva, texto: texto.trim() })
    setTexto('')
    setEva('')
    toast('Evolução registrada')
  }

  const remove = (id) => {
    if (window.confirm('Excluir este registro de evolução?')) removeItem(patient.id, 'evolucoes', id)
  }

  return (
    <div className="stack">
      <form className="card" onSubmit={submit}>
        <h2 className="section-title">Nova evolução</h2>
        <div className="form-grid">
          <div className="field field--half">
            <label className="field__label" htmlFor="ev-data">
              Data
            </label>
            <input id="ev-data" type="date" className="input" value={data} onChange={(e) => setData(e.target.value)} />
          </div>
          <div className="field">
            <span className="field__label">Dor (EVA 0–10) — opcional</span>
            <ChoiceGroup options={EVA} value={eva} onChange={setEva} variant="seg" label="Escala visual analógica de dor" />
          </div>
          <div className="field">
            <label className="field__label" htmlFor="ev-texto">
              Evolução do paciente
            </label>
            <textarea id="ev-texto" className="textarea" rows={5} placeholder="Como o paciente evoluiu desde o último registro…" value={texto} onChange={(e) => setTexto(e.target.value)} />
          </div>
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn--primary" disabled={!texto.trim()}>
            <Icon name="plus" size={18} /> Registrar evolução
          </button>
        </div>
      </form>

      {entries.length ? (
        <div className="timeline">
          {entries.map((e) => (
            <article className="card entry" key={e.id}>
              <div className="entry__head">
                <span className="entry__date">
                  <Icon name="calendar" size={14} /> {formatDate(e.data, { day: '2-digit', month: 'long', year: 'numeric' })}
                </span>
                <span className="entry__tools">
                  {e.eva !== '' && e.eva !== undefined && <span className={`badge badge--eva eva-${Math.min(3, Math.floor(Number(e.eva) / 3))}`}>EVA {e.eva}</span>}
                  <button type="button" className="icon-btn icon-btn--danger" onClick={() => remove(e.id)} aria-label="Excluir evolução">
                    <Icon name="trash" size={18} />
                  </button>
                </span>
              </div>
              <p className="entry__text">{e.texto}</p>
            </article>
          ))}
        </div>
      ) : (
        <div className="card empty">
          <span className="empty__icon">
            <Icon name="trendingUp" />
          </span>
          Nenhuma evolução registrada ainda.
        </div>
      )}
    </div>
  )
}

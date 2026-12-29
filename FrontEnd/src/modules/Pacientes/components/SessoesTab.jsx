import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../../../shared/components/ui/Icon.jsx'
import { usePatients } from '../context/PatientsContext.jsx'
import { useToast } from '../../../shared/context/ToastContext.jsx'
import { formatDate, formatDateTime, formatTime, todayISO } from '../../../shared/utils/format.js'

export default function SessoesTab({ patient }) {
  const { addItem, removeItem } = usePatients()
  const toast = useToast()
  const [data, setData] = useState(todayISO())
  const [descricao, setDescricao] = useState('')
  const [observacoes, setObservacoes] = useState('')

  const sessions = [...(patient.sessoes ?? [])].sort((a, b) => b.data.localeCompare(a.data))
  const upcoming = (patient.agendamentos ?? []).filter((a) => a.dataHora.slice(0, 10) >= todayISO()).sort((a, b) => a.dataHora.localeCompare(b.dataHora))

  const submit = (e) => {
    e.preventDefault()
    if (!descricao.trim()) return
    addItem(patient.id, 'sessoes', { data, descricao: descricao.trim(), observacoes: observacoes.trim() })
    setDescricao('')
    setObservacoes('')
    toast('Sessão registrada')
  }

  const cancel = (a) => {
    if (!window.confirm(`Cancelar a sessão de ${formatDateTime(a.dataHora)}?`)) return
    removeItem(patient.id, 'agendamentos', a.id)
    toast('Agendamento cancelado')
  }

  const remove = (id) => {
    if (window.confirm('Excluir o registro desta sessão?')) removeItem(patient.id, 'sessoes', id)
  }

  return (
    <div className="stack">
      <section className="card">
        <div className="card__head">
          <h2>Sessões agendadas</h2>
          <Link to={`/agendar?paciente=${patient.id}`} className="btn btn--secondary btn--sm">
            <Icon name="calendar" size={16} /> Agendar
          </Link>
        </div>
        {upcoming.length ? (
          <div className="list">
            {upcoming.map((a) => (
              <div className="list-item" key={a.id}>
                <span className="date-pill">
                  <strong>{formatDate(a.dataHora, { day: '2-digit' })}</strong>
                  <span>{formatDate(a.dataHora, { month: 'short' }).replace('.', '')}</span>
                </span>
                <span className="list-item__body">
                  <span className="list-item__title">{formatTime(a.dataHora)}</span>
                  <span className="list-item__meta">{formatDate(a.dataHora, { weekday: 'long' })}</span>
                </span>
                <button type="button" className="icon-btn icon-btn--danger" onClick={() => cancel(a)} aria-label="Cancelar agendamento">
                  <Icon name="trash" size={18} />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="muted">Nenhuma sessão agendada.</p>
        )}
      </section>

      <form className="card" onSubmit={submit}>
        <h2 className="section-title">Registrar atendimento</h2>
        <div className="form-grid">
          <div className="field field--half">
            <label className="field__label" htmlFor="s-data">
              Data
            </label>
            <input id="s-data" type="date" className="input" value={data} onChange={(e) => setData(e.target.value)} />
          </div>
          <div className="field">
            <label className="field__label" htmlFor="s-desc">
              Descrição do atendimento
            </label>
            <textarea id="s-desc" className="textarea" rows={4} placeholder="Condutas, exercícios, recursos utilizados…" value={descricao} onChange={(e) => setDescricao(e.target.value)} />
          </div>
          <div className="field">
            <label className="field__label" htmlFor="s-obs">
              Observações
            </label>
            <textarea id="s-obs" className="textarea" rows={2} value={observacoes} onChange={(e) => setObservacoes(e.target.value)} />
          </div>
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn--primary" disabled={!descricao.trim()}>
            <Icon name="plus" size={18} /> Registrar sessão
          </button>
        </div>
      </form>

      {sessions.length ? (
        <div className="timeline">
          {sessions.map((s, i) => (
            <article className="card entry" key={s.id}>
              <div className="entry__head">
                <span className="entry__date">
                  <span className="session-n">#{sessions.length - i}</span>
                  {formatDate(s.data, { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' })}
                </span>
                <button type="button" className="icon-btn icon-btn--danger" onClick={() => remove(s.id)} aria-label="Excluir sessão">
                  <Icon name="trash" size={18} />
                </button>
              </div>
              <p className="entry__text">{s.descricao}</p>
              {s.observacoes && (
                <div className="entry__obs">
                  <span className="entry__label">Observações</span>
                  <p className="entry__text">{s.observacoes}</p>
                </div>
              )}
            </article>
          ))}
        </div>
      ) : (
        <div className="card empty">
          <span className="empty__icon">
            <Icon name="calendar" />
          </span>
          Nenhum atendimento registrado ainda.
        </div>
      )}
    </div>
  )
}

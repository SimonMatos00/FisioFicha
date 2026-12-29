import { useState } from 'react'
import Icon from '../../../shared/components/ui/Icon.jsx'
import { usePatients } from '../context/PatientsContext.jsx'
import { formatDateTime } from '../../../shared/utils/format.js'

export default function ComentariosTab({ patient }) {
  const { addItem, removeItem } = usePatients()
  const [texto, setTexto] = useState('')
  const notes = [...(patient.comentarios ?? [])].sort((a, b) => b.data.localeCompare(a.data))

  const submit = (e) => {
    e.preventDefault()
    if (!texto.trim()) return
    addItem(patient.id, 'comentarios', { data: new Date().toISOString(), texto: texto.trim() })
    setTexto('')
  }

  return (
    <div className="stack">
      <form className="card" onSubmit={submit}>
        <label className="section-title" htmlFor="nota">
          Nova anotação
        </label>
        <textarea id="nota" className="textarea" rows={4} placeholder="Anotações livres, lembretes, recados…" value={texto} onChange={(e) => setTexto(e.target.value)} />
        <div className="form-actions">
          <button type="submit" className="btn btn--primary" disabled={!texto.trim()}>
            <Icon name="plus" size={18} /> Adicionar
          </button>
        </div>
      </form>

      {notes.length ? (
        <div className="timeline">
          {notes.map((n) => (
            <article className="card entry entry--note" key={n.id}>
              <div className="entry__head">
                <span className="entry__date">
                  <Icon name="message" size={14} /> {formatDateTime(n.data)}
                </span>
                <button
                  type="button"
                  className="icon-btn icon-btn--danger"
                  onClick={() => window.confirm('Excluir esta anotação?') && removeItem(patient.id, 'comentarios', n.id)}
                  aria-label="Excluir anotação"
                >
                  <Icon name="trash" size={18} />
                </button>
              </div>
              <p className="entry__text">{n.texto}</p>
            </article>
          ))}
        </div>
      ) : (
        <div className="card empty">
          <span className="empty__icon">
            <Icon name="message" />
          </span>
          Nenhuma anotação ainda.
        </div>
      )}
    </div>
  )
}

import { useEffect, useState } from 'react'
import Icon from '../../../shared/components/ui/Icon.jsx'
import { useAuth } from '../../Auth/context/AuthContext.jsx'
import { usePatients } from '../context/PatientsContext.jsx'
import { useToast } from '../../../shared/context/ToastContext.jsx'
import { getPlan, storageUsedGB } from '../../Assinaturas/data/plans.js'
import { formatBytes, formatDate } from '../../../shared/utils/format.js'

const FILTERS = [
  { id: 'todos', label: 'Todos' },
  { id: 'video', label: 'Vídeos' },
  { id: 'foto', label: 'Fotos' },
]

function Lightbox({ item, onClose, onDelete }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.nome} onClick={onClose}>
      <div className="lightbox__inner" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox__bar">
          <span>
            <strong>{item.nome}</strong>
            <small>
              {formatDate(item.data)} · {formatBytes(item.size ?? 0)}
            </small>
          </span>
          <button type="button" className="icon-btn icon-btn--light" onClick={onDelete} aria-label="Excluir arquivo">
            <Icon name="trash" />
          </button>
          <button type="button" className="icon-btn icon-btn--light" onClick={onClose} aria-label="Fechar">
            <Icon name="x" />
          </button>
        </div>
        {item.url ? (
          item.tipo === 'video' ? (
            <video src={item.url} controls autoPlay playsInline />
          ) : (
            <img src={item.url} alt={item.nome} />
          )
        ) : (
          <div className="lightbox__missing">
            <Icon name={item.tipo === 'video' ? 'video' : 'image'} size={40} />
            <p>Pré-visualização indisponível nesta demonstração. Com o servidor conectado, o arquivo fica salvo na nuvem.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default function MidiaTab({ patient }) {
  const { user } = useAuth()
  const { patients, addItem, removeItem } = usePatients()
  const toast = useToast()
  const [filter, setFilter] = useState('todos')
  const [open, setOpen] = useState(null)

  const plan = getPlan(user.plano)
  const used = storageUsedGB(patients)
  const media = (patient.midias ?? []).filter((m) => filter === 'todos' || m.tipo === filter)

  const onFiles = (e) => {
    const files = [...e.target.files]
    files.forEach((f) =>
      addItem(patient.id, 'midias', {
        tipo: f.type.startsWith('video') ? 'video' : 'foto',
        nome: f.name,
        url: URL.createObjectURL(f),
        size: f.size,
        data: new Date().toISOString(),
      }),
    )
    e.target.value = ''
    if (files.length) toast(files.length === 1 ? 'Arquivo adicionado' : `${files.length} arquivos adicionados`)
  }

  const remove = (item) => {
    if (!window.confirm(`Excluir "${item.nome}"?`)) return
    removeItem(patient.id, 'midias', item.id)
    setOpen(null)
  }

  return (
    <div className="stack">
      <div className="upload-row">
        <label className="upload-btn">
          <input type="file" accept="video/*" capture="environment" onChange={onFiles} hidden />
          <span className="upload-btn__icon">
            <Icon name="video" size={24} />
          </span>
          <strong>Gravar vídeo</strong>
          <small>ou escolher da galeria</small>
        </label>
        <label className="upload-btn">
          <input type="file" accept="image/*" multiple onChange={onFiles} hidden />
          <span className="upload-btn__icon">
            <Icon name="camera" size={24} />
          </span>
          <strong>Enviar fotos</strong>
          <small>câmera ou galeria</small>
        </label>
      </div>

      <div className="card storage">
        <div className="storage__row">
          <span>
            <Icon name="database" size={16} /> Armazenamento
          </span>
          <span className="muted">
            {used.toFixed(1).replace('.', ',')} de {plan.storageGB} GB
          </span>
        </div>
        <div className="progress progress--sm">
          <div className="progress__bar" style={{ width: `${Math.min(100, (used / plan.storageGB) * 100)}%` }} />
        </div>
      </div>

      <div className="chip-row">
        {FILTERS.map((f) => (
          <button key={f.id} type="button" className={`chip ${filter === f.id ? 'is-on' : ''}`} onClick={() => setFilter(f.id)}>
            {f.label}
          </button>
        ))}
      </div>

      {media.length ? (
        <div className="media-grid">
          {media.map((m) => (
            <button key={m.id} type="button" className="media" onClick={() => setOpen(m)} aria-label={`Abrir ${m.nome}`}>
              {m.url && m.tipo === 'foto' && <img src={m.url} alt="" loading="lazy" />}
              {m.url && m.tipo === 'video' && <video src={m.url} muted preload="metadata" />}
              {(!m.url || m.tipo === 'video') && (
                <span className="media__ph">
                  <span className="media__play">
                    <Icon name={m.tipo === 'video' ? 'play' : 'image'} size={20} />
                  </span>
                </span>
              )}
              <span className="media__badge">{m.tipo === 'video' ? 'Vídeo' : 'Foto'}</span>
              <span className="media__cap">
                {m.nome}
                <small>{formatDate(m.data)}</small>
              </span>
            </button>
          ))}
        </div>
      ) : (
        <div className="card empty">
          <span className="empty__icon">
            <Icon name="image" />
          </span>
          Nenhum vídeo ou foto ainda. Grave a execução de exercícios ou a marcha para acompanhar a evolução.
        </div>
      )}

      {open && <Lightbox item={open} onClose={() => setOpen(null)} onDelete={() => remove(open)} />}
    </div>
  )
}

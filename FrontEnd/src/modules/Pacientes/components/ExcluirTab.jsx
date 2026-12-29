import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../../../shared/components/ui/Icon.jsx'
import { usePatients } from '../context/PatientsContext.jsx'
import { useToast } from '../../../shared/context/ToastContext.jsx'

const clean = (text) => text.replace(/\s+/g, ' ').trim()

function DeleteDialog({ patient, onClose }) {
  const { removePatient } = usePatients()
  const toast = useToast()
  const navigate = useNavigate()
  const [typed, setTyped] = useState('')

  const phrase = `deletar dados do paciente ${clean(patient.nome)}`
  const matches = clean(typed) === phrase

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const submit = (e) => {
    e.preventDefault()
    if (!matches) return
    navigate('/pacientes', { replace: true })
    removePatient(patient.id)
    toast('Paciente excluído')
  }

  return (
    <div className="lightbox" role="alertdialog" aria-modal="true" aria-labelledby="del-titulo" aria-describedby="del-aviso" onClick={onClose}>
      <form className="card delete-dialog" onSubmit={submit} onClick={(e) => e.stopPropagation()}>
        <div className="delete-dialog__head">
          <span className="delete-dialog__icon">
            <Icon name="trash" size={22} />
          </span>
          <h2 id="del-titulo">Atenção: excluir paciente</h2>
        </div>

        <div id="del-aviso" className="stack stack--sm">
          <p>
            Você está prestes a excluir <strong>{patient.nome}</strong> e todos os dados vinculados: cadastro, anamneses, evoluções, sessões, agendamentos, vídeos, imagens e comentários.
          </p>
          <p className="delete-dialog__terms">
            Esta ação é definitiva e não tem volta: os dados não poderão ser recuperados. Não nos responsabilizamos por estes documentos nem pelas consequências da exclusão, que é de inteira responsabilidade de quem a realiza.
          </p>
        </div>

        <div className="field">
          <label className="field__label" htmlFor="del-frase">
            Para confirmar, digite a frase abaixo:
          </label>
          <p className="delete-dialog__phrase">{phrase}</p>
          <input id="del-frase" className="input" type="text" autoComplete="off" spellCheck={false} value={typed} onChange={(e) => setTyped(e.target.value)} autoFocus />
        </div>

        <div className="form-actions">
          <button type="button" className="btn btn--ghost" onClick={onClose}>
            Cancelar
          </button>
          <button type="submit" className="btn btn--danger" disabled={!matches}>
            <Icon name="trash" size={18} /> Excluir definitivamente
          </button>
        </div>
      </form>
    </div>
  )
}

export default function ExcluirTab({ patient }) {
  const [open, setOpen] = useState(false)

  return (
    <section className="card">
      <h2 className="section-title">Excluir paciente</h2>
      <p className="muted section-sub">Remove este paciente e todos os dados da ficha de forma definitiva.</p>
      <button type="button" className="btn btn--danger" onClick={() => setOpen(true)}>
        <Icon name="trash" size={18} /> Excluir paciente
      </button>
      {open && <DeleteDialog patient={patient} onClose={() => setOpen(false)} />}
    </section>
  )
}

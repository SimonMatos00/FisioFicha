import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import PatientPicker from '../Pacientes/components/PatientPicker.jsx'
import Icon from '../../shared/components/ui/Icon.jsx'
import { usePatients } from '../Pacientes/context/PatientsContext.jsx'
import { useToast } from '../../shared/context/ToastContext.jsx'
import { todayISO } from '../../shared/utils/format.js'

// Mesmo formato do campo "Próxima sessão" da ficha: AAAA-MM-DDTHH:mm, hora local.
const nowLocal = () => new Date().toLocaleString('sv').replace(' ', 'T').slice(0, 16)

export default function SchedulePatient() {
  const { patients, addItem } = usePatients()
  const toast = useToast()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [patientId, setPatientId] = useState(params.get('paciente') ?? '')
  const [data, setData] = useState(todayISO())
  const [hora, setHora] = useState('')

  const selected = patients.find((p) => p.id === patientId)
  const when = data && hora ? `${data}T${hora}` : ''
  const isPast = when !== '' && when < nowLocal()
  const hasSlot = (p) => (p.agendamentos ?? []).some((a) => a.dataHora === when)
  const duplicate = selected && when ? hasSlot(selected) : false
  const conflict = when ? patients.find((p) => p.id !== patientId && hasSlot(p)) : null
  const canSubmit = selected && when && !isPast && !duplicate

  const submit = (e) => {
    e.preventDefault()
    if (!canSubmit) return
    addItem(selected.id, 'agendamentos', { dataHora: when })
    toast('Sessão agendada')
    navigate('/')
  }

  return (
    <form onSubmit={submit} noValidate>
      <div className="page-head">
        <div>
          <Link to="/" className="back-link">
            <Icon name="chevronLeft" size={16} /> Início
          </Link>
          <h1>Agendar paciente</h1>
          <p>Escolha o paciente, a data e o horário da sessão.</p>
        </div>
      </div>

      <div className="stack">
        <section className="card">
          <div className="form-grid">
            <div className="field">
              <label className="field__label" htmlFor="ag-paciente">
                Paciente
              </label>
              <PatientPicker id="ag-paciente" patients={patients} value={patientId} onChange={setPatientId} />
            </div>
            <div className="field field--half">
              <label className="field__label" htmlFor="ag-data">
                Data
              </label>
              <input id="ag-data" type="date" className="input" min={todayISO()} value={data} onChange={(e) => setData(e.target.value)} />
            </div>
            <div className="field field--half">
              <label className="field__label" htmlFor="ag-hora">
                Horário
              </label>
              <input id="ag-hora" type="time" className="input" value={hora} onChange={(e) => setHora(e.target.value)} />
            </div>
          </div>
          {isPast && <p className="field__hint agenda-warn">Escolha uma data e um horário futuros.</p>}
          {duplicate && !isPast && <p className="field__hint agenda-warn">Este paciente já tem uma sessão neste horário.</p>}
          {conflict && !isPast && <p className="field__hint agenda-warn">{conflict.nome} já está agendado(a) neste horário.</p>}
        </section>

        <div className="actionbar">
          <Link to="/" className="btn btn--ghost">
            Cancelar
          </Link>
          <button type="submit" className="btn btn--primary" disabled={!canSubmit}>
            <Icon name="calendar" size={18} /> Agendar
          </button>
        </div>
      </div>
    </form>
  )
}

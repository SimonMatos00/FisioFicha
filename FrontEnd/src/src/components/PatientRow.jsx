import { Link } from 'react-router-dom'
import { calcAge, initials } from '../utils/format.js'
import Icon from './ui/Icon.jsx'
import TypeBadge from './ui/TypeBadge.jsx'

export default function PatientRow({ patient, meta, card }) {
  const age = calcAge(patient.nascimento)
  return (
    <Link to={`/pacientes/${patient.id}`} className={card ? 'card patient-card' : 'list-item'}>
      <span className="avatar">{initials(patient.nome)}</span>
      <span className="list-item__body">
        <span className="list-item__title">{patient.nome}</span>
        <span className="list-item__meta">
          {age !== null && <span>{age} anos</span>}
          <TypeBadge typeId={patient.anamneseTipo} />
          {meta}
        </span>
      </span>
      <Icon name="chevronRight" size={18} className="muted" />
    </Link>
  )
}

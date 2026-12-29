import Icon from './Icon.jsx'
import { getAnamneseType } from '../../../modules/Anamnese/models/index.js'

export default function TypeBadge({ typeId, long }) {
  const type = getAnamneseType(typeId)
  if (!type) return <span className="badge">Sem anamnese</span>
  return (
    <span className="badge badge--type" style={{ '--type-color': type.color }}>
      <Icon name={type.icon} size={14} />
      {long ? type.label : type.short}
    </span>
  )
}

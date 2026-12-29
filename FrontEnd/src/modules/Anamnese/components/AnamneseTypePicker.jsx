import { ANAMNESE_TYPES } from '../models/index.js'
import Icon from '../../../shared/components/ui/Icon.jsx'

export default function AnamneseTypePicker({ value, onChange, invalid }) {
  return (
    <div className="type-picker" role="radiogroup" aria-label="Tipo de anamnese" aria-invalid={invalid || undefined}>
      {ANAMNESE_TYPES.map((t) => {
        const on = value === t.id
        return (
          <button
            type="button"
            key={t.id}
            role="radio"
            aria-checked={on}
            className={`type-option ${on ? 'is-on' : ''}`}
            style={{ '--type-color': t.color }}
            onClick={() => onChange(t.id)}
          >
            <span className="type-option__icon">
              <Icon name={t.icon} size={22} />
            </span>
            <span className="type-option__body">
              <strong>{t.label}</strong>
              <span>{t.description}</span>
            </span>
            <span className="type-option__check">{on && <Icon name="check" size={14} stroke={3} />}</span>
          </button>
        )
      })}
    </div>
  )
}

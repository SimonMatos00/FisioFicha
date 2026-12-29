import { PLANS, formatPrice } from './data/plans.js'
import Icon from '../../shared/components/ui/Icon.jsx'

export default function PlanCards({ value, onChange }) {
  return (
    <div className="plans" role="radiogroup" aria-label="Plano de assinatura">
      {PLANS.map((p) => {
        const on = value === p.id
        return (
          <button type="button" key={p.id} role="radio" aria-checked={on} className={`plan ${on ? 'is-on' : ''}`} onClick={() => onChange(p.id)}>
            {p.highlight && <span className="plan__tag">Mais escolhido</span>}
            <span className="plan__name">{p.name}</span>
            <span className="plan__price">
              {formatPrice(p.price)}
              <small>/mês</small>
            </span>
            <ul>
              {p.features.map((f) => (
                <li key={f}>
                  <Icon name="check" size={16} stroke={2.5} />
                  {f}
                </li>
              ))}
            </ul>
          </button>
        )
      })}
    </div>
  )
}

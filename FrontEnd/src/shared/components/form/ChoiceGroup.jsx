import Icon from '../ui/Icon.jsx'

// Chips de seleção grandes (área de toque ≥ 44px). Clicar de novo desmarca.
export default function ChoiceGroup({ options, value, onChange, multiple = false, variant, label }) {
  const selected = multiple ? (value ?? []) : value

  const toggle = (opt) => {
    if (multiple) onChange(selected.includes(opt) ? selected.filter((o) => o !== opt) : [...selected, opt])
    else onChange(selected === opt ? '' : opt)
  }

  return (
    <div className={`choices ${variant ? `choices--${variant}` : ''}`} role={multiple ? 'group' : 'radiogroup'} aria-label={label}>
      {options.map((opt) => {
        const on = multiple ? selected.includes(opt) : selected === opt
        return (
          <button
            type="button"
            key={opt}
            className={`choice ${on ? 'is-on' : ''}`}
            role={multiple ? 'checkbox' : 'radio'}
            aria-checked={on}
            onClick={() => toggle(opt)}
          >
            {variant !== 'seg' && (
              <span className={`choice__mark ${multiple ? 'choice__mark--box' : ''}`}>
                {on && <Icon name="check" size={12} stroke={3.5} />}
              </span>
            )}
            {opt}
          </button>
        )
      })}
    </div>
  )
}

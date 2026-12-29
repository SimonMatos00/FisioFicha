import { useState } from 'react'
import Icon from '../../shared/components/ui/Icon.jsx'
import { getTheme, setTheme } from '../../shared/utils/theme.js'

const THEMES = [
  { id: 'light', label: 'Branco', hint: 'Claro, o visual padrão' },
  { id: 'dark', label: 'Preto', hint: 'Escuro, mais confortável à noite' },
]

export default function Themes() {
  const [current, setCurrent] = useState(getTheme)

  const choose = (id) => {
    setTheme(id)
    setCurrent(id)
  }

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Temas</h1>
          <p>Escolha a aparência do sistema neste aparelho</p>
        </div>
      </div>

      <div className="theme-grid">
        {THEMES.map((theme) => (
          <button
            key={theme.id}
            type="button"
            className={`theme-option ${current === theme.id ? 'is-on' : ''}`}
            aria-pressed={current === theme.id}
            onClick={() => choose(theme.id)}
          >
            <span className={`theme-preview theme-preview--${theme.id}`} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span className="theme-option__label">
              <strong>{theme.label}</strong>
              {current === theme.id && <Icon name="check" size={18} stroke={2.5} />}
            </span>
            <small className="muted">{theme.hint}</small>
          </button>
        ))}
      </div>
    </>
  )
}

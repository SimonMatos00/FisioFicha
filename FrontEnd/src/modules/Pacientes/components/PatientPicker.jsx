import { useRef, useState } from 'react'
import { normalize } from '../../../shared/utils/format.js'
import Icon from '../../../shared/components/ui/Icon.jsx'

export default function PatientPicker({ id, patients, value, onChange }) {
  const [query, setQuery] = useState(() => patients.find((p) => p.id === value)?.nome ?? '')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const listRef = useRef(null)

  const q = normalize(query.trim())
  const matches = patients.filter((p) => normalize(p.nome).includes(q)).sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'))
  const listId = `${id}-lista`
  const optionId = (p) => `${id}-opcao-${p.id}`

  const choose = (p) => {
    onChange(p.id)
    setQuery(p.nome)
    setOpen(false)
  }

  const type = (text) => {
    setQuery(text)
    setOpen(true)
    setActive(0)
    if (value) onChange('')
  }

  const move = (delta) => {
    if (!matches.length) return
    const next = (active + delta + matches.length) % matches.length
    setActive(next)
    listRef.current?.children[next]?.scrollIntoView({ block: 'nearest' })
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      if (open) move(e.key === 'ArrowDown' ? 1 : -1)
      else setOpen(true)
    } else if (e.key === 'Enter' && open && matches[active]) {
      e.preventDefault()
      choose(matches[active])
    } else if (e.key === 'Escape') {
      setOpen(false)
    }
  }

  // Quem digita o nome completo e sai do campo não precisa clicar na lista.
  const onBlur = () => {
    setOpen(false)
    if (value || !q) return
    const exact = matches.find((p) => normalize(p.nome) === q)
    if (exact) choose(exact)
  }

  return (
    <div className="combo">
      <div className="input-wrap">
        <Icon name="search" size={18} className="input-icon" />
        <input
          id={id}
          className="input input--icon"
          type="text"
          role="combobox"
          autoComplete="off"
          placeholder="Digite o nome do paciente"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={open && matches[active] ? optionId(matches[active]) : undefined}
          value={query}
          onChange={(e) => type(e.target.value)}
          onFocus={() => setOpen(true)}
          onClick={() => setOpen(true)}
          onBlur={onBlur}
          onKeyDown={onKeyDown}
        />
      </div>

      {open &&
        (matches.length ? (
          <ul className="combo__list" id={listId} role="listbox" ref={listRef}>
            {matches.map((p, i) => (
              <li
                key={p.id}
                id={optionId(p)}
                role="option"
                aria-selected={i === active}
                className={`combo__option ${i === active ? 'is-active' : ''}`}
                onMouseEnter={() => setActive(i)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => choose(p)}
              >
                <strong>{p.nome}</strong>
                {p.telefone && <small>{p.telefone}</small>}
              </li>
            ))}
          </ul>
        ) : (
          <p className="combo__list combo__empty">Nenhum paciente encontrado.</p>
        ))}

      {!open && !value && q && <p className="field__hint agenda-warn">Selecione um paciente da lista.</p>}
    </div>
  )
}

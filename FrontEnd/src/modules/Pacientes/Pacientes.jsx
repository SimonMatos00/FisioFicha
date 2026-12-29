import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import PatientRow from './components/PatientRow.jsx'
import Icon from '../../shared/components/ui/Icon.jsx'
import { ANAMNESE_TYPES } from '../Anamnese/models/index.js'
import { usePatients } from './context/PatientsContext.jsx'
import { formatDate, normalize } from '../../shared/utils/format.js'

export default function Patients() {
  const { patients } = usePatients()
  const location = useLocation()
  const [query, setQuery] = useState('')
  const [type, setType] = useState('todos')

  const q = normalize(query.trim())
  const digits = query.replace(/\D/g, '')
  const filtered = patients
    .filter((p) => type === 'todos' || p.anamneseTipo === type)
    .filter((p) => {
      if (!q) return true
      if (normalize(p.nome).includes(q)) return true
      return digits.length >= 3 && [p.cpf, p.telefone].some((v) => v?.replace(/\D/g, '').includes(digits))
    })
    .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'))

  const lastSession = (p) => {
    const last = (p.sessoes ?? []).reduce((max, s) => (s.data > max ? s.data : max), '')
    return last ? <span>Última sessão {formatDate(last)}</span> : null
  }

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Pacientes</h1>
          <p>{patients.length} cadastrados</p>
        </div>
        <Link to="/pacientes/novo" className="btn btn--primary">
          <Icon name="userPlus" size={18} /> Cadastrar paciente
        </Link>
      </div>

      <div className="search">
        <Icon name="search" className="search__icon" />
        <input
          className="input"
          type="search"
          placeholder="Buscar por nome, CPF ou telefone"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus={!!location.state?.focus}
          aria-label="Buscar paciente"
        />
      </div>

      <div className="chip-row" role="group" aria-label="Filtrar por tipo de anamnese">
        <button type="button" className={`chip ${type === 'todos' ? 'is-on' : ''}`} onClick={() => setType('todos')}>
          Todos
        </button>
        {ANAMNESE_TYPES.map((t) => (
          <button type="button" key={t.id} className={`chip ${type === t.id ? 'is-on' : ''}`} onClick={() => setType(t.id)}>
            {t.short}
          </button>
        ))}
      </div>

      {filtered.length ? (
        <div className="patient-cards">
          {filtered.map((p) => (
            <PatientRow key={p.id} patient={p} meta={lastSession(p)} card />
          ))}
        </div>
      ) : (
        <div className="card empty">
          <span className="empty__icon">
            <Icon name="search" />
          </span>
          <p>{patients.length ? 'Nenhum paciente encontrado com esses filtros.' : 'Você ainda não cadastrou pacientes.'}</p>
          <Link to="/pacientes/novo" className="btn btn--secondary btn--sm" style={{ marginTop: 12 }}>
            <Icon name="plus" size={16} /> Cadastrar paciente
          </Link>
        </div>
      )}
    </>
  )
}

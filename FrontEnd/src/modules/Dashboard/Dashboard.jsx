import { Link } from 'react-router-dom'
import PatientRow from '../Pacientes/components/PatientRow.jsx'
import Icon from '../../shared/components/ui/Icon.jsx'
import { useAuth } from '../Auth/context/AuthContext.jsx'
import { usePatients } from '../Pacientes/context/PatientsContext.jsx'
import { useToast } from '../../shared/context/ToastContext.jsx'
import { getPlan, storageUsedGB } from '../Assinaturas/data/plans.js'
import { formatDate, formatDateTime, formatTime, todayISO } from '../../shared/utils/format.js'

function greeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Bom dia'
  if (h < 18) return 'Boa tarde'
  return 'Boa noite'
}

function dayLabel(iso) {
  const day = iso.slice(0, 10)
  const today = todayISO()
  const tomorrow = new Date(`${today}T00:00:00`)
  tomorrow.setDate(tomorrow.getDate() + 1)
  if (day === today) return 'Hoje'
  if (day === tomorrow.toLocaleDateString('sv')) return 'Amanhã'
  return formatDate(iso, { weekday: 'long' })
}

export default function Dashboard() {
  const { user } = useAuth()
  const { patients, removeItem } = usePatients()
  const toast = useToast()
  const plan = getPlan(user.plano)
  const today = todayISO()

  const upcoming = patients
    .flatMap((p) => (p.agendamentos ?? []).map((a) => ({ ...a, patient: p })))
    .filter((a) => a.dataHora.slice(0, 10) >= today)
    .sort((a, b) => a.dataHora.localeCompare(b.dataHora))
  const cancel = (a) => {
    if (!window.confirm(`Cancelar a sessão de ${a.patient.nome} em ${formatDateTime(a.dataHora)}?`)) return
    removeItem(a.patient.id, 'agendamentos', a.id)
    toast('Agendamento cancelado')
  }
  const month = today.slice(0, 7)
  const sessionsThisMonth = patients.reduce((n, p) => n + (p.sessoes ?? []).filter((s) => s.data?.startsWith(month)).length, 0)
  const todayCount = upcoming.filter((a) => a.dataHora.startsWith(today)).length
  const recent = [...patients].sort((a, b) => (b.updatedAt ?? '').localeCompare(a.updatedAt ?? '')).slice(0, 4)
  const storage = storageUsedGB(patients)

  return (
    <>
      <div className="page-head">
        <div>
          <p className="muted">{formatDate(today, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
          <h1>
            {greeting()}, {user.nome.split(' ').slice(0, 2).join(' ')}
          </h1>
        </div>
      </div>

      <div className="actions">
        <Link to="/pacientes" state={{ focus: true }} className="action action--secondary">
          <span className="action__icon">
            <Icon name="search" size={28} />
          </span>
          <span>
            <strong>Consultar paciente</strong>
            <span className="action__sub">Buscar por nome, CPF ou telefone</span>
          </span>
          <Icon name="chevronRight" className="action__arrow" />
        </Link>
        <Link to="/pacientes/novo" className="action action--primary">
          <span className="action__icon">
            <Icon name="userPlus" size={28} />
          </span>
          <span>
            <strong>Cadastrar paciente</strong>
            <span className="action__sub">Dados pessoais e tipo de anamnese</span>
          </span>
          <Icon name="chevronRight" className="action__arrow" />
        </Link>
        <Link to="/agendar" className="action action--secondary">
          <span className="action__icon">
            <Icon name="calendar" size={28} />
          </span>
          <span>
            <strong>Agendar paciente</strong>
            <span className="action__sub">Marcar data e horário da sessão</span>
          </span>
          <Icon name="chevronRight" className="action__arrow" />
        </Link>
      </div>

      <div className="stats">
        <div className="card stat">
          <span className="stat__icon">
            <Icon name="users" size={18} />
          </span>
          <span className="stat__value">{patients.length}</span>
          <span className="stat__label">Pacientes{plan.patients ? ` de ${plan.patients}` : ''}</span>
        </div>
        <div className="card stat">
          <span className="stat__icon stat__icon--accent">
            <Icon name="calendar" size={18} />
          </span>
          <span className="stat__value">{todayCount}</span>
          <span className="stat__label">Sessões hoje</span>
        </div>
        <div className="card stat">
          <span className="stat__icon">
            <Icon name="activity" size={18} />
          </span>
          <span className="stat__value">{sessionsThisMonth}</span>
          <span className="stat__label">Atendimentos no mês</span>
        </div>
        <div className="card stat">
          <span className="stat__icon stat__icon--accent">
            <Icon name="database" size={18} />
          </span>
          <span className="stat__value">
            {storage.toFixed(1).replace('.', ',')}
            <small> GB</small>
          </span>
          <span className="stat__label">de {plan.storageGB} GB usados</span>
        </div>
      </div>

      <div className="dash-grid">
        <section className="card">
          <div className="card__head">
            <h2>Próximas sessões</h2>
            <span className="badge">{upcoming.length}</span>
          </div>
          {upcoming.length ? (
            <div className="list">
              {upcoming.slice(0, 5).map((a) => (
                <div className="agenda-row" key={a.id}>
                  <Link to={`/pacientes/${a.patient.id}?aba=sessoes`} className="list-item">
                    <span className="date-pill">
                      <strong>{formatDate(a.dataHora, { day: '2-digit' })}</strong>
                      <span>{formatDate(a.dataHora, { month: 'short' }).replace('.', '')}</span>
                    </span>
                    <span className="list-item__body">
                      <span className="list-item__title">{a.patient.nome}</span>
                      <span className="list-item__meta">
                        <Icon name="clock" size={14} />
                        {dayLabel(a.dataHora)} · {formatTime(a.dataHora)}
                      </span>
                    </span>
                    <Icon name="chevronRight" size={18} className="muted" />
                  </Link>
                  <button type="button" className="icon-btn icon-btn--danger" onClick={() => cancel(a)} aria-label={`Cancelar sessão de ${a.patient.nome}`}>
                    <Icon name="trash" size={18} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty">
              <span className="empty__icon">
                <Icon name="calendar" />
              </span>
              Nenhuma sessão marcada. Use Agendar paciente para marcar uma sessão.
            </div>
          )}
        </section>

        <section className="card">
          <div className="card__head">
            <h2>Atualizados recentemente</h2>
            <Link to="/pacientes" className="link">
              Ver todos
            </Link>
          </div>
          <div className="list">
            {recent.map((p) => (
              <PatientRow key={p.id} patient={p} />
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
